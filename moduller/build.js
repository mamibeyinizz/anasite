#!/usr/bin/env node
/* =========================================================
   QR MENU OFFICIAL — /moduller/ SAYFA ÜRETİCİSİ
   Kullanım:  node moduller/build.js  [--strict]

   Girdi : moduller/module-data.js      (modül içerikleri + sunum alanları)
           paketler/packages-data.js    (paket matrisi — source of truth)
           sss/faq-data.mjs             (SSS soru kimlikleri ve metinleri)
   Çıktı : moduller/<slug>/index.html   (her modül için)
           moduller/index.html          (modül dizini)
           sitemap-paketler-moduller.xml

   Neden statik üretim? Başlık, meta açıklama, canonical ve tüm içerik
   HTML'de hazır gelir (SEO); sayfa JS'siz de tam okunur ve kullanılır.
   Ortak tasarım module-page.css; site başlığı/alt bilgisi global/ (applyGlobal).
========================================================= */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { pathToFileURL } = require("url");

const ROOT = __dirname;
const MOD = require(path.join(ROOT, "module-data.js"));

const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(ROOT, "..", "paketler", "packages-data.js"), "utf8"), sandbox);
const PKG = sandbox.window.QRMO_PRICING;

/* "Ürün sahnesi" şablonu (Restoran Menü): diğer modüller aynı iskelete apple-data.js ile alınır.
   Veri module-data.js'teki groups/notes ile uyumludur; burada yalnızca sunum alanları birleştirilir. */
const APPLE = require(path.join(ROOT, "apple-data.js"));
const firstSentence = (t) => {
  const s = String(t).split(/(?<=[.!?])\s+/)[0].replace(/[.]$/, "");
  if (s.length <= 150) return s;
  const c = s.split(/[;:]\s/)[0];
  return c.length <= 150 ? c : "";
};
for (const m of MOD.modules) {
  const a = APPLE[m.slug];
  if (!a) continue;
  m.pageClass = "qrmo-apple"; /* eski modüle özel sınıflar (ör. servis-paneli) şablonla çakışmasın */
  m.v3Order = ["hero", "gaps", "flow", "features", "reviews", "faq", "more", "closing"];
  /* Geçici: Restoran Menü yorumları tüm modüllerde; modüle özel yorum için apple-data.js içinde `reviews` verin,
     yorumu olmayan yeni modülde `reviews: false` (bölüm hiç basılmaz; başka özelliğin yorumu gösterilmez). */
  if (a.reviews === false) m.v3Order = m.v3Order.filter((k) => k !== "reviews");
  else m.reviews = a.reviews || MOD.modules.find((x) => x.slug === "restoran-menu").reviews;
  m.hideCrumbs = true;
  m.notesInApple = true;
  m.cta = m.cta || { primary: { label: "Canlı menüyü görün", path: "canli-menu/" }, secondary: { label: "Paketleri karşılaştırın", path: "paketler/#karsilastirma" } };
  Object.assign(m.hero, a.hero);
  m.flow.steps.forEach((st, i) => { if (a.steps[i]) Object.assign(st, a.steps[i]); });
  if (a.steps.length !== m.flow.steps.length) throw new Error(`[${m.slug}] apple-data steps sayısı flow ile uyumsuz`);
  if (a.groups.length !== m.groups.length) throw new Error(`[${m.slug}] apple-data groups sayısı groups ile uyumsuz`);
  m.gaps = { kicker: "EKSİĞİ GÖRÜN", cols: ["BUGÜN YAŞADIĞINIZ", `${m.name.toLocaleUpperCase("tr-TR")} İLE`], ...a.gaps };
  m.featureGrid = m.groups.map((g, i) => ({
    ico: a.groups[i].ico, t: g.title, d: a.groups[i].lead,
    pts: g.items.map((it) => { const f = firstSentence(it.d); return f && f.length > 24 ? f : it.t; })
  }));
  m.featureStats = a.stats;
  /* Gerçek ekran görüntüleri (test ortamından): temsili çizimlerin yerine geçer. */
  if (a.shots) {
    const dir = `../../assets/modules/${m.slug}/`;
    const fix = (d) => ({ frame: "shot", ...d, src: dir + d.src });
    m.hero.visual = { frame: "scene", layout: "duo", alt: a.shots.alt, items: a.shots.devices.map(fix) };
    ["stage", "story", "proof"].forEach((k) => { if (m[k]) m[k].visual = null; });
    m.shotNote = a.shots.note || "Gerçek ekran görüntüsü · test ortamı verisi";
    (a.shots.steps || []).forEach((st, i) => {
      if (!m.flow.steps[i]) throw new Error(`[${m.slug}] shots.steps ${i + 1}. adım flow'da yok`);
      Object.assign(m.flow.steps[i], { img: dir + st.img, imgW: st.w, imgH: st.h }, st.screen != null ? { screen: st.screen } : {});
    });
    if (a.shots.tile) m.tileImg = { ...a.shots.tile, src: dir + a.shots.tile.src };
  }
  m.closing = { ...(a.replaceClosing ? {} : m.closing || {}), chips: a.chips, showPrice: true };
}

for (const m of MOD.modules) if (!m.tileImg && m.hubImg) m.tileImg = m.hubImg;

/* ---------- yardımcılar ---------- */

const esc = (s) => String(s == null ? "" : s)
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
/* İki cümlelik hub başlığı: cümleler ayrı satırda kırılır, punto ve aile değişmez. */
const hubH1 = (s) => {
  const parts = String(s).split(/\.\s+/);
  if (parts.length < 2) return esc(s);
  return parts.map((p, i) => esc(i < parts.length - 1 && !p.endsWith(".") ? p + "." : p)).join("<br>");
};
const up = (s) => String(s).toLocaleUpperCase("tr");
const pad = (n) => String(n).padStart(2, "0");
const join = (arr, fn) => (arr || []).map(fn).join("");

const svg = (d, o = {}) => `<svg viewBox="0 0 24 24" fill="${o.fill || "none"}" stroke="${o.fill ? "none" : "currentColor"}" stroke-width="${o.w || 2}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${d}</svg>`;
const ICON = {
  arrow: svg('<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>'),
  chev: svg('<path d="m6 9 6 6 6-6"/>', { w: 2.2 }),
  check: svg('<path d="m5 12.5 4.5 4.5L19 7.5"/>', { w: 2.6 }),
  dash: svg('<path d="M7 12h10"/>', { w: 2.2 }),
  menu: svg('<path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/>'),
  info: svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 8h.01"/>'),
  search: svg('<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4-4"/>'),
  x: svg('<path d="M6 6l12 12"/><path d="M18 6 6 18"/>'),
  send: svg('<path d="M4 12h13"/><path d="m12 6 6 6-6 6"/>', { w: 2.4 }),
  lock: svg('<rect x="5" y="10.5" width="14" height="9.5" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>'),
  spark: svg('<path d="M12 3.5 13.9 10 20.5 12l-6.6 2L12 20.5 10.1 14 3.5 12l6.6-2L12 3.5Z"/>', { w: 1.6 }),
  bell: svg('<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15L6 16Z"/><path d="M10 20.5h4"/>'),
  doc: svg('<path d="M7 3.5h7l4 4V20.5H7z"/><path d="M14 3.5v4h4"/>'),
  plus: svg('<path d="M12 5v14"/><path d="M5 12h14"/>', { w: 2.4 }),
  prev: svg('<path d="M19 12H5"/><path d="m11 6-6 6 6 6"/>'),
  next: svg('<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>'),
  list: svg('<rect x="7" y="3" width="10" height="4" rx="1"/><path d="M16 5h1.5A1.5 1.5 0 0 1 19 6.5v13A1.5 1.5 0 0 1 17.5 21h-11A1.5 1.5 0 0 1 5 19.5v-13A1.5 1.5 0 0 1 6.5 5H8"/><path d="M9 11h6"/><path d="M9 15h6"/>'),
  lang: svg('<path d="M5 5h9"/><path d="M9.5 5c0 4-2 7-6 8"/><path d="m8 9 3.5 7"/><path d="m14 19 3-7 3 7"/><path d="M15.2 16.5h3.6"/>'),
  filter: svg('<path d="M4 5h16l-6.2 7.4V18l-3.6 1.6v-7.2L4 5z"/>'),
  qr: svg('<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><path d="M14 14h2v2h-2z"/><path d="M18 14h2v2h-2z"/><path d="M14 18h2v2h-2z"/><path d="M18 18h2v2h-2z"/>'),
  board: svg('<rect x="3.5" y="5" width="5.5" height="14" rx="1"/><rect x="9.25" y="5" width="5.5" height="14" rx="1"/><rect x="15" y="5" width="5.5" height="14" rx="1"/>'),
  chat: svg('<path d="M5 6.5h14a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 17.5H9L5 20.5V8A1.5 1.5 0 0 1 6.5 6.5Z"/>'),
  chart: svg('<path d="M4 19h16"/><path d="M7 16v-5"/><path d="M12 16V8"/><path d="M17 16v-8"/>'),
  star: svg('<path d="m12 4 2.1 4.4 4.8.6-3.5 3.3.9 4.7L12 15.2 7.7 17l.9-4.7-3.5-3.3 4.8-.6Z"/>'),
  grid: svg('<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/>')
};

const pkgIdx = (id) => PKG.packages.findIndex((p) => p.id === id);
const featureById = (id) => PKG.features.find((f) => f.id === id);

/* Modülün paketi = kapsadığı özelliklerin en düşük paketi. */
function modulePackage(m) {
  let min = PKG.packages.length - 1;
  m.featureIds.forEach((fid) => {
    const f = featureById(fid);
    if (!f) throw new Error(`[${m.slug}] packages-data.js içinde özellik yok: ${fid}`);
    min = Math.min(min, pkgIdx(f.from));
  });
  return { index: min, pkg: PKG.packages[min] };
}

/* "Tüm paketlerde" · "Pro ve Plus paketlerinde" · "Plus paketinde" */
function pkgWhere(minIdx) {
  const names = PKG.packages.slice(minIdx).map((p) => p.name);
  if (names.length === PKG.packages.length) return "tüm paketlerde";
  if (names.length === 1) return `${names[0]} paketinde`;
  return `${names.slice(0, -1).join(", ")} ve ${names[names.length - 1]} paketlerinde`;
}
const pkgShort = (minIdx) => {
  const w = pkgWhere(minIdx);
  return w.charAt(0).toLocaleUpperCase("tr") + w.slice(1);
};

const bySlug = {};
MOD.modules.forEach((m) => { bySlug[m.slug] = m; });
const catById = {};
MOD.categories.forEach((c) => { catById[c.id] = c; });

/* =========================================================
   TEMSİLİ ARAYÜZ (MOCK) — frame + blocks
   Tümü tek bir role="img" kapsayıcısı içinde çizilir; ekran okuyucu
   yalnızca veri dosyasındaki `alt` açıklamasını duyar (tekrar yok).
========================================================= */

/* Dekoratif, kodlanmamış QR benzeri desen. Tek <path>; okutulamaz. */
function qrSvg(seed, n = 21) {
  let s = (seed * 9301 + 49297) % 233280;
  const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  const inFinder = (r, c) => (r < 8 && c < 8) || (r < 8 && c > n - 9) || (r > n - 9 && c < 8);
  const finder = (r, c) => {
    const f = (rr, cc) => { const d = Math.max(Math.abs(rr - 3), Math.abs(cc - 3)); return d === 3 || d <= 1; };
    if (r < 7 && c < 7) return f(r, c);
    if (r < 7 && c > n - 8) return f(r, c - (n - 7));
    if (r > n - 8 && c < 7) return f(r - (n - 7), c);
    return false;
  };
  let d = "";
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    let on;
    if (inFinder(r, c)) on = finder(r, c);
    else if (r === 6) on = c % 2 === 0;
    else if (c === 6) on = r % 2 === 0;
    else on = rnd() > 0.52;
    if (on) d += `M${c} ${r}h1v1h-1z`;
  }
  return `<svg class="qm-qr" viewBox="-1 -1 ${n + 2} ${n + 2}" aria-hidden="true" focusable="false" shape-rendering="crispEdges"><rect x="-1" y="-1" width="${n + 2}" height="${n + 2}" fill="#fff"/><path d="${d}" fill="currentColor"/></svg>`;
}

function barsSvg(a, b) {
  const w = 10, gap = 4, h = 100, max = Math.max(...a, ...(b || [0]));
  let d1 = "", d2 = "";
  a.forEach((v, i) => {
    const x = i * (w + gap);
    const h1 = Math.max(2, Math.round((v / max) * (h - 6)));
    d1 += `M${x} ${h - h1}h${b ? 4.5 : w}v${h1}h-${b ? 4.5 : w}z`;
    if (b) { const h2 = Math.max(2, Math.round((b[i] / max) * (h - 6))); d2 += `M${x + 5.5} ${h - h2}h4.5v${h2}h-4.5z`; }
  });
  const W = a.length * (w + gap) - gap;
  return `<svg class="qm-bars" viewBox="0 0 ${W} ${h}" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path class="s1" d="${d1}"/>${b ? `<path class="s2" d="${d2}"/>` : ""}</svg>`;
}

const hot = (n, html) => (n ? `<div class="qm-h" data-hot="${Number(n)}">${html}</div>` : html);

