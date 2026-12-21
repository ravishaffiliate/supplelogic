import { SITE_ORIGIN } from "@/lib/seo";
import { MCP_SERVER_INFO, MCP_PROTOCOL_VERSION, MCP_TOOLS } from "@/lib/mcp-tools";

// MCP Server Card (SEP-1649) describing the read-only server at /api/mcp.
export const dynamic = "force-static";

export function GET() {
  const card = {
    $schema: "https://static.modelcontextprotocol.io/schemas/mcp-server-card/v1.json",
    version: "1.0",
    protocolVersion: MCP_PROTOCOL_VERSION,
    serverInfo: MCP_SERVER_INFO,
    name: MCP_SERVER_INFO.name,
    description:
      "Read-only access to SuppleLogic's supplement reviews: list reviews by category or keyword and get a review's rating, price and summary.",
    documentationUrl: `${SITE_ORIGIN}/llms.txt`,
    endpoint: `${SITE_ORIGIN}/api/mcp`,
    transport: { type: "streamable-http", endpoint: `${SITE_ORIGIN}/api/mcp` },
    remotes: [{ type: "streamable-http", url: `${SITE_ORIGIN}/api/mcp` }],
    authentication: { required: false },
    capabilities: { tools: { listChanged: false } },
    tools: MCP_TOOLS.map(({ name, description, inputSchema }) => ({ name, description, inputSchema })),
  };
  return Response.json(card, {
    headers: { "Access-Control-Allow-Origin": "*" },
  });
}
