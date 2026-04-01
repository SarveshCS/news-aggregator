// Fetch trigger button
"use client";
import { useState } from "react";
import { HiArrowPath } from "react-icons/hi2";

export default function FetchButton() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  async function handleFetch() {
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/news/fetch", { method: "POST" });
      const data = await res.json();
      if (res.ok) {
        setResult(`${data.stored} new articles stored`);
        window.location.reload();
      } else {
        setResult(data.error || "Failed to fetch");
      }
    } catch {
      setResult("Network error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={handleFetch}
        disabled={loading}
        className="flex items-center gap-2 cursor-pointer rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 disabled:opacity-50 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
      >
        <HiArrowPath className={loading ? "animate-spin" : ""} />
        {loading ? "Fetching..." : "Refresh News"}
      </button>
      {result && (
        <span className="text-sm text-zinc-600 dark:text-zinc-400">{result}</span>
      )}
    </div>
  );
}