const BLOCK = {
  head: (k) => `<div class="qm-head"><strong>${esc(k.title)}</strong>${k.badge ? `<em class="qm-pill">${esc(k.badge)}</em>` : ""}</div>`,
  appbar: (k) => `<div class="qm-appbar">${k.avatar ? `<span class="qm-ava">${ICON.spark}</span>` : `<span class="qm-logo">QR</span>`}<span class="qm-appbar-t"><strong>${esc(k.title)}</strong>${k.sub ? `<small>${esc(k.sub)}</small>` : ""}</span>${k.close ? `<span class="qm-x">${ICON.x}</span>` : ""}</div>`,
  search: (k) => `<div class="qm-search">${ICON.search}<span>${esc(k.text)}</span></div>`,
  tabs: (k) => `<div class="qm-tabs">${join(k.items, (t, i) => `<span${i === k.on ? ' class="on"' : ""}>${esc(t)}</span>`)}</div>`,
  langs: (k) => `<div class="qm-langs">${join(k.items, (t, i) => `<span${i === k.on ? ' class="on"' : ""}>${esc(t)}</span>`)}</div>`,
  chips: (k) => `<div class="qm-chips${k.size === "s" ? " qm-chips--s" : ""}">${k.label ? `<span class="qm-lbl">${esc(k.label)}</span>` : ""}<div class="qm-chip-row">${join(k.items, (t, i) => `<span class="qm-chip${(k.on || []).includes(i) ? " on" : ""}">${esc(t)}</span>`)}</div></div>`,
  item: (k) => `<div class="qm-item${k.off ? " off" : ""}"><span class="qm-thumb"></span><span class="qm-item-b"><strong>${esc(k.n)}</strong><small>${esc(k.m)}</small></span><span class="qm-item-s"><b>${esc(k.p)}</b>${k.tag ? `<em${k.off ? ' class="warn"' : ""}>${esc(k.tag)}</em>` : ""}</span></div>`,
  detail: (k) => `<div class="qm-detail"><span class="qm-detail-img"></span><div class="qm-detail-h"><span><strong>${esc(k.n)}</strong><small>${esc(k.c)}</small></span><b>${esc(k.p)}</b></div><div class="qm-kv">${join(k.rows, (r) => `<span><small>${esc(r.l)}</small><b>${esc(r.v)}</b></span>`)}</div><div class="qm-chip-row">${join(k.tags, (t) => `<span class="qm-chip on">${esc(t)}</span>`)}</div></div>`,
  fields: (k) => `<div class="qm-fields${k.cols === 3 ? " qm-fields--3" : ""}">${join(k.items, (f) => `<span class="qm-field"><small>${esc(f.l)}</small><b>${esc(f.v)}</b></span>`)}</div>`,
  toggles: (k) => `<div class="qm-toggles">${join(k.items, (t) => `<span class="qm-tg${t.on ? " on" : ""}"><i></i>${esc(t.l)}</span>`)}</div>`,
  range: (k) => `<div class="qm-range"><span class="qm-lbl">${esc(k.label)}</span><div><span>${esc(k.from)}</span><span${/\d/.test(k.to) ? ' class="on"' : ""}>${esc(k.to)}</span></div></div>`,
  btns: (k) => `<div class="qm-btns${k.full ? " full" : ""}">${join(k.items, (t, i) => `<span class="qm-btn${i === k.solid ? " solid" : ""}">${esc(t)}</span>`)}</div>`,
  note: (k) => `<p class="qm-note">${esc(k.text)}</p>`,
  result: (k) => `<p class="qm-result">${ICON.check}<span>${esc(k.text)}</span></p>`,
  table: (k) => `<div class="qm-table qm-c${k.cols.length}"><div class="qm-tr qm-th">${join(k.cols, (c) => `<span>${esc(c)}</span>`)}</div>${join(k.rows, (r, i) => `<div class="qm-tr${i === k.hl ? " hl" : ""}">${join(r, (c, j) => `<span${k.empty && k.empty[0] === i && k.empty[1] === j ? ' class="empty"' : ""}>${esc(c)}</span>`)}</div>`)}</div>`,
  kanban: (k) => `<div class="qm-kanban qm-k${k.cols.length}">${join(k.cols, (c) => `<div class="qm-col"><span class="qm-col-h">${esc(c.n)}<b>${c.cards.length}</b></span>${join(c.cards, (x) => `<span class="qm-kc${x.s ? " " + x.s : ""}"${x.hot ? ` data-hot="${Number(x.hot)}"` : ""}><span class="qm-kc-top"><em>${esc(x.k)}</em><i>${esc(x.a)}</i></span><strong>${esc(x.t)}</strong>${x.m ? `<small>${esc(x.m)}</small>` : ""}</span>`)}</div>`)}</div>`,
  toolbar: (k) => `<div class="qm-toolbar">${hot(k.hot, `<div class="qm-chip-row">${join(k.chips, (t, i) => `<span class="qm-chip${i === k.on ? " on" : ""}">${esc(t)}</span>`)}</div>`)}${hot(k.hotT, `<div class="qm-toggles qm-toggles--row">${join(k.toggles, (t) => `<span class="qm-tg${t.on ? " on" : ""}"><i></i>${esc(t.l)}</span>`)}</div>`)}</div>`,
  actions: (k) => `<div class="qm-actions">${join(k.items, (a) => `<span class="qm-act${a.on ? " on" : ""}">${a.on ? ICON.send : ICON.bell}${esc(a.t)}</span>`)}</div>`,
  chat: (k) => `<div class="qm-chat">${join(k.messages, (m) => hot(m.hot, `<div class="qm-msg ${m.from === "user" ? "user" : "bot"}"><p>${esc(m.text)}</p>${m.card ? `<span class="qm-mcard"><span class="qm-thumb"></span><span class="qm-item-b"><strong>${esc(m.card.n)}</strong><small>${esc(m.card.m)}</small></span><b>${esc(m.card.p)}</b></span>` : ""}</div>`))}</div>`,
  quick: (k) => `<div class="qm-quick">${join(k.items, (t) => `<span>${esc(t)}</span>`)}</div>`,
  input: (k) => `<div class="qm-input"><span>${esc(k.text)}</span><i>${ICON.send}</i></div>`,
  list: (k) => `<div class="qm-list">${join(k.items, (it) => `<span class="qm-li"><strong>${esc(it.t)}</strong><small>${esc(it.s)}</small></span>`)}</div>`,
  kpis: (k) => `<div class="qm-kpis">${join(k.items, (x) => `<span class="qm-kpi"><small>${esc(x.l)}</small><strong>${esc(x.v)}</strong>${x.d ? `<em>${esc(x.d)}</em>` : ""}</span>`)}</div>`,
  chart: (k) => `<div class="qm-chart"><span class="qm-lbl">${esc(k.title)}</span>${barsSvg(k.bars, k.bars2)}<div class="qm-axis">${join(k.labels, (l) => `<span>${esc(l)}</span>`)}</div>${k.legend ? `<div class="qm-legend">${join(k.legend, (l, i) => `<span class="l${i + 1}">${esc(l)}</span>`)}</div>` : ""}</div>`,
  rank: (k) => `<div class="qm-rank">${k.title ? `<span class="qm-lbl">${esc(k.title)}</span>` : ""}${join(k.rows, (r) => `<div class="qm-rk"><span class="qm-rk-l">${esc(r.l)}${r.s ? `<small>${esc(r.s)}</small>` : ""}</span><b>${esc(r.v)}</b><i style="--w:${Number(r.w)}%"></i></div>`)}</div>`,
  funnel: (k) => `<div class="qm-funnel">${join(k.rows, (r) => `<div class="qm-fn"><span>${esc(r.l)}</span><i style="--w:${Number(r.w)}%"></i><b>${esc(r.v)}</b></div>`)}</div>`,
  stars: (k) => `<div class="qm-stars">${join(k.items, (x) => `<div class="qm-star-row"><span>${esc(x.l)}</span><span class="qm-star" style="--n:${Number(x.n)}"><i></i></span></div>`)}</div>`,
  textarea: (k) => `<div class="qm-ta">${esc(k.text)}</div>`,
  reviews: (k) => `<div class="qm-reviews">${join(k.rows, (r) => `<div class="qm-rev"><span class="qm-rev-b"><strong>${esc(r.n)}</strong><small>${esc(r.s)}</small></span><em class="qm-st${r.st === "Bekliyor" ? " wait" : ""}">${esc(r.st)}</em><span class="qm-btns">${join(r.a, (t, i) => `<span class="qm-btn${i === 0 && r.st === "Bekliyor" ? " solid" : ""}">${esc(t)}</span>`)}</span></div>`)}</div>`,
  matrix: (k) => `<div class="qm-matrix"><span class="qm-ax-y">${esc(k.y)} ↑</span><div class="qm-mgrid">${join(k.quads, (q, i) => `<div class="qm-q qm-q${i}"><strong>${esc(q.n)}</strong><small>${esc(q.d)}</small><span class="qm-dots">${join(q.dots, (d) => `<span class="qm-dot${d.on ? " on" : ""}"><i></i>${esc(d.l)}</span>`)}</span></div>`)}</div><span class="qm-ax-x">${esc(k.x)} →</span></div>`,
  insight: (k) => `<div class="qm-insight"><span class="qm-lbl">${esc(k.k)}</span><strong>${esc(k.n)}</strong><em class="qm-pill">${esc(k.g)}</em><p>${esc(k.d)}</p><p class="qm-insight-a">${ICON.arrow}<span>${esc(k.a)}</span></p></div>`,
  qrcard: (k) => `<div class="qm-qrcard"><span class="qm-qrcard-n">${esc(k.name)}</span>${qrSvg(k.seed || 7)}</div>`,
  session: (k) => `<div class="qm-session">${ICON.check}<span><small>${esc(k.s)}</small><strong>${esc(k.t)}</strong></span></div>`,
  lock: (k) => `<div class="qm-lock"><span class="qm-lock-i">${ICON.lock}</span><strong>${esc(k.t)}</strong><span class="qm-lock-l"></span><span class="qm-lock-l s"></span></div>`,
  sessionbar: (k) => `<div class="qm-sbar"><div class="qm-sbar-row"><span>Oturum süresi</span><b>${esc(k.total)}</b><i style="--w:${Number(k.now)}%"></i></div><div class="qm-sbar-row idle"><span>Hareketsizlik</span><b>${esc(k.idle)}</b><i style="--w:18%"></i></div></div>`,
  total: (k) => `<div class="qm-total">${join(k.rows, (r) => `<span><small>${esc(r.l)}</small><b>${esc(r.v)}</b></span>`)}<span class="strong"><small>${esc(k.strong.l)}</small><b>${esc(k.strong.v)}</b></span></div>`,
  cols: (k) => `<div class="qm-cols${k.split ? " qm-cols--" + k.split : ""}">${join(k.cols, (c) => `<div class="qm-col-in">${blocks(c)}</div>`)}</div>`
};

function block(k) {
  const fn = BLOCK[k.b];
  if (!fn) throw new Error("Bilinmeyen mock bloğu: " + k.b);
  const html = fn(k);
  /* toolbar ve chat işaretçilerini kendi içinde yerleştirir */
  return k.b === "toolbar" ? html : hot(k.hot, html);
}
const blocks = (arr) => join(arr, block);

function frame(f) {
  const th = f.theme === "dark" ? " qm-dark" : "";
  switch (f.frame) {
    case "phone":
      return `<div class="qm-phone${th}"><div class="qm-screen">${blocks(f.blocks)}</div></div>`;
    case "window":
      return `<div class="qm-win${th}"><div class="qm-win-bar"><span class="qm-win-dots"><i></i><i></i><i></i></span><span class="qm-win-t">${esc(f.title)}</span>${f.badge ? `<em class="qm-pill qm-pill--demo">${esc(f.badge)}</em>` : ""}</div><div class="qm-win-body">${blocks(f.blocks)}</div></div>`;
    case "card":
      return `<div class="qm-card">${blocks(f.blocks)}</div>`;
    case "shot": {
      const base = `<img class="qm-shot" src="${f.src}" width="${f.w}" height="${f.h}" alt="" decoding="async" loading="eager" draggable="false">`;
      const img = f.m ? `<picture><source media="(max-width: 639px)" srcset="${f.m.src}" width="${f.m.w}" height="${f.m.h}">${base}</picture>` : base;
      if (f.kind === "card") return `<div class="qm-card qm-card--shot">${img}</div>`;
      return f.kind === "phone"
        ? `<div class="qm-phone qm-phone--shot">${img}</div>`
        : `<div class="qm-win qm-win--shot"><div class="qm-win-bar"><span class="qm-win-dots"><i></i><i></i><i></i></span><span class="qm-win-t">${esc(f.title || "")}</span></div>${img}</div>`;
    }
    case "scene":
      return `<div class="qm-scene qm-scene--${f.layout}">${join(f.items, (it, i) => `<div class="qm-si qm-si${i + 1}">${frame(it)}${it.label ? `<span class="qm-si-label">${esc(it.label)}</span>` : ""}</div>`)}</div>`;
    default:
      throw new Error("Bilinmeyen mock çerçevesi: " + f.frame);
  }
}

function figure(spec, { caption = MOD.mockCaptionShort || "Temsili arayüz · örnek içerik", cls = "" } = {}) {
  if (!spec.alt) throw new Error("Mock için alt metni eksik: " + JSON.stringify(spec).slice(0, 80));
  return `<figure class="qrmo-mod-fig${cls ? " " + cls : ""}">
        <div class="qrmo-mod-shot" role="img" aria-label="${esc(spec.alt)}">${frame(spec)}</div>
        <figcaption class="qrmo-mod-cap">${esc(caption)}</figcaption>
      </figure>`;
}

/* =========================================================
   MODÜL İŞARETİ (hub kartları, ilgili modüller) — dekoratif mini çizim
========================================================= */

/* Gerçek ürün ekran görüntüsü (WebP). Alt metni yalnızca anlamlı görseller için yazılır. */
function realImg(i, cls) {
  const img = `<img src="${i.src}" width="${i.w}" height="${i.h}" alt="${esc(i.alt || "")}" loading="lazy" decoding="async">`;
  const pic = i.m ? `<picture><source media="(max-width: 899px)" srcset="${i.m.src}" width="${i.m.w}" height="${i.m.h}">${img}</picture>` : img;
  return `<span class="${cls}">${pic}</span>`;
}

function cue(key) {
  const inner = {
    menu: "<i></i><i></i><i class=\"off\"></i>",
    qr: qrSvg(3, 13),
    lang: "<b>TR</b><b class=\"on\">EN</b><b>DE</b><b>AR</b>",
    filter: "<b class=\"on\"></b><b></b><b class=\"on\"></b><b></b><u></u>",
    kanban: "<i><b class=\"late\"></b><b></b></i><i><b></b></i><i><b></b><b class=\"done\"></b></i>",
    shield: "<i></i><u></u>",
    chat: "<i></i><i class=\"u\"></i><i></i>",
    chart: "<i style=\"--h:35%\"></i><i style=\"--h:60%\"></i><i style=\"--h:45%\"></i><i style=\"--h:85%\"></i><i style=\"--h:70%\"></i>",
    stars: "<u></u><i style=\"--w:92%\"></i><i style=\"--w:68%\"></i><i style=\"--w:84%\"></i>",
    matrix: "<i></i><i class=\"on\"></i><i></i><i></i>"
  }[key];
  if (inner == null) throw new Error("Bilinmeyen modül işareti: " + key);
  return `<span class="qrmo-mod-cue qrmo-mod-cue--${key}" aria-hidden="true">${inner}</span>`;
}

/* Hub kartı illüstrasyonu. Ayrıntı sayfalarındaki küçük işaret (cue) ayrı kalır.
   Ortak dil: viewBox 200×120, çizgi 1.75, köşe 8–10, krem + altın, orman yeşili zemin.
   Dekoratif: kart bağlantısının adı modül başlığından gelir. */
