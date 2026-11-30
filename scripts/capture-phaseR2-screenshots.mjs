// ==============================================================================
// THE SIGNAL — Phase R2 Visual Verification & Screenshot Capture
// Uses Edge CDP over WebSocket to capture pixel-perfect desktop and mobile evidence.
// ==============================================================================

import { spawn } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE_URL = 'http://localhost:3000';
const USER_DATA_DIR = join(process.env.TEMP || 'C:\\Temp', 'edge-cdp-phaseR2-' + Date.now());
const SCREENSHOT_DIR = 'f:\\PROJECTS\\Cinematic Portfolio\\screenshots\\phaseR2-signal';

async function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function run() {
  await mkdir(SCREENSHOT_DIR, { recursive: true });

  console.log('[1] Spawning Edge on port 9222...');
  const edgeProcess = spawn(
    EDGE_PATH,
    [
      '--remote-debugging-port=9222',
      `--user-data-dir=${USER_DATA_DIR}`,
      '--headless=new',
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

    function sendPageCommand(method, params = {}) {
      return new Promise((resolve, reject) => {
        const id = pageMsgId++;
        pageCallbacks.set(id, (res) => {
          if (res.error) reject(new Error(res.error.message));
          else resolve(res.result);
        });
        pageWs.send(JSON.stringify({ id, method, params }));
      });
    }

    await sendPageCommand('Page.enable');
    await sendPageCommand('DOM.enable');
    await sendPageCommand('Runtime.enable');

    console.log('[3] Setting Desktop Viewport 1440x900...');
    await sendPageCommand('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });

    console.log('[4] Navigating to', BASE_URL);
    await sendPageCommand('Page.navigate', { url: BASE_URL });
    await sleep(2500);

    // Screenshot 1: Desktop Hero & Telemetry
    console.log('[5] Capturing 01-desktop-hero-telemetry.png');
    const shot1 = await sendPageCommand('Page.captureScreenshot', { format: 'png' });
    await writeFile(join(SCREENSHOT_DIR, '01-desktop-hero-telemetry.png'), Buffer.from(shot1.data, 'base64'));

    // Screenshot 2: Scroll to Zone B Project Ledger
    console.log('[6] Scrolling to Ledger and capturing 02-desktop-project-ledger.png');
    await sendPageCommand('Runtime.evaluate', {
      expression: 'document.getElementById("ledger").scrollIntoView({ behavior: "instant" })',
    });
    await sleep(1000);
    const shot2 = await sendPageCommand('Page.captureScreenshot', { format: 'png' });
    await writeFile(join(SCREENSHOT_DIR, '02-desktop-project-ledger.png'), Buffer.from(shot2.data, 'base64'));

    // Screenshot 3: Zone C Flagship with Layer Inspector
    console.log('[7] Scrolling to Flagships and clicking layer inspector...');
    await sendPageCommand('Runtime.evaluate', {
      expression: 'document.getElementById("projects").scrollIntoView({ behavior: "instant" })',
    });
    await sleep(1000);
    // Click Tier 02 layer button on the first flagship
    await sendPageCommand('Runtime.evaluate', {
      expression: `
        const btns = Array.from(document.querySelectorAll('button')).filter(b => b.textContent.includes('Tier 02'));
        if (btns[0]) btns[0].click();
      `,
    });
    await sleep(800);
    const shot3 = await sendPageCommand('Page.captureScreenshot', { format: 'png' });
    await writeFile(join(SCREENSHOT_DIR, '03-desktop-flagship-interactive-layers.png'), Buffer.from(shot3.data, 'base64'));

    // Screenshot 4: Zone D Focused Builds
    console.log('[8] Scrolling to Focused Builds...');
    await sendPageCommand('Runtime.evaluate', {
      expression: 'document.getElementById("focused-builds").scrollIntoView({ behavior: "instant" })',
    });
    await sleep(1000);
    const shot4 = await sendPageCommand('Page.captureScreenshot', { format: 'png' });
    await writeFile(join(SCREENSHOT_DIR, '04-desktop-focused-builds.png'), Buffer.from(shot4.data, 'base64'));

    // Screenshot 5: Zone E Capabilities Matrix with Skill Inspector
    console.log('[9] Scrolling to Capabilities and opening skill inspector...');
    await sendPageCommand('Runtime.evaluate', {
      expression: 'document.getElementById("capabilities").scrollIntoView({ behavior: "instant" })',
    });
    await sleep(800);
    await sendPageCommand('Runtime.evaluate', {
      expression: `
        const btns = Array.from(document.querySelectorAll('button')).filter(b => b.textContent.includes('Next.js & React'));
        if (btns[0]) btns[0].click();
      `,
    });
    await sleep(800);
    const shot5 = await sendPageCommand('Page.captureScreenshot', { format: 'png' });
    await writeFile(join(SCREENSHOT_DIR, '05-desktop-capability-matrix.png'), Buffer.from(shot5.data, 'base64'));

    // Screenshot 6: Zone G Decisions & Zone H Contact
    console.log('[10] Scrolling to Contact Coordinates & Intent Pills...');
    await sendPageCommand('Runtime.evaluate', {
      expression: 'document.getElementById("contact").scrollIntoView({ behavior: "instant" })',
    });
    await sleep(800);
    const shot6 = await sendPageCommand('Page.captureScreenshot', { format: 'png' });
    await writeFile(join(SCREENSHOT_DIR, '06-desktop-decisions-and-contact.png'), Buffer.from(shot6.data, 'base64'));

    // Mobile Viewport (390 x 844)
    console.log('[11] Overriding viewport to Mobile 390x844...');
    await sendPageCommand('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true,
    });
    await sendPageCommand('Runtime.evaluate', {
      expression: 'window.scrollTo(0, 0)',
    });
    await sleep(1000);

    // Screenshot 7: Mobile Hero
    console.log('[12] Capturing 07-mobile-signal-hero.png');
    const shot7 = await sendPageCommand('Page.captureScreenshot', { format: 'png' });
    await writeFile(join(SCREENSHOT_DIR, '07-mobile-signal-hero.png'), Buffer.from(shot7.data, 'base64'));

    // Screenshot 8: Mobile Drawer Open
    console.log('[13] Opening mobile navigation drawer...');
    await sendPageCommand('Runtime.evaluate', {
      expression: `
        const btn = document.querySelector('button[aria-label="Toggle Mobile Navigation Menu"]');
        if (btn) btn.click();
      `,
    });
    await sleep(800);
    const shot8 = await sendPageCommand('Page.captureScreenshot', { format: 'png' });
    await writeFile(join(SCREENSHOT_DIR, '08-mobile-navigation-drawer.png'), Buffer.from(shot8.data, 'base64'));

    console.log('[14] All 8 Phase R2 visual verification screenshots captured successfully!');
  } finally {
    edgeProcess.kill();
  }
}

run().catch((err) => {
  console.error('Error during Phase R2 visual capture:', err);
  process.exit(1);
});
