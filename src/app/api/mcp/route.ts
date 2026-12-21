/**
 * Minimal, stateless, read-only MCP server (Streamable HTTP transport, JSON
 * responses only). Supports initialize, ping, tools/list and tools/call.
 */
import {
  MCP_PROTOCOL_VERSION,
  MCP_SERVER_INFO,
  MCP_SUPPORTED_VERSIONS,
  MCP_TOOLS,
} from "@/lib/mcp-tools";

type JsonRpcRequest = { jsonrpc?: string; id?: string | number | null; method?: string; params?: any };

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Mcp-Protocol-Version, Mcp-Session-Id",
};

const result = (id: JsonRpcRequest["id"], value: unknown) => ({ jsonrpc: "2.0", id, result: value });
const error = (id: JsonRpcRequest["id"], code: number, message: string) => ({
  jsonrpc: "2.0",
  id: id ?? null,
  error: { code, message },
});

function handle(msg: JsonRpcRequest) {
  // Notifications (no id) get no response.
  const isNotification = msg.id === undefined;
  if (msg?.jsonrpc !== "2.0" || typeof msg.method !== "string") {
    return isNotification ? null : error(msg?.id, -32600, "Invalid Request");
  }
  if (isNotification) return null;

  switch (msg.method) {
    case "initialize": {
      const requested = msg.params?.protocolVersion;
      return result(msg.id, {
        protocolVersion: MCP_SUPPORTED_VERSIONS.includes(requested) ? requested : MCP_PROTOCOL_VERSION,
        capabilities: { tools: { listChanged: false } },
        serverInfo: MCP_SERVER_INFO,
        instructions:
          "Read-only access to SuppleLogic supplement reviews. Use list_supplement_reviews to find a review, then get_supplement_review for details.",
      });
    }
    case "ping":
      return result(msg.id, {});
    case "tools/list":
      return result(msg.id, {
        tools: MCP_TOOLS.map(({ name, title, description, inputSchema, annotations }) => ({
          name,
          title,
          description,
          inputSchema,
          annotations,
        })),
      });
    case "tools/call": {
      const tool = MCP_TOOLS.find((t) => t.name === msg.params?.name);
      if (!tool) return error(msg.id, -32602, `Unknown tool: ${msg.params?.name}`);
      const out = tool.run(msg.params?.arguments ?? {});
      if (!out.ok) {
        return result(msg.id, { content: [{ type: "text", text: out.error }], isError: true });
      }
      return result(msg.id, {
        content: [{ type: "text", text: JSON.stringify(out.data, null, 2) }],
        structuredContent: out.data,
      });
    }
    default:
      return error(msg.id, -32601, `Method not found: ${msg.method}`);
  }
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json(error(null, -32700, "Parse error"), { status: 400, headers: CORS });
  }

  const messages = Array.isArray(body) ? body : [body];
  const responses = messages.map((m) => handle(m as JsonRpcRequest)).filter(Boolean);

  if (responses.length === 0) return new Response(null, { status: 202, headers: CORS });
  return Response.json(Array.isArray(body) ? responses : responses[0], { headers: CORS });
}

// No server-initiated stream: this server only answers requests.
export function GET() {
  return new Response("Method Not Allowed", { status: 405, headers: { ...CORS, Allow: "POST, OPTIONS" } });
}

export function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS });
}