function moduleArt(key) {
  const cream = "#F4F1E8";
  const gold = "#C9A84C";
  const goldL = "#E8C766";
  const ink = "#0D2B22";
  const sw = 'stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"';
  const star = "M0-7.2 2.1-2.2 7.6-1.6 3.6 2.2 4.6 7.6 0 4.8-4.6 7.6-3.6 2.2-7.6-1.6-2.1-2.2Z";
  const starAt = (x, y, fill, scale) => `<path d="${star}" fill="${fill}" transform="translate(${x} ${y}) scale(${scale || 1})"/>`;
  const scenes = {
    menu: `
      <rect x="46" y="14" width="108" height="92" rx="10" stroke="${cream}" ${sw}/>
      <rect x="58" y="26" width="36" height="10" rx="5" fill="${goldL}"/>
      <rect x="98" y="26" width="24" height="10" rx="5" stroke="${cream}" ${sw}/>
      <rect x="126" y="26" width="16" height="10" rx="5" stroke="${cream}" ${sw} opacity=".45"/>
      <circle cx="68" cy="52" r="7" stroke="${goldL}" ${sw}/>
      <circle cx="68" cy="52" r="2.4" fill="${goldL}"/>
      <path d="M82 52h34" stroke="${cream}" ${sw}/>
      <path d="M128 52h14" stroke="${goldL}" ${sw}/>
      <circle cx="68" cy="72" r="7" stroke="${cream}" ${sw}/>
      <path d="M82 72h28" stroke="${cream}" ${sw} opacity=".8"/>
      <path d="M122 72h20" stroke="${cream}" ${sw} opacity=".8"/>
      <g opacity=".38">
        <circle cx="68" cy="92" r="7" stroke="${cream}" ${sw}/>
        <path d="M82 92h26" stroke="${cream}" ${sw}/>
        <path d="M120 92h22" stroke="${cream}" ${sw}/>
      </g>`,
    qr: `
      <ellipse cx="100" cy="102" rx="66" ry="9" stroke="${cream}" ${sw}/>
      <rect x="72" y="26" width="56" height="70" rx="8" stroke="${cream}" ${sw}/>
      <rect x="82" y="38" width="16" height="16" rx="2" stroke="${goldL}" ${sw}/>
      <rect x="86" y="42" width="8" height="8" fill="${goldL}"/>
      <rect x="104" y="38" width="16" height="16" rx="2" stroke="${cream}" ${sw}/>
      <rect x="108" y="42" width="8" height="8" fill="${cream}"/>
      <rect x="84" y="60" width="5" height="5" fill="${cream}"/>
      <rect x="92" y="60" width="5" height="5" fill="${goldL}"/>
      <rect x="108" y="60" width="5" height="5" fill="${cream}" opacity=".7"/>
      <rect x="100" y="68" width="5" height="5" fill="${cream}"/>
      <rect x="112" y="72" width="5" height="5" fill="${goldL}"/>
      <path d="M84 84h32" stroke="${cream}" ${sw} opacity=".45"/>`,
    kanban: `
      <rect x="22" y="18" width="156" height="84" rx="10" stroke="${cream}" ${sw}/>
      <rect x="34" y="32" width="40" height="58" rx="8" stroke="${cream}" ${sw}/>
      <path d="M46 60c0-8 3.6-13 8-13s8 5 8 13" stroke="${cream}" ${sw}/>
      <path d="M43 60h22" stroke="${cream}" ${sw}/>
      <circle cx="54" cy="66" r="2.2" fill="${cream}"/>
      <rect x="80" y="32" width="40" height="58" rx="8" fill="${goldL}" fill-opacity=".16" stroke="${goldL}" ${sw}/>
      <circle cx="100" cy="54" r="9" stroke="${goldL}" ${sw}/>
      <circle cx="100" cy="54" r="3" fill="${goldL}"/>
      <path d="M86 70h28" stroke="${goldL}" ${sw}/>
      <rect x="126" y="32" width="40" height="58" rx="8" stroke="${cream}" ${sw}/>
      <path d="M136 50h20M136 58h14M136 66h18" stroke="${cream}" ${sw}/>`,
    chart: `
      <rect x="28" y="16" width="144" height="88" rx="10" stroke="${cream}" ${sw}/>
      <path d="M46 86h112" stroke="${cream}" ${sw} opacity=".4"/>
      <rect x="54" y="64" width="14" height="22" rx="4" fill="${cream}" opacity=".4"/>
      <rect x="76" y="52" width="14" height="34" rx="4" fill="${cream}" opacity=".62"/>
      <rect x="98" y="36" width="14" height="50" rx="4" fill="${goldL}"/>
      <rect x="120" y="46" width="14" height="40" rx="4" fill="${cream}" opacity=".5"/>
      <path d="M61 58 83 48 105 34 127 44" stroke="${gold}" ${sw}/>
      <circle cx="105" cy="34" r="3.5" fill="${goldL}"/>`,
    chat: `
      <rect x="24" y="18" width="92" height="34" rx="10" stroke="${cream}" ${sw}/>
      <path d="M40 35h52" stroke="${cream}" ${sw} opacity=".75"/>
      <path d="M40 52 30 64h16" stroke="${cream}" ${sw}/>
      <rect x="72" y="58" width="104" height="44" rx="10" stroke="${goldL}" ${sw}/>
      <circle cx="94" cy="80" r="9" stroke="${goldL}" ${sw}/>
      <circle cx="94" cy="80" r="3" fill="${goldL}"/>
      <path d="M112 74h48" stroke="${goldL}" ${sw}/>
      <path d="M112 88h32" stroke="${cream}" ${sw} opacity=".75"/>
      <path d="M168 50l1.5 3.4 3.6.4-2.7 2.3.8 3.5-3.2-1.9-3.2 1.9.8-3.5-2.7-2.3 3.6-.4Z" fill="${goldL}"/>`,
    matrix: `
      <path d="M40 22v80H172" stroke="${cream}" ${sw}/>
      <path d="M35 32 40 22l5 10" stroke="${cream}" ${sw}/>
      <path d="M162 97l10 5-10 5" stroke="${cream}" ${sw}/>
      <rect x="52" y="34" width="52" height="28" rx="8" stroke="${cream}" ${sw} opacity=".55"/>
      <rect x="112" y="34" width="52" height="28" rx="8" fill="${goldL}"/>
      <rect x="52" y="68" width="52" height="28" rx="8" stroke="${cream}" ${sw} opacity=".32"/>
      <rect x="112" y="68" width="52" height="28" rx="8" stroke="${cream}" ${sw} opacity=".7"/>
      <circle cx="78" cy="48" r="4" stroke="${cream}" ${sw}/>
      ${starAt(138, 48, ink, 0.85)}
      <circle cx="78" cy="82" r="4" fill="${cream}" opacity=".28"/>
      <circle cx="138" cy="82" r="4" fill="${cream}" opacity=".7"/>`,
    filter: `
      <rect x="22" y="16" width="46" height="20" rx="10" stroke="${cream}" ${sw}/>
      <rect x="74" y="16" width="58" height="20" rx="10" fill="${goldL}"/>
      <path d="M90 26l6 6 12-12" stroke="${ink}" ${sw}/>
      <rect x="138" y="16" width="40" height="20" rx="10" stroke="${cream}" ${sw} opacity=".55"/>
      <rect x="22" y="48" width="156" height="18" rx="8" stroke="${cream}" ${sw}/>
      <circle cx="38" cy="57" r="3.5" fill="${goldL}"/>
      <path d="M50 57h78" stroke="${cream}" ${sw} opacity=".8"/>
      <rect x="22" y="72" width="156" height="18" rx="8" stroke="${cream}" ${sw}/>
      <circle cx="38" cy="81" r="3.5" fill="${goldL}"/>
      <path d="M50 81h64" stroke="${cream}" ${sw} opacity=".8"/>
      <g opacity=".42">
        <rect x="22" y="96" width="156" height="16" rx="8" stroke="${cream}" ${sw}/>
        <path d="M50 104h52" stroke="${cream}" ${sw}/>
      </g>`,
    lang: `
      <circle cx="58" cy="60" r="34" stroke="${cream}" ${sw}/>
      <ellipse cx="58" cy="60" rx="14" ry="34" stroke="${cream}" ${sw} opacity=".7"/>
      <path d="M24 60h68M32 44h52M32 76h52" stroke="${cream}" ${sw} opacity=".55"/>
      <rect x="108" y="24" width="40" height="22" rx="8" stroke="${cream}" ${sw}/>
      <rect x="152" y="24" width="40" height="22" rx="8" fill="${goldL}"/>
      <rect x="108" y="54" width="40" height="22" rx="8" stroke="${cream}" ${sw} opacity=".75"/>
      <rect x="152" y="54" width="40" height="22" rx="8" stroke="${cream}" ${sw} opacity=".75"/>
      <text x="128" y="39" text-anchor="middle" fill="${cream}" font-family="Manrope, Segoe UI, Roboto, Arial, sans-serif" font-size="11" font-weight="700">TR</text>
      <text x="172" y="39" text-anchor="middle" fill="${ink}" font-family="Manrope, Segoe UI, Roboto, Arial, sans-serif" font-size="11" font-weight="700">EN</text>
      <text x="128" y="69" text-anchor="middle" fill="${cream}" font-family="Manrope, Segoe UI, Roboto, Arial, sans-serif" font-size="11" font-weight="700">DE</text>
      <text x="172" y="69" text-anchor="middle" fill="${cream}" font-family="Manrope, Segoe UI, Roboto, Arial, sans-serif" font-size="11" font-weight="700">AR</text>`,
    shield: `
      <path d="M72 16 110 32v26c0 20-14 34-38 42-24-8-38-22-38-42V32L72 16Z" stroke="${cream}" ${sw}/>
      <path d="M58 54l10 10 20-22" stroke="${goldL}" ${sw}/>
      <circle cx="150" cy="58" r="26" stroke="${cream}" ${sw} opacity=".4"/>
      <path d="M150 32a26 26 0 0 1 22 40" stroke="${goldL}" ${sw}/>
      <path d="M150 58V42M150 58l12 8" stroke="${gold}" ${sw}/>
      <circle cx="150" cy="58" r="2.6" fill="${goldL}"/>
      <ellipse cx="108" cy="106" rx="62" ry="7" stroke="${cream}" ${sw} opacity=".55"/>`,
    stars: `
      ${starAt(34, 28, goldL, 0.92)}
      ${starAt(54, 28, goldL, 0.92)}
      ${starAt(74, 28, goldL, 0.92)}
      ${starAt(94, 28, goldL, 0.92)}
      <path d="${star}" fill="${cream}" opacity=".28" transform="translate(114 28) scale(.92)"/>
      <rect x="24" y="48" width="152" height="52" rx="10" stroke="${cream}" ${sw}/>
      <path d="M40 68h84" stroke="${cream}" ${sw} opacity=".85"/>
      <path d="M40 82h56" stroke="${cream}" ${sw} opacity=".5"/>
      <circle cx="158" cy="74" r="16" fill="${goldL}"/>
      <path d="M151 74h14M159 67l7 7-7 7" stroke="${ink}" ${sw}/>`
  };
  const body = scenes[key];
  if (body == null) throw new Error("Bilinmeyen modül görseli: " + key);
  return `<span class="qrmo-mod-card-art"><svg class="qrmo-mod-art" viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">${body}</svg></span>`;
}

/* Menü prototipi: kart içi temsili masaüstü yazılım arayüzü. */
function hubBoxIcon(slug) {
  const map = {
    "restoran-menu": ICON.list,
    "coklu-dil": ICON.lang,
    "akilli-filtreleme": ICON.filter,
    "qr-masa": ICON.qr,
    "servis-paneli": ICON.board,
    "masa-oturum-guvenligi": ICON.lock,
    "whatsapp-paket-siparis": ICON.chat,
    "menu-asistani": ICON.chat,
    "qr-analytics": ICON.chart,
    "yorum-geri-bildirim": ICON.star,
    "menu-muhendisligi": ICON.grid
  };
  if (!map[slug]) throw new Error("Hub kutu ikonu yok: " + slug);
  return map[slug];
}

function hubUiCell(text, extra) {
  return `<span class="qrmo-mod-hubui-td${extra ? " " + extra : ""}">${esc(text)}</span>`;
}

