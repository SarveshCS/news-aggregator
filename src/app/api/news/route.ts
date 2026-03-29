// GET /api/news — returns latest news, optionally filtered by category
import { NextRequest } from "next/server";
import { getLatestNews, getConflictNews } from "@/db/queries";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const category = searchParams.get("category") || "all";

    const news = await getLatestNews(category);
    const conflicts = await getConflictNews();

    return Response.json({
      news,
      conflicts,
      lastUpdated: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Failed to fetch news:", error);
    return Response.json({ error: "Failed to fetch news" }, { status: 500 });
  }
}
