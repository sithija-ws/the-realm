// ==============================================================================
// THE REALM — Phase 1 Acceptance Screenshot Automation
// Captures high-resolution desktop and mobile viewport screenshots via Microsoft Edge CDP.
// ==============================================================================

import { spawn } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const USER_DATA_DIR = join(process.env.TEMP || 'C:\\Temp', 'edge-cdp-phase1-' + Date.now());
const SCREENSHOT_DIR = 'f:\\PROJECTS\\Cinematic Portfolio\\screenshots\\phase1-acceptance';

async function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function capture() {
  await mkdir(SCREENSHOT_DIR, { recursive: true });

  console.log('[1] Spawning Edge with remote debugging on port 9222...');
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
    return;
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
    console.log('[3] Created page target:', targetId);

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

    async function setViewport(width, height, isMobile = false) {
      await sendPageCommand('Emulation.setDeviceMetricsOverride', {
        width,
        height,
        deviceScaleFactor: 1,
        mobile: isMobile,
      });
    }

    async function takeScreenshot(filename) {
      const { data } = await sendPageCommand('Page.captureScreenshot', {
        format: 'png',
        fromSurface: true,
      });
      const buffer = Buffer.from(data, 'base64');
      const outPath = join(SCREENSHOT_DIR, filename);
      await writeFile(outPath, buffer);
      console.log(`[Captured] ${filename} (${buffer.length} bytes)`);
    }

    // --- TEST 1: Desktop Viewport (1920x1080) ---
    console.log('[4] Navigating to http://localhost:3000 (Desktop)...');
    await setViewport(1920, 1080, false);
    await sendPageCommand('Page.navigate', { url: 'http://localhost:3000' });
    await sleep(2500);

    // 1. Desktop Hero & Telemetry
    await takeScreenshot('01-desktop-hero-telemetry.png');

    // 2. Desktop Origin / Foundations
    await sendPageCommand('Runtime.evaluate', {
      expression: "document.getElementById('origin')?.scrollIntoView({ behavior: 'instant' });",
    });
    await sleep(1000);
    await takeScreenshot('02-desktop-origin-foundations.png');

    // 3. Desktop Knowledge Realm / Competencies
    await sendPageCommand('Runtime.evaluate', {
      expression: "document.getElementById('knowledge')?.scrollIntoView({ behavior: 'instant' });",
    });
    await sleep(1000);
    await takeScreenshot('03-desktop-competency-matrix.png');

    // 4. Desktop Edvora Project & SVG Architecture Diagram
    await sendPageCommand('Runtime.evaluate', {
      expression: "document.getElementById('projects')?.scrollIntoView({ behavior: 'instant' });",
    });
    await sleep(1200);
    await takeScreenshot('04-desktop-edvora-case-study.png');

    // 5. Desktop Engineering Chamber / ADRs
    await sendPageCommand('Runtime.evaluate', {
      expression: "document.getElementById('chamber')?.scrollIntoView({ behavior: 'instant' });",
    });
    await sleep(1000);
    await takeScreenshot('05-desktop-adr-chamber.png');

    // 6. Desktop Resume & Contact Section
    await sendPageCommand('Runtime.evaluate', {
      expression: "document.getElementById('resume')?.scrollIntoView({ behavior: 'instant' });",
    });
    await sleep(1000);
    await takeScreenshot('06-desktop-resume-section.png');

    await sendPageCommand('Runtime.evaluate', {
      expression: "document.getElementById('portal')?.scrollIntoView({ behavior: 'instant' });",
    });
    await sleep(1000);
    await takeScreenshot('07-desktop-contact-form.png');

    // --- TEST 2: Dedicated Printable Resume Route ---
    console.log('[5] Navigating to http://localhost:3000/resume (Standalone ATS view)...');
    await sendPageCommand('Page.navigate', { url: 'http://localhost:3000/resume' });
    await sleep(1500);
    await takeScreenshot('08-dedicated-resume-page.png');

    // --- TEST 3: Mobile Viewport (390x844 - iPhone 12/13/14 / Redmi benchmark) ---
    console.log('[6] Navigating to http://localhost:3000 (Mobile 390x844)...');
    await setViewport(390, 844, true);
    await sendPageCommand('Page.navigate', { url: 'http://localhost:3000' });
    await sleep(2000);
    await takeScreenshot('09-mobile-hero-telemetry.png');

    // Mobile Menu Drawer Open
    await sendPageCommand('Runtime.evaluate', {
      expression: "document.querySelector('button[aria-label=\"Toggle Mobile Navigation Menu\"]')?.click();",
    });
    await sleep(800);
    await takeScreenshot('10-mobile-navigation-drawer.png');

    // Mobile Edvora Case Study
    await sendPageCommand('Runtime.evaluate', {
      expression: "document.getElementById('projects')?.scrollIntoView({ behavior: 'instant' });",
    });
    await sleep(1000);
    await takeScreenshot('11-mobile-edvora-case-study.png');

    console.log('[7] All 11 screenshots successfully captured in:', SCREENSHOT_DIR);

    pageWs.close();
    ws.close();
  } catch (err) {
    console.error('Error during capture:', err);
  } finally {
    edgeProcess.kill();
  }
}

capture();