function hubBoxUi(slug) {
  const cap = `<span class="qrmo-mod-hubui-cap">${esc(MOD.mockCaptionShort)}</span>`;
  let body;
  if (slug === "restoran-menu") {
    body = `
            <span class="qrmo-mod-hubui qrmo-mod-hubui--menu">
              <span class="qrmo-mod-hubui-bar">
                <span class="qrmo-mod-hubui-bar-t">Ürünler</span>
                <span class="qrmo-mod-hubui-field">Ara ürün</span>
              </span>
              <span class="qrmo-mod-hubui-table">
                <span class="qrmo-mod-hubui-tr qrmo-mod-hubui-tr--h">${hubUiCell("Ürün")}${hubUiCell("Kategori")}${hubUiCell("Fiyat")}${hubUiCell("Durum")}</span>
                <span class="qrmo-mod-hubui-tr is-on">${hubUiCell("Mercimek çorbası")}${hubUiCell("Çorbalar")}${hubUiCell("95 TL", "qrmo-mod-hubui-num")}${hubUiCell("Yayında", "qrmo-mod-hubui-st")}</span>
                <span class="qrmo-mod-hubui-tr">${hubUiCell("Ezogelin")}${hubUiCell("Çorbalar")}${hubUiCell("90 TL", "qrmo-mod-hubui-num")}${hubUiCell("Taslak", "qrmo-mod-hubui-st qrmo-mod-hubui-st--mute")}</span>
                <span class="qrmo-mod-hubui-tr">${hubUiCell("Izgara köfte")}${hubUiCell("Izgaralar")}${hubUiCell("240 TL", "qrmo-mod-hubui-num")}${hubUiCell("Yayında", "qrmo-mod-hubui-st")}</span>
              </span>
              ${cap}
            </span>`;
  } else if (slug === "coklu-dil") {
    body = `
            <span class="qrmo-mod-hubui qrmo-mod-hubui--lang">
              <span class="qrmo-mod-hubui-bar">
                <span class="qrmo-mod-hubui-bar-t">Çeviri</span>
                <span class="qrmo-mod-hubui-langs"><span>TR</span><span class="is-on">EN</span><span>DE</span></span>
              </span>
              <span class="qrmo-mod-hubui-table">
                <span class="qrmo-mod-hubui-tr qrmo-mod-hubui-tr--h">${hubUiCell("Öğe")}${hubUiCell("Türkçe")}${hubUiCell("English", "is-on")}</span>
                <span class="qrmo-mod-hubui-tr is-on">${hubUiCell("Şefin salatası")}${hubUiCell("Şefin salatası")}${hubUiCell("Chef's Salad")}</span>
                <span class="qrmo-mod-hubui-tr">${hubUiCell("Mercimek çorbası")}${hubUiCell("Mercimek çorbası")}${hubUiCell("Lentil soup")}</span>
                <span class="qrmo-mod-hubui-tr">${hubUiCell("Ezogelin")}${hubUiCell("Ezogelin")}${hubUiCell("—", "qrmo-mod-hubui-empty")}</span>
              </span>
              ${cap}
            </span>`;
  } else if (slug === "akilli-filtreleme") {
    body = `
            <span class="qrmo-mod-hubui qrmo-mod-hubui--filter">
              <span class="qrmo-mod-hubui-split">
                <span class="qrmo-mod-hubui-pane">
                  <span class="qrmo-mod-hubui-pane-t">Kurallar</span>
                  <span class="qrmo-mod-hubui-rule is-on"><i></i>Glutensiz</span>
                  <span class="qrmo-mod-hubui-rule"><i></i>Vegan</span>
                  <span class="qrmo-mod-hubui-rule"><i></i>Fındık yok</span>
                </span>
                <span class="qrmo-mod-hubui-pane qrmo-mod-hubui-pane--list">
                  <span class="qrmo-mod-hubui-pane-t">Sonuçlar</span>
                  <span class="qrmo-mod-hubui-hit">Izgara sebze tabağı</span>
                  <span class="qrmo-mod-hubui-hit">Mercimek köftesi</span>
                </span>
              </span>
              ${cap}
            </span>`;
  } else if (slug === "qr-masa") {
    body = `
            <span class="qrmo-mod-hubui qrmo-mod-hubui--qr">
              <span class="qrmo-mod-hubui-bar">
                <span class="qrmo-mod-hubui-bar-t">QR Kodlar</span>
                <span class="qrmo-mod-hubui-field">Masa ara</span>
              </span>
              <span class="qrmo-mod-hubui-table">
                <span class="qrmo-mod-hubui-tr qrmo-mod-hubui-tr--h">${hubUiCell("Masa")}${hubUiCell("Adres")}${hubUiCell("Çıktı")}</span>
                <span class="qrmo-mod-hubui-tr is-on">${hubUiCell("Masa 12")}${hubUiCell("masa-12")}${hubUiCell("PNG · PDF")}</span>
                <span class="qrmo-mod-hubui-tr">${hubUiCell("ic-masa-3")}${hubUiCell("ic-masa-3")}${hubUiCell("PNG · PDF")}</span>
                <span class="qrmo-mod-hubui-tr">${hubUiCell("VIP Salon")}${hubUiCell("vip-salon")}${hubUiCell("PNG · PDF")}</span>
              </span>
              ${cap}
            </span>`;
  } else if (slug === "servis-paneli") {
    body = `
            <span class="qrmo-mod-hubui qrmo-mod-hubui--board">
              <span class="qrmo-mod-hubui-bar">
                <span class="qrmo-mod-hubui-bar-t">Servis Paneli</span>
                <span class="qrmo-mod-hubui-langs"><span class="is-on">Tümü</span><span>Sipariş</span><span>Garson</span></span>
              </span>
              <span class="qrmo-mod-hubui-kanban">
                <span class="qrmo-mod-hubui-kcol"><span class="qrmo-mod-hubui-pane-t">Bekliyor</span><span class="qrmo-mod-hubui-kc is-on"><b>Garson</b>Masa 4</span><span class="qrmo-mod-hubui-kc"><b>Hesap</b>Masa 9</span></span>
                <span class="qrmo-mod-hubui-kcol"><span class="qrmo-mod-hubui-pane-t">Hazırlanıyor</span><span class="qrmo-mod-hubui-kc"><b>Sipariş</b>Masa 12</span></span>
                <span class="qrmo-mod-hubui-kcol"><span class="qrmo-mod-hubui-pane-t">Serviste</span><span class="qrmo-mod-hubui-kc"><b>Sipariş</b>Masa 7</span></span>
              </span>
              ${cap}
            </span>`;
  } else if (slug === "masa-oturum-guvenligi") {
    body = `
            <span class="qrmo-mod-hubui qrmo-mod-hubui--session">
              <span class="qrmo-mod-hubui-bar">
                <span class="qrmo-mod-hubui-bar-t">Oturum limitleri</span>
              </span>
              <span class="qrmo-mod-hubui-split">
                <span class="qrmo-mod-hubui-pane">
                  <span class="qrmo-mod-hubui-pane-t">Kayıtlı masa</span>
                  <span class="qrmo-mod-hubui-hit is-on">Masa 7 · aktif</span>
                  <span class="qrmo-mod-hubui-kv"><small>En uzun oturum</small><b>90 dk</b></span>
                  <span class="qrmo-mod-hubui-kv"><small>Hareketsizlik</small><b>30 dk</b></span>
                </span>
                <span class="qrmo-mod-hubui-pane qrmo-mod-hubui-pane--list">
                  <span class="qrmo-mod-hubui-pane-t">Kayıtsız adres</span>
                  <span class="qrmo-mod-hubui-lock">Oturum gerekli</span>
                </span>
              </span>
              ${cap}
            </span>`;
  } else if (slug === "whatsapp-paket-siparis") {
    body = `
            <span class="qrmo-mod-hubui qrmo-mod-hubui--chat">
              <span class="qrmo-mod-hubui-bar">
                <span class="qrmo-mod-hubui-bar-t">WhatsApp mesajı</span>
              </span>
              <span class="qrmo-mod-hubui-thread">
                <span class="qrmo-mod-hubui-msg qrmo-mod-hubui-msg--user">2 x Adana Dürüm, 1 x Ayran. Toplam: 395 ₺. Ödeme: Nakit</span>
                <span class="qrmo-mod-hubui-msg qrmo-mod-hubui-msg--bot">Siparişinizi aldık, 35 dakikada adresinizde.</span>
                <span class="qrmo-mod-hubui-hit">Adres ve telefon mesajda</span>
              </span>
              ${cap}
            </span>`;
  } else if (slug === "menu-asistani") {
    body = `
            <span class="qrmo-mod-hubui qrmo-mod-hubui--chat">
              <span class="qrmo-mod-hubui-bar">
                <span class="qrmo-mod-hubui-bar-t">Menü Asistanı</span>
              </span>
              <span class="qrmo-mod-hubui-thread">
                <span class="qrmo-mod-hubui-msg qrmo-mod-hubui-msg--user">Acı olmayan bir ana yemek önerir misiniz?</span>
                <span class="qrmo-mod-hubui-msg qrmo-mod-hubui-msg--bot">Acısız girilmiş ürünlerden ızgara tavuk önerilebilir.</span>
                <span class="qrmo-mod-hubui-hit">Izgara tavuk · ana yemek</span>
              </span>
              ${cap}
            </span>`;
  } else if (slug === "qr-analytics") {
    body = `
            <span class="qrmo-mod-hubui qrmo-mod-hubui--chart">
              <span class="qrmo-mod-hubui-bar">
                <span class="qrmo-mod-hubui-bar-t">İstatistikler</span>
                <span class="qrmo-mod-hubui-langs"><span>Bugün</span><span class="is-on">Son 7 gün</span><span>Bu ay</span></span>
              </span>
              <span class="qrmo-mod-hubui-rank">
                <span class="qrmo-mod-hubui-pane-t">Ürün ilgisi</span>
                <span class="qrmo-mod-hubui-rk is-on"><span>Izgara tavuk</span><i style="--w:100%"></i></span>
                <span class="qrmo-mod-hubui-rk"><span>Serpme kahvaltı</span><i style="--w:72%"></i></span>
                <span class="qrmo-mod-hubui-rk"><span>Filtre kahve</span><i style="--w:58%"></i></span>
              </span>
              ${cap}
            </span>`;
  } else if (slug === "yorum-geri-bildirim") {
    body = `
            <span class="qrmo-mod-hubui qrmo-mod-hubui--reviews">
              <span class="qrmo-mod-hubui-bar">
                <span class="qrmo-mod-hubui-bar-t">Yorumlar</span>
                <span class="qrmo-mod-hubui-langs"><span>Tümü</span><span>Olumlu</span><span class="is-on">Olumsuz</span></span>
              </span>
              <span class="qrmo-mod-hubui-table">
                <span class="qrmo-mod-hubui-tr qrmo-mod-hubui-tr--h">${hubUiCell("Yorum")}${hubUiCell("Masa")}${hubUiCell("Durum")}</span>
                <span class="qrmo-mod-hubui-tr is-on">${hubUiCell("Servis bekledi.")}${hubUiCell("Masa 4")}${hubUiCell("Bekliyor", "qrmo-mod-hubui-st qrmo-mod-hubui-st--mute")}</span>
                <span class="qrmo-mod-hubui-tr">${hubUiCell("Masa düzeni iyiydi.")}${hubUiCell("Masa 9")}${hubUiCell("Yayında", "qrmo-mod-hubui-st")}</span>
              </span>
              ${cap}
            </span>`;
  } else if (slug === "menu-muhendisligi") {
    body = `
            <span class="qrmo-mod-hubui qrmo-mod-hubui--matrix">
              <span class="qrmo-mod-hubui-bar">
                <span class="qrmo-mod-hubui-bar-t">Menü performansı</span>
              </span>
              <span class="qrmo-mod-hubui-quads">
                <span class="qrmo-mod-hubui-quad"><b>Yıldız</b><small>Izgara tavuk</small></span>
                <span class="qrmo-mod-hubui-quad is-on"><b>Gizli fırsat</b><small>Künefe</small></span>
                <span class="qrmo-mod-hubui-quad"><b>Çok satan</b><small>Mercimek çorbası</small></span>
                <span class="qrmo-mod-hubui-quad"><b>Zayıf performans</b><small>Örnek ürün</small></span>
              </span>
              ${cap}
            </span>`;
  } else {
    throw new Error("Hub kutu görseli yok: " + slug);
  }
  return `<span class="qrmo-mod-hubbox-art" aria-hidden="true">${body}</span>`;
}

function hubCatRail(mods, cat) {
  const boxes = join(mods, (m) => `
        <li data-qrmo-hubrail-card>
          <a class="qrmo-mod-hubbox" href="${m.slug}/">
            <span class="qrmo-mod-hubbox-top">
              <span class="qrmo-mod-hubbox-ico" aria-hidden="true">${hubBoxIcon(m.slug)}</span>
              <span class="qrmo-mod-hubbox-copy">
                <h3>${esc(m.name)}</h3>
                <span class="qrmo-mod-hubbox-d">${esc(m.tagline)}</span>
              </span>
            </span>
            ${hubBoxUi(m.slug)}
            <span class="qrmo-mod-hubbox-go">Modülü inceleyin${ICON.arrow}</span>
          </a>
        </li>`);
  const prev = cat.id === "menu" ? "Önceki menü modülleri" : `Önceki ${cat.name} modülleri`;
  const next = cat.id === "menu" ? "Sonraki menü modülleri" : `Sonraki ${cat.name} modülleri`;
  const track = cat.id === "menu" ? "Menü modül kutuları" : `${cat.name} modül kutuları`;
  return `
      <div class="qrmo-mod-hubrail" data-qrmo-hubrail="${esc(cat.id)}">
        <div class="qrmo-mod-hubrail-nav">
          <button type="button" class="qrmo-mod-hubrail-btn" data-qrmo-hubrail-dir="-1" aria-label="${esc(prev)}">${ICON.prev}</button>
          <button type="button" class="qrmo-mod-hubrail-btn" data-qrmo-hubrail-dir="1" aria-label="${esc(next)}">${ICON.next}</button>
        </div>
        <ul class="qrmo-mod-hubrail-track" data-qrmo-hubrail-track aria-label="${esc(track)}">${boxes}
          <li class="qrmo-mod-hubrail-end" aria-hidden="true"></li>
        </ul>
      </div>`;
}

function hubRailsScript() {
  return `
      <script>
(function () {
  var rails = document.querySelectorAll("[data-qrmo-hubrail]");
  var byId = {};
  Array.prototype.forEach.call(rails, bindRail);
  function bindRail(root) {
    var id = root.getAttribute("data-qrmo-hubrail") || "";
    var track = root.querySelector("[data-qrmo-hubrail-track]");
    if (!track) return;
    var userMoved = false;
    function alignStart() {
      track.scrollLeft = 0;
    }
    function markMoved() {
      userMoved = true;
    }
    function reduce() {
      return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }
    function items() {
      return Array.prototype.slice.call(track.querySelectorAll("[data-qrmo-hubrail-card]"));
    }
    function leadIndex() {
      var origin = track.getBoundingClientRect().left + 1;
      var list = items();
      var i, best = 0, bestScore = Infinity;
      for (i = 0; i < list.length; i++) {
        var d = list[i].getBoundingClientRect().left - origin;
        var score = d >= -8 ? Math.abs(d) : Math.abs(d) + 80;
        if (score < bestScore) { bestScore = score; best = i; }
      }
      return best;
    }
    function scrollToIndex(i) {
      var list = items();
      if (!list.length) return;
      i = Math.max(0, Math.min(list.length - 1, i));
      var dest;
      if (i <= 0) dest = 0;
      else if (i >= list.length - 1) dest = Math.max(0, track.scrollWidth - track.clientWidth);
      else dest = list[i].getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft;
      track.scrollTo({ left: dest, behavior: reduce() ? "auto" : "smooth" });
    }
    function step(dir) {
      userMoved = true;
      scrollToIndex(leadIndex() + (Number(dir) || 0));
    }
    root.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-qrmo-hubrail-dir]");
      if (!btn || !root.contains(btn)) return;
      step(btn.getAttribute("data-qrmo-hubrail-dir"));
    });
    root.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
    });
    track.addEventListener("pointerdown", markMoved, { passive: true });
    track.addEventListener("wheel", markMoved, { passive: true });
    track.addEventListener("touchstart", markMoved, { passive: true });
    function enter() {
      alignStart();
      requestAnimationFrame(alignStart);
    }
    byId[id] = {
      enter: enter,
      pin: function () { if (!userMoved) alignStart(); }
    };
    alignStart();
    requestAnimationFrame(function () {
      if (!userMoved) alignStart();
    });
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest("a");
    if (!a) return;
    var href = a.getAttribute("href") || "";
    var hash = a.hash || (href.charAt(0) === "#" ? href : "");
    var id = hash.charAt(0) === "#" ? hash.slice(1) : "";
    if (id && byId[id]) byId[id].enter();
  });
  window.addEventListener("hashchange", function () {
    var id = (location.hash || "").slice(1);
    if (id && byId[id]) byId[id].enter();
  });
  window.addEventListener("pageshow", function (e) {
    if (e.persisted) return;
    Object.keys(byId).forEach(function (k) { byId[k].pin(); });
  });
})();
      </script>`;
}

function hubCloseGlow() {
  const orbs = ["a", "b", "c", "d"].map((id) => `<span class="qrmo-mod-close-orb qrmo-mod-close-orb--${id}"></span>`).join("");
  const sparks = [1, 2, 3, 4, 5, 6, 7].map((n) => `<span class="qrmo-mod-close-spark qrmo-mod-close-spark--${n}"></span>`).join("");
  return `<div class="qrmo-mod-close-glow" aria-hidden="true">${orbs}${sparks}</div>`;
}

function hubCloseEnterScript() {
  return `<script>
(function () {
  var box = document.querySelector(".qrmo-mod-close--hub");
  if (!box) return;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) return;
  box.setAttribute("data-qrmo-close-enter", "wait");
  var io = new IntersectionObserver(function (entries) {
    var e = entries[0];
    if (!e || !e.isIntersecting) return;
    box.setAttribute("data-qrmo-close-enter", "in");
    io.disconnect();
  }, { threshold: 0.16, rootMargin: "0px 0px -6% 0px" });
  io.observe(box);
  window.setTimeout(function () {
    if (box.getAttribute("data-qrmo-close-enter") === "wait") {
      box.setAttribute("data-qrmo-close-enter", "in");
      try { io.disconnect(); } catch (err) {}
    }
  }, 1200);
})();
      </script>`;
}

/* =========================================================
   ORTAK SAYFA PARÇALARI
========================================================= */

