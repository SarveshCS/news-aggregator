import Parser from "rss-parser";
import { assignTags } from "./tagging";
import { generateHash } from "./dedupe";

const parser = new Parser({
  customFields: {
    item: [
      ["media:content", "mediaContent", { keepArray: true }],
      ["media:thumbnail", "mediaThumbnail"],
    ],
  },
});

interface RawArticle {
  title: string;
  description: string;
  url: string | null;
  image: string | null;
  source: string;
  published_at: string;
  category: string;
  tags: string[];
  content_hash: string;
}

const FEEDS: { url: string; source: string; category: string }[] = [
  {
    url: "https://timesofindia.indiatimes.com/rssfeedstopstories.cms",
    source: "Times of India",
    category: "india",
  },
  {
    url: "https://www.thehindu.com/news/national/feeder/default.rss",
    source: "The Hindu",
    category: "india",
  },
  {
    url: "https://www.hindustantimes.com/feeds/rss/india-news/rssfeed.xml",
    source: "Hindustan Times",
    category: "india",
  },
  {
    url: "https://feeds.bbci.co.uk/news/world/rss.xml",
    source: "BBC World",
    category: "global",
  },
  {
    url: "https://www.theguardian.com/world/rss",
    source: "The Guardian",
    category: "global",
  },
  {
    url: "https://feeds.arstechnica.com/arstechnica/index",
    source: "Ars Technica",
    category: "tech",
  },
  {
    url: "https://www.wired.com/feed/rss",
    source: "Wired",
    category: "tech",
  },
  {
    url: "https://www.livemint.com/rss/markets",
    source: "Mint Markets",
    category: "business",
  },
  {
    url: "https://feeds.bloomberg.com/markets/news.rss",
    source: "Bloomberg",
    category: "business",
  },
  {
    url: "https://www.espncricinfo.com/rss/content/story/feeds/0.xml",
    source: "ESPNcricinfo",
    category: "sports",
  },
  {
    url: "https://timesofindia.indiatimes.com/rssfeeds/4719148.cms",
    source: "TOI Sports",
    category: "sports",
  },
];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function extractImage(item: any): string | null {
  try {
    if (item.mediaContent?.[0]?.["$"]?.url) return item.mediaContent[0]["$"].url;
    if (item.mediaThumbnail?.["$"]?.url) return item.mediaThumbnail["$"].url;
    if (item.enclosure?.url) return item.enclosure.url;
  } catch {
  }

  const desc = item.content || item["content:encoded"] || "";
  const match = desc.match(/<img[^>]+src="([^"]+)"/);
  return match ? match[1] : null;
}

export async function fetchAllFeeds(): Promise<RawArticle[]> {
  const results: RawArticle[] = [];

  const feedPromises = FEEDS.map(async (feed) => {
    try {
      const data = await parser.parseURL(feed.url);
      return data.items.slice(0, 15).map((item) => {
        const title = (item.title || "").trim();
        const published_at = item.isoDate || new Date().toISOString();
        return {
          title,
          description: (item.contentSnippet || item.content || "")
            .replace(/<[^>]*>/g, "")
            .slice(0, 500)
            .trim(),
          url: item.link || null,
          image: extractImage(item),
          source: feed.source,
          published_at,
          category: feed.category,
          tags: assignTags(`${title} ${item.contentSnippet || ""}`),
          content_hash: generateHash(title, published_at),
        };
      });
    } catch (err) {
      console.error(`Failed to fetch ${feed.source}:`, err);
      return [];
    }
  });

  const allResults = await Promise.all(feedPromises);
  for (const articles of allResults) {
    results.push(...articles);
  }

  return results;
}
