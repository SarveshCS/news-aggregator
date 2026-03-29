// GET /api/news/archive — returns time-filtered news
import { NextRequest } from "next/server";
import { getArchiveNews } from "@/db/queries";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const range = searchParams.get("range") as "today" | "30days" | "year";

    if (!range || !["today", "30days", "year"].includes(range)) {
      return Response.json(
        { error: "Invalid range. Use: today, 30days, year" },
        { status: 400 },
      );
    }

    const news = await getArchiveNews(range);
    return Response.json({ news, range });
  } catch (error) {
    console.error("Archive fetch failed:", error);
    return Response.json({ error: "Failed to fetch archive" }, { status: 500 });
  }
}
