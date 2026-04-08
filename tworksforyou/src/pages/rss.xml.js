import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { site } from '../data/site';

export async function GET(context) {
  const posts = await getCollection('blog');
  return rss({
    title: `${site.name} — Insights`,
    description: 'Essays and insights from Tina Varughese on DEI, belonging, and cross-cultural communication.',
    site: context.site,
    items: posts
      .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf())
      .map((post) => ({
        title: post.data.title,
        pubDate: post.data.pubDate,
        description: post.data.description,
        link: `/blog/${post.slug}/`,
        categories: [post.data.category],
        author: 'Tina Varughese',
      })),
    customData: `<language>en-ca</language>`,
  });
}