function head({ title, description, url, breadcrumb, cssPath, extraHead = "", graph = [] }) {
  const ld = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: breadcrumb.map((b, i) => ({ "@type": "ListItem", position: i + 1, name: b[0], item: b[1] }))
  };
  return `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">
<meta name="theme-color" content="#FDFBF5">
<meta name="color-scheme" content="light">
<link rel="canonical" href="${esc(url)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(MOD.site.brand)}">
<meta property="og:locale" content="tr_TR">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="https://qrmenuofficial.com/assets/brand/og-default.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="https://qrmenuofficial.com/assets/brand/og-default.jpg">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<link rel="stylesheet" href="${cssPath}">
${extraHead ? extraHead + "\n" : ""}<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>${graph.length ? `\n<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c")}</script>` : ""}
</head>`;
}

/* Site başlığı ve alt bilgisi global/ altındadır (global/render.mjs); sayfalara
   applyGlobal() ile yerleştirilir. Modül sayfalarında kendi header/footer'ı yoktur. */

function crumbs(items) {
  return `<nav class="qrmo-mod-crumbs qrmo-mod-inner" aria-label="Sayfa konumu"><ol>${join(items, (c, i) => (i === items.length - 1
    ? `<li aria-current="page">${esc(c[0])}</li>`
    : `<li><a href="${c[1]}">${esc(c[0])}</a></li>`))}</ol></nav>`;
}

const kicker = (t, extra = "") => `<p class="qrmo-mod-kicker${extra}">${esc(t)}</p>`;
const caveat = (t) => (t ? `<p class="qrmo-mod-caveat">${ICON.info}<span>${esc(t)}</span></p>` : "");

function ctaRow(rel, back, { dark = false, modulesLabel, secondary, primary } = {}) {
  const second = secondary ? { href: rel + secondary.path, label: secondary.label } : { href: back, label: modulesLabel || MOD.site.modulesLabel };
  const first = primary ? { href: rel + primary.path, label: primary.label } : { href: rel + "paketler/", label: MOD.site.pricingLabel };
  return `<div class="qrmo-mod-actions">
          <a class="qrmo-mod-cta${dark ? " qrmo-mod-cta--ondark" : ""}" href="${first.href}"><span>${esc(first.label)}</span>${ICON.arrow}</a>
          <a class="qrmo-mod-textlink${dark ? " qrmo-mod-textlink--ondark" : ""}" href="${second.href}"><span>${esc(second.label)}</span>${ICON.arrow}</a>
        </div>`;
}

/* SSS cevap parçaları → düz metin / HTML. Bağlantılar kökten ("/moduller/x/") gelir; sayfa derinliğine göre göreli yapılır. */
const faqText = (q) => q.answer.map((p) => (p.type === "link" ? p.label : p.value)).join("");
const faqHtml = (q, rel) => q.answer.map((p) => (p.type === "link"
  ? `<a href="${esc(p.href.startsWith("/") ? rel + p.href.slice(1) : p.href)}">${esc(p.label)}</a>`
  : esc(p.value))).join("");

/* Modül Design V2: numaralı bölüm işaretçileri (yalnızca designV2 modüllerde). */
const V2_MARKER_LABEL = { story: "story", stage: "stage", capabilities: "capabilities", details: "AYRINTILAR" };

function v2Marker(m, ctx, sectionKey) {
  if (!m.designV2) return "";
  const src = V2_MARKER_LABEL[sectionKey];
  const label = src === "AYRINTILAR" ? src : (m[src] && m[src].kicker);
  if (!label) return "";
  ctx.v2MarkerN = (ctx.v2MarkerN || 0) + 1;
  return `<div class="qrmo-mod-v2-marker"><span class="qrmo-mod-v2-marker-t">${pad(ctx.v2MarkerN)} — ${esc(up(label))}</span><span class="qrmo-mod-v2-marker-rule" aria-hidden="true"></span></div>`;
}

function v2SkipKicker(m, sectionKey) {
  return Boolean(m.designV2 && V2_MARKER_LABEL[sectionKey]);
}

function v2InnerOpen(m, ctx, sectionKey, extraInnerClass = "", mainClass = "") {
  const extra = extraInnerClass ? ` ${extraInnerClass}` : "";
  const main = mainClass ? ` qrmo-mod-v2-main ${mainClass}` : " qrmo-mod-v2-main";
  if (!m.designV2 || !V2_MARKER_LABEL[sectionKey]) return `<div class="qrmo-mod-inner${extra}">`;
  return `<div class="qrmo-mod-inner qrmo-mod-v2-inner${extra}">${v2Marker(m, ctx, sectionKey)}<div class="${main.trim()}">`;
}

function v2InnerClose(m, sectionKey) {
  if (!m.designV2 || !V2_MARKER_LABEL[sectionKey]) return "</div>";
  return "</div></div>";
}

function v2SecClass(m, sectionKey) {
  return m.designV2 && V2_MARKER_LABEL[sectionKey] ? " qrmo-mod-v2-sec" : "";
}

/* Modül context nav — V2 işaretçileriyle aynı etiket kaynağı. */
const CTX_NAV_SKIP = new Set(["hero", "related", "closing"]);

function ctxNavSectionLabel(m, sectionKey) {
  if (sectionKey === "details") return "AYRINTILAR";
  if (m.designV2 && V2_MARKER_LABEL[sectionKey]) {
    const src = V2_MARKER_LABEL[sectionKey];
    if (src === "AYRINTILAR") return src;
    const sec = m[src];
    return sec && sec.kicker ? sec.kicker : "";
  }
  const sec = m[sectionKey];
  return sec && sec.kicker ? sec.kicker : "";
}

function ctxNavSectionHash(sectionKey) {
  if (sectionKey === "details") return "ayrintilar";
  if (sectionKey === "capabilities") return "qrmo-mod-caps-h";
  return `qrmo-mod-${sectionKey}-h`;
}

function ctxNavSections(m) {
  return m.order
    .filter((key) => !CTX_NAV_SKIP.has(key) && (key === "details" || m[key]))
    .map((key) => {
      const label = ctxNavSectionLabel(m, key);
      if (!label) return null;
      return { key, label, hash: ctxNavSectionHash(key) };
    })
    .filter(Boolean);
}

function moduleContextNav(_m) {
  /* Context nav yalnızca anasayfa modül bölgesinde; detay sayfalarında yok. */
  return "";
}

/* =========================================================
   MODÜL SAYFASI BÖLÜMLERİ
========================================================= */

/* =========================================================
   V3 ŞABLON — cihaz vitrini (telefon / panel), tek bileşen, her sayfada aynı.
   Ekranlar mevcut mock verisinden (hero, stage, story, proof) toplanır.
========================================================= */

function flatDevices(v, out) {
  if (!v) return;
  if (v.frame === "scene") (v.items || []).forEach((i) => flatDevices(i, out));
  else if (!out.includes(v)) out.push(v);
}
function devicesOf(m) {
  const out = [];
  [m.hero.visual, m.stage && m.stage.visual, m.story && m.story.visual, m.proof && m.proof.visual].forEach((v) => flatDevices(v, out));
  return out;
}
const DEVICE_CAP = { phone: "Misafirin telefonunda", window: "", card: "Basılı çıktı" };
const deviceCap = (d) => d.label || (DEVICE_CAP[d.kind || d.frame] ?? "Örnek ekran");
const capJoin = (pre, c) => (c ? `${pre}: ${c}` : pre);

function showcase(m, { mode = "auto", chips = [], screenChips = null, id, phoneFirst = false, note = true }) {
  const devs = devicesOf(m);
  if (!devs.length) return "";
  const start = phoneFirst ? Math.max(0, devs.findIndex((d) => (d.kind || d.frame) === "phone")) : 0;
  const sid = `qrmo-v3-${id}`;
  return `<div class="qrmo-v3-show" data-v3-show="${mode}"${screenChips ? ' data-v3-max="1"' : ""} id="${sid}">
        <div class="qrmo-v3-glow" aria-hidden="true"></div>
        <div class="qrmo-v3-stage">${join(devs, (d, i) => `
          <figure class="qrmo-v3-screen${i === start ? " is-active" : ""}" data-v3-screen="${i}" data-kind="${esc(d.kind || d.frame)}" role="img" aria-label="${esc(capJoin(deviceCap(d), `${d.frame === "shot" && d.alt ? d.alt + ", ekran" : "temsili ekran"} ${i + 1} / ${devs.length}`))}"${i === start ? "" : ' aria-hidden="true"'}>
            <div class="qrmo-v3-fit">${i === start && id === "hero" ? frame(d) : frame(d).replace(/loading="eager"/g, 'loading="lazy"')}</div>${((screenChips && screenChips[i]) || []).slice(0, 2).map((c, k) => `
            <span class="qrmo-v3-chip qrmo-v3-chip--${"ab"[k]}" aria-hidden="true">${ICON.check}<span>${esc(c)}</span></span>`).join("")}
          </figure>`)}
        </div>${chips.map((c, i) => `
        <span class="qrmo-v3-chip qrmo-v3-chip--${"ab"[i]}" aria-hidden="true">${ICON.check}<span>${esc(c)}</span></span>`).join("")}
        <div class="qrmo-v3-bar">
          <div class="qrmo-v3-dots" role="group" aria-label="Ekran seçimi">${join(devs, (d, i) => `<button type="button" class="qrmo-v3-dot${i === start ? " is-active" : ""}" data-v3-dot="${i}" aria-label="${esc(capJoin(`Ekran ${i + 1} / ${devs.length}`, deviceCap(d)))}" aria-pressed="${i === start}"><i></i></button>`)}</div>
          <p class="qrmo-v3-live" data-v3-live aria-live="polite">${esc(deviceCap(devs[start]))}</p>
        </div>
