import { Type } from "@sinclair/typebox";

// QMU_MCP_URL and MCP_PROTOCOL_VERSION are stamped from plugin.spec.json by scripts/sync-manifests.mjs.
const QMU_MCP_URL = "https://mcp.qmu.co.jp/mcp";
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
      throw new Error("Received empty SSE stream from qmu MCP server");
    }
    return JSON.parse(lastPayload) as JsonRpcResponse;
  }
  return JSON.parse(raw) as JsonRpcResponse;
}

async function callQmuMcpTool(
  name: string,
  args: Record<string, unknown>,
  signal?: AbortSignal,
) {
  const response = await fetch(QMU_MCP_URL, {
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
    throw new Error(`qmu MCP HTTP ${response.status}: ${raw}`);
  }

  const rpc = parseMcpPayload(raw, response.headers.get("content-type") ?? "");
  if (rpc.error) {
    throw new Error(`qmu MCP RPC error (${rpc.error.code}): ${rpc.error.message}`);
  }

  const result = rpc.result ?? {};
  const text =
    result.content
      ?.filter((block) => block.type === "text" && typeof block.text === "string")
      .map((block) => block.text)
      .join("\n") || JSON.stringify(result.structuredContent ?? result, null, 2);

  if (result.isError) {
    throw new Error(`qmu MCP tool error: ${text}`);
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
  pi.registerTool({
    name: "qmu_search_content",
    label: "qmu Search Content",
    description:
      "Search published qmu engineering policies, design patterns, and articles by keyword via https://mcp.qmu.co.jp/mcp. Use it to discover which articles apply to a task, then pass a result's path to qmu_get_article to read the article.",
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
      return callQmuMcpTool("search_content", args, signal);
    },
  });

  pi.registerTool({
    name: "qmu_get_article",
    label: "qmu Get Article",
    description:
      "Read a published qmu policy or article by path (for example '/implementation/directory-structure' or '/en/design/modeless-design') from https://mcp.qmu.co.jp/mcp.",
    parameters: Type.Object({
      collection: Type.Optional(
        Type.Literal("docs", {
          description: "Content collection name (always 'docs').",
        }),
      ),
      path: Type.String({
        minLength: 1,
        maxLength: 1024,
        description:
          "Article path returned by qmu_search_content, such as '/design', '/implementation/test', or '/en/implementation/directory-structure'.",
      }),
    }),
    async execute(_toolCallId, params, signal) {
      return callQmuMcpTool(
        "get_article",
        {
          collection: (params.collection as string | undefined) ?? "docs",
          path: params.path,
        },
        signal,
      );
    },
  });

  pi.registerTool({
    name: "qmu_list_collections",
    label: "qmu List Collections",
    description:
      "List available content collections and article schemas on https://mcp.qmu.co.jp/mcp. Use it to see which collections exist and which fields an article carries; looking up a policy needs only qmu_search_content and qmu_get_article.",
    parameters: Type.Object({}),
    async execute(_toolCallId, _params, signal) {
      return callQmuMcpTool("list_collections", {}, signal);
    },
  });
}
