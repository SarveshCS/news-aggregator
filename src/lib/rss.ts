// RSS feed fetching and normalization
import Parser from "rss-parser";
import { assignTags } from "./tagging";

const parser = new Parser();

interface RawArticle {
  title: string;
  description: string;
  image: string | null;
  source: string;
  published_at: string;
  category: string;
  tags: string[];
}

// RSS feeds organized by category
const FEEDS: { url: string; source: string; category: string }[] = [
  // India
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
  // Global
  {
    url: "https://rss.nytimes.com/services/xml/rss/nyt/World.xml",
    source: "NY Times",
    category: "global",
  },
  {
    url: "https://feeds.bbci.co.uk/news/world/rss.xml",
    source: "BBC World",
    category: "global",
  },
  // Tech
  {
    url: "https://feeds.feedburner.com/TechCrunch/",
    source: "TechCrunch",
    category: "tech",
  },
  // Business
  {
    url: "https://economictimes.indiatimes.com/rssfeedstopstories.cms",
    source: "Economic Times",
    category: "business",
  },
  // Sports
  {
    url: "https://sports.ndtv.com/rss/all",
    source: "NDTV Sports",
    category: "sports",
  },
];

function extractImage(item: Parser.Item): string | null {
  // Check common RSS image fields
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const media = item as any;
  try {
    if (media["media:content"]?.["$"]?.url) return media["media:content"]["$"].url;
    if (media.enclosure?.url) return media.enclosure.url;
  } catch {
    // ignore malformed media fields
  }

  // Try to extract from description HTML
  const desc = item.content || media["content:encoded"] || "";
  const match = desc.match(/<img[^>]+src="([^"]+)"/);
  return match ? match[1] : null;
}

export async function fetchAllFeeds(): Promise<RawArticle[]> {
  const results: RawArticle[] = [];

  const feedPromises = FEEDS.map(async (feed) => {
    try {
      const data = await parser.parseURL(feed.url);
      return data.items.slice(0, 15).map((item) => ({
        title: (item.title || "").trim(),
        description: (item.contentSnippet || item.content || "")
          .replace(/<[^>]*>/g, "")
          .slice(0, 500)
          .trim(),
        image: extractImage(item),
        source: feed.source,
        published_at: item.isoDate || new Date().toISOString(),
        category: feed.category,
        tags: assignTags(
          `${item.title || ""} ${item.contentSnippet || ""}`,
        ),
      }));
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
