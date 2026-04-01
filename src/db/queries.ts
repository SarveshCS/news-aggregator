// Database query functions
import { sql } from "./schema";

export interface NewsItem {
  id: number;
  title: string;
  description: string;
  url: string | null;
  source: string;
  image: string | null;
  category: string;
  tags: string[];
  content_hash: string;
  published_at: string;
}

export async function insertNews(
  items: Omit<NewsItem, "id">[],
): Promise<number> {
  const db = sql();
  let inserted = 0;
  for (const item of items) {
    try {
      const result = await db`
        INSERT INTO news (title, description, url, source, image, category, tags, content_hash, published_at)
        VALUES (${item.title}, ${item.description}, ${item.url}, ${item.source}, ${item.image}, ${item.category}, ${item.tags}, ${item.content_hash}, ${item.published_at})
        ON CONFLICT (content_hash) DO NOTHING
        RETURNING id
      `;
      if (result.length > 0) inserted++;
    } catch {
      // skip errors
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

export async function getArticleById(id: number): Promise<NewsItem | null> {
  const db = sql();
  const rows = await db`
    SELECT * FROM news WHERE id = ${id} LIMIT 1
  ` as unknown as NewsItem[];
  return rows[0] ?? null;
}
