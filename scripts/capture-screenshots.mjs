import { spawn } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const USER_DATA_DIR = join(process.env.TEMP || 'C:\\Temp', 'edge-cdp-profile-' + Date.now());
const SCREENSHOT_DIR = 'f:\\PROJECTS\\Cinematic Portfolio\\screenshots\\phase3-acceptance';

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
    return;
  }

  // Connect via built-in WebSocket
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
    // 1. Create a new target/page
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
    await sendPageCommand('Runtime.enable');

    // Helper: set viewport
    async function setViewport(width, height, isMobile = false) {
      await sendPageCommand('Emulation.setDeviceMetricsOverride', {
        width,
        height,
        deviceScaleFactor: 1,
        mobile: isMobile,
      });
    }

    // Helper: take screenshot
    async function saveScreenshot(filename) {
      const { data } = await sendPageCommand('Page.captureScreenshot', { format: 'png' });
      const filePath = join(SCREENSHOT_DIR, filename);
      await writeFile(filePath, Buffer.from(data, 'base64'));
      console.log(`Saved screenshot: ${filename}`);
      return filePath;
    }

    // A. Desktop Initial View (1440x900)
    console.log('[4] Navigating to http://localhost:3000 at 1440x900...');
    await setViewport(1440, 900);
    await sendPageCommand('Page.navigate', { url: 'http://localhost:3000' });
    await sleep(2500);

    // Screenshot 1: Boot Sequence / Initial Entrance on Desktop
    await saveScreenshot('01-initial-entrance-boot-desktop.png');

    // Force 3D mode in localStorage and dismiss boot
    await sendPageCommand('Runtime.evaluate', {
      expression: `
        localStorage.setItem('the-realm-mode-pref', '3d');
        const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Bypass') || b.textContent.includes('INITIALIZE') || b.textContent.includes('Enter'));
        if (btn) btn.click();
      `,
    });
    await sleep(2500);

    // Screenshot 2: Initial Entrance Experience Desktop (monolith + identity text)
    await saveScreenshot('02-entrance-experience-desktop.png');

    // B. Scroll toward the portal (mid-scroll)
    console.log('[5] Scrolling toward the portal...');
    await sendPageCommand('Runtime.evaluate', {
      expression: `window.scrollTo({ top: 350, behavior: 'instant' });`,
    });
    await sleep(800);
    // Screenshot 3: Gate while scrolling toward the portal
    await saveScreenshot('03-gate-scrolling-approach.png');

    // C. Scroll to the end of Gate section (final camera position)
    console.log('[6] Scrolling to final camera position...');
    await sendPageCommand('Runtime.evaluate', {
      expression: `
        const el = document.getElementById('entrance');
        if (el) window.scrollTo({ top: el.offsetTop + el.offsetHeight * 0.9, behavior: 'instant' });
      `,
    });
    await sleep(800);
    // Screenshot 4: Gate at final camera position
    await saveScreenshot('04-gate-final-camera-position.png');

    // D. Switch to Semantic 2D Mode
    console.log('[7] Switching to 2D Mode...');
    await sendPageCommand('Runtime.evaluate', {
      expression: `
        window.scrollTo({ top: 0, behavior: 'instant' });
        const toggleBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('MODE:'));
        if (toggleBtn) toggleBtn.click();
      `,
    });
    await sleep(400);
    await sendPageCommand('Runtime.evaluate', {
      expression: `
        const optBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Semantic 2D Mode'));
        if (optBtn) optBtn.click();
      `,
    });
    await sleep(1000);
    // Screenshot 5: Semantic 2D mode
    await saveScreenshot('05-semantic-2d-mode.png');

    // E. Mobile Viewport (390x844)
    console.log('[8] Switching to mobile 390x844...');
    await setViewport(390, 844, true);
    // Switch back to 3D mode
    await sendPageCommand('Runtime.evaluate', {
      expression: `
        const toggleBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('MODE:') || b.textContent.includes('3D Spatial'));
        if (toggleBtn) toggleBtn.click();
      `,
    });
    await sleep(1200);
    // Screenshot 6: Mobile entrance at 390x844
    await saveScreenshot('06-mobile-entrance-390x844.png');

    // F. Open HUD navigation on mobile
    console.log('[9] Opening HUD mobile drawer...');
    await sendPageCommand('Runtime.evaluate', {
      expression: `
        const menuBtn = document.querySelector('button[aria-label*="navigation" i], button[aria-label*="menu" i]');
        if (menuBtn) menuBtn.click();
      `,
    });
    await sleep(800);
    // Screenshot 7: HUD navigation on mobile
    await saveScreenshot('07-hud-navigation-mobile.png');

    console.log('[10] All screenshots captured successfully!');
  } finally {
    edgeProcess.kill();
  }
}

capture().catch((err) => {
  console.error('Capture error:', err);
  process.exit(1);
});