${note ? `        <p class="qrmo-v3-note">${esc(m.shotNote || MOD.mockCaptionShort || "Temsili arayüz · örnek içerik")}</p>\n` : ""}      </div>`;
}

/* Özellik kartı ikonları (24×24, çizgi) */
const FEAT_ICON = Object.fromEntries(Object.entries({
  list: '<path d="M8 6h12M8 12h12M8 18h12"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  tag: '<path d="M3 12V4h8l10 10-8 8z"/><path d="M7.5 8h.01"/>',
  spark: '<path d="M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4z"/>',
  filter: '<path d="M4 5h16l-6 8v6l-4-2v-4z"/>',
  qr: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><path d="M14 14h3v3h3M14 20h.01M20 20h.01"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 21h4"/>',
  shield: '<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/><path d="m9 12 2 2 4-4"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  flag: '<path d="M5 21V4M5 5h12l-2 4 2 4H5"/>',
  download: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
  chart: '<path d="M4 20V4M4 20h16"/><path d="M8 16v-4M12 16V8M16 16v-6"/>',
  sliders: '<path d="M4 8h10M18 8h2M4 16h2M10 16h10"/><circle cx="16" cy="8" r="2"/><circle cx="8" cy="16" r="2"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4-4"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="m8 12.5 3 3 5-6"/>',
  chat: '<path d="M5 6h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H10l-5 4V7a1 1 0 0 1 1-1z"/>',
  cart: '<path d="M3 4h2l2 12h11l2-8H7"/><circle cx="9" cy="20" r="1.5"/><circle cx="17" cy="20" r="1.5"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.5 3-6 6-6s6 2.5 6 6"/><path d="M16 5a3.5 3.5 0 0 1 0 6M18 14c2 .8 3 3 3 6"/>',
  kanban: '<rect x="4" y="4" width="4.5" height="16" rx="1"/><rect x="9.8" y="4" width="4.5" height="11" rx="1"/><rect x="15.5" y="4" width="4.5" height="7" rx="1"/>',
  lock: '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V8a4 4 0 0 1 8 0v2"/>',
  star: '<path d="m12 4 2.4 5 5.4.7-4 3.8 1 5.4L12 16.3 7.2 18.9l1-5.4-4-3.8 5.4-.7z"/>',
  form: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/>',
  calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/>',
  trend: '<path d="M4 17l5-5 4 4 7-8"/><path d="M15 8h5v5"/>'
}).map(([k, d]) => [k, `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${d}</svg>`]));

const SECTION = {

  hero(m, ctx) {
    const h = m.hero;
    if (ctx.v3) {
      return `
  <section class="qrmo-mod-sec qrmo-v3-hero${m.shotNote ? " qrmo-v3-hero--real" : ""}" aria-labelledby="qrmo-mod-h1">
    <div class="qrmo-v3-hero-bg" aria-hidden="true"></div>
    <div class="qrmo-mod-inner qrmo-v3-hero-grid">
      <div class="qrmo-v3-hero-copy">
        <p class="qrmo-mod-kicker qrmo-mod-kicker--hero"><span>${esc(h.kicker || up(catById[m.category].name))}</span><span class="qrmo-mod-kicker-pkg">${esc(pkgShort(ctx.minIdx))}</span></p>
        <h1 class="qrmo-mod-h1" id="qrmo-mod-h1">${h.accent && h.h1.endsWith(h.accent) ? esc(h.h1.slice(0, -h.accent.length)) + `<span class="qrmo-v3-accent">${esc(h.accent)}</span>` : esc(h.h1)}</h1>
        <p class="qrmo-mod-lead">${esc(h.lead)}</p>${h.points ? `
        <ul class="qrmo-v3-points">${h.points.map((pt) => `<li><span class="qrmo-v3-pt-ico" aria-hidden="true">${FEAT_ICON[pt.ico]}</span><span>${esc(pt.t)}</span></li>`).join("")}</ul>` : ""}
        ${ctaRow(ctx.rel, "../", { modulesLabel: m.modulesLabel, secondary: m.cta && m.cta.secondary, primary: m.cta && m.cta.primary })}
      </div>
      <div class="qrmo-v3-hero-visual">
        ${showcase(m, { mode: "auto", chips: h.screenChips ? [] : (h.proof || []).slice(0, 2), screenChips: h.screenChips, id: "hero", phoneFirst: true, note: false })}
      </div>
    </div>
  </section>`;
    }
    return `
  <section class="qrmo-mod-sec qrmo-mod-hero qrmo-mod-hero--${h.layout}${m.designV2 ? " qrmo-mod-hero--v2" : ""}" aria-labelledby="qrmo-mod-h1">
    <div class="qrmo-mod-inner qrmo-mod-hero-grid">
      <div class="qrmo-mod-hero-copy">
        <p class="qrmo-mod-kicker qrmo-mod-kicker--hero"><span>${esc(h.kicker || up(catById[m.category].name))}</span><span class="qrmo-mod-kicker-pkg">${esc(pkgShort(ctx.minIdx))}</span></p>
        <h1 class="qrmo-mod-h1" id="qrmo-mod-h1">${esc(h.h1)}</h1>
        <p class="qrmo-mod-lead">${esc(h.lead)}</p>
        <ul class="qrmo-mod-proof">${join(h.proof, (p) => `<li>${ICON.check}<span>${esc(p)}</span></li>`)}</ul>
        ${ctaRow(ctx.rel, "../", { modulesLabel: m.modulesLabel, secondary: m.cta && m.cta.secondary })}
      </div>
      <div class="qrmo-mod-hero-visual">
      ${figure(h.visual, { caption: MOD.mockCaption, cls: "qrmo-mod-fig--hero" })}
      </div>
    </div>
  </section>`;
  },

  flow(m, ctx) {
    const f = m.flow;
    const n = devicesOf(m).length;
    return `
  <section class="qrmo-mod-sec qrmo-v3-flow" aria-labelledby="qrmo-v3-flow-h" data-v3-flow style="--n:${f.steps.length}">
    <div class="qrmo-mod-inner">
      <div class="qrmo-v3-flow-panel">
        <header class="qrmo-v3-flow-head">
          <p class="qrmo-v3-eyebrow">NASIL ÇALIŞIR</p>
          <h2 class="qrmo-v3-h2" id="qrmo-v3-flow-h">${esc(f.title)}</h2>
        </header>
        <div class="qrmo-v3-flow-grid">
          <ol class="qrmo-v3-steps">${join(f.steps, (st, i) => {
            if (st.screen >= n) problems.push(`${m.slug}: flow adımı ${i + 1} ekran ${st.screen} yok (${n} ekran)`);
            return `
            <li class="qrmo-v3-step${i === 0 ? " is-active" : ""}" data-v3-step="${st.screen}" tabindex="0">
              <span class="qrmo-v3-step-n" aria-hidden="true">${pad(i + 1)}${st.who ? `<span class="qrmo-v3-step-who"><i class="qrmo-v3-sep"> · </i>${esc(st.who)}</span>` : ""}</span>
              <h3 class="qrmo-v3-step-h">${st.mt ? `<span class="qrmo-v3-dsk">${esc(st.t)}</span><span class="qrmo-v3-mob">${esc(st.mt)}</span>` : esc(st.t)}</h3>${st.sub ? `
              <p class="qrmo-v3-step-sub qrmo-v3-mob-only">${esc(st.sub)}</p>` : ""}
              ${(() => { const d = devicesOf(m)[st.screen]; return st.img && d ? `<span class="qrmo-v3-step-shot qrmo-v3-step-shot--${esc(d.kind)}" aria-hidden="true"><img src="${st.img}" width="${st.imgW || [1050, 856, 810, 856][st.screen] || 780}" height="${st.imgH || [840, 685, 648, 685][st.screen] || 624}" alt="" loading="lazy" decoding="async"></span>` : ""; })()}
              <p class="qrmo-v3-step-d">${st.md ? `<span class="qrmo-v3-dsk">${esc(st.d)}</span><span class="qrmo-v3-mob">${esc(st.md)}</span>` : esc(st.d)}</p>${st.points ? `
              <ul class="qrmo-v3-step-pts">${st.points.map((x) => `<li>${ICON.check}<span>${esc(x)}</span></li>`).join("")}</ul>` : ""}
            </li>`;
          })}
          </ol>
          <div class="qrmo-v3-flow-dev">
            ${showcase(m, { mode: "ctrl", id: "flow", note: false })}
          </div>
        </div>
        <div class="qrmo-v3-fprog" aria-hidden="true"><span class="qrmo-v3-fprog-n"><b data-fprog-cur>01</b> / ${pad(f.steps.length)}</span><span class="qrmo-v3-fprog-bar"><i data-fprog-bar></i></span><span class="qrmo-v3-fhint">Kaydırın <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M6 13l6 6 6-6"/></svg></span></div>
      </div>
    </div>
  </section>`;
  },

  answer(m) {
    const a = m.answer;
    return `
  <section class="qrmo-mod-sec qrmo-v3-sec qrmo-v3-intro" aria-labelledby="qrmo-mod-ans-h">
    <div class="qrmo-mod-inner">
      <div class="qrmo-v3-narrow">
        <h2 class="qrmo-v3-h2" id="qrmo-mod-ans-h">${esc(a.title)}</h2>
        <p class="qrmo-v3-p">${esc(a.text)}</p>
      </div>
    </div>
  </section>`;
  },

  gaps(m, ctx) {
    const g = m.gaps;
    const rows = g.rows.slice(0, 3);
    return `
  <section class="qrmo-mod-sec qrmo-v3-sec" aria-labelledby="qrmo-mod-gaps-h">
    <div class="qrmo-mod-inner">
      <header class="qrmo-v3-head">
        <p class="qrmo-v3-eyebrow">${esc(g.kicker)}</p>
        <h2 class="qrmo-v3-h2" id="qrmo-mod-gaps-h">${esc(g.title)}</h2>
      </header>
      <ul class="qrmo-v3-pains">${join(rows, (r) => `
        <li class="qrmo-v3-pain">
          <span class="qrmo-v3-pain-n" aria-hidden="true">${pad(rows.indexOf(r) + 1)}</span>
          <p class="qrmo-v3-pain-now"><span>${esc(g.cols[0])}</span>${esc(r.now)}</p>
          <span class="qrmo-v3-pain-arr" aria-hidden="true">${ICON.arrow}</span>
          <p class="qrmo-v3-pain-fix"><span>${esc(g.cols[1])}</span>${esc(r.next)}</p>
        </li>`)}
      </ul>${g.cta ? `
      <div class="qrmo-v3-sec-cta">
        <a class="qrmo-mod-cta" href="${ctx.rel}${g.cta.path}"><span>${esc(g.cta.label)}</span>${ICON.arrow}</a>
      </div>` : ""}
    </div>
  </section>`;
  },

  reviews(m) {
    return `
  <section class="qrmo-mod-sec qrmo-v3-sec qrmo-v3-reviews">
    <div class="qrmo-mod-inner">
      <script>window.QRMO_REVIEWS_OVERRIDE = ${JSON.stringify(m.reviews).replace(/</g, "\\u003c")};</script>
      <section id="qrmo-reviews-v1" aria-labelledby="qrmo-reviews-v1-title" hidden>
        <div class="qrmo-rv__head">
          <div>
            <p class="qrmo-rv__eyebrow">QR Menu Official • İşletmeciler</p>
            <h2 id="qrmo-reviews-v1-title" class="qrmo-rv__title">Kullanan işletmeler ne diyor?</h2>
            <p class="qrmo-rv__lead">Menü yönetiminde günlük işleyişin nasıl değiştiğini onlardan dinleyin.</p>
            <p class="qrmo-rv__proof"><span aria-hidden="true"></span><strong data-rv-proof></strong></p>
          </div>
          <div class="qrmo-rv__ctrl">
            <span class="qrmo-rv__count" data-rv-count aria-live="polite"></span>
            <span class="qrmo-rv__btns">
              <button type="button" class="qrmo-rv__btn" data-rv-prev aria-label="Önceki yorum"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></button>
              <button type="button" class="qrmo-rv__btn" data-rv-next aria-label="Sonraki yorum"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>
            </span>
          </div>
        </div>
        <div class="qrmo-rv__track" data-rv-track role="list" tabindex="0" aria-label="Müşteri yorumları"></div>
      </section>
    </div>
  </section>`;
  },

  shift(m) {
    const s = m.shift;
    return `
  <section class="qrmo-mod-sec qrmo-mod-shift" aria-labelledby="qrmo-mod-shift-h">
    <div class="qrmo-mod-inner">
      <header class="qrmo-mod-sechead">
        ${kicker(s.kicker)}
        <h2 class="qrmo-mod-h2 qrmo-mod-h2--xl" id="qrmo-mod-shift-h">${esc(s.title)}</h2>
      </header>
      <div class="qrmo-mod-shift-cols" aria-hidden="true"><span>${esc(s.cols[0])}</span><span>${esc(s.cols[1])}</span></div>
      <ol class="qrmo-mod-shift-list">${join(s.rows, (r) => `
        <li>
          <p class="qrmo-mod-shift-now"><span class="qrmo-mod-shift-lbl">${esc(s.cols[0])}</span>${esc(r.now)}</p>
          <span class="qrmo-mod-shift-arrow" aria-hidden="true">${ICON.arrow}</span>
          <p class="qrmo-mod-shift-next"><span class="qrmo-mod-shift-lbl">${esc(s.cols[1])}</span>${esc(r.next)}</p>
        </li>`)}
      </ol>
    </div>
  </section>`;
  },

  stage(m, ctx) {
    const s = m.stage;
    if (s.callouts.length > 3) problems.push(`${m.slug}: stage.callouts 3'ten fazla`);
    return `
  <section class="qrmo-mod-sec qrmo-mod-stage-sec${v2SecClass(m, "stage")}" aria-labelledby="qrmo-mod-stage-h">
    ${v2InnerOpen(m, ctx, "stage")}
      <div class="qrmo-mod-stage qrmo-mod-stage--${s.theme} qrmo-mod-stage--${s.layout}">
        <header class="qrmo-mod-stage-head">
          ${v2SkipKicker(m, "stage") ? "" : kicker(s.kicker)}
          <h2 class="qrmo-mod-h2 qrmo-mod-h2--l" id="qrmo-mod-stage-h">${esc(s.title)}</h2>
          <p class="qrmo-mod-text">${esc(s.text)}</p>
          ${caveat(s.note)}
        </header>
        <div class="qrmo-mod-stage-visual">
        ${figure(s.visual)}
        </div>
        <ol class="qrmo-mod-callouts">${join(s.callouts, (c, i) => `
          <li><span class="qrmo-mod-num" aria-hidden="true">${i + 1}</span><h3>${esc(c.t)}</h3><p>${esc(c.d)}</p></li>`)}
        </ol>
      </div>
    ${v2InnerClose(m, "stage")}
  </section>`;
  },

  story(m, ctx) {
    const s = m.story;
    const headHtml = `
      <header class="qrmo-mod-sechead${s.type === "pipeline" ? " qrmo-mod-sechead--center" : ""}">
        ${v2SkipKicker(m, "story") ? "" : kicker(s.kicker)}
        <h2 class="qrmo-mod-h2 qrmo-mod-h2--l" id="qrmo-mod-story-h">${esc(s.title)}</h2>
        ${s.text ? `<p class="qrmo-mod-text">${esc(s.text)}</p>` : ""}
      </header>`;
    let body = "";
    if (s.type === "pipeline") {
      body = `
      <ol class="qrmo-mod-pipe qrmo-mod-pipe--${s.nodes.length}">${join(s.nodes, (n, i) => `
        <li><span class="qrmo-mod-pipe-n" aria-hidden="true">${pad(i + 1)}</span><h3>${esc(n.t)}</h3><p>${esc(n.d)}</p></li>`)}
      </ol>${s.note ? `<div class="qrmo-mod-pipe-note">${caveat(s.note)}</div>` : ""}`;
    } else if (s.type === "pairs") {
      body = `
      <div class="qrmo-mod-pairs">
        <div class="qrmo-mod-pairs-head" aria-hidden="true"><span></span><span>${esc(s.cols[0])}</span><span>${esc(s.cols[1])}</span></div>
        <ul class="qrmo-mod-pairs-list">${join(s.rows, (r) => `
          <li>
            <h3 class="qrmo-mod-pairs-k">${esc(r.k)}</h3>
            <p class="qrmo-mod-pairs-a"><span class="qrmo-mod-pairs-lbl">${esc(s.cols[0])}</span>${esc(r.a)}</p>
            <p class="qrmo-mod-pairs-b"><span class="qrmo-mod-pairs-lbl">${esc(s.cols[1])}</span>${esc(r.b)}</p>
          </li>`)}
        </ul>
      </div>${caveat(s.note)}`;
    } else if (s.type === "compare") {
      const alt = "Temsili çizim: aynı ürün kartı " + s.cards.map((c) => c.label).join(", ") + " dillerinde; ürün adı, kategori, porsiyon, alerjen ve fiyat seçilen dilde.";
      body = `
      <figure class="qrmo-mod-fig qrmo-mod-compare-fig">
        <div class="qrmo-mod-shot qrmo-mod-compare" role="img" aria-label="${esc(alt)}">${join(s.cards, (c) => `
          <div class="qm-lcard"><span class="qm-lcard-lbl">${esc(c.label)}</span>
            <div class="qm-lcard-in"${c.rtl ? ' dir="rtl" lang="ar"' : ""}><span class="qm-detail-img"></span><small>${esc(c.c)}</small><strong>${esc(c.n)}</strong><span class="qm-lcard-m">${esc(c.m)}</span><span class="qm-lcard-a">${esc(c.a)}</span><b>${esc(c.p)}</b></div>
          </div>`)}
        </div>
        <figcaption class="qrmo-mod-cap">${esc(s.note)}</figcaption>
      </figure>`;
    } else if (s.type === "timeline") {
      body = `
      <div class="qrmo-mod-tl-wrap">
        <ol class="qrmo-mod-tl">${join(s.steps, (st, i) => `
          <li><span class="qrmo-mod-tl-n" aria-hidden="true">${pad(i + 1)}</span><div><h3>${esc(st.t)}</h3><p>${esc(st.d)}</p></div></li>`)}
        </ol>
        ${s.visual ? `<div class="qrmo-mod-tl-visual">${figure(s.visual)}</div>` : ""}
      </div>`;
    } else throw new Error(`[${m.slug}] bilinmeyen story.type: ${s.type}`);
    return `
  <section class="qrmo-mod-sec qrmo-mod-story qrmo-mod-story--${s.type}${v2SecClass(m, "story")}" aria-labelledby="qrmo-mod-story-h">
    ${v2InnerOpen(m, ctx, "story")}${headHtml}${body}
    ${v2InnerClose(m, "story")}
  </section>`;
  },

  capabilities(m, ctx) {
    const c = m.capabilities;
    if (c.items.length !== 3) problems.push(`${m.slug}: capabilities 3 madde olmalı`);
    const body = `
      <header class="qrmo-mod-sechead">
        ${v2SkipKicker(m, "capabilities") ? "" : kicker(c.kicker)}
        <h2 class="qrmo-mod-h2 qrmo-mod-h2--m" id="qrmo-mod-caps-h">${esc(c.title)}</h2>
      </header>
      <ul class="qrmo-mod-caps-list">${join(c.items, (it, i) => `
        <li><span class="qrmo-mod-caps-i" aria-hidden="true">${pad(i + 1)}</span><h3>${esc(it.t)}</h3><p>${esc(it.d)}</p></li>`)}
      </ul>`;
    if (m.designV2) {
      return `
  <section class="qrmo-mod-sec qrmo-mod-caps${v2SecClass(m, "capabilities")}" aria-labelledby="qrmo-mod-caps-h">
    ${v2InnerOpen(m, ctx, "capabilities", "", "qrmo-mod-caps-grid")}${body}
    ${v2InnerClose(m, "capabilities")}
  </section>`;
    }
    return `
  <section class="qrmo-mod-sec qrmo-mod-caps" aria-labelledby="qrmo-mod-caps-h">
    <div class="qrmo-mod-inner qrmo-mod-caps-grid">${body}
    </div>
  </section>`;
  },

  proof(m) {
    const p = m.proof;
    return `
  <section class="qrmo-mod-sec qrmo-mod-proofsec" aria-labelledby="qrmo-mod-proof-h">
    <div class="qrmo-mod-inner qrmo-mod-proofgrid${p.visual ? " has-visual" : ""}">
      <div class="qrmo-mod-proof-copy">
        ${kicker(p.kicker)}
        <h2 class="qrmo-mod-h2 qrmo-mod-h2--l" id="qrmo-mod-proof-h">${esc(p.title)}</h2>
        <p class="qrmo-mod-text">${esc(p.text)}</p>
      </div>
      ${p.visual ? `<div class="qrmo-mod-proof-visual">${figure(p.visual)}</div>` : ""}
      <dl class="qrmo-mod-facts">${join(p.facts, (f) => `
        <div><dt>${esc(f.v)}</dt><dd>${esc(f.l)}</dd></div>`)}
      </dl>
      ${p.note ? `<div class="qrmo-mod-proof-note">${caveat(p.note)}</div>` : ""}
    </div>
  </section>`;
  },

  details(m, ctx, part = "all") {
    const faq = (m.faq || []).map((id) => {
      const q = ctx.faqById[id];
      if (!q) { problems.push(`${m.slug}: SSS kimliği yok: ${id}`); return ""; }
      return `<details class="qrmo-v3-q"><summary><span>${esc(q.question)}</span><span class="qrmo-mod-acc-chev">${ICON.chev}</span></summary><p>${faqHtml(q, ctx.rel)}</p></details>`;
    }).join("");
    const hasNotes = (m.notes || []).length > 0;
    const notesBox = `<aside class="qrmo-v3-notes" aria-label="Notlar"><ul>${join(m.notes || [], (n) => `<li>${esc(n)}</li>`)}</ul></aside>`;
    const notesSec = m.notesSection && hasNotes ? `
  <section class="qrmo-mod-sec qrmo-v3-sec" aria-labelledby="qrmo-mod-notes-h">
    <div class="qrmo-mod-inner">
      <div class="qrmo-v3-narrow">
        <h2 class="qrmo-v3-h2" id="qrmo-mod-notes-h">Satın almadan önce bilmeniz gerekenler</h2>
        <ul class="qrmo-v3-notes-list">${join(m.notes, (n) => `<li>${esc(n)}</li>`)}</ul>
      </div>
    </div>
  </section>` : "";
    if ((m.pageClass || "").includes("qrmo-apple")) {
      const cards = join(m.featureGrid || [], (f, i) => `
        <details class="qrmo-v3-qa qrmo-v3-qa--feat"><summary><span class="qrmo-v3-qa-ico" aria-hidden="true">${FEAT_ICON[f.ico] || FEAT_ICON.check}</span><span class="qrmo-v3-qa-q">${esc(f.t)}</span><span class="qrmo-v3-qa-plus" aria-hidden="true"></span></summary><div class="qrmo-v3-qa-body"><p>${esc(f.d)}</p>${f.pts && f.pts.length ? `<ul class="qrmo-v3-qa-pts">${join(f.pts, (x) => `<li>${esc(x)}</li>`)}</ul>` : ""}</div></details>`);
      const stats = (m.featureStats || []).length ? `
      <ul class="qrmo-v3-fstats">${join(m.featureStats, (x) => `<li><strong>${esc(x[0])}</strong><span>${esc(x[1])}</span></li>`)}</ul>` : "";
      const qa = (m.faq || []).map((id, i) => {
        const q = ctx.faqById[id];
        if (!q) return "";
        return `
          <details class="qrmo-v3-qa"><summary><span class="qrmo-v3-qa-n" aria-hidden="true">${pad(i + 1)}</span><span class="qrmo-v3-qa-q">${esc(q.question)}</span><span class="qrmo-v3-qa-plus" aria-hidden="true"></span></summary><p>${faqHtml(q, ctx.rel)}</p></details>`;
      }).join("");
      const featHtml = `
  <section class="qrmo-mod-sec qrmo-v3-sec qrmo-v3-features" id="ozellikler" aria-labelledby="qrmo-mod-feat-h">
    <div class="qrmo-mod-inner">
      <header class="qrmo-v3-head">
        <p class="qrmo-v3-eyebrow">TÜM ÖZELLİKLER</p>
        <h2 class="qrmo-v3-h2" id="qrmo-mod-feat-h">${esc(m.name)} ile yapabildiğiniz her şey</h2>
        <p class="qrmo-v3-flead">Aşağıdaki her madde panelde bulunan gerçek bir ayardır. Başlığa dokunup ayrıntısını açın; kendi gözünüzle görmek için <a href="${ctx.rel}${m.cta.primary.path}">${esc(m.cta.primary.label.toLowerCase())}</a>.</p>
      </header>${stats}
      <div class="qrmo-v3-qalist qrmo-v3-qalist--feat">${cards}
      </div>${m.notesInApple && hasNotes ? `
      ${notesBox}` : ""}
    </div>
  </section>`;
      const faqSec = `
    <section class="qrmo-mod-sec qrmo-v3-sec qrmo-v3-details qrmo-v3-faqsec" id="ayrintilar" aria-labelledby="qrmo-mod-det-h">
    <div class="qrmo-mod-inner qrmo-v3-faqgrid">
      <header class="qrmo-v3-faqhead">
        <p class="qrmo-v3-eyebrow">SIK SORULAN SORULAR</p>
        <h2 class="qrmo-v3-h2" id="qrmo-mod-det-h">Aklınıza takılanlar</h2>
        <p class="qrmo-v3-faqlead">Cevabı burada bulamazsanız <a href="${ctx.rel}iletisim/">bize yazın</a>; menünüzü birlikte gözden geçirelim.</p>
      </header>
      <div class="qrmo-v3-qalist">${qa}
      </div>
    </div>
  </section>`;
      if (part === "features") return featHtml;
      if (part === "faq") return faqSec;
      return featHtml + faqSec;
    }
    return notesSec + `
  <section class="qrmo-mod-sec qrmo-v3-sec qrmo-v3-details" id="ayrintilar" aria-labelledby="qrmo-mod-det-h">
    <div class="qrmo-mod-inner">
      <div class="qrmo-v3-narrow">
        <h2 class="qrmo-v3-h2" id="qrmo-mod-det-h">Sık sorulan sorular</h2>
        <div class="qrmo-v3-faq">${faq}</div>${hasNotes && !m.notesSection ? `
        ${notesBox}` : ""}
        <details class="qrmo-v3-all">
          <summary><span>Tüm özellik listesi</span><span class="qrmo-mod-acc-chev">${ICON.chev}</span></summary>
          <div class="qrmo-v3-all-body">${join(m.groups, (g) => `
            <section><h3>${esc(g.title)}</h3><ul>${join(g.items, (it) => `<li><strong>${esc(it.t)}</strong><span>${esc(it.d)}</span></li>`)}</ul></section>`)}
          </div>
        </details>
      </div>
    </div>
  </section>`;
  },

  related(m, ctx, part = "all") {
    const pk = (mod) => pkgShort(modulePackage(mod).index);
    if (!m.features || m.features.length !== 5) problems.push(`${m.slug}: features 5 madde olmalı`);
    const topHtml = `
      <header class="qrmo-v3-head">
        <p class="qrmo-v3-eyebrow">ÖZELLİKLER</p>
        <h2 class="qrmo-v3-h2" id="qrmo-mod-rel-h">${esc(m.name)} ile neler yapabilirsiniz?</h2>
      </header>
      <div class="qrmo-v3-map" data-v3-map>
        <svg class="qrmo-v3-map-lines" aria-hidden="true" focusable="false"></svg>
        <div class="qrmo-v3-hub" data-v3-hub>
          ${m.hubImg ? realImg(m.hubImg, "qrmo-v3-hub-img") : cue(m.cue)}
          <h3>${esc(m.name)}</h3>
          <p>${esc(m.tagline)}</p>
          <span class="qrmo-v3-meta">${ICON.check}<span>${esc(pk(m))}</span></span>
        </div>
        <ul class="qrmo-v3-spokes">${join(m.features, (f) => `
          <li data-v3-spoke><div class="qrmo-v3-spoke qrmo-v3-spoke--f">
            ${f.img ? realImg(f.img, "qrmo-v3-spoke-img") : `<span class="qrmo-v3-ico" aria-hidden="true">${FEAT_ICON[f.ico] || FEAT_ICON.check}</span>`}
            <span class="qrmo-v3-spoke-b"><strong>${esc(f.t)}</strong><span>${esc(f.d)}</span><span class="qrmo-v3-meta"><span>${esc(f.tag)}</span></span></span>
          </div></li>`)}
        </ul>
      </div>`;
    const bottomHtml = `
      <h3 class="qrmo-mod-guides-h">Birlikte çalıştığı modüller</h3>
      <ul class="qrmo-mod-rel">${join(m.related, (r) => {
        const rm = bySlug[r.slug];
        if (!r.img && rm.tileImg) r = { ...r, img: rm.tileImg };
        return `
        <li><a class="qrmo-mod-tile${r.img ? " qrmo-mod-tile--img" : ""}" href="../${rm.slug}/">${r.img ? realImg(r.img, "qrmo-mod-tile-img") : cue(rm.cue)}<span class="qrmo-mod-tile-b"><span class="qrmo-mod-tile-t">${esc(rm.name)}</span><span class="qrmo-mod-tile-d">${esc(r.why)}</span></span><span class="qrmo-mod-tile-go">${ICON.arrow}</span></a></li>`;
      })}
      </ul>${m.guides ? `
      <h3 class="qrmo-mod-guides-h">Karar vermeden önce okuyun</h3>
      <ul class="qrmo-mod-guides">${join(m.guides, (g) => `
        <li><a href="../../${g.path}"><span class="qrmo-mod-guides-t">${esc(g.t)}</span><span class="qrmo-mod-guides-d">${esc(g.d)}</span></a></li>`)}
      </ul>` : ""}`;
    const wrap = (inner, label) => `
  <section class="qrmo-mod-sec qrmo-v3-sec qrmo-mod-related" ${label}>
    <div class="qrmo-mod-inner">${inner}
    </div>
  </section>`;
    if (part === "showcase") return wrap(topHtml, 'aria-labelledby="qrmo-mod-rel-h"');
    if (part === "more") return wrap(bottomHtml, 'aria-label="İlgili modüller ve rehberler"');
    return wrap(topHtml + bottomHtml, 'aria-labelledby="qrmo-mod-rel-h"');
  },

  showcase(m, ctx) { return SECTION.related(m, ctx, "showcase"); },
  more(m, ctx) { return SECTION.related(m, ctx, "more"); },
  features(m, ctx) { return SECTION.details(m, ctx, "features"); },
  faq(m, ctx) { return SECTION.details(m, ctx, "faq"); },

  closing(m, ctx) {
    const where = pkgWhere(ctx.minIdx);
    const appleTitle = (m.pageClass || "").includes("qrmo-apple") && !(m.closing && m.closing.title);
    const title = (m.closing && m.closing.title) || (appleTitle ? `${m.name}${ctx.minIdx === 0 ? " " : ", "}${where}: işletmenize uygun planı seçin.` : ctx.minIdx === 0 ? `${m.name} ${where}.` : `${m.name}, ${where}.`);
    const closingText = (m.closing && m.closing.text) || (appleTitle ? "Fiyatlar aylık; yıllık ödemede 12 aylık kullanım 10 aylık ücrete denk gelir. Hangisinin size uyduğundan emin değilseniz menünüzü birlikte gözden geçirelim." : "Paketleri ve içerdikleri modülleri yan yana karşılaştırın.");
    const tiers = join(PKG.packages, (p, i) => {
      const inc = i >= ctx.minIdx;
      return `
            <li class="${inc ? "is-in" : "is-out"}"><span class="qrmo-mod-tier-n">${esc(p.name)}</span><span class="qrmo-mod-tier-t">${esc(p.tagline)}${m.closing && m.closing.showPrice ? ` · <b>${p.price.monthly.toLocaleString("tr-TR")} ₺/ay</b>` : ""}</span><span class="qrmo-mod-tier-s">${inc ? ICON.check : ICON.dash}${inc ? "Dahil" : "Dahil değil"}</span></li>`;
    });
    if ((m.pageClass || "").includes("qrmo-apple")) {
      const [lead, accent] = title.includes(": ") ? [title.split(": ")[0] + ":", title.split(": ").slice(1).join(": ")] : [title, ""];
      const chips = (m.closing && m.closing.chips) || [];
      const pills = join(PKG.packages, (p, i) => {
        const inc = i >= ctx.minIdx;
        return `
          <li class="${inc ? "is-in" : "is-out"}"><span class="qrmo-ap-pk-n">${esc(p.name)}</span><span class="qrmo-ap-pk-t">${esc(p.tagline)}</span>${m.closing && m.closing.showPrice ? `<b class="qrmo-ap-pk-p">${p.price.monthly.toLocaleString("tr-TR")} ₺<small>/ay</small></b>` : ""}<span class="qrmo-ap-pk-s">${inc ? ICON.check : ICON.dash}<span>${inc ? "Dahil" : "Dahil değil"}</span></span></li>`;
      });
      const p1 = (m.closing && m.closing.primary) || { label: "Canlı menüyü görün", path: "canli-menu/" };
      const p2 = (m.closing && m.closing.secondary) || { label: "Paketleri karşılaştırın", path: "paketler/#karsilastirma" };
      return `
  <section class="qrmo-mod-sec qrmo-ap-cta" aria-labelledby="qrmo-mod-close-h">
    <div class="qrmo-mod-inner">
      <div class="qrmo-ap-cta-panel">
        <div class="qrmo-ap-cta-bg" aria-hidden="true"></div>${chips.map((c, i) => `
        <span class="qrmo-ap-chip qrmo-ap-chip--${i + 1}" aria-hidden="true"><span class="qrmo-ap-chip-ico">${ICON.check}</span><span><strong>${esc(c[0])}</strong><small>${esc(c[1])}</small></span></span>`).join("")}
        <div class="qrmo-ap-cta-body">
          <p class="qrmo-ap-cta-eyebrow"><span aria-hidden="true"></span>CANLI DEMO VE PAKETLER</p>
          <h2 class="qrmo-ap-cta-h" id="qrmo-mod-close-h">${esc(lead)}${accent ? ` <span>${esc(accent)}</span>` : ""}</h2>
          <p class="qrmo-ap-cta-p">${esc(closingText)}</p>
          <ol class="qrmo-ap-pks" aria-label="Paketlere göre ${esc(m.name)}">${pills}
          </ol>
          <div class="qrmo-ap-cta-actions">
            <a class="qrmo-ap-btn" href="${ctx.rel}${p1.path}"><span>${esc(p1.label)}</span><span class="qrmo-ap-btn-go" aria-hidden="true">${ICON.arrow}</span></a>
            <a class="qrmo-ap-link" href="${ctx.rel}${p2.path}"><span>${esc(p2.label)}</span>${ICON.arrow}</a>
          </div>
          ${(MOD.site.assurances || []).length ? `<ul class="qrmo-ap-assure">${MOD.site.assurances.map((a) => `<li>${ICON.check}<span>${esc(a)}</span></li>`).join("")}</ul>` : ""}
        </div>
      </div>
    </div>
  </section>`;
    }
    return `
  <section class="qrmo-mod-sec qrmo-mod-closing" aria-labelledby="qrmo-mod-close-h">
    <div class="qrmo-mod-inner">
      <div class="qrmo-mod-close">
        <div class="qrmo-mod-close-copy">
          <h2 class="qrmo-mod-h2 qrmo-mod-h2--l" id="qrmo-mod-close-h">${esc(title)}</h2>
          <p class="qrmo-mod-text">${esc(closingText)}</p>
        </div>
        <ol class="qrmo-mod-tiers" aria-label="Paketlere göre ${esc(m.name)}">${tiers}
        </ol>
        ${(MOD.site.assurances || []).length ? `<ul class="qrmo-mod-assure">${MOD.site.assurances.map((a) => `<li>${ICON.check}<span>${esc(a)}</span></li>`).join("")}</ul>` : ""}
        ${ctaRow(ctx.rel, "../", { dark: true, modulesLabel: m.modulesLabel, secondary: m.closing && m.closing.secondary, primary: m.closing && m.closing.primary })}
      </div>
    </div>
  </section>`;
  }
};

