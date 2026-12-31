// ───────────────────────────────────────────────────────────
//  英文版設定：英文介面文字都在這裡改，中文版不受影響
//  英文文章放在 src/content/en/，網址是 /en/posts/<檔名>/
// ───────────────────────────────────────────────────────────
import { getPlatform } from "../config";

export const SITE_EN = {
  name: "Fox Blockchain",
  tagline: "Crypto in Taiwan, explained in plain English.",
  description:
    "Fox Blockchain covers crypto in Taiwan in plain English: how to buy with New Taiwan dollars, which exchanges are registered, what the law says, and hands-on tool tests.",
  author: "Fox",
  locale: "en",
};

// 英文文章只放台灣已登記交易所的推薦卡片。
// 英文頁全世界都看得到，英國等地對加密貨幣推廣有嚴格限制，境外交易所先不要加進來。
const CTA_EN: Record<string, { name: string; benefit: string; note: string }> = {
  max: {
    name: "MAX Exchange",
    benefit: "20% off trading fees for your first six months",
    note: "For residents of Taiwan only. You need a Taiwan ID, ARC or APRC, a Taiwanese phone number and a Taiwanese bank account. Terms are set by MAX and can change.",
  },
};

export const getCtaEn = (id?: string) => {
  const p = getPlatform(id);
  const c = id ? CTA_EN[id] : undefined;
  return p && c ? { id: p.id, code: p.code, url: p.url, ...c } : undefined;
};
