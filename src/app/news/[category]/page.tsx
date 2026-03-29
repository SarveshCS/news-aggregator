// Category page — shows news filtered by category
import NewsList from "@/components/NewsList";
import { getLatestNews } from "@/db/queries";

export const dynamic = "force-dynamic";

const VALID_CATEGORIES = ["india", "global", "tech", "business", "sports"];

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;

  if (!VALID_CATEGORIES.includes(category)) {
    return (
      <div className="py-12 text-center">
        <h1 className="text-xl font-bold text-zinc-900 dark:text-white">
          Category not found
        </h1>
        <p className="mt-2 text-zinc-500">
          Valid categories: {VALID_CATEGORIES.join(", ")}
        </p>
      </div>
    );
  }

  let news: Awaited<ReturnType<typeof getLatestNews>> = [];
  try {
    news = await getLatestNews(category, 50);
  } catch {
    // DB not connected
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold capitalize text-zinc-900 dark:text-white">
        {category} News
      </h1>
      <NewsList articles={news} />
    </div>
  );
}
