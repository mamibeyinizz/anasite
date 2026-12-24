#!/usr/bin/env node
/* blog/posts.mjs → backend/data/posts.json + posts-index.json (slug → son tarih).
   Sunucu bu dosyaları blog açıldığında veritabanıyla eşitler (backend/src/Site/PostSync.php); elle içe aktarma gerekmez.
   Var olan bir yazının canlıda yenilenmesi için yazıda `updated: "YYYY-AA-GG"` tarihini ilerletin.
   Kullanım: node backend/bin/export-posts.mjs (blog/build.mjs de çağırır) */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { POSTS, CATEGORIES } from "../../blog/posts.mjs";

export function exportPosts() {
  const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), "../data");
  fs.writeFileSync(path.join(dir, "posts.json"), JSON.stringify({ categories: CATEGORIES, posts: POSTS }, null, 2) + "\n");
  fs.writeFileSync(path.join(dir, "posts-index.json"), JSON.stringify(Object.fromEntries(POSTS.map((p) => [p.slug, p.updated || p.date])), null, 1) + "\n");
  return POSTS.length;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  console.log(`${exportPosts()} yazı, ${CATEGORIES.length} kategori → backend/data/posts.json + posts-index.json`);
}
