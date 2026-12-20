/*
 * Real screen capture of the live Proxi Stable Expo web app.
 * Output: 1080x2340 PNGs in output/proxi-video/screenshots/
 * The app code and data are never modified. Login uses the app's local demo flow.
 */
const { chromium } = require('playwright-core');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'screenshots');
const TMP = path.join(ROOT, 'tmp');
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(TMP, { recursive: true });
const B = 'http://localhost:8081';

async function snap(page, name, { wait = 900, dir = OUT } = {}) {
  await page.waitForTimeout(wait);
  const file = path.join(dir, name + '.png');
  await page.screenshot({ path: file, animations: 'disabled' });
  console.log('CAPTURED', name);
}

function vis(page, text) {
  return page.getByText(text, { exact: true }).locator('visible=true').last();
}

async function goWait(page, route, text) {
  for (let attempt = 1; attempt <= 3; attempt++) {
    await page.goto(B + route, { waitUntil: 'domcontentloaded', timeout: 60000 });
    if (!text) { await page.waitForTimeout(4500); return; }
    try {
      await page.getByText(text, { exact: false }).locator('visible=true').first().waitFor({ timeout: 35000 });
      return;
    } catch (e) {
      const body = (await page.locator('body').innerText()).replace(/\n+/g, ' | ').slice(0, 180);
      console.log('RETRY', route, 'text=', text, 'body=', body);
      await page.waitForTimeout(1500);
    }
  }
  throw new Error('Route not ready: ' + route);
}

(async () => {
  const browser = await chromium.launch({
    executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    headless: true,
  });
  const ctx = await browser.newContext({
    viewport: { width: 480, height: 1040 },
    deviceScaleFactor: 2.25,
    locale: 'fr-FR',
    colorScheme: 'light',
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push('PAGE_ERR ' + String(e).slice(0, 200)));
  page.on('console', m => { if (m.type() === 'error') errors.push('CONSOLE_ERR ' + m.text().slice(0, 200)); });
  page.on('dialog', async d => { console.log('DIALOG', d.message()); await d.accept(); });

  // ---------- Public welcome ----------
  await page.goto(B + '/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1800);
  await snap(page, 'welcome');

  // ---------- Client journey ----------
  await page.goto(B + '/login', { waitUntil: 'networkidle' });
  await page.waitForTimeout(900);
  await page.locator('input[placeholder="exemple@email.com"]').fill('demo.proxi@example.com');
  await page.locator('input[placeholder="Votre mot de passe"]').fill('DemoProxi2026');
  await vis(page, 'Se connecter').click();
  await page.waitForURL('**/client', { timeout: 30000 });
  await page.waitForTimeout(2500);

  await goWait(page, '/client', "plaisir aujourd'hui ?");
  await page.mouse.move(240, 620);
  await page.waitForTimeout(1400);
  await snap(page, 'client-home');

  await page.mouse.wheel(0, 700);
  await page.waitForTimeout(1000);
  await snap(page, 'client-home-scrolled');

  await goWait(page, '/client/explore', 'Trouvez ce dont vous avez besoin.');
  await page.waitForTimeout(1300);
  await snap(page, 'client-explore');

  await goWait(page, '/client/store/1', 'Notre sélection');
  await page.waitForTimeout(1300);
  await snap(page, 'client-store');
  await page.mouse.move(240, 650);
  await page.mouse.wheel(0, 780);
  await page.waitForTimeout(1000);
  await snap(page, 'client-store-products');

  await goWait(page, '/client/product/1', 'Détail du produit');
  await page.waitForTimeout(1300);
  await snap(page, 'client-product');

  await page.locator('[aria-label="Ajouter au panier"]:visible').last().click();
  await page.waitForTimeout(900);
  await snap(page, 'client-product-added');

  await page.locator('[aria-label="Ouvrir le panier"]:visible').first().click();
  await page.getByText('Mon panier').waitFor({ timeout: 25000 });
  await page.waitForTimeout(1300);
  await snap(page, 'client-cart');

  await page.locator('[aria-label="Passer au paiement"]:visible').last().click();
  await page.getByText('Adresse de livraison').waitFor({ timeout: 25000 });
  await page.waitForTimeout(1200);
  await snap(page, 'client-checkout');

  await page.locator('[aria-label="Confirmer la commande"]:visible').last().click();
  await page.getByText('Commande confirmée').waitFor({ timeout: 25000 });
  await page.waitForTimeout(1100);
  await snap(page, 'client-confirmation');

  await page.locator('[aria-label="Voir mes commandes"]:visible').last().click();
  await page.waitForTimeout(1800);
  await snap(page, 'client-orders');

  await goWait(page, '/client/tracking/PRX-2026-001', 'Suivi de commande');
  await page.waitForTimeout(1300);
  await snap(page, 'client-tracking');

  // ---------- Merchant space ----------
  await goWait(page, '/commercant', "Vue d'ensemble");
  await page.waitForTimeout(1600);
  await snap(page, 'merchant-dashboard');

  await goWait(page, '/commercant/orders', 'Liste des commandes');
  await page.waitForTimeout(1500);
  await snap(page, 'merchant-orders');

  await goWait(page, '/commercant/products', 'Mon catalogue');
  await page.waitForTimeout(1500);
  await snap(page, 'merchant-products');

  // ---------- Driver space (raw capture kept in tmp, sanitized before delivery) ----------
  await goWait(page, '/livreur', "Vue d'ensemble");
  await page.waitForTimeout(1600);
  await snap(page, 'driver-dashboard-raw', { dir: TMP });

  await goWait(page, '/livreur/livraisons/1', 'Détail de la commande');
  await page.waitForTimeout(1300);
  await snap(page, 'driver-detail-raw', { dir: TMP });

  // ---------- Login (role selector) ----------
  await goWait(page, '/login', 'Je me connecte en tant que');
  await snap(page, 'login');

  console.log('ERRORS', errors.length ? errors.slice(0, 10) : 'none');
  await browser.close();
})();
