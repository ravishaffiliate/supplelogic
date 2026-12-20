import { headers } from "next/headers";
import type { BlogListItem, BlogPostFull } from "@/lib/blog";

async function getBaseUrl(): Promise<string> {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  const h = await headers();
  const host = h.get("host") ?? "localhost:3000";
  const proto =
    h.get("x-forwarded-proto") ??
    (host.startsWith("localhost") || host.startsWith("127.") ? "http" : "https");
  return `${proto}://${host}`;
}

async function apiFetch<T>(
  path: string,
  init?: RequestInit & { next?: { revalidate?: number; tags?: string[] } }
): Promise<{ ok: true; data: T } | { ok: false; status: number }> {
  const base = await getBaseUrl();
  const res = await fetch(`${base}${path}`, {
    ...init,
    next: { revalidate: 60, ...(init?.next ?? {}) },
  });

  if (!res.ok) {
    return { ok: false, status: res.status };
  }

  const data = (await res.json()) as T;
  return { ok: true, data };
}

export async function fetchAllPosts(): Promise<BlogListItem[]> {
  const r = await apiFetch<{ posts: BlogListItem[] }>("/api/blog/posts");
  if (!r.ok) return [];
  return r.data.posts;
}

export async function fetchPostBySlug(
  slug: string
): Promise<BlogPostFull | null> {
  const r = await apiFetch<{ post: BlogPostFull }>(
    `/api/blog/posts/${encodeURIComponent(slug)}`
  );
  if (!r.ok) return null;
  return r.data.post;
}

export async function fetchRelatedPosts(
  slug: string,
  take = 3
): Promise<BlogListItem[]> {
  const r = await apiFetch<{ related: BlogListItem[] }>(
    `/api/blog/posts/${encodeURIComponent(slug)}/related?take=${take}`
  );
  if (!r.ok) return [];
  return r.data.related;
}
