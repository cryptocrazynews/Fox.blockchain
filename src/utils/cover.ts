import type { CollectionEntry } from "astro:content";

// 文章封面圖：給首頁、文章列表、繼續閱讀卡片用。
// 順序：frontmatter 的 cover → 內文裡檔名含 00-cover 的圖 → 內文第一張圖 → 有影片就用 YouTube 縮圖 → 沒有（卡片改顯示漸層加符號）
const HTML_IMG = /<img[^>]+src=["']([^"']+)["']/gi;
const MD_IMG = /!\[[^\]]*\]\(([^)\s]+)/g;
const YT_ID =
  /(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/))([A-Za-z0-9_-]{11})/;

export function coverOf(p: CollectionEntry<"posts">): string | undefined {
  if (p.data.cover) return p.data.cover;
  const body = p.body ?? "";
  const imgs = [
    ...[...body.matchAll(HTML_IMG)].map((m) => m[1]),
    ...[...body.matchAll(MD_IMG)].map((m) => m[1]),
  ];
  const cover = imgs.find((s) => s.includes("00-cover")) ?? imgs[0];
  if (cover) return cover;
  const vid = p.data.video?.url.match(YT_ID)?.[1];
  return vid ? `https://i.ytimg.com/vi/${vid}/hqdefault.jpg` : undefined;
}
