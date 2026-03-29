// Grid layout for news cards
import NewsCard from "./NewsCard";

interface NewsItem {
  id: number;
  title: string;
  description: string;
  source: string;
  image: string | null;
  category: string;
  tags: string[];
  published_at: string;
}

export default function NewsList({ articles }: { articles: NewsItem[] }) {
  if (articles.length === 0) {
    return (
      <p className="py-12 text-center text-zinc-500">
        No articles found. Try fetching news first.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {articles.map((article) => (
        <NewsCard key={article.id} {...article} />
      ))}
    </div>
  );
}
