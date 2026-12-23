// node test/smoke_ui.js : Browser-Rauchtest (Node + Playwright, kein Python).
// Öffnet die wichtigsten Bildschirme auf Desktop- und Handybreite und startet je ein Spiel in 2D und 3D.
// Prüft: keine JavaScript-Fehler, kein horizontales Scrollen der Seite, Bildschirm nicht leer, Spiel läuft weiter.
// Playwright wird nicht als Abhängigkeit geführt: lokal `npm i -g playwright` (NODE_PATH setzen), in der CI wird es nachinstalliert.
const fs = require('fs');
const path = require('path');
let chromium;
try { ({ chromium } = require('playwright')); } catch (e) { console.log('SKIP smoke_ui: playwright nicht installiert'); process.exit(0); }
const FILE = 'file://' + path.join(__dirname, '..', 'dist', 'FCK.html');
const SCREENS = ['home', 'setup', 'settings', 'cards', 'careerMenu', 'proMenu', 'tourney', 'comp', 'duel', 'editor'];
const sw = ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];
let bad = 0;
const fail = (m) => { bad++; console.log('FAIL ' + m); };

async function page(browser, mobile) {
  const ctx = await browser.newContext(mobile ? { viewport: { width: 390, height: 780 }, hasTouch: true, isMobile: true } : { viewport: { width: 1280, height: 720 } });
  const pg = await ctx.newPage();
  const errs = [];
  pg.on('pageerror', (e) => errs.push(String(e)));
  await pg.route('**/*', (r) => (r.request().url().startsWith('http') ? r.abort() : r.continue()));
  await pg.addInitScript('window.FCK_R3D_PRESERVE = true;');
  await pg.goto(FILE);
  await pg.waitForFunction('window.FCK_READY === true', null, { timeout: 30000 });
  await pg.evaluate(() => { FCK.settings.welcomed = true; FCK.settings.intro3d = false; FCK.saveSettings(); });
  return { pg, errs };
}

(async () => {
  if (!fs.existsSync(FILE.replace('file://', ''))) { console.log('FAIL dist/FCK.html fehlt (erst node build.js)'); process.exit(1); }
  const launchOpts = { args: sw };
  if (fs.existsSync('/opt/pw-browsers/chromium') && !process.env.CI) launchOpts.executablePath = '/opt/pw-browsers/chromium';
  const browser = await chromium.launch(launchOpts);
  for (const mobile of [false, true]) {
    const tag = mobile ? 'Handy' : 'Desktop';
    const { pg, errs } = await page(browser, mobile);
    for (const s of SCREENS) {
      await pg.evaluate((s) => FCK.UI.show(s), s);
      await pg.waitForTimeout(250);
      const r = await pg.evaluate(() => ({ sw: document.documentElement.scrollWidth, w: document.documentElement.clientWidth, n: document.querySelectorAll('#screen *').length }));
      if (r.sw > r.w + 2) fail(tag + ' ' + s + ': horizontales Scrollen (' + r.sw + ' > ' + r.w + ')');
      if (r.n < 10) fail(tag + ' ' + s + ': Bildschirm fast leer');
    }
    for (const v3 of [false, true]) {
      await pg.evaluate((v3) => {
        FCK.settings.view3d = v3; FCK.saveSettings(); FCK.onSettings();
        const st = FCK.defaultSetup(); st.home = 'fcb'; st.away = 'mci'; FCK.setup = st; FCK.startMatch(FCK.buildMatchConfig(st));
        if (FCK.game.r) FCK.game.r.adapt = false;
      }, v3);
      await pg.waitForTimeout(v3 ? 2500 : 800);
      const t0 = await pg.evaluate(() => { for (let i = 0; i < 600; i++) FCK.game.m.update(1 / 60); return FCK.game.m.time; });
      if (!(t0 > 5)) fail(tag + (v3 ? ' 3D' : ' 2D') + ': Spiel läuft nicht (time ' + t0 + ')');
      await pg.waitForTimeout(500);
    }
    if (errs.length) fail(tag + ': JavaScript-Fehler: ' + errs.slice(0, 3).join(' | '));
    else console.log('ok ' + tag);
    await pg.context().close();
  }
  await browser.close();
  console.log(bad ? bad + ' Problem(e)' : 'ALLE OK');
  process.exit(bad ? 1 : 0);
})();
