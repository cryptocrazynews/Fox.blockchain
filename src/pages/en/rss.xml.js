import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import { SITE_EN } from "../../i18n/en";

export async function GET(context) {
  const posts = (await getCollection("en", ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );
  return rss({
    title: SITE_EN.name,
    description: SITE_EN.description,
    site: context.site,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.excerpt,
      pubDate: p.data.pubDate,
      link: `/en/posts/${p.id}/`,
    })),
    customData: `<language>en</language>`,
  });
}