/* ---------- modül sayfası ---------- */

function renderModule(m, faqById) {
  const rel = "../../";
  const { index: minIdx } = modulePackage(m);
  const url = `${MOD.site.baseUrl}/moduller/${m.slug}/`;
  const ctx = { rel, minIdx, faqById, v3: true };

  /* V3: tüm modüller aynı iskeleti kullanır; veri olmayan bölüm atlanır. */
  const V3_ORDER = m.v3Order || ["hero", "answer", "gaps", "flow", "details", "related", "closing"];
  const order = V3_ORDER.filter((k) => ["hero", "details", "related", "closing", "showcase", "more", "features", "faq"].includes(k) || (k === "flow" ? m.flow : m[k]));

  const body = order.map((key) => {
    if (!SECTION[key]) throw new Error(`[${m.slug}] bilinmeyen bölüm: ${key}`);
    if (!["hero", "details", "related", "closing", "showcase", "more", "features", "faq"].includes(key) && !m[key]) throw new Error(`[${m.slug}] order içinde "${key}" var ama veri yok`);
    return SECTION[key](m, ctx);
  }).join("\n");

  const ORG = { "@type": "Organization", "@id": `${MOD.site.baseUrl}/#org`, name: MOD.site.brand, url: `${MOD.site.baseUrl}/`, logo: `${MOD.site.baseUrl}/assets/brand/apple-touch-icon.png` };
  const graph = [
    ORG,
    { "@type": "WebPage", "@id": `${url}#webpage`, url, name: m.seo.title, description: m.seo.description, inLanguage: "tr-TR", isPartOf: { "@type": "WebSite", name: MOD.site.brand, url: `${MOD.site.baseUrl}/` }, about: { "@id": `${url}#app` } },
    {
      "@type": "SoftwareApplication", "@id": `${url}#app`, name: `${MOD.site.brand} — ${m.name}`, description: m.seo.description, url,
      applicationCategory: "BusinessApplication", operatingSystem: "Web", inLanguage: "tr-TR", publisher: { "@id": ORG["@id"] },
      audience: { "@type": "BusinessAudience", audienceType: "Restoran ve kafe işletmeleri", geographicArea: { "@type": "Country", name: "Türkiye" } }
    }
  ];
  const faqItems = (m.faq || []).map((id) => faqById[id]).filter(Boolean);
  if (faqItems.length) {
    graph.push({ "@type": "FAQPage", "@id": `${url}#faq`, mainEntity: faqItems.map((q) => ({ "@type": "Question", name: q.question, acceptedAnswer: { "@type": "Answer", text: faqText(q) } })) });
  }

  return head({
    graph,
    title: `${m.seo.title} | ${MOD.site.brand}`, description: m.seo.description, url,
    breadcrumb: [["Ana Sayfa", MOD.site.baseUrl + "/"], ["Modüller", MOD.site.baseUrl + "/moduller/"], [m.name, url]],
    cssPath: "../module-page.css",
    extraHead: '<link rel="stylesheet" href="../module-v3.css">\n<script>document.documentElement.classList.add("v3-js")</script>\n<script defer src="../module-page.js"></script>\n<script defer src="../module-v3.js"></script>' + (m.reviews ? '\n<link rel="stylesheet" href="../../css/home-reviews.css">\n<script defer src="../../js/home-reviews.js"></script>' : "") + ((m.pageClass || "").includes("qrmo-apple") ? '\n<link rel="stylesheet" href="../module-apple.css">\n<script defer src="../module-apple.js"></script>' : "")
  }) + `
<body class="qrmo-mod-page qrmo-mod-page--detail qrmo-v3${m.pageClass ? " " + m.pageClass : ""}"${m.designV2 ? ' id="mod-v2-prototype"' : ""}>
<main id="icerik" class="qrmo-mod" tabindex="-1">
${moduleContextNav(m)}
  ${m.hideCrumbs ? "" : crumbs([["Ana sayfa", rel], ["Modüller", "../"], [m.name]])}
${body}
</main>
</body>
</html>
`;
}

