// Archive page — time-based news browsing
"use client";
import { useState, useEffect } from "react";
import { HiArrowPath } from "react-icons/hi2";
import NewsList from "@/components/NewsList";

type Range = "today" | "30days" | "year";

const RANGES: { label: string; value: Range }[] = [
  { label: "Today", value: "today" },
  { label: "Last 30 Days", value: "30days" },
  { label: "This Year", value: "year" },
];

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

export default function ArchivePage() {
  const [range, setRange] = useState<Range>("today");
  const [articles, setArticles] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  function changeRange(newRange: Range) {
    setLoading(true);
    setRange(newRange);
  }

  useEffect(() => {
    fetch(`/api/news/archive?range=${range}`)
      .then((res) => res.json())
      .then((data) => setArticles(data.news || []))
      .catch(() => setArticles([]))
      .finally(() => setLoading(false));
  }, [range]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
        Archive
      </h1>

      <div className="flex gap-2">
        {RANGES.map((r) => (
          <button
            key={r.value}
            onClick={() => changeRange(r.value)}
            className={`cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              range === r.value
                ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
                : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-700"
            }`}
          >
            {r.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex flex-col items-center py-16 text-center">
          <HiArrowPath className="mb-3 animate-spin text-3xl text-zinc-400" />
          <p className="text-zinc-500">Loading articles...</p>
        </div>
      ) : (
        <NewsList articles={articles} />
      )}
    </div>
  );
}
