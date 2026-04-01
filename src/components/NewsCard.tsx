// Single news article card
"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

interface NewsCardProps {
  id: number;
  title: string;
  description: string;
  url: string | null;
  source: string;
  image: string | null;
  category: string;
  tags: string[];
  published_at: string;
  priority?: boolean;
}

function timeAgo(dateStr: string): string {
  const now = Date.now();
  const then = new Date(dateStr).getTime();
  const diff = Math.floor((now - then) / 1000);

  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

export default function NewsCard({
  id,
  title,
  description,
  source,
  image,
  category,
  tags,
  published_at,
  priority = false,
}: NewsCardProps) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <Link
      href={`/article/${id}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm transition-all hover:shadow-lg hover:-translate-y-0.5 cursor-pointer dark:border-zinc-800 dark:bg-zinc-900"
    >
      {image && !imgError ? (
        <div className="relative aspect-video w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800">
          {!imgLoaded && (
            <div className="absolute inset-0 animate-pulse bg-zinc-200 dark:bg-zinc-700" />
          )}
          <Image
            src={image}
            alt={title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className={`object-cover transition-opacity duration-300 ${
              imgLoaded ? "opacity-100" : "opacity-0"
            }`}
            priority={priority}
            loading={priority ? "eager" : "lazy"}
            onLoad={() => setImgLoaded(true)}
            onError={() => setImgError(true)}
          />
        </div>
      ) : (
        <div className="flex aspect-video w-full items-center justify-center bg-zinc-50 dark:bg-zinc-800/50">
          <span className="text-xs uppercase tracking-widest text-zinc-400">{category}</span>
        </div>
      )}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center gap-2 text-xs text-zinc-500">
          <span className="rounded bg-zinc-100 px-2 py-0.5 font-medium capitalize dark:bg-zinc-800">
            {category}
          </span>
          <span>{source}</span>
          <span>&middot;</span>
          <time suppressHydrationWarning>{timeAgo(published_at)}</time>
        </div>
        <h3 className="text-base font-semibold leading-snug text-zinc-900 group-hover:text-blue-700 dark:text-zinc-100 dark:group-hover:text-blue-400">
          {title}
        </h3>
        <p className="line-clamp-3 text-sm text-zinc-600 dark:text-zinc-400">
          {description}
        </p>
        {tags.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-1 pt-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-blue-50 px-2 py-0.5 text-xs text-blue-700 dark:bg-blue-900/30 dark:text-blue-300"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
