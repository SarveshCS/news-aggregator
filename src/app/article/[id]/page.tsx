// Article detail page — full view of a single news item
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticleById } from "@/db/queries";
import {
  HiArrowLeft,
  HiOutlineCalendar,
  HiOutlineNewspaper,
  HiArrowTopRightOnSquare,
} from "react-icons/hi2";

export const dynamic = "force-dynamic";

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const numId = parseInt(id, 10);

  if (isNaN(numId)) notFound();

  let article = null;
  try {
    article = await getArticleById(numId);
  } catch {
    // DB error
  }

  if (!article) notFound();

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      {/* Back button */}
      <Link
        href="/"
        className="inline-flex cursor-pointer items-center gap-2 text-sm text-zinc-500 transition-colors hover:text-zinc-900 dark:hover:text-white"
      >
        <HiArrowLeft />
        Back to news
      </Link>

      {/* Category + source */}
      <div className="flex flex-wrap items-center gap-2 text-sm text-zinc-500">
        <span className="rounded bg-zinc-100 px-2 py-0.5 font-medium capitalize dark:bg-zinc-800">
          {article.category}
        </span>
        <span className="flex items-center gap-1">
          <HiOutlineNewspaper className="text-base" />
          {article.source}
        </span>
        <span className="flex items-center gap-1" suppressHydrationWarning>
          <HiOutlineCalendar className="text-base" />
          {formatDate(article.published_at)}
        </span>
      </div>

      {/* Title */}
      <h1 className="text-2xl font-bold leading-snug text-zinc-900 dark:text-white sm:text-3xl">
        {article.title}
      </h1>

      {/* Description */}
      <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
        {article.description}
      </p>

      {/* Tags */}
      {article.tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {article.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-blue-50 px-3 py-1 text-sm text-blue-700 dark:bg-blue-900/30 dark:text-blue-300"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Read original */}
      {article.url && (
        <a
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          Read full article
          <HiArrowTopRightOnSquare />
        </a>
      )}

      <hr className="border-zinc-200 dark:border-zinc-800" />

      <p className="text-xs text-zinc-400">
        This is a summary fetched via RSS. For the full story, use the link above.
      </p>
    </div>
  );
}
