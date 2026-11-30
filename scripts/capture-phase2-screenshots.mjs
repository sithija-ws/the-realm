// ==============================================================================
// THE REALM — Phase 2: Explore Mode Live Browser Automation & Screenshots
// Launches Edge CDP with WebGL, tests real WASD locomotion, camera orbit,
// return-to-2D switch, mobile touch controls, and captures screenshots.
// ==============================================================================

import { spawn } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const PORT = process.env.PORT || '3000';
const BASE_URL = `http://localhost:${PORT}`;
const USER_DATA_DIR = join(process.env.TEMP || 'C:\\Temp', 'edge-cdp-phase2-' + Date.now());
const SCREENSHOT_DIR = 'f:\\PROJECTS\\Cinematic Portfolio\\screenshots\\phase2-explore';

async function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function run() {
  await mkdir(SCREENSHOT_DIR, { recursive: true });

  console.log('[1] Spawning Edge with WebGL enabled on port 9222...');
  const edgeProcess = spawn(
    EDGE_PATH,
    [
      '--remote-debugging-port=9222',
      `--user-data-dir=${USER_DATA_DIR}`,
      '--headless=new',
      '--enable-webgl',
      '--ignore-gpu-blocklist',
      '--use-gl=angle',
      '--no-first-run',
      '--no-default-browser-check',
      '--hide-scrollbars',
      'about:blank',
    ],
    { stdio: 'ignore' }
  );

  let connected = false;
  let wsUrl = '';

  for (let i = 0; i < 20; i++) {
    await sleep(500);
    try {
      const res = await fetch('http://localhost:9222/json/version');
      if (res.ok) {
        const data = await res.json();
        wsUrl = data.webSocketDebuggerUrl;
        connected = true;
        console.log('[2] Connected to Edge CDP:', data.Browser);
        break;
      }
    } catch {}
  }

  if (!connected) {
    console.error('Failed to connect to Edge CDP on port 9222.');
    edgeProcess.kill();
    process.exit(1);
  }

  const ws = new WebSocket(wsUrl);
  let msgId = 1;
  const callbacks = new Map();

  ws.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    if (msg.id && callbacks.has(msg.id)) {
      callbacks.get(msg.id)(msg);
      callbacks.delete(msg.id);
    }
  };

  await new Promise((resolve) => {
    ws.onopen = resolve;
  });

  function sendCommand(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = msgId++;
      callbacks.set(id, (res) => {
        if (res.error) reject(new Error(res.error.message));
        else resolve(res.result);
      });
      ws.send(JSON.stringify({ id, method, params }));
    });
  }

  try {
    const { targetId } = await sendCommand('Target.createTarget', { url: 'about:blank' });
    const targetWsUrl = `ws://localhost:9222/devtools/page/${targetId}`;
    const pageWs = new WebSocket(targetWsUrl);
    const pageCallbacks = new Map();
    let pageMsgId = 1;

    pageWs.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id && pageCallbacks.has(msg.id)) {
        pageCallbacks.get(msg.id)(msg);
        pageCallbacks.delete(msg.id);
      }
    };

    await new Promise((resolve) => {
      pageWs.onopen = resolve;
    });

    function sendPage(method, params = {}) {
      return new Promise((resolve, reject) => {
        const id = pageMsgId++;
        pageCallbacks.set(id, (res) => {
          if (res.error) reject(new Error(res.error.message));
          else resolve(res.result);
        });
        pageWs.send(JSON.stringify({ id, method, params }));
      });
    }

    await sendPage('Page.enable');
    await sendPage('Runtime.enable');

    async function setViewport(width, height, isMobile = false) {
      await sendPage('Emulation.setDeviceMetricsOverride', {
        width,
        height,
        deviceScaleFactor: 1,
        mobile: isMobile,
      });
      await sendPage('Emulation.setTouchEmulationEnabled', {
        enabled: isMobile,
        maxTouchPoints: isMobile ? 5 : 1,
      });
    }

    async function evalJS(expr) {
      const res = await sendPage('Runtime.evaluate', {
        expression: expr,
        returnByValue: true,
      });
      return res.result?.value;
    }

    async function takeScreenshot(filename) {
      const { data } = await sendPage('Page.captureScreenshot', {
        format: 'png',
        fromSurface: true,
      });
      const buffer = Buffer.from(data, 'base64');
      await writeFile(join(SCREENSHOT_DIR, filename), buffer);
      console.log(`[Captured] ${filename} (${buffer.length} bytes)`);
    }

    // --- 1. Desktop Explore Mode ---
    console.log('[3] Testing Desktop Explore Mode (1440x900)...');
    await setViewport(1440, 900, false);
    await sendPage('Page.navigate', { url: `${BASE_URL}/explore` });
    await sleep(3000);

    const canvasInfo = await evalJS(`(() => {
      const c = document.querySelector('canvas');
      const headerText = document.querySelector('header')?.innerText || '';
      return {
        hasCanvas: !!c,
        width: c?.clientWidth || 0,
        height: c?.clientHeight || 0,
        headerText
      };
    })()`);
    console.log('[Desktop Spawn Telemetry]', JSON.stringify(canvasInfo));

    await takeScreenshot('01-desktop-explore-spawn.png');

    // --- 2. Simulate Real WASD Movement (Walk forward + slight right toward East colonnade) ---
    console.log('[4] Simulating real KeyW + KeyD movement via CDP...');
    await sendPage('Input.dispatchKeyEvent', {
      type: 'keyDown',
      code: 'KeyW',
      key: 'w',
      windowsVirtualKeyCode: 87,
    });
    await sleep(1200);
    await sendPage('Input.dispatchKeyEvent', {
      type: 'keyDown',
      code: 'KeyD',
      key: 'd',
      windowsVirtualKeyCode: 68,
    });
    await sleep(600);
    await sendPage('Input.dispatchKeyEvent', {
      type: 'keyUp',
      code: 'KeyW',
      key: 'w',
      windowsVirtualKeyCode: 87,
    });
    await sendPage('Input.dispatchKeyEvent', {
      type: 'keyUp',
      code: 'KeyD',
      key: 'd',
      windowsVirtualKeyCode: 68,
    });
    await sleep(300);

    const afterWalkTelemetry = await evalJS(
      `document.querySelector('header')?.innerText || ''`
    );
    console.log('[After Walk Telemetry]', JSON.stringify(afterWalkTelemetry));
    await takeScreenshot('02-desktop-explore-after-walk.png');

    // --- 3. Simulate Mouse Drag Camera Orbit ---
    console.log('[5] Simulating mouse drag camera orbit...');
    await sendPage('Input.dispatchMouseEvent', {
      type: 'mousePressed',
      x: 720,
      y: 450,
      button: 'left',
      clickCount: 1,
    });
    for (let step = 1; step <= 10; step++) {
      await sendPage('Input.dispatchMouseEvent', {
        type: 'mouseMoved',
        x: 720 + step * 28,
        y: 450 - step * 6,
        button: 'left',
      });
      await sleep(30);
    }
    await sendPage('Input.dispatchMouseEvent', {
      type: 'mouseReleased',
      x: 1000,
      y: 390,
      button: 'left',
      clickCount: 1,
    });
    await sleep(400);
    await takeScreenshot('03-desktop-explore-camera-orbit.png');

    // --- 4. Test Returning to Professional Mode ---
    console.log('[6] Clicking VIEW PORTFOLIO (2D) to return to Professional Mode...');
    await evalJS(`document.querySelector('a[href="/"]')?.click()`);
    await sleep(2000);
    const profUrl = await evalJS(`window.location.pathname`);
    const profHasCanvas = await evalJS(`!!document.querySelector('canvas')`);
    console.log('[Returned to Professional Mode]', { pathname: profUrl, hasCanvas: profHasCanvas });
    await takeScreenshot('04-desktop-return-to-professional.png');

    // --- 5. Mobile Viewport Explore Mode (390x844 with touch emulation) ---
    console.log('[7] Testing Mobile Explore Mode (390x844 with Touch Controls)...');
    await setViewport(390, 844, true);
    await sendPage('Page.navigate', { url: `${BASE_URL}/explore` });
    await sleep(3000);

    const mobileInfo = await evalJS(`(() => {
      const stick = document.querySelector('[aria-label="Virtual movement thumbstick"]');
      const lookPad = document.querySelector('[aria-label="Touch camera look pad"]');
      return { hasStick: !!stick, hasLookPad: !!lookPad };
    })()`);
    console.log('[Mobile Explore Telemetry]', JSON.stringify(mobileInfo));
    await takeScreenshot('05-mobile-explore-touch-controls.png');

    pageWs.close();
    ws.close();
  } catch (err) {
    console.error('Error during Phase 2 capture:', err);
    process.exitCode = 1;
  } finally {
    edgeProcess.kill();
  }
}

run();
