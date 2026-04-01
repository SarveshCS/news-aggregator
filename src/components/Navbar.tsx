// Top navigation bar
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HiOutlineNewspaper } from "react-icons/hi2";

const categories = [
  { label: "Home", href: "/" },
  { label: "India", href: "/news/india" },
  { label: "Global", href: "/news/global" },
  { label: "Tech", href: "/news/tech" },
  { label: "Business", href: "/news/business" },
  { label: "Sports", href: "/news/sports" },
  { label: "Archive", href: "/archive" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/95 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-950/95">
      <div className="mx-auto max-w-6xl px-4 py-3">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold text-zinc-900 cursor-pointer dark:text-white">
            <HiOutlineNewspaper className="text-2xl" />
            <span>News Aggregator</span>
          </Link>
          <span className="hidden text-xs text-zinc-400 sm:block">
            Smart Time-Based News
          </span>
        </div>
        <nav className="-mx-1 mt-2 flex gap-1 overflow-x-auto pb-1 scrollbar-none">
          {categories.map((cat) => (
            <Link
              key={cat.href}
              href={cat.href}
              className={`cursor-pointer whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                pathname === cat.href
                  ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
                  : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800"
              }`}
            >
              {cat.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
