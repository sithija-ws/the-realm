// ==============================================================================
// THE REALM — Phase 3: Live Portal Transition & Multi-World Browser Verification
// Tests expanded courtyard navigation, portal proximity prompt, KeyE activation,
// Obsidian Sanctum arrival, post-transition walking, and return portal travel.
// ==============================================================================

import { spawn } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const PORT = process.env.PORT || '3006';
const BASE_URL = `http://localhost:${PORT}`;
const USER_DATA_DIR = join(process.env.TEMP || 'C:\\Temp', 'edge-cdp-phase3-' + Date.now());
const SCREENSHOT_DIR = 'f:\\PROJECTS\\Cinematic Portfolio\\screenshots\\phase3-world-engine';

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

    async function pressKey(code, key, vk, durationMs) {
      await sendPage('Input.dispatchKeyEvent', {
        type: 'keyDown',
        code,
        key,
        windowsVirtualKeyCode: vk,
      });
      await sleep(durationMs);
      await sendPage('Input.dispatchKeyEvent', {
        type: 'keyUp',
        code,
        key,
        windowsVirtualKeyCode: vk,
      });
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

    // --- 1. Desktop Explore Mode: Gate Courtyard Arrival ---
    console.log('[3] Loading Gate Courtyard at', `${BASE_URL}/explore`);
    await setViewport(1440, 900, false);
    await sendPage('Page.navigate', { url: `${BASE_URL}/explore` });
    await sleep(3200);

    const arrivalTelemetry = await evalJS(`document.querySelector('header')?.innerText || ''`);
    console.log('[Courtyard Arrival]', JSON.stringify(arrivalTelemetry));
    await takeScreenshot('01-courtyard-expanded-arrival.png');

    // --- 2. Navigate around Forge Obelisk up to the North Portal Terrace ---
    // Start is (0, 18.5). Obelisk plinth sits at (0, -2, width 5, depth 5).
    // Sprint right around the plinth, then north to z ~ -16.5, then center to x ~ 0!
    console.log('[4] Sprinting North around Forge Obelisk toward Portal...');
    await sendPage('Input.dispatchKeyEvent', { type: 'keyDown', code: 'ShiftLeft', key: 'Shift', windowsVirtualKeyCode: 16 });
    await pressKey('KeyD', 'd', 68, 700); // Move right clear of plinth (x ~ +4.2)
    await pressKey('KeyW', 'w', 87, 5000); // Sprint north to z ~ -17
    await pressKey('KeyA', 'a', 65, 700); // Center back toward portal threshold (x ~ 0)
    await sendPage('Input.dispatchKeyEvent', { type: 'keyUp', code: 'ShiftLeft', key: 'Shift', windowsVirtualKeyCode: 16 });
    await sleep(400);

    const nearPortalState = await evalJS(`(() => {
      const header = document.querySelector('header')?.innerText || '';
      const promptBtn = document.querySelector('[role="region"] button')?.innerText || null;
      return { header, promptBtn };
    })()`);
    console.log('[Near Courtyard Portal]', JSON.stringify(nearPortalState));
    await takeScreenshot('02-courtyard-portal-proximity.png');

    // --- 3. Activate Portal with E key & verify Obsidian Sanctum transition ---
    console.log('[5] Pressing KeyE to enter Obsidian Sanctum...');
    await pressKey('KeyE', 'e', 69, 80);
    await sleep(1600);

    const sanctumArrival = await evalJS(`document.querySelector('header')?.innerText || ''`);
    console.log('[Sanctum Arrival]', JSON.stringify(sanctumArrival));
    await takeScreenshot('03-sanctum-destination-arrival.png');

    // --- 4. Test walking inside Sanctum, then move back to Return Portal ---
    console.log('[6] Testing post-transition walking in Sanctum & approaching Return Portal...');
    await pressKey('KeyW', 'w', 87, 900); // Walk toward Astrolabe
    await sleep(250);
    const walkedSanctum = await evalJS(`document.querySelector('header')?.innerText || ''`);
    console.log('[Sanctum Walked]', JSON.stringify(walkedSanctum));

    // Walk backward (KeyS) to Return Portal at (0, 12.5)
    await pressKey('KeyS', 's', 83, 1800);
    await sleep(400);

    const nearReturnPortal = await evalJS(`(() => {
      const header = document.querySelector('header')?.innerText || '';
      const promptBtn = document.querySelector('[role="region"] button')?.innerText || null;
      return { header, promptBtn };
    })()`);
    console.log('[Near Return Portal]', JSON.stringify(nearReturnPortal));
    await takeScreenshot('04-sanctum-return-portal-proximity.png');

    // --- 5. Activate Return Portal with E key ---
    console.log('[7] Pressing KeyE to return to Gate Courtyard...');
    await pressKey('KeyE', 'e', 69, 80);
    await sleep(1600);

    const returnedCourtyard = await evalJS(`document.querySelector('header')?.innerText || ''`);
    console.log('[Returned to Courtyard]', JSON.stringify(returnedCourtyard));
    await takeScreenshot('05-courtyard-returned-from-sanctum.png');

    // --- 6. Mobile Viewport Check ---
    console.log('[8] Capturing Mobile Viewport (390x844)...');
    await setViewport(390, 844, true);
    await sendPage('Page.navigate', { url: `${BASE_URL}/explore` });
    await sleep(3000);
    await takeScreenshot('06-mobile-courtyard-touch.png');

    pageWs.close();
    ws.close();
  } catch (err) {
    console.error('Error during Phase 3 capture:', err);
    process.exitCode = 1;
  } finally {
    edgeProcess.kill();
  }
}

run();