/* ---------- modül dizini ---------- */

/* Hub hero görseli: dekoratif, temsili. Rakam yok; "Örnek görünüm" etiketi
   grafiklerin canlı veri olmadığını gösterir. Ayrıntı sayfalarında kullanılmaz. */
function hubHeroVisual() {
  return `<div class="qrmo-mod-hero-visual qrmo-hubviz" aria-hidden="true">
      <div class="qrmo-hubviz-card qrmo-hubviz-card--line">
        <div class="qrmo-hubviz-top">
          <p class="qrmo-hubviz-title">Menü Etkileşimi</p>
          <p class="qrmo-hubviz-sample">Örnek görünüm</p>
        </div>
        <svg class="qrmo-hubviz-chart" viewBox="0 0 320 108" fill="none">
          <path d="M4 28h312M4 54h312M4 80h312" stroke="rgba(13,43,34,.08)" stroke-width="1"/>
          <path class="qrmo-hubviz-area" d="M4 80C28 78 48 72 72 70S112 60 140 54 176 38 208 36 260 20 316 18V96H4Z"/>
          <path class="qrmo-hubviz-stroke qrmo-hubviz-stroke--compare" pathLength="100" d="M4 60C36 56 62 66 96 58S150 44 188 50 246 62 316 48"/>
          <path class="qrmo-hubviz-stroke qrmo-hubviz-stroke--main" pathLength="100" d="M4 80C28 78 48 72 72 70S112 60 140 54 176 38 208 36 260 20 316 18"/>
          <circle class="qrmo-hubviz-dot" cx="316" cy="18" r="3.5"/>
        </svg>
        <ul class="qrmo-hubviz-legend">
          <li><span class="qrmo-hubviz-swatch qrmo-hubviz-swatch--main"></span><span>Menü görüntüleme</span></li>
          <li><span class="qrmo-hubviz-swatch qrmo-hubviz-swatch--compare"></span><span>Ürün ilgisi</span></li>
        </ul>
      </div>
      <div class="qrmo-hubviz-card qrmo-hubviz-card--masa">
        <p class="qrmo-hubviz-title">Masa &amp; Servis</p>
        <p class="qrmo-hubviz-live"><span class="qrmo-hubviz-dots"><i></i><i class="is-on"></i><i></i><i></i><i></i></span><span>Aktif masa</span></p>
        <ul class="qrmo-hubviz-pills">
          <li>Garson çağrısı</li>
          <li>Hesap isteği</li>
        </ul>
        <svg class="qrmo-hubviz-spark" viewBox="0 0 180 46" fill="none">
          <path class="qrmo-hubviz-stroke qrmo-hubviz-stroke--masa2" pathLength="100" d="M2 36C22 34 40 38 64 30S100 22 132 26 160 18 178 24"/>
          <path class="qrmo-hubviz-stroke qrmo-hubviz-stroke--masa" pathLength="100" d="M2 32C18 30 28 18 46 20S72 36 92 28 124 12 148 16 168 22 178 14"/>
        </svg>
      </div>
      <div class="qrmo-hubviz-card qrmo-hubviz-card--perf">
        <p class="qrmo-hubviz-title">Menü Performansı</p>
        <div class="qrmo-hubviz-perf">
          <svg class="qrmo-hubviz-ring" viewBox="0 0 88 88" fill="none">
            <circle cx="44" cy="44" r="32" stroke="rgba(13,43,34,.08)" stroke-width="9"/>
            <circle class="qrmo-hubviz-arc qrmo-hubviz-arc--a" cx="44" cy="44" r="32" pathLength="100" transform="rotate(-90 44 44)"/>
            <circle class="qrmo-hubviz-arc qrmo-hubviz-arc--b" cx="44" cy="44" r="32" pathLength="100" transform="rotate(-90 44 44)"/>
            <circle class="qrmo-hubviz-arc qrmo-hubviz-arc--c" cx="44" cy="44" r="32" pathLength="100" transform="rotate(-90 44 44)"/>
          </svg>
          <ul class="qrmo-hubviz-legend qrmo-hubviz-legend--stack">
            <li><span class="qrmo-hubviz-swatch qrmo-hubviz-swatch--view"></span><span>Ürün görüntüleme</span></li>
            <li><span class="qrmo-hubviz-swatch qrmo-hubviz-swatch--cart"></span><span>Sepete ekleme</span></li>
            <li><span class="qrmo-hubviz-swatch qrmo-hubviz-swatch--order"></span><span>Sipariş</span></li>
          </ul>
        </div>
      </div>
    </div>`;
}

function renderIndex() {
  const rel = "../";
  const url = `${MOD.site.baseUrl}/moduller/`;
  const H = MOD.hub;
  const cats = MOD.categories.map((c) => ({ c, mods: MOD.modules.filter((m) => m.category === c.id) }));

  const jump = join(cats, ({ c, mods }, i) => `
          <li><a href="#${c.id}"><span class="qrmo-mod-jump-n">${pad(i + 1)}</span><strong>${esc(c.name)}</strong><small>${mods.length} modül</small></a></li>`);

  const groups = join(cats, ({ c, mods }, i) => {
    if (!c.headline) throw new Error("Kategori başlığı yok: " + c.id);
    const head = `
      <header class="qrmo-mod-hubcat-head">
        <span class="qrmo-mod-hubcat-n" aria-hidden="true">${pad(i + 1)}</span>
        <p class="qrmo-mod-hubcat-label">${esc(c.name)}</p>
        <h2 class="qrmo-mod-h2 qrmo-mod-h2--m" id="qrmo-mod-hub-${c.id}">${esc(c.headline)}</h2>
        <p class="qrmo-mod-text">${esc(c.lead)}</p>
      </header>`;
    const body = hubCatRail(mods, c);
    return `
  <section class="qrmo-mod-sec qrmo-mod-hubcat" id="${c.id}" aria-labelledby="qrmo-mod-hub-${c.id}">
    <div class="qrmo-mod-inner">${head}${body}
    </div>
  </section>`;
  });

  const body = `
<main id="icerik" class="qrmo-mod qrmo-mod--hub" tabindex="-1">
  ${crumbs([["Ana sayfa", rel], ["Modüller"]])}
  <section class="qrmo-mod-sec qrmo-mod-hero qrmo-mod-hero--hub" aria-labelledby="qrmo-mod-h1">
    <div class="qrmo-mod-inner">
      <div class="qrmo-mod-hubhero">
        <div class="qrmo-mod-hero-copy">
          <p class="qrmo-mod-kicker qrmo-mod-kicker--hero"><span>MODÜLLER</span><span class="qrmo-mod-kicker-pkg">${MOD.modules.length} modül · 3 paket</span></p>
          <h1 class="qrmo-mod-h1" id="qrmo-mod-h1">${hubH1(H.h1)}</h1>
          <p class="qrmo-mod-lead">${esc(H.lead)}</p>
          <p class="qrmo-mod-note">${esc(H.note)}</p>
          <div class="qrmo-mod-actions">
            <a class="qrmo-mod-cta" href="${rel}iletisim/#talep"><span>Demo Talep Et</span>${ICON.arrow}</a>
          </div>
        </div>
        ${hubHeroVisual()}
      </div>
      <nav class="qrmo-mod-jump" aria-label="Modül grupları">
        <ol>${jump}
        </ol>
      </nav>
    </div>
  </section>
${groups}${hubRailsScript()}
  <section class="qrmo-mod-sec qrmo-mod-closing" aria-labelledby="qrmo-mod-close-h">
    <div class="qrmo-mod-inner">
      <div class="qrmo-mod-close qrmo-mod-close--hub">
        <div class="qrmo-mod-close-copy">
          ${kicker(up(H.closingKicker))}
          <h2 class="qrmo-mod-h2 qrmo-mod-h2--l" id="qrmo-mod-close-h">${esc(H.closingTitle)}</h2>
          <p class="qrmo-mod-text">${esc(H.closingText)}</p>
        </div>
        ${hubCloseGlow()}
        <div class="qrmo-mod-actions">
          <a class="qrmo-mod-cta qrmo-mod-cta--ondark" href="${rel}paketler/#karsilastirma"><span>${esc(H.closingCta)}</span>${ICON.arrow}</a>
        </div>
      </div>
    </div>
    ${hubCloseEnterScript()}
  </section>
</main>`;

  return head({
    title: `Modüller — Ürün Özellikleri | ${MOD.site.brand}`,
    description: "QR Menu Official modülleri: menü, QR masa, çeviri, filtre, servis paneli ve analitik. Her modülün ne yaptığını ve hangi pakette olduğunu görün.",
    url, breadcrumb: [["Ana Sayfa", MOD.site.baseUrl + "/"], ["Modüller", url]],
    cssPath: "module-page.css"
  }) + `
<body class="qrmo-mod-page">
${body}
</body>
</html>
`;
}

/* ---------- doğrulama ---------- */

const problems = [];
function validate(faqById) {
  const seenTitle = new Set(), seenDesc = new Set();
  MOD.modules.forEach((m) => {
    modulePackage(m);
    if (!catById[m.category]) problems.push(`${m.slug}: kategori yok: ${m.category}`);
    if (seenTitle.has(m.seo.title)) problems.push(`${m.slug}: title tekrar`);
    if (seenDesc.has(m.seo.description)) problems.push(`${m.slug}: description tekrar`);
    seenTitle.add(m.seo.title); seenDesc.add(m.seo.description);
    const full = `${m.seo.title} | ${MOD.site.brand}`;
    if (full.length > 70) problems.push(`${m.slug}: title ${full.length} karakter (>70)`);
    if (m.seo.description.length < 70 || m.seo.description.length > 175) problems.push(`${m.slug}: description ${m.seo.description.length} karakter`);
    if ((m.hero.proof || []).length > 3) problems.push(`${m.slug}: hero.proof 3'ten fazla`);
    m.related.forEach((r) => { if (!bySlug[r.slug]) problems.push(`${m.slug}: ilgili modül yok: ${r.slug}`); if (r.slug === m.slug) problems.push(`${m.slug}: kendine link`); });
    (m.faq || []).forEach((id) => { if (!faqById[id]) problems.push(`${m.slug}: SSS kimliği yok: ${id}`); });
    ["hero", "details", "related", "closing"].forEach((k) => { if (!m.order.includes(k)) problems.push(`${m.slug}: order içinde ${k} yok`); });
    if (m.order[0] !== "hero") problems.push(`${m.slug}: ilk bölüm hero olmalı`);
    if (m.pageClass && !/^[a-z0-9 -]+$/.test(m.pageClass)) problems.push(`${m.slug}: pageClass geçersiz`);
  });
  PKG.features.forEach((f) => { if (f.page && !bySlug[f.page]) problems.push(`packages-data feature ${f.id}: page=${f.page} modül yok`); });
}

/* ---------- yaz ---------- */

(async function main() {
  const FAQ = await import(pathToFileURL(path.join(ROOT, "..", "sss", "faq-data.mjs")).href);
  const faqById = {};
  FAQ.FAQ_ITEMS.forEach((q) => { faqById[q.id] = q; });

  validate(faqById);

  const { applyGlobal } = await import(pathToFileURL(path.join(ROOT, "..", "global", "inject.mjs")).href);
  const pages = MOD.modules.map((m) => [m, applyGlobal(renderModule(m, faqById), { rel: "../../", current: "moduller", skip: "icerik" })]);
  const index = applyGlobal(renderIndex(), { rel: "../", current: "moduller", skip: "icerik", exact: true });

  if (problems.length) {
    console.error("Doğrulama uyarıları:\n - " + problems.join("\n - "));
    if (process.argv.includes("--strict")) process.exit(1);
  }

  pages.forEach(([m, html]) => {
    const dir = path.join(ROOT, m.slug);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), html);
  });
  fs.writeFileSync(path.join(ROOT, "index.html"), index);

  /* Site haritası: sitemap.xml dizinine bağlıdır; lastmod yalnızca içerik değişince ilerler (seo/lastmod.js). */
  const urls = [`${MOD.site.baseUrl}/`, `${MOD.site.baseUrl}/paketler/`, `${MOD.site.baseUrl}/iletisim/`, `${MOD.site.baseUrl}/canli-menu/`, `${MOD.site.baseUrl}/gizlilik/`, `${MOD.site.baseUrl}/cerez-politikasi/`, `${MOD.site.baseUrl}/kullanim-sartlari/`, `${MOD.site.baseUrl}/sss/`, `${MOD.site.baseUrl}/moduller/`]  /* mesafeli-satis noindex: haritada yok */
    .concat(MOD.modules.map((m) => `${MOD.site.baseUrl}/moduller/${m.slug}/`));
  const dates = require("../seo/lastmod.js").lastmod(urls.map((u) => u.slice(MOD.site.baseUrl.length + 1)));
  fs.writeFileSync(path.join(ROOT, "..", "sitemap-paketler-moduller.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.map((u) => { const d = dates[u.slice(MOD.site.baseUrl.length + 1)]; return `  <url><loc>${esc(u)}</loc>${d ? `<lastmod>${d}</lastmod>` : ""}</url>`; }).join("\n") + `\n</urlset>\n`);

  console.log(`${MOD.modules.length} modül sayfası + dizin + sitemap üretildi.`);
})().catch((e) => { console.error(e); process.exit(1); });
