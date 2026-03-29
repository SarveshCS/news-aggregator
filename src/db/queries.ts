// Database query functions
import { sql } from "./schema";

export interface NewsItem {
  id: number;
  title: string;
  description: string;
  source: string;
  image: string | null;
  category: string;
  tags: string[];
  published_at: string;
}

export async function insertNews(
  items: Omit<NewsItem, "id">[],
): Promise<number> {
  const db = sql();
  let inserted = 0;
  for (const item of items) {
    try {
      await db`
        INSERT INTO news (title, description, source, image, category, tags, published_at)
        VALUES (${item.title}, ${item.description}, ${item.source}, ${item.image}, ${item.category}, ${item.tags}, ${item.published_at})
        ON CONFLICT (title) DO NOTHING
      `;
      inserted++;
    } catch {
      // skip duplicates or errors
    }
  }
  return inserted;
}

export async function getLatestNews(
  category?: string,
  limit = 50,
): Promise<NewsItem[]> {
  const db = sql();
  if (category && category !== "all") {
    return db`
      SELECT * FROM news
      WHERE LOWER(category) = LOWER(${category})
      ORDER BY published_at DESC
      LIMIT ${limit}
    ` as unknown as NewsItem[];
  }
  return db`
    SELECT * FROM news ORDER BY published_at DESC LIMIT ${limit}
  ` as unknown as NewsItem[];
}

export async function getArchiveNews(
  range: "today" | "30days" | "year",
  limit = 100,
): Promise<NewsItem[]> {
  const db = sql();
  const intervals: Record<string, string> = {
    today: "1 day",
    "30days": "30 days",
    year: "365 days",
  };
  const interval = intervals[range] || "1 day";

  return db`
    SELECT * FROM news
    WHERE published_at >= NOW() - CAST(${interval} AS INTERVAL)
    ORDER BY published_at DESC
    LIMIT ${limit}
  ` as unknown as NewsItem[];
}

export async function getConflictNews(limit = 10): Promise<NewsItem[]> {
  const db = sql();
  return db`
    SELECT * FROM news
    WHERE 'conflict' = ANY(tags)
    AND published_at >= NOW() - INTERVAL '7 days'
    ORDER BY published_at DESC
    LIMIT ${limit}
  ` as unknown as NewsItem[];
}
