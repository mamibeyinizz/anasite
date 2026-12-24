/* Site haritası `lastmod` değeri: sayfanın <main> içeriği gerçekten değiştiğinde ilerler.
   Tarih seo/lastmod.json'da içerik özetiyle birlikte tutulur; ortak başlık/alt bilgi ya da `?v=` değişimi tarihi oynatmaz.
   (Google, gerçeği yansıtmayan lastmod değerlerini tümüyle yok sayar.) */
"use strict";
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { execFileSync } = require("child_process");
const ROOT = path.join(__dirname, "..");
const STORE = path.join(__dirname, "lastmod.json");

function gitDate(file) {
  try { return execFileSync("git", ["log", "-1", "--format=%cs", "--", file], { cwd: ROOT, encoding: "utf8" }).trim(); } catch (e) { return ""; }
}

/** @param {string[]} paths Kök göreli dizinler ("paketler/", "" = ana sayfa). @returns {Record<string,string>} yol → YYYY-MM-DD */
function lastmod(paths) {
  const store = fs.existsSync(STORE) ? JSON.parse(fs.readFileSync(STORE, "utf8")) : {};
  const today = new Date().toISOString().slice(0, 10);
  const out = {};
  for (const p of paths) {
    const file = path.join(ROOT, p, "index.html");
    if (!fs.existsSync(file)) continue;
    const html = fs.readFileSync(file, "utf8");
    const main = (html.match(/<main[\s\S]*<\/main>/) || [html])[0].replace(/\?v=[\w.-]+/g, "").replace(/\s+/g, " ");
    const hash = crypto.createHash("sha1").update(main).digest("hex").slice(0, 12);
    const old = store[p];
    if (!old) store[p] = { hash, date: gitDate(path.join(p, "index.html")) || today };
    else if (old.hash !== hash) store[p] = { hash, date: today };
    out[p] = store[p].date;
  }
  const sorted = Object.fromEntries(Object.keys(store).sort().map((k) => [k, store[k]]));
  fs.writeFileSync(STORE, JSON.stringify(sorted, null, 1) + "\n");
  return out;
}

module.exports = { lastmod };
