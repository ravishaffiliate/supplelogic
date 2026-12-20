import { NextResponse } from "next/server";
import { getAllPosts } from "@/lib/blog";

export const revalidate = 60;

export async function GET() {
  try {
    const posts = await getAllPosts();
    return NextResponse.json(
      { posts },
      {
        headers: {
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
        },
      }
    );
  } catch (error) {
    console.error("[/api/blog/posts] failed:", error);
    return NextResponse.json(
      { error: "Failed to load posts" },
      { status: 500 }
    );
  }
}
