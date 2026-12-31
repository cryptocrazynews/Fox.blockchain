import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import rehypeExternalLinks from "rehype-external-links";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, parse } from "node:path";
import { SITE, PLATFORMS } from "./src/config.ts";

// ── Sitemap lastmod：讀每篇文章 frontmatter 的 updatedDate / pubDate（取較新的）──
const POSTS_DIR = "./src/content/posts";
const lastmodBySlug = {};
for (const file of readdirSync(POSTS_DIR)) {
  if (!/\.md$/.test(file)) continue;
  const text = readFileSync(join(POSTS_DIR, file), "utf8");
  const fm = text.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? "";
  const pick = (k) =>
    fm.match(new RegExp(`^${k}:\\s*["']?(\\d{4}-\\d{2}-\\d{2})`, "m"))?.[1];
  const dates = [pick("updatedDate"), pick("pubDate")].filter(Boolean).sort();
  if (dates.length === 0) continue;
  // Astro 的網址是檔名轉小寫（例：2026-07-10-8家合規VASP總覽 → 2026-07-10-8家合規vasp總覽）
  lastmodBySlug[parse(file).name.toLowerCase()] = new Date(dates[dates.length - 1]).toISOString();
}

// 英文文章（src/content/en）的 lastmod，鍵值加上 en/ 前綴，避免和同名中文文章混在一起
const EN_DIR = "./src/content/en";
for (const file of existsSync(EN_DIR) ? readdirSync(EN_DIR) : []) {
  if (!/\.md$/.test(file)) continue;
  const fm = readFileSync(join(EN_DIR, file), "utf8").match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? "";
  const dates = ["updatedDate", "pubDate"]
    .map((k) => fm.match(new RegExp(`^${k}:\\s*["']?(\\d{4}-\\d{2}-\\d{2})`, "m"))?.[1])
    .filter(Boolean)
    .sort();
  if (dates.length) lastmodBySlug[`en/${parse(file).name.toLowerCase()}`] = new Date(dates[dates.length - 1]).toISOString();
}

// ── 推薦連結判斷：網址含 config.ts 裡任何一個推薦碼，或帶 ref / referrer 等參數 ──
const AFFILIATE_CODES = PLATFORMS.map((p) => p.code).filter((c) => c && c.length >= 6);
const isAffiliate = (href = "") =>
  AFFILIATE_CODES.some((code) => href.includes(code)) ||
  /[?&](ref|referral|referrer|invite|inviteCode|invite_code)=/i.test(href);

export default defineConfig({
  site: SITE.url,
  integrations: [
    sitemap({
      serialize(item) {
        const m = decodeURI(new URL(item.url).pathname).match(/^\/(en\/)?posts\/([^/]+)\/?$/);
        const lastmod = m && lastmodBySlug[(m[1] ?? "") + m[2].toLowerCase()];
        if (lastmod) item.lastmod = lastmod;
        return item;
      },
    }),
  ],
  build: { format: "directory" },
  markdown: {
    rehypePlugins: [
      [
        rehypeExternalLinks,
        {
          target: "_blank",
          // 推薦連結加上 sponsored nofollow，其他外部連結維持原本的 noopener noreferrer
          rel: (element) =>
            isAffiliate(String(element.properties?.href ?? ""))
              ? ["sponsored", "nofollow", "noopener", "noreferrer"]
              : ["noopener", "noreferrer"],
          protocols: ["http", "https"],
          // 自家網域一律視為「站內」，就算寫成完整網址也不開新分頁
          test: (element) => {
            const href = element.properties?.href;
            if (typeof href !== "string") return false;
            // 相對路徑 (站內) 不處理
            if (!/^https?:\/\//i.test(href)) return false;
            // 指向自己網域的不處理 (站內)
            if (href.includes("fox-blockchain.com")) return false;
            // 其餘的 http(s) 連結 = 外部，開新分頁
            return true;
          },
        },
      ],
    ],
  },
});
