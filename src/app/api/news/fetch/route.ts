// POST /api/news/fetch — triggers RSS fetch, deduplication, and storage
import { fetchAllFeeds } from "@/lib/rss";
import { deduplicateArticles } from "@/lib/dedupe";
import { insertNews } from "@/db/queries";
import { initDatabase } from "@/db/schema";

export async function POST() {
  try {
    await initDatabase();

    const articles = await fetchAllFeeds();
    const unique = deduplicateArticles(articles);
    const inserted = await insertNews(unique);

    return Response.json({
      message: `Fetched ${articles.length} articles, stored ${inserted} new`,
      total: articles.length,
      stored: inserted,
    });
  } catch (error) {
    console.error("Fetch failed:", error);
    return Response.json({ error: "Failed to fetch and store news" }, { status: 500 });
  }
}
