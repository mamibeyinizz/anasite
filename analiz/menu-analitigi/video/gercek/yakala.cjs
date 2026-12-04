// Gerçek siteden yüksek çözünürlüklü (3x) durum kareleri + hedef öğe koordinatları.
// Çıktı: stil/*.jpg, stil/hedef.json  (koordinatlar sayfa css px; görüntü = css*3)
const { chromium } = require('playwright');
const fs = require('fs');
const STATE = '/tmp/claude-0/-home-user/5cb16548-b48c-59b6-941e-363ba918b538/scratchpad/state.json';
const SITE = 'https://plus.qrmenuofficial.com/';
const PANEL = SITE + 'wp-admin/admin.php?page=qrms-an-';
const DSF = 3, W = 480, H = 900, OUT = 'stil';
fs.mkdirSync(OUT, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const HEDEF = fs.existsSync(OUT + '/hedef.json') ? JSON.parse(fs.readFileSync(OUT + '/hedef.json')) : {};
const GIZLE = '*:focus,*:focus-visible{outline:none!important}[class*=whatsapp],[id*=whatsapp],[class*=wa-float],[class*=ctc]{display:none!important}';

async function git(p, url) {
  for (let i = 0; i < 4; i++) {
    await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 }); await sleep(2500);
    const bot = await p.evaluate(() => /Just a moment|Checking your browser/i.test(document.body.innerText)).catch(() => false);
    if (!bot) break; console.log('doğrulama, tekrar'); await sleep(7000);
  }
  await p.addStyleTag({ content: GIZLE }).catch(() => {});
  await p.evaluate(() => document.querySelectorAll('a[href*="wa.me"],a[href*="whatsapp"]').forEach((a) => { let e = a; for (let i = 0; i < 5 && e; i++, e = e.parentElement) { if (getComputedStyle(e).position === 'fixed') { e.style.display = 'none'; break; } } a.style.display = 'none'; }));
}
// metne göre kutu: eşleşen en küçük öğeden, min yükseklik ve dolu zemin bulana dek yukarı çık
async function kutu(p, re, minH = 0, hepsi = false) {
  return p.evaluate(([src, minH, hepsi]) => {
    const re = new RegExp(src, 'i'); const out = [];
    const own = (e) => [...e.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join(' ').replace(/\s+/g, ' ').trim();
    const gor = (e) => { const r = e.getBoundingClientRect(); const cs = getComputedStyle(e); return r.width > 2 && r.height > 2 && r.left >= -1 && r.top + scrollY >= 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && +cs.opacity > 0.05 && !/sr-only|screen-reader/.test(e.className); };
    const leafs = [...document.querySelectorAll('body *')].filter((e) => re.test(own(e)) && gor(e));
    for (const e0 of leafs) {
      let e = e0, hit = null;
      if (minH > 0) {
        for (let k = 0; k < 9 && e && e !== document.body; k++, e = e.parentElement) {
          const r = e.getBoundingClientRect(); const rad = parseFloat(getComputedStyle(e).borderTopLeftRadius) || 0;
          if (r.height >= minH && rad >= 6 && r.width < innerWidth) { hit = e; break; }
        }
      }
      const r = (hit || e0).getBoundingClientRect();
      out.push({ x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height });
      if (!hepsi) break;
    }
    return hepsi ? out : out[0] || null;
  }, [typeof re === 'string' ? re : re.source, minH, hepsi]);
}
async function foto(p, ad, full = false) { await p.screenshot({ path: `${OUT}/${ad}.jpg`, type: 'jpeg', quality: 92, fullPage: full }); }

async function musteri(b) {
  const c = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: DSF, isMobile: true, hasTouch: true, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Version/17.0 Mobile/15E148 Safari/604.1' });
  const p = await c.newPage();
  await git(p, SITE + '?masa=masa-4');
  const bt = p.getByText('Menüye Git').first(); if (await bt.isVisible().catch(() => false)) { await bt.tap(); await sleep(2500); await p.addStyleTag({ content: GIZLE }); }
  await p.evaluate(() => scrollTo(0, 0)); await sleep(600);
  await foto(p, 'm_hero');
  if (process.env.SADECE_FULL) { HEDEF.m_kartlar = undefined; }
  if (!process.env.SADECE_FULL) {
  // arama kutusunu üst üçte bire getir
  const sy = await p.evaluate(() => { const e = document.querySelector('.rma-search-input'); const r = e.getBoundingClientRect(); return Math.max(0, r.top + scrollY - 170); });
  await p.evaluate((y) => scrollTo(0, y), sy); await sleep(800);
  HEDEF.m_scroll = sy;
  HEDEF.m_search = await p.evaluate(() => { const r = document.querySelector('.rma-search-wrap, .rma-toolbar').getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; });
  await foto(p, 's_00');
  const inp = p.locator('.rma-search-input'); await inp.focus();
  const q = 'vegan burger';
  for (let i = 1; i <= q.length; i++) { await inp.fill(q.slice(0, i)); await sleep(i === q.length ? 1800 : 120); await foto(p, 's_' + String(i).padStart(2, '0')); }
  HEDEF.m_bos = await p.evaluate(() => { const c = [...document.querySelectorAll('body *')].filter((n) => /menüde bulunamadı/i.test(n.innerText || '') && n.getBoundingClientRect().height > 10 && n.getBoundingClientRect().height < 400); c.sort((a, b) => b.getBoundingClientRect().height - a.getBoundingClientRect().height); const e = c[0]; if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; });
  await inp.fill(''); await sleep(1500);
  }
  await p.evaluate(() => document.querySelectorAll('body *').forEach((e) => { const ps = getComputedStyle(e).position; if (ps === 'fixed') e.style.display = 'none'; }));
  await p.evaluate(() => scrollTo(0, 0)); await sleep(500);
  await foto(p, 'm_full', true);
  HEDEF.m_kartlar = await p.evaluate(() => [...document.querySelectorAll('.rma-card')].filter((e) => e.offsetParent).map((e) => { const r = e.getBoundingClientRect(); return { ad: (e.querySelector('.rma-card-title') || e).innerText.trim(), x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height }; }));
  HEDEF.m_full_h = await p.evaluate(() => document.documentElement.scrollHeight);
  await c.close();
}

async function panel(b) {
  const c = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: DSF, storageState: STATE });
  const p = await c.newPage();
  const ayla = async (pg) => { await git(p, PANEL + pg); await p.getByText('Bu ay', { exact: true }).first().click(); await sleep(3500); await p.evaluate(() => document.activeElement && document.activeElement.blur()); await p.evaluate(() => scrollTo(0, 0)); await sleep(400); };
  // Genel: önce "Bugün" hali (dokunma animasyonu için), sonra Bu ay
  await git(p, PANEL + 'genel'); await foto(p, 'g_once', true);
  HEDEF.g_buay = await kutu(p, '^\\s*Bu ay\\s*$');
  await ayla('genel'); await foto(p, 'g_full', true);
  HEDEF.g = { filtre: await kutu(p, '^\\s*Zaman aral', 80), goruntu: await kutu(p, '^\\s*Men. g.r.nt.leme\\s*$', 100), tiklama: await kutu(p, '^\\s*.r.n t.klama\\s*$', 100), tekil: await kutu(p, '^\\s*Tekil ziyaret', 100), masa: await kutu(p, '^\\s*Aktif masa', 100), grafik: await kutu(p, 'GÜNLÜK', 200) };
  await ayla('urunler'); await foto(p, 'u_full', true);
  HEDEF.u = { cok: await kutu(p, 'En Çok Tıklanan Ürünler', 150), az: await kutu(p, 'En Az Tıklanan Ürünler', 150), detay: await kutu(p, 'Detay modalı açılma oranı', 150), filtre: await kutu(p, 'Filtre Kullanımı', 150), arama: await kutu(p, 'Menüde Bulunamayan Aramalar', 150), vegan: await kutu(p, '^\\s*vegan burger\\s*$', 60) };
  await ayla('masalar'); await foto(p, 'k_full', true);
  HEDEF.k = { liste: await kutu(p, 'Masalara Göre', 150), etiket: await kutu(p, '^\\s*hiç okutulmadı\\s*$', 0, true), filtre: await kutu(p, '^\\s*Zaman aral', 80), csv: await kutu(p, 'Bu sayfayı CSV indir') , masafiltre: await kutu(p, '^\\s*Masa filtres') };
  await ayla('sepet'); await foto(p, 'p_full', true);
  HEDEF.p = { eklenen: await kutu(p, '^\\s*Sepete eklenen\\s*$', 100), gonderilen: await kutu(p, '^\\s*G.nderilen sipari.\\s*$', 100), terk: await kutu(p, '^\\s*Terk edilen sepet\\s*$', 100), bekleyen: await kutu(p, '^\\s*Sepette bekleyen tutar\\s*$', 100), huni: await kutu(p, 'Dönüşüm hunisi', 150) };
  HEDEF.boyut = { W, H, DSF };
  await c.close();
}
(async () => {
  const b = await chromium.launch();
  const is = process.argv.slice(2);
  if (!is.length || is.includes('m')) await musteri(b);
  if (!is.length || is.includes('p')) await panel(b);
  fs.writeFileSync(OUT + '/hedef.json', JSON.stringify(HEDEF, null, 1));
  await b.close(); console.log('tamam');
})();
