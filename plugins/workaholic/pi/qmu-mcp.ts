import { Type } from "@sinclair/typebox";

// MCP_SERVERS and MCP_PROTOCOL_VERSION are stamped from plugin.spec.json by scripts/sync-manifests.mjs.
// "qmu" serves engineering policies; the others serve qmu product documentation.
const MCP_SERVERS: Record<string, string> = {"qmu":"https://handbook.qmu.co.jp/mcp","plgg":"https://plgg.qmu.co.jp/mcp","plggpress":"https://plggpress.qmu.co.jp/mcp","plggstrap":"https://plggstrap.qmu.co.jp/mcp","plgg-flow":"https://plgg-flow.qmu.co.jp/mcp","hrns":"https://hrns.qmu.co.jp/mcp"};
const MCP_PROTOCOL_VERSION = "2025-11-25";

interface JsonRpcResponse {
  jsonrpc: string;
  id?: number | string | null;
  result?: {
    content?: Array<{ type: string; text?: string }>;
    structuredContent?: unknown;
    isError?: boolean;
  };
  error?: {
    code: number;
    message: string;
    data?: unknown;
  };
}

function parseMcpPayload(raw: string, contentType: string): JsonRpcResponse {
  if (contentType.includes("text/event-stream")) {
    const dataLines = raw
      .split(/\r?\n/)
      .filter((line) => line.startsWith("data:"))
      .map((line) => line.slice(5).trim())
      .filter(Boolean);
    const lastPayload = dataLines.at(-1);
    if (!lastPayload) {
      throw new Error("Received empty SSE stream from MCP server");
    }
    return JSON.parse(lastPayload) as JsonRpcResponse;
  }
  return JSON.parse(raw) as JsonRpcResponse;
}

async function callMcpTool(
  url: string,
  name: string,
  args: Record<string, unknown>,
  signal?: AbortSignal,
) {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream",
      "MCP-Protocol-Version": MCP_PROTOCOL_VERSION,
    },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: Date.now(),
      method: "tools/call",
      params: {
        name,
        arguments: args,
      },
    }),
    signal,
  });

  const raw = await response.text();
  if (!response.ok) {
    throw new Error(`MCP HTTP ${response.status} from ${url}: ${raw}`);
  }

  const rpc = parseMcpPayload(raw, response.headers.get("content-type") ?? "");
  if (rpc.error) {
    throw new Error(`MCP RPC error from ${url} (${rpc.error.code}): ${rpc.error.message}`);
  }

  const result = rpc.result ?? {};
  const text =
    result.content
      ?.filter((block) => block.type === "text" && typeof block.text === "string")
      .map((block) => block.text)
      .join("\n") || JSON.stringify(result.structuredContent ?? result, null, 2);

  if (result.isError) {
    throw new Error(`MCP tool error from ${url}: ${text}`);
  }

  return {
    content: [{ type: "text" as const, text }],
    details: result.structuredContent,
  };
}

export default function registerQmuMcpExtension(pi: {
  registerTool: (tool: {
    name: string;
    label?: string;
    description: string;
    parameters: unknown;
    execute: (
      toolCallId: string,
      params: Record<string, unknown>,
      signal?: AbortSignal,
    ) => Promise<{ content: Array<{ type: "text"; text: string }>; details?: unknown }>;
  }) => void;
}) {
  for (const [server, url] of Object.entries(MCP_SERVERS)) {
    const prefix = server.replace(/-/g, "_");
    const subject =
      server === "qmu"
        ? "qmu engineering policies, design patterns, and articles"
        : `the ${server} documentation`;

    pi.registerTool({
      name: `${prefix}_search_content`,
      label: `${server} Search Content`,
      description: `Search ${subject} by keyword via ${url}. Pass a result's path to ${prefix}_get_article to read it.`,
      parameters: Type.Object({
        query: Type.String({
          minLength: 1,
          maxLength: 256,
          description: "Search keywords (Japanese or English).",
        }),
        limit: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 50,
            description: "Maximum number of matching articles to return (1-50).",
          }),
        ),
      }),
      async execute(_toolCallId, params, signal) {
        const args: Record<string, unknown> = { query: params.query };
        if (params.limit !== undefined) args.limit = params.limit;
        return callMcpTool(url, "search_content", args, signal);
      },
    });

    pi.registerTool({
      name: `${prefix}_get_article`,
      label: `${server} Get Article`,
      description: `Read an article of ${subject} by path (as returned by ${prefix}_search_content; '/en' is the English index) from ${url}.`,
      parameters: Type.Object({
        collection: Type.Optional(
          Type.Literal("docs", {
            description: "Content collection name (always 'docs').",
          }),
        ),
        path: Type.String({
          minLength: 1,
          maxLength: 1024,
          description: `Article path returned by ${prefix}_search_content, such as '/design' or '/en/implementation/test'.`,
        }),
      }),
      async execute(_toolCallId, params, signal) {
        return callMcpTool(
          url,
          "get_article",
          {
            collection: (params.collection as string | undefined) ?? "docs",
            path: params.path,
          },
          signal,
        );
      },
    });
  }
}
