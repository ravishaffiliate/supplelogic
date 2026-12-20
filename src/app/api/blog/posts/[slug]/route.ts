import { NextResponse } from "next/server";
import { getPostBySlug } from "@/lib/blog";

export const revalidate = 60;

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const post = await getPostBySlug(slug);

    if (!post) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }

    return NextResponse.json(
      { post },
      {
        headers: {
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
        },
      }
    );
  } catch (error) {
    console.error("[/api/blog/posts/[slug]] failed:", error);
    return NextResponse.json(
      { error: "Failed to load post" },
      { status: 500 }
    );
  }
}
