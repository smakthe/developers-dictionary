import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Term from "@/models/Term";

export async function GET(request: Request) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const q = searchParams.get("q");

    if (!q) {
      return NextResponse.json({ message: "Search query is required" }, { status: 400 });
    }

    const terms = await Term.find(
      { $text: { $search: q } },
      { score: { $meta: "textScore" } }
    )
    .sort({ score: { $meta: "textScore" } })
    .limit(20); 

    const response = NextResponse.json(terms);
    
    // Cache the response in CDNs and edge locations for 1 hour, stale-while-revalidate for 1 day
    response.headers.set("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
    
    return response;

  } catch (error) {
    console.error("Database search error:", error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}