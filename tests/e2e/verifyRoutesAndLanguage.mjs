import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const CHROME_BIN =
  '/ms-playwright/chromium_headless_shell-1247/chrome-headless-shell-linux64/chrome-headless-shell';
const BASE_URL = 'http://127.0.0.1:3000';
const CDP_PORT = 9223;

const ROUTES_TO_CHECK = [
  { path: '/', expectedEn: 'Discover the Universe Within.', expectedHi: 'अपने भीतर के ब्रह्मांड को जानें।' },
  { path: '/about', expectedEn: 'Calm, Confidential Vedic Astrology Built Only for Women', expectedHi: 'केवल महिलाओं के लिए शांत, गोपनीय और करुणामय वैदिक ज्योतिष' },
  { path: '/services', expectedEn: 'Complete Astrology Services for Women', expectedHi: 'महिलाओं के लिए संपूर्ण ज्योतिष सेवाएँ' },
  { path: '/love-compatibility', expectedEn: 'Love Compatibility & Honest Heart Clarity', expectedHi: 'प्रेम सामंजस्य, गुण मिलान और हृदय की सच्ची स्पष्टता' },
  { path: '/stories', expectedEn: 'Real Transformations From Women Across India & Worldwide', expectedHi: 'क्यों ४,८००+ महिलाएँ अनन्या शर्मा पर भरोसा करती हैं' },
  { path: '/privacy-faq', expectedEn: 'Our Privacy Promise & Answers for Women', expectedHi: 'आपकी गोपनीयता और मानसिक शांति हमारी पहली जिम्मेदारी है' },
  { path: '/booking', expectedEn: 'Book Your Personal Astrology Reading With Ananya', expectedHi: 'अनन्या शर्मा के साथ परामर्श बुक करें' },
  { path: '/contact', expectedEn: 'Request a Kundli Reading or Love Guidance Session', expectedHi: 'अनन्या शर्मा से ज्योतिष परामर्श हेतु संपर्क करें' },
  { path: '/universe', expectedEn: 'Vedic Brahmand & Cosmic Heritage', expectedHi: 'वैदिक ब्रह्मांड एवं आध्यात्मिक दर्शन' },
  { path: '/navagraha', expectedEn: 'Navagraha Mandala & Sacred Remedies', expectedHi: 'नवग्रह मंडल एवं वैदिक उपाय' },
  { path: '/rashis', expectedEn: 'The Twelve Rashis & Elemental Wisdom', expectedHi: 'द्वादश राशियाँ एवं पंचतत्व गुण' },
  { path: '/nakshatra', expectedEn: 'The 27 Nakshatras of Vedic Astrology', expectedHi: '२७ वैदिक नक्षत्र एवं देवता' },
  { path: '/sanatan', expectedEn: 'Vedic Astrology Specialties, Planetary Mantras & Remedies', expectedHi: 'वैदिक ज्योतिष, ग्रह मंत्र एवं सरल जीवन उपाय' },
  { path: '/panchang', expectedEn: 'Vedic Panchang & Daily Muhurta', expectedHi: 'दैनिक पंचांग एवं शुभ मुहूर्त' },
  { path: '/non-existent-cosmic-route', expectedEn: 'Beyond the Known Nakshatras', expectedHi: 'ज्ञात नक्षत्रों से परे' },
];

class CdpClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.nextId = 1;
    this.pending = new Map();
    this.events = [];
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
      } else if (msg.method) {
        this.events.push(msg);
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
      // wait for chrome startup
    }
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error('Timed out waiting for Chrome DevTools target');
}

async function run() {
  const userDataDir = fs.mkdtempSync('/tmp/divine-e2e-');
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
    await client.send('Log.enable');
    await client.send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });

    const consoleErrors = [];
    const runtimeExceptions = [];

    client.ws.addEventListener('message', (event) => {
      const msg = JSON.parse(String(event.data));
      if (msg.method === 'Runtime.exceptionThrown') {
        runtimeExceptions.push(msg.params?.exceptionDetails?.text || 'Unknown exception');
      }
      if (msg.method === 'Runtime.consoleAPICalled' && msg.params?.type === 'error') {
        const text = (msg.params.args || []).map((a) => a.value || a.description).join(' ');
        if (!text.includes('WebSocket')) {
          consoleErrors.push(text);
        }
      }
    });

    const results = [];

    for (const route of ROUTES_TO_CHECK) {
      await client.send('Page.navigate', { url: `${BASE_URL}${route.path}` });

      let enResult = { hasEn: false, h1: '', lang: '' };
      for (let attempt = 0; attempt < 30; attempt += 1) {
        await new Promise((r) => setTimeout(r, 200));
        const evalEn = await client.send('Runtime.evaluate', {
          expression: `(() => {
            const text = document.body?.innerText || '';
            const h1 = document.querySelector('h1')?.innerText || '';
            return { hasEn: text.includes(${JSON.stringify(route.expectedEn)}), h1, lang: document.documentElement.lang };
          })()`,
          returnByValue: true,
        });
        enResult = evalEn?.result?.value || { hasEn: false, h1: '', lang: '' };
        if (enResult.hasEn) {
          break;
        }
      }

      if (!enResult.hasEn) {
        throw new Error(
          `Route ${route.path} failed EN check. Found h1: "${enResult.h1}", consoleErrors: ${JSON.stringify(consoleErrors)}, runtimeExceptions: ${JSON.stringify(runtimeExceptions)}`
        );
      }

      // Click Hindi toggle button
      await client.send('Runtime.evaluate', {
        expression: `(() => {
          const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent?.trim() === 'हिन्दी');
          if (btn) btn.click();
        })()`,
      });
      await new Promise((r) => setTimeout(r, 250));

      const evalHi = await client.send('Runtime.evaluate', {
        expression: `(() => {
          const text = document.body.innerText;
          const stored = window.sessionStorage.getItem('divine-universe-language');
          return { hasHi: text.includes(${JSON.stringify(route.expectedHi)}), lang: document.documentElement.lang, stored };
        })()`,
        returnByValue: true,
      });

      const hiResult = evalHi.result.value;
      if (!hiResult.hasHi || hiResult.lang !== 'hi' || hiResult.stored !== 'hi') {
        throw new Error(`Route ${route.path} failed HI toggle check: ${JSON.stringify(hiResult)}`);
      }

      // Switch back to EN before next route
      await client.send('Runtime.evaluate', {
        expression: `(() => {
          const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent?.trim() === 'EN');
          if (btn) btn.click();
        })()`,
      });
      await new Promise((r) => setTimeout(r, 150));

      results.push({ path: route.path, en: 'PASS', hi: 'PASS' });
    }

    console.log(JSON.stringify({ routes: results, consoleErrors, runtimeExceptions }, null, 2));

    if (consoleErrors.length > 0 || runtimeExceptions.length > 0) {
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
