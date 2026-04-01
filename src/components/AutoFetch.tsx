// Auto-fetches news on first visit if database is empty
"use client";
import { useEffect, useRef, useState } from "react";
import { HiArrowPath } from "react-icons/hi2";

export default function AutoFetch({ hasNews }: { hasNews: boolean }) {
  const triggered = useRef(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!hasNews && !triggered.current) {
      triggered.current = true;
      fetch("/api/news/fetch", { method: "POST" })
        .then(async (res) => {
          if (!res.ok) throw new Error("Auto fetch failed");
          const data = await res.json();
          // Reload only if we actually stored data; avoids refresh loops on failures.
          if ((data?.stored ?? 0) > 0) {
            window.location.reload();
            return;
          }
          setFailed(true);
        })
        .catch(() => {
          setFailed(true);
        });
    }
  }, [hasNews]);

  if (!hasNews) {
    return (
      <div className="flex flex-col items-center py-16 text-center">
        <HiArrowPath className="mb-3 animate-spin text-3xl text-zinc-400" />
        <p className="text-zinc-500">
          {failed
            ? "Auto-fetch could not complete. Use Refresh News to try again."
            : "Fetching news for the first time..."}
        </p>
      </div>
    );
  }

  return null;
}
