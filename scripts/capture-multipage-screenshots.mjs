// ==============================================================================
// THE SIGNAL — Multi-Page Visual Verification Script
// Captures pixel-perfect screenshots of all dedicated destinations via Edge CDP.
// ==============================================================================

import { spawn } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE_URL = 'http://localhost:3000';
const USER_DATA_DIR = join(process.env.TEMP || 'C:\\Temp', 'edge-cdp-multipage-' + Date.now());
const SCREENSHOT_DIR = 'f:\\PROJECTS\\Cinematic Portfolio\\screenshots\\multipage-signal';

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

    const capturePage = async (urlPath, filename, waitMs = 1500) => {
      console.log(`Navigating to ${BASE_URL}${urlPath}...`);
      await sendPageCommand('Page.navigate', { url: `${BASE_URL}${urlPath}` });
      await sleep(waitMs);
      const shot = await sendPageCommand('Page.captureScreenshot', { format: 'png' });
      await writeFile(join(SCREENSHOT_DIR, filename), Buffer.from(shot.data, 'base64'));
      console.log(`Saved ${filename}`);
    };

    // 1. Desktop Viewport (1440 x 900)
    console.log('[3] Setting Desktop Viewport 1440x900...');
    await sendPageCommand('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });

    await capturePage('/', '01-overview-desktop.png', 2500);
    await capturePage('/projects', '02-projects-directory-desktop.png', 1500);
    await capturePage('/projects/edvora-learning-platform', '03-case-study-desktop.png', 1500);
    await capturePage('/engineering', '04-engineering-desktop.png', 1500);
    await capturePage('/journey', '05-journey-desktop.png', 1500);
    await capturePage('/contact', '06-contact-desktop.png', 1500);
    await capturePage('/resume', '07-resume-desktop.png', 1500);

    // 2. Mobile Viewport (390 x 844)
    console.log('[4] Setting Mobile Viewport 390x844...');
    await sendPageCommand('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true,
    });

    await capturePage('/', '08-mobile-overview.png', 2000);
    await capturePage('/projects', '10-mobile-projects.png', 1500);
    await capturePage('/projects/edvora-learning-platform', '11-mobile-case-study.png', 1500);

    // Open Mobile Drawer on Mobile Overview
    console.log('[5] Opening mobile navigation drawer...');
    await sendPageCommand('Page.navigate', { url: `${BASE_URL}/` });
    await sleep(1500);
    await sendPageCommand('Runtime.evaluate', {
      expression: `
        const btn = document.querySelector('button[aria-label="Toggle Mobile Navigation Menu"]');
        if (btn) btn.click();
      `,
    });
    await sleep(800);
    const shotDrawer = await sendPageCommand('Page.captureScreenshot', { format: 'png' });
    await writeFile(join(SCREENSHOT_DIR, '09-mobile-drawer.png'), Buffer.from(shotDrawer.data, 'base64'));
    console.log('Saved 09-mobile-drawer.png');

    console.log('[6] All 11 multi-device visual verification screenshots captured successfully!');
  } finally {
    edgeProcess.kill();
  }
}

run().catch((err) => {
  console.error('Error during multi-page visual capture:', err);
  process.exit(1);
});
