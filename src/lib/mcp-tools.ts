/**
 * Tools exposed by the read-only MCP server at /api/mcp (and described in
 * /.well-known/mcp/server-card.json). Server-only.
 */
import { CATEGORY_ORDER, getReview, listReviews } from "@/lib/agent-content";

export const MCP_PROTOCOL_VERSION = "2025-06-18";
export const MCP_SUPPORTED_VERSIONS = ["2025-06-18", "2025-03-26", "2024-11-05"];
export const MCP_SERVER_INFO = { name: "supplelogic", title: "SuppleLogic", version: "1.0.0" };

type Args = Record<string, unknown>;

export type McpTool = {
  name: string;
  title: string;
  description: string;
  inputSchema: Record<string, unknown>;
  annotations: Record<string, boolean>;
  run: (args: Args) => { ok: true; data: unknown } | { ok: false; error: string };
};

const readOnly = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };

export const MCP_TOOLS: McpTool[] = [
  {
    name: "list_supplement_reviews",
    title: "List supplement reviews",
    description:
      "List SuppleLogic's supplement reviews, optionally filtered by category or a keyword (product name or topic). Returns name, category, rating, price and review URL.",
    inputSchema: {
      type: "object",
      properties: {
        category: { type: "string", enum: CATEGORY_ORDER, description: "Only reviews in this category." },
        query: { type: "string", description: "Keyword to match against product names, e.g. 'prodentim' or 'dental'." },
      },
      additionalProperties: false,
    },
    annotations: readOnly,
    run: (args) => {
      const category = typeof args.category === "string" ? args.category : undefined;
      const query = typeof args.query === "string" ? args.query : undefined;
      if (category && !CATEGORY_ORDER.includes(category as never)) {
        return { ok: false, error: `Unknown category. Use one of: ${CATEGORY_ORDER.join(", ")}` };
      }
      return { ok: true, data: { reviews: listReviews({ category, query }) } };
    },
  },
  {
    name: "get_supplement_review",
    title: "Get a supplement review",
    description:
      "Get one supplement review by its slug (from list_supplement_reviews): rating, price, supply, a short summary and the full review URL.",
    inputSchema: {
      type: "object",
      properties: {
        slug: { type: "string", description: "Review slug, e.g. 'prodentim'." },
        language: { type: "string", enum: ["en", "es"], description: "Summary language. Default en." },
      },
      required: ["slug"],
      additionalProperties: false,
    },
    annotations: readOnly,
    run: (args) => {
      if (typeof args.slug !== "string" || !args.slug) return { ok: false, error: "slug is required" };
      const review = getReview(args.slug.toLowerCase(), args.language === "es" ? "es" : "en");
      return review
        ? { ok: true, data: review }
        : { ok: false, error: `No review with slug '${args.slug}'. Call list_supplement_reviews for valid slugs.` };
    },
  },
];
