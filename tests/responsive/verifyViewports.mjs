import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const CHROME_BIN =
  '/ms-playwright/chromium_headless_shell-1247/chrome-headless-shell-linux64/chrome-headless-shell';
const BASE_URL = 'http://127.0.0.1:3000';
const CDP_PORT = 9224;
const SCREENSHOT_DIR = path.resolve('tests/responsive/screenshots');

const VIEWPORTS = [
  { name: 'desktop-1920', width: 1920, height: 1080, mobile: false },
  { name: 'laptop-1440', width: 1440, height: 900, mobile: false },
  { name: 'laptop-1366', width: 1366, height: 768, mobile: false },
  { name: 'tablet-1024', width: 1024, height: 768, mobile: false },
  { name: 'tablet-768', width: 768, height: 1024, mobile: false },
  { name: 'mobile-430', width: 430, height: 932, mobile: true },
  { name: 'mobile-390', width: 390, height: 844, mobile: true },
  { name: 'mobile-360', width: 360, height: 800, mobile: true },
  { name: 'mobile-320', width: 320, height: 568, mobile: true },
];

class CdpClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.nextId = 1;
    this.pending = new Map();
  }

  async connect() {
    await new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve, { once: true });
      this.ws.addEventListener('error', reject, { once: true });
    });
    this.ws.addEventListener('message', (event) => {
      const msg = JSON.parse(String(event.data));
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) {
          reject(new Error(msg.error.message));
        } else {
          resolve(msg.result);
        }
      }
    });
  }

  send(method, params = {}) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  close() {
    this.ws.close();
  }
}

async function waitForCdpTarget() {
  for (let i = 0; i < 40; i += 1) {
    try {
      const res = await fetch(`http://127.0.0.1:${CDP_PORT}/json/list`);
      const targets = await res.json();
      const page = targets.find((t) => t.type === 'page');
      if (page?.webSocketDebuggerUrl) {
        return page.webSocketDebuggerUrl;
      }
    } catch {
      // wait
    }
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error('Timed out waiting for Chrome DevTools target');
}

async function run() {
  const userDataDir = fs.mkdtempSync('/tmp/divine-resp-');
  const chrome = spawn(
    CHROME_BIN,
    [
      '--headless',
      '--no-sandbox',
      '--disable-gpu',
      `--remote-debugging-port=${CDP_PORT}`,
      `--user-data-dir=${userDataDir}`,
      'about:blank',
    ],
    { stdio: 'ignore' }
  );

  let client;
  try {
    const wsUrl = await waitForCdpTarget();
    client = new CdpClient(wsUrl);
    await client.connect();
    await client.send('Page.enable');
    await client.send('Runtime.enable');

    const report = [];

    for (const vp of VIEWPORTS) {
      await client.send('Emulation.setDeviceMetricsOverride', {
        width: vp.width,
        height: vp.height,
        deviceScaleFactor: 1,
        mobile: vp.mobile,
      });

      await client.send('Page.navigate', { url: `${BASE_URL}/` });
      for (let attempt = 0; attempt < 30; attempt += 1) {
        await new Promise((r) => setTimeout(r, 200));
        const ready = await client.send('Runtime.evaluate', {
          expression: `Boolean(document.querySelector('h1')?.innerText?.trim())`,
          returnByValue: true,
        });
        if (ready.result.value) {
          await new Promise((r) => setTimeout(r, 600));
          break;
        }
      }

      const metricsRes = await client.send('Runtime.evaluate', {
        expression: `(() => {
          const docEl = document.documentElement;
          const header = document.querySelector('header');
          const h1 = document.querySelector('h1');
          const navLinks = Array.from(document.querySelectorAll('header nav a')).filter(a => a.offsetParent !== null);
          const wrappedNavLinks = navLinks.filter(a => a.getClientRects().length > 1).length;
          const headerRect = header ? header.getBoundingClientRect() : null;
          const h1Rect = h1 ? h1.getBoundingClientRect() : null;
          const buttons = Array.from(document.querySelectorAll('main a, main button')).filter(el => el.offsetParent !== null);
          const minButtonHeight = buttons.reduce((min, el) => Math.min(min, el.getBoundingClientRect().height), 999);
          return {
            innerWidth: window.innerWidth,
            scrollWidth: docEl.scrollWidth,
            overflowX: docEl.scrollWidth > window.innerWidth,
            headerHeight: headerRect ? Math.round(headerRect.height) : 0,
            wrappedNavLinks,
            visibleDesktopNavCount: navLinks.length,
            h1Top: h1Rect ? Math.round(h1Rect.top) : 0,
            h1Right: h1Rect ? Math.round(h1Rect.right) : 0,
            h1Clipped: h1Rect ? h1Rect.right > window.innerWidth : false,
            minButtonHeight: Math.round(minButtonHeight),
          };
        })()`,
        returnByValue: true,
      });

      const metrics = metricsRes.result.value;

      // Test mobile menu drawer on < 1280px viewports
      let mobileMenuStatus = 'n/a (desktop nav)';
      if (vp.width < 1280) {
        await client.send('Runtime.evaluate', {
          expression: `(() => {
            const toggleBtn = document.querySelector('button[aria-controls="mobile-cosmic-navigation"]');
            if (toggleBtn) toggleBtn.click();
          })()`,
        });
        await new Promise((r) => setTimeout(r, 300));
        const drawerRes = await client.send('Runtime.evaluate', {
          expression: `(() => {
            const drawer = document.getElementById('mobile-cosmic-navigation');
            const items = drawer ? drawer.querySelectorAll('nav a').length : 0;
            const toggleBtn = document.querySelector('button[aria-controls="mobile-cosmic-navigation"]');
            if (toggleBtn) toggleBtn.click();
            return { opened: Boolean(drawer), itemCount: items };
          })()`,
          returnByValue: true,
        });
        mobileMenuStatus = drawerRes.result.value.opened && drawerRes.result.value.itemCount === 7
          ? 'PASS (7 primary links)'
          : `FAIL (${JSON.stringify(drawerRes.result.value)})`;
        await new Promise((r) => setTimeout(r, 250));
      }

      // Capture screenshots for 1440px desktop and 390px mobile
      if (vp.width === 1440 || vp.width === 390) {
        const shot = await client.send('Page.captureScreenshot', { format: 'png' });
        const fileName = vp.width === 1440 ? 'desktop_1440.png' : 'mobile_390.png';
        fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
        fs.writeFileSync(path.join(SCREENSHOT_DIR, fileName), Buffer.from(shot.data, 'base64'));
      }

      report.push({
        viewport: `${vp.width}x${vp.height}`,
        overflowX: metrics.overflowX,
        scrollWidth: metrics.scrollWidth,
        headerHeight: metrics.headerHeight,
        wrappedNavLinks: metrics.wrappedNavLinks,
        h1Clipped: metrics.h1Clipped,
        minButtonHeight: metrics.minButtonHeight,
        mobileMenu: mobileMenuStatus,
      });
    }

    console.log(JSON.stringify(report, null, 2));

    const failures = report.filter(
      (r) => r.overflowX || r.wrappedNavLinks > 0 || r.h1Clipped || r.mobileMenu.startsWith('FAIL')
    );
    if (failures.length > 0) {
      process.exitCode = 1;
    }
  } finally {
    client?.close();
    chrome.kill('SIGKILL');
    await new Promise((r) => setTimeout(r, 150));
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true });
    } catch {
      // ignore temp profile lock on exit
    }
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
