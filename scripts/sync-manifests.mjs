#!/usr/bin/env node
// Project plugin.spec.json into every harness manifest. Outputs are committed so
// Git-direct installs need no build step. `--check` exits 1 on drift.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

if (process.argv.includes("--help")) {
  console.log(`Usage: node scripts/sync-manifests.mjs [--check]

Project plugin.spec.json into every harness manifest, package.json, and the MCP
constants of the OpenCode and Pi bridges.

Options:
  --check  Write nothing; report projections that differ from plugin.spec.json.
  --help   Show this help and exit.

Exit codes:
  0  Projections written (with --check: all projections match)
  1  With --check: a projection drifted; or an unexpected error occurred`);
  process.exit(0);
}

const ROOT = resolve(fileURLToPath(import.meta.url), "../..");
const P = "plugins/workaholic";
const check = process.argv.includes("--check");
const spec = JSON.parse(readFileSync(join(ROOT, "plugin.spec.json"), "utf8"));
const { name, version, description, license, homepage, repository, keywords, logo, mcp } = spec;
const author = { name: spec.author.name, email: spec.author.email };
const json = (o) => JSON.stringify(o, null, 2) + "\n";
// Every MCP server the plugin registers: the qmu policy server, then the product docs servers.
const servers = { [mcp.name]: mcp.url, ...spec.docsMcp };
const serverMap = (f) => Object.fromEntries(Object.entries(servers).map(([n, url]) => [n, f(url)]));
const read = (rel) => (existsSync(join(ROOT, rel)) ? readFileSync(join(ROOT, rel), "utf8") : null);

const outputs = {
  ".claude-plugin/marketplace.json": json({
    name, version, description, owner: author,
    plugins: [{
      name, description, version, author, source: `./${P}`, category: "development",
      skills: spec.skills.map((s) => `./skills/${s}`),
    }],
  }),
  ".agents/plugins/marketplace.json": json({
    name, interface: { displayName: spec.displayName },
    plugins: [{
      name, source: { source: "local", path: `./${P}` },
      policy: { installation: "AVAILABLE", authentication: "ON_INSTALL" }, category: "Productivity",
    }],
  }),
  [`${P}/.claude-plugin/plugin.json`]: json({
    name, description, version, author, homepage, repository, license,
    mcpServers: serverMap((url) => ({ type: "streamable-http", url })),
    // Claude Code has no always-on rules field; print the pointer rule at session start.
    hooks: {
      SessionStart: [{ hooks: [{ type: "command", command: 'cat "${CLAUDE_PLUGIN_ROOT}/rules/AGENTS.md"' }] }],
    },
  }),
  [`${P}/.codex-plugin/plugin.json`]: json({
    name, version, description, author, repository, license, keywords,
    skills: "./skills/", mcpServers: "./.codex-plugin/mcp.json",
    interface: {
      displayName: spec.displayName, shortDescription: spec.shortDescription,
      category: "Productivity", composerIcon: `./${logo}`,
    },
  }),
  [`${P}/.codex-plugin/mcp.json`]: json({ mcpServers: serverMap((url) => ({ type: "streamable-http", url })) }),
  [`${P}/plugin.json`]: json({ name, version, description, logo, author, license, homepage, repository }),
  [`${P}/mcp_config.json`]: json({ mcpServers: serverMap((url) => ({ url })) }),
  "opencode.json": json({
    $schema: "https://opencode.ai/config.json",
    mcp: { servers: serverMap((url) => ({ type: "remote", url, oauth: false })) },
    skills: [`./${P}/skills`],
    instructions: [`./${P}/rules/AGENTS.md`],
  }),
};

// package.json: sync only the shared fields, keep the rest hand-written.
const pkg = JSON.parse(read("package.json"));
Object.assign(pkg, { name, version, description, license, homepage });
pkg.repository = { type: "git", url: `${repository}.git` };
outputs["package.json"] = json(pkg);

// Stamp shared constants into the two runtime bridges.
const stamp = (rel, pairs) => {
  let src = read(rel);
  for (const [key, value] of pairs) {
    const re = new RegExp(`(const ${key}(?::[^=]*)? = ).*;`);
    if (!re.test(src)) throw new Error(`${rel}: missing 'const ${key} = ...;'`);
    src = src.replace(re, `$1${JSON.stringify(value)};`);
  }
  return src;
};
outputs[`${P}/opencode/index.mjs`] = stamp(`${P}/opencode/index.mjs`, [["MCP_SERVERS", servers]]);
outputs[`${P}/pi/qmu-mcp.ts`] = stamp(`${P}/pi/qmu-mcp.ts`, [
  ["MCP_SERVERS", servers],
  ["MCP_PROTOCOL_VERSION", mcp.protocolVersion],
]);

let drift = 0;
for (const [rel, content] of Object.entries(outputs)) {
  if (read(rel) === content) continue;
  drift++;
  if (check) console.error(`DRIFT: ${rel} differs from plugin.spec.json projection`);
  else { writeFileSync(join(ROOT, rel), content); console.log(`wrote ${rel}`); }
}
if (check && drift) {
  console.error("Run `node scripts/sync-manifests.mjs` and commit the result.");
  process.exit(1);
}
if (check) console.log(`OK: ${Object.keys(outputs).length} projections match plugin.spec.json`);
