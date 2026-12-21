"use client";

/**
 * Registers WebMCP tools (navigator.modelContext) so in-browser AI agents can
 * search the site's reviews and open one without scraping the UI. A no-op in
 * browsers without WebMCP. Renders nothing.
 */
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { CONTACT_EMAIL } from "@/lib/links";
import {
  PRODUCT_CATALOG,
  getCategoryLabel,
  getProductInternalUrl,
} from "@/lib/products-catalog";

type ModelContext = {
  registerTool: (tool: {
    name: string;
    description: string;
    inputSchema: Record<string, unknown>;
    annotations?: Record<string, boolean>;
    execute: (args: Record<string, unknown>) => Promise<unknown> | unknown;
  }) => unknown;
  unregisterTool?: (name: string) => void;
};

const CATEGORIES = ["weight-loss-supplements", "dental-health-supplements", "dietary-supplements"];

const text = (value: unknown) => ({
  content: [{ type: "text", text: typeof value === "string" ? value : JSON.stringify(value) }],
});

function findReviews(query?: string, category?: string) {
  const q = query?.trim().toLowerCase();
  return PRODUCT_CATALOG.filter((p) => !category || p.category === category)
    .filter(
      (p) =>
        !q ||
        [p.slug, p.displayName, ...p.aliases, getCategoryLabel(p.category)].some((s) =>
          s.toLowerCase().includes(q)
        )
    )
    .map((p) => ({
      slug: p.slug,
      name: p.displayName,
      category: getCategoryLabel(p.category),
      url: new URL(getProductInternalUrl(p), window.location.origin).toString(),
    }));
}

export function WebMcpTools() {
  const router = useRouter();

  useEffect(() => {
    const mc = (navigator as Navigator & { modelContext?: ModelContext }).modelContext;
    if (!mc?.registerTool) return;

    const names: string[] = [];
    const register = (tool: Parameters<ModelContext["registerTool"]>[0]) => {
      try {
        mc.registerTool(tool);
        names.push(tool.name);
      } catch (err) {
        console.warn(`WebMCP: could not register ${tool.name}`, err);
      }
    };

    register({
      name: "search_supplement_reviews",
      description:
        "Search SuppleLogic's supplement reviews by keyword (product name or topic) and/or category. Returns each review's slug, name, category and URL.",
      inputSchema: {
        type: "object",
        properties: {
          query: { type: "string", description: "Keyword, e.g. 'prodentim', 'dental' or 'weight loss'." },
          category: { type: "string", enum: CATEGORIES, description: "Only reviews in this category." },
        },
      },
      annotations: { readOnlyHint: true },
      execute: ({ query, category }) =>
        text({ reviews: findReviews(query as string | undefined, category as string | undefined) }),
    });

    register({
      name: "open_supplement_review",
      description: "Open the full SuppleLogic review page for a supplement, by its slug from search_supplement_reviews.",
      inputSchema: {
        type: "object",
        properties: { slug: { type: "string", description: "Review slug, e.g. 'prodentim'." } },
        required: ["slug"],
      },
      execute: ({ slug }) => {
        const entry = PRODUCT_CATALOG.find((p) => p.slug === String(slug).toLowerCase());
        if (!entry) return text(`No review with slug '${slug}'.`);
        const href = getProductInternalUrl(entry);
        router.push(href);
        return text(`Opening ${entry.displayName} review: ${href}`);
      },
    });

    register({
      name: "get_contact_details",
      description: "Get how to contact the SuppleLogic team.",
      inputSchema: { type: "object", properties: {} },
      annotations: { readOnlyHint: true },
      execute: () =>
        text({
          email: CONTACT_EMAIL,
          contactPage: new URL("/us/en/contact", window.location.origin).toString(),
        }),
    });

    return () => {
      for (const name of names) {
        try {
          mc.unregisterTool?.(name);
        } catch {
          /* ignore */
        }
      }
    };
  }, [router]);

  return null;
}

export default WebMcpTools;
