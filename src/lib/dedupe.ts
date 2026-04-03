import { createHash } from "crypto";

const STOP_WORDS = new Set([
  "a", "an", "the", "in", "on", "at", "to", "for", "of", "and", "or", "is",
  "are", "was", "were", "be", "been", "has", "have", "had", "it", "its",
  "with", "from", "by", "as", "that", "this", "not", "but", "will", "can",
]);

function normalizeTitle(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .split(/\s+/)
    .filter((w) => w.length > 1 && !STOP_WORDS.has(w))
    .sort()
    .join(" ");
}

export function generateHash(title: string, publishedAt: string): string {
  const date = publishedAt.slice(0, 10);
  const normalized = normalizeTitle(title);
  return createHash("sha256").update(`${normalized}|${date}`).digest("hex");
}

export function deduplicateArticles<T extends { content_hash: string }>(
  articles: T[],
): T[] {
  const seen = new Set<string>();
  return articles.filter((article) => {
    if (seen.has(article.content_hash)) return false;
    seen.add(article.content_hash);
    return true;
  });
}
