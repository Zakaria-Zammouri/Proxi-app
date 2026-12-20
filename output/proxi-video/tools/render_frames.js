/* Render all 1350 frames (30 fps, 45.000 s) of the Proxi promo from build/index.html
 * using the deterministic window.renderAt(t). Output: build/frames/f_00000.jpg ... f_01349.jpg
 * Usage: node render_frames.js [startFrame] [endFrameExclusive]
 */
const { chromium } = require('playwright-core');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const FRAMES = path.join(ROOT, 'build', 'frames');
const FPS = 30, TOTAL = 1350;
const start = process.argv[2] ? Number(process.argv[2]) : 0;
const end = process.argv[3] ? Math.min(TOTAL, Number(process.argv[3])) : TOTAL;
if (!fs.existsSync(FRAMES)) fs.mkdirSync(FRAMES, { recursive: true });

(async () => {
  const t0 = Date.now();
  const browser = await chromium.launch({
    executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    headless: true,
    args: ['--force-device-scale-factor=1', '--hide-scrollbars', '--disable-lcd-text', '--font-render-hinting=none'],
  });
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  const errs = [];
  page.on('pageerror', (e) => { errs.push(String(e)); });
  page.on('console', (m) => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
  await page.goto('file:///' + path.join(ROOT, 'build', 'index.html').replace(/\\/g, '/'));
  await page.waitForFunction('window.__ready === true || window.__error', { timeout: 30000 });
  const err = await page.evaluate('window.__error || null');
  if (err) { console.error('INIT ERROR', err); process.exit(1); }

  for (let i = start; i < end; i++) {
    const t = i / FPS;
    await page.evaluate((tt) => window.renderAt(tt), t);
    const buf = await page.screenshot({ type: 'jpeg', quality: 95, animations: 'allow', caret: 'initial' });
    fs.writeFileSync(path.join(FRAMES, 'f_' + String(i).padStart(5, '0') + '.jpg'), buf);
    if ((i + 1) % 90 === 0 || i === end - 1) {
      const el = ((Date.now() - t0) / 1000).toFixed(1);
      console.log(`frame ${i + 1}/${end}  t=${t.toFixed(3)}s  elapsed=${el}s`);
    }
  }
  if (errs.length) console.log('ERRORS', errs.slice(0, 10));
  await browser.close();
  console.log('DONE frames ' + start + '..' + (end - 1) + ' in ' + ((Date.now() - t0) / 1000).toFixed(1) + 's');
})().catch((e) => { console.error(e); process.exit(1); });
