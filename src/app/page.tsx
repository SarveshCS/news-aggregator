// Homepage — latest news with conflict section
import NewsList from "@/components/NewsList";
import FetchButton from "@/components/FetchButton";
import AutoFetch from "@/components/AutoFetch";
import { getLatestNews, getConflictNews } from "@/db/queries";

export const dynamic = "force-dynamic";

export default async function Home() {
  let news: Awaited<ReturnType<typeof getLatestNews>> = [];
  let conflicts: Awaited<ReturnType<typeof getConflictNews>> = [];

  try {
    news = await getLatestNews("all", 30);
    conflicts = await getConflictNews();
  } catch {
    // DB not connected yet — show empty state
  }

  // Remove conflict articles from the main list to avoid showing them twice
  const conflictIds = new Set(conflicts.map((c) => c.id));
  const mainNews = news.filter((n) => !conflictIds.has(n.id));

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
            Latest News
          </h1>
          <p className="text-sm text-zinc-500" suppressHydrationWarning>
            Last updated: {new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}
          </p>
        </div>
        <FetchButton />
      </div>

      <AutoFetch hasNews={news.length > 0} />

      {conflicts.length > 0 && (
        <section>
          <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold text-red-700 dark:text-red-400">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-red-500 animate-pulse" />
            Ongoing Conflicts
          </h2>
          <NewsList articles={conflicts} />
        </section>
      )}

      <section>
        <NewsList articles={mainNews} />
      </section>
    </div>
  );
}
