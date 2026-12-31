import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const posts = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string(),
    category: z.string(),
    excerpt: z.string(),
    // 一句話回答：40~60 字直接回答標題，AI 會優先抽這段
    answer: z.string().optional(),
    // 綁定平台 id（config.ts 的 PLATFORMS），文章會顯示該平台的優惠卡片
    platform: z.string().optional(),
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    author: z.string().optional(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    draft: z.boolean().default(false),
    glyph: z.string().optional(),
    // 封面圖：首頁、文章列表、繼續閱讀卡片與社群分享圖用；只放卡片，不會出現在文章內文
    cover: z.string().optional(),
    // YouTube 影片：填了 url 就會在文章開頭嵌入影片，並自動加上 VideoObject 結構化資料
    // url 貼 YouTube 網址（watch?v=、youtu.be、shorts 都可以）；uploadDate 填影片上傳日期
    video: z
      .object({
        url: z.string(),
        title: z.string().optional(),
        uploadDate: z.coerce.date().optional(),
      })
      .optional(),
  }),
});

// 英文文章：獨立一個 collection，中文列表、RSS、站內統計都不會混到英文
const en = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/en" }),
  schema: z.object({
    title: z.string(),
    category: z.string(),
    excerpt: z.string(),
    answer: z.string().optional(),
    // 對應的中文文章 id（小寫檔名）。填了就會互相加 hreflang 與語言切換；內容不對等的文章不要填
    zh: z.string().optional(),
    // 目前只有 src/i18n/en.ts 裡 CTA_EN 列出的平台會顯示推薦卡片
    platform: z.string().optional(),
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    draft: z.boolean().default(false),
    cover: z.string().optional(),
  }),
});

export const collections = { posts, en };
