// Grid layout for news cards
import NewsCard from "./NewsCard";
import { HiOutlineInboxStack } from "react-icons/hi2";

interface NewsItem {
  id: number;
  title: string;
  description: string;
  url: string | null;
  source: string;
  image: string | null;
  category: string;
  tags: string[];
  published_at: string;
}

export default function NewsList({ articles }: { articles: NewsItem[] }) {
  if (articles.length === 0) {
    return (
      <div className="flex flex-col items-center py-16 text-center">
        <HiOutlineInboxStack className="mb-3 text-4xl text-zinc-300 dark:text-zinc-600" />
        <p className="text-zinc-500">No articles found.</p>
        <p className="mt-1 text-sm text-zinc-400">Try fetching news or change the filter.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {articles.map((article, i) => (
        <NewsCard key={article.id} {...article} priority={i === 0} />
      ))}
    </div>
  );
}
