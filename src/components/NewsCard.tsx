// Single news article card
interface NewsCardProps {
  title: string;
  description: string;
  source: string;
  image: string | null;
  category: string;
  tags: string[];
  published_at: string;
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
  title,
  description,
  source,
  image,
  category,
  tags,
  published_at,
}: NewsCardProps) {
  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-zinc-200 bg-white transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
      {image && (
        <div className="aspect-video w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800">
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center gap-2 text-xs text-zinc-500">
          <span className="rounded bg-zinc-100 px-2 py-0.5 font-medium capitalize dark:bg-zinc-800">
            {category}
          </span>
          <span>{source}</span>
          <span>·</span>
          <time>{timeAgo(published_at)}</time>
        </div>
        <h3 className="text-base font-semibold leading-snug text-zinc-900 dark:text-zinc-100">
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
    </article>
  );
}
