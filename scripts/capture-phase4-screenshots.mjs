// ==============================================================================
// THE REALM — Phase 4: End-to-End Discovery, Input-Lock & Portal Verification
// Validates real WASD exploration, discovery artifacts, overlay interactions,
// strict input locking while reading, portal transitions, mobile UI & 0 errors.
// ==============================================================================

import { spawn } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const PORT = process.env.PORT || '3008';
const BASE_URL = `http://localhost:${PORT}`;
const USER_DATA_DIR = join(process.env.TEMP || 'C:\\Temp', 'edge-cdp-phase4-' + Date.now());
const SCREENSHOT_DIR = 'f:\\PROJECTS\\Cinematic Portfolio\\screenshots\\phase4-discovery';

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

  const consoleErrors = [];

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
      } else if (msg.method === 'Runtime.consoleAPICalled') {
        if (msg.params?.type === 'error') {
          consoleErrors.push(
            msg.params.args?.map((a) => a.value || a.description).join(' ') || 'Console error'
          );
        }
      } else if (msg.method === 'Runtime.exceptionThrown') {
        consoleErrors.push(msg.params?.exceptionDetails?.text || 'Uncaught exception');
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

    async function getPos() {
      const txt = await evalJS(`document.querySelector('header')?.textContent || ''`);
      const m = txt.match(/POS \((-?\d+\.\d+), (-?\d+\.\d+)\)/);
      return m ? { x: parseFloat(m[1]), z: parseFloat(m[2]) } : null;
    }

    async function walkToward(targetX, targetZ, tolerance = 1.6, maxSteps = 25) {
      for (let i = 0; i < maxSteps; i++) {
        const pos = await getPos();
        if (!pos) {
          await sleep(250);
          continue;
        }
        const dx = targetX - pos.x;
        const dz = targetZ - pos.z;
        const dist = Math.hypot(dx, dz);
        if (dist <= tolerance) return pos;

        // Drive axis with larger delta using real keyboard presses (camera faces -Z)
        if (Math.abs(dz) > Math.abs(dx)) {
          if (dz < 0) await pressKey('KeyW', 'w', 87, Math.min(450, Math.max(140, Math.abs(dz) * 140)));
          else await pressKey('KeyS', 's', 83, Math.min(450, Math.max(140, Math.abs(dz) * 140)));
        } else {
          if (dx > 0) await pressKey('KeyD', 'd', 68, Math.min(450, Math.max(140, Math.abs(dx) * 140)));
          else await pressKey('KeyA', 'a', 65, Math.min(450, Math.max(140, Math.abs(dx) * 140)));
        }
        await sleep(60);
      }
      return await getPos();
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

    // --- 1. Desktop Explore Mode Entry ---
    console.log('[3] Entering Explore Mode at', `${BASE_URL}/explore`);
    await setViewport(1440, 900, false);
    await sendPage('Page.navigate', { url: `${BASE_URL}/explore` });
    await sleep(3200);

    // Walk from (0, 18.5) toward Vision Stele at (-4.2, 12.2)
    console.log('[4] Walking toward Vision Stele (-4.2, 12.2)...');
    await walkToward(-3.1, 13.0, 1.4, 20);
    await sleep(350);

    const visionPrompt = await evalJS(`(() => ({
      pos: document.querySelector('header')?.textContent,
      prompt: document.querySelector('[role="region"] button')?.innerText || null
    }))()`);
    console.log('[Vision Stele Proximity]', JSON.stringify(visionPrompt));
    if (!visionPrompt.prompt?.includes("ARCHITECT'S AMBITION")) {
      throw new Error('Expected proximity prompt for Vision Stele');
    }
    await takeScreenshot('01-courtyard-vision-stele-prompt.png');

    // --- 2. Open Vision Discovery & Test Strict Input Lock ---
    console.log('[5] Pressing KeyE to open DiscoveryOverlay & testing input locking...');
    await pressKey('KeyE', 'e', 69, 80);
    await sleep(350);

    // Click "Read Deeper Context" button
    await evalJS(`(() => {
      const btns = Array.from(document.querySelectorAll('[role="dialog"] button'));
      const moreBtn = btns.find(b => b.innerText.includes('Deeper Context'));
      moreBtn?.click();
    })()`);
    await sleep(250);

    const posBeforeLockTest = await getPos();
    // Attempt to walk while DiscoveryOverlay is open — character MUST NOT MOVE
    await pressKey('KeyW', 'w', 87, 600);
    await sleep(150);
    const posAfterLockTest = await getPos();
    const dialogTitle = await evalJS(`document.querySelector('#discovery-dialog-title')?.innerText`);
    console.log('[Vision Dialog Open]', {
      dialogTitle,
      posBeforeLockTest,
      posAfterLockTest,
    });

    if (
      !posBeforeLockTest ||
      !posAfterLockTest ||
      posBeforeLockTest.x !== posAfterLockTest.x ||
      posBeforeLockTest.z !== posAfterLockTest.z
    ) {
      throw new Error('Input lock failed: position changed while DiscoveryOverlay was open!');
    }
    await takeScreenshot('02-discovery-vision-overlay.png');

    // --- 3. Close with Escape, Resume Movement, Visit Origin Lectern ---
    console.log('[6] Pressing Escape to close discovery, resuming movement toward Origin Plinth (4.6, 4.5)...');
    await pressKey('Escape', 'Escape', 27, 80);
    await sleep(300);

    const dialogAfterEsc = await evalJS(`!!document.querySelector('[role="dialog"]')`);
    if (dialogAfterEsc) throw new Error('Escape did not close DiscoveryOverlay');

    await walkToward(3.6, 5.2, 1.4, 24);
    await sleep(350);

    const originPrompt = await evalJS(`({
      pos: document.querySelector('header')?.textContent,
      prompt: document.querySelector('[role="region"] button')?.innerText || null
    })`);
    console.log('[Origin Plinth Proximity]', JSON.stringify(originPrompt));
    if (!originPrompt.prompt?.includes('BEGINNING OF THE JOURNEY')) {
      throw new Error('Expected proximity prompt for Origin Plinth');
    }
    await pressKey('KeyE', 'e', 69, 80);
    await sleep(350);
    await takeScreenshot('03-discovery-origin-plinth.png');

    // Close Origin dialog
    await pressKey('Escape', 'Escape', 27, 80);
    await sleep(250);

    // --- 4. Walk to Courtyard Portal & Transition to Obsidian Sanctum ---
    console.log('[7] Navigating around Obelisk to Portal (0, -19.5) and entering Obsidian Sanctum...');
    await walkToward(4.2, -16.5, 1.8, 30);
    await walkToward(0, -17.6, 1.5, 18);
    await sleep(350);

    await pressKey('KeyE', 'e', 69, 80);
    await sleep(1600);

    const sanctumHeader = await evalJS(`document.querySelector('header')?.innerText`);
    console.log('[Entered Obsidian Sanctum]', JSON.stringify(sanctumHeader));
    if (!sanctumHeader?.includes('OBSIDIAN SANCTUM')) {
      throw new Error('Expected transition to Obsidian Sanctum');
    }

    // --- 5. Discover First Spark in West Sanctum Alcove (-5.2, -1.5) ---
    console.log('[8] Exploring West Sanctum Alcove for First Spark Prism (-5.2, -1.5)...');
    await walkToward(-4.5, -1.5, 1.4, 24);
    await sleep(350);

    const sparkPrompt = await evalJS(`({
      pos: document.querySelector('header')?.textContent,
      prompt: document.querySelector('[role="region"] button')?.innerText || null
    })`);
    console.log('[First Spark Proximity]', JSON.stringify(sparkPrompt));
    if (!sparkPrompt.prompt?.includes('WHERE IT BEGAN')) {
      throw new Error('Expected proximity prompt for First Spark Prism');
    }
    await pressKey('KeyE', 'e', 69, 80);
    await sleep(350);
    await takeScreenshot('04-sanctum-first-spark-overlay.png');
    await pressKey('Escape', 'Escape', 27, 80);
    await sleep(250);

    // --- 6. Walk to North Horizon Crest (0, -11.5) ---
    console.log('[9] Exploring North Horizon Crest (0, -11.5)...');
    await walkToward(-4.5, -10.2, 1.5, 22);
    await walkToward(0, -9.8, 1.5, 18);
    await sleep(350);

    const horizonPrompt = await evalJS(`({
      pos: document.querySelector('header')?.textContent,
      prompt: document.querySelector('[role="region"] button')?.innerText || null
    })`);
    console.log('[Horizon Crest Proximity]', JSON.stringify(horizonPrompt));
    if (!horizonPrompt.prompt?.includes('WHAT LIES AHEAD')) {
      throw new Error('Expected proximity prompt for North Horizon Crest');
    }
    await takeScreenshot('05-sanctum-horizon-crest-prompt.png');

    // Return via South Portal (route cleanly east around the Astrolabe Plinth)
    console.log('[10] Walking back to South Return Portal and returning to Courtyard...');
    await walkToward(3.5, -9.5, 1.4, 20);
    await walkToward(3.5, 11.5, 1.6, 30);
    await walkToward(0, 11.5, 1.5, 18);
    await sleep(350);

    await pressKey('KeyE', 'e', 69, 80);
    await sleep(1600);
    const backCourtyard = await evalJS(`document.querySelector('header')?.innerText`);
    console.log('[Returned to Courtyard]', JSON.stringify(backCourtyard));
    if (!backCourtyard?.includes('GATE COURTYARD')) {
      throw new Error('Expected return transition to Gate Courtyard');
    }

    // --- 7. Mobile Touch Viewport Check with Discovery Overlay ---
    console.log('[11] Verifying Mobile Viewport (390x844) Discovery Touch Flow...');
    await setViewport(390, 844, true);
    await sendPage('Page.navigate', { url: `${BASE_URL}/explore` });
    await sleep(3400);

    await walkToward(-3.1, 13.0, 1.5, 22);
    await sleep(350);
    await evalJS(`document.querySelector('[role="region"] button')?.click()`);
    await sleep(400);
    await takeScreenshot('06-mobile-discovery-overlay.png');

    console.log('[Console Errors Count]', consoleErrors.length);
    if (consoleErrors.length > 0) {
      console.error('Console errors captured:', consoleErrors);
      process.exitCode = 1;
    }

    pageWs.close();
    ws.close();
  } catch (err) {
    console.error('Error during Phase 4 browser verification:', err);
    process.exitCode = 1;
  } finally {
    edgeProcess.kill();
  }
}

run();
