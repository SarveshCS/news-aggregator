// Remove duplicate articles by title similarity
export function deduplicateArticles<T extends { title: string }>(
  articles: T[],
): T[] {
  const seen = new Set<string>();
  return articles.filter((article) => {
    const normalized = article.title.toLowerCase().trim();
    if (seen.has(normalized)) return false;
    seen.add(normalized);
    return true;
  });
}
