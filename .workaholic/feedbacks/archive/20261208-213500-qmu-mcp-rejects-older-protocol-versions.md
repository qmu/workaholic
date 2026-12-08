---
id: 20261208-213500-qmu-mcp-rejects-older-protocol-versions
kind: bug
status: closed
found_in: work/smoke-fixes
created_at: 2026-12-08T12:35:00Z
---

# qmu MCP server rejects clients that request an older protocol version

During the v2.1 install smoke test, Codex CLI 0.174.0 could not use the `qmu` MCP server:

```
handshaking with MCP server failed: JSON-RPC error: -32022: Unsupported protocol version
({"supported":["2026-07-28","2025-11-25"],"requested":"2025-06-18"})
```

The MCP lifecycle expects a server that does not support the requested version to answer `initialize` with a version it does support and let the client decide, not to fail the handshake. The rejection comes from `packages/plgg-mcp/src/Http/streamable.ts` (around line 100) in `qmu/plgg`, which serves `https://mcp.qmu.co.jp/mcp`. Claude Code, Antigravity, and OpenCode 2.x negotiate a supported version and work.

Out of scope for this repository: fix and deploy in `qmu/plgg`, then re-run the Codex smoke test (`codex exec` calling `search_content`).

## Resolution

Fixed in qmu/plgg PR #273 (merged 2026-12-08): a header-less initialize offering an unsupported version now negotiates to 2025-11-25. Deployed to mcp.qmu.co.jp the same day by swapping the local `qmu-mcp` container to image `qmu-public-mcp:negotiation` (same content index; rollback image `qmu-public-mcp:rollback-20261130`, stopped container `qmu-mcp-old`). Codex 0.174.0 with the marketplace-installed plugin then called `search_content` against production and got `/en/implementation/test`.
