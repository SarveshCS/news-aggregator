// Custom 404 page
import Link from "next/link";
import { HiOutlineExclamationTriangle } from "react-icons/hi2";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <HiOutlineExclamationTriangle className="mb-4 text-5xl text-zinc-400" />
      <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">
        Page Not Found
      </h1>
      <p className="mt-2 text-zinc-500">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/"
        className="mt-6 cursor-pointer rounded-full bg-zinc-900 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
      >
        Back to Home
      </Link>
    </div>
  );
}
