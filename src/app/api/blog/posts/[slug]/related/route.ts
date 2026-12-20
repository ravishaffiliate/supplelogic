import { NextResponse } from "next/server";
import { getPostBySlug, getRelatedPosts } from "@/lib/blog";

export const revalidate = 60;

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const url = new URL(request.url);
    const takeRaw = url.searchParams.get("take");
    const take = Math.min(Math.max(parseInt(takeRaw ?? "3", 10) || 3, 1), 12);

    const post = await getPostBySlug(slug);
    if (!post) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }

    const related = await getRelatedPosts(slug, post.categories, take);
    return NextResponse.json(
      { related },
      {
        headers: {
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
        },
      }
    );
  } catch (error) {
    console.error("[/api/blog/posts/[slug]/related] failed:", error);
    return NextResponse.json(
      { error: "Failed to load related posts" },
      { status: 500 }
    );
  }
}
