// Fetch trigger button
"use client";
import { useState } from "react";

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
        setResult(`✓ ${data.stored} new articles stored`);
        window.location.reload();
      } else {
        setResult(`✗ ${data.error}`);
      }
    } catch {
      setResult("✗ Network error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={handleFetch}
        disabled={loading}
        className="rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 disabled:opacity-50 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
      >
        {loading ? "Fetching..." : "🔄 Fetch Latest News"}
      </button>
      {result && (
        <span className="text-sm text-zinc-600 dark:text-zinc-400">{result}</span>
      )}
    </div>
  );
}
