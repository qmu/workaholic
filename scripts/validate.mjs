#!/usr/bin/env node
import { existsSync, readFileSync, statSync } from "node:fs";
import * as nodeModule from "node:module";
import { join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const REPO_ROOT = resolve(fileURLToPath(import.meta.url), "../..");
const EXPECTED_PLUGIN_NAME = "workaholic";
const EXPECTED_MCP_NAME = "qmu";
const EXPECTED_MCP_URL = "https://mcp.qmu.co.jp/mcp";
const EXPECTED_SKILLS = ["qmu-policies", "ticket", "drive", "story", "ship"];

let failures = 0;
function fail(message) {
  failures++;
  console.error(`FAIL: ${message}`);
}

function ok(message) {
  console.log(`OK: ${message}`);
}

function readJson(relPath) {
  const fullPath = join(REPO_ROOT, relPath);
  if (!existsSync(fullPath)) {
    fail(`${relPath}: file does not exist`);
    return null;
  }
  try {
    return JSON.parse(readFileSync(fullPath, "utf8"));
  } catch (err) {
    fail(`${relPath}: invalid JSON (${err.message})`);
    return null;
  }
}

const claudeMkt = readJson(".claude-plugin/marketplace.json");
const codexMkt = readJson(".agents/plugins/marketplace.json");
const claudePlugin = readJson("plugins/workaholic/.claude-plugin/plugin.json");
const codexPlugin = readJson("plugins/workaholic/.codex-plugin/plugin.json");
const codexMcp = readJson("plugins/workaholic/.codex-plugin/mcp.json");
const agyPlugin = readJson("plugins/workaholic/plugin.json");
const agyMcp = readJson("plugins/workaholic/mcp_config.json");
const pkg = readJson("package.json");
const opencodeCfg = readJson("opencode.json");

if (
  claudeMkt &&
  codexMkt &&
  claudePlugin &&
  codexPlugin &&
  codexMcp &&
  agyPlugin &&
  agyMcp &&
  pkg &&
  opencodeCfg
) {
  const version = claudeMkt.version;
  if (!/^\d+\.\d+\.\d+$/.test(version ?? "")) {
    fail(`.claude-plugin/marketplace.json: invalid semver '${version}'`);
  }

  // Version & plugin name alignment across all versioned manifests
  const claudeEntry = (claudeMkt.plugins ?? []).find((p) => p.name === EXPECTED_PLUGIN_NAME);
  if (!claudeEntry) {
    fail(`.claude-plugin/marketplace.json: missing '${EXPECTED_PLUGIN_NAME}' plugin entry`);
  } else {
    if (claudeEntry.version !== version) {
      fail(`.claude-plugin/marketplace.json: plugin version '${claudeEntry.version}' != root '${version}'`);
    }
    const expectedSkillPaths = EXPECTED_SKILLS.map((s) => `./skills/${s}`);
    if (JSON.stringify(claudeEntry.skills) !== JSON.stringify(expectedSkillPaths)) {
      fail(
        `.claude-plugin/marketplace.json: skills ${JSON.stringify(claudeEntry.skills)} != ${JSON.stringify(expectedSkillPaths)}`,
      );
    }
  }

  for (const [label, manifest] of [
    ["plugins/workaholic/.claude-plugin/plugin.json", claudePlugin],
    ["plugins/workaholic/.codex-plugin/plugin.json", codexPlugin],
    ["plugins/workaholic/plugin.json", agyPlugin],
    ["package.json", pkg],
  ]) {
    if (manifest.name !== EXPECTED_PLUGIN_NAME) {
      fail(`${label}: expected name '${EXPECTED_PLUGIN_NAME}', got '${manifest.name}'`);
    }
    if (manifest.version !== version) {
      fail(`${label}: version '${manifest.version}' != '${version}'`);
    }
  }

  const codexEntry = (codexMkt.plugins ?? []).find((p) => p.name === EXPECTED_PLUGIN_NAME);
  if (!codexEntry || codexEntry.source?.path !== "./plugins/workaholic") {
    fail(`.agents/plugins/marketplace.json: '${EXPECTED_PLUGIN_NAME}' must point to ./plugins/workaholic`);
  }
  if (
    codexPlugin.mcpServers !== "./.codex-plugin/mcp.json" ||
    codexPlugin.skills !== "./skills/"
  ) {
    fail(
      `plugins/workaholic/.codex-plugin/plugin.json: must declare skills './skills/' and mcpServers './.codex-plugin/mcp.json'`,
    );
  }
  if (!agyPlugin.logo || !existsSync(join(REPO_ROOT, "plugins/workaholic", agyPlugin.logo))) {
    fail(`plugins/workaholic/plugin.json: logo '${agyPlugin.logo}' does not exist`);
  }
  ok(`All manifests aligned on ${EXPECTED_PLUGIN_NAME}@${version}`);

  // MCP server definitions across Claude Code, Codex, Antigravity, and OpenCode
  const claudeServer = claudePlugin.mcpServers?.[EXPECTED_MCP_NAME];
  if (claudeServer?.type !== "streamable-http" || claudeServer?.url !== EXPECTED_MCP_URL) {
    fail(
      `plugins/workaholic/.claude-plugin/plugin.json: expected ${EXPECTED_MCP_NAME} streamable-http -> ${EXPECTED_MCP_URL}`,
    );
  }
  const codexServer = codexMcp.mcpServers?.[EXPECTED_MCP_NAME];
  if (codexServer?.type !== "streamable-http" || codexServer?.url !== EXPECTED_MCP_URL) {
    fail(
      `plugins/workaholic/.codex-plugin/mcp.json: expected ${EXPECTED_MCP_NAME} streamable-http -> ${EXPECTED_MCP_URL}`,
    );
  }
  const agyServer = agyMcp.mcpServers?.[EXPECTED_MCP_NAME];
  if (agyServer?.url !== EXPECTED_MCP_URL || Object.keys(agyServer).length !== 1) {
    fail(
      `plugins/workaholic/mcp_config.json: expected ${EXPECTED_MCP_NAME} with sole field url -> ${EXPECTED_MCP_URL}`,
    );
  }
  const ocServer = opencodeCfg.mcp?.[EXPECTED_MCP_NAME];
  if (ocServer?.type !== "remote" || ocServer?.url !== EXPECTED_MCP_URL || ocServer?.oauth !== false) {
    fail(`opencode.json: expected ${EXPECTED_MCP_NAME} remote (${EXPECTED_MCP_URL}, oauth: false)`);
  }
  ok(`All MCP configs point '${EXPECTED_MCP_NAME}' to ${EXPECTED_MCP_URL} without auth`);

  // OpenCode plugin runtime hook verification
  const opencodeModPath = join(REPO_ROOT, pkg.main ?? "");
  if (!existsSync(opencodeModPath)) {
    fail(`package.json main '${pkg.main}' does not exist`);
  } else {
    const mod = await import(pathToFileURL(opencodeModPath).href);
    const pluginFn = mod.default ?? mod.WorkaholicPlugin;
    if (typeof pluginFn !== "function") {
      fail(`plugins/workaholic/opencode/index.mjs: missing default plugin function export`);
    } else {
      const hooks = await pluginFn({});
      const testConfig = {};
      await hooks.config(testConfig);
      if (
        testConfig.mcp?.[EXPECTED_MCP_NAME]?.url !== EXPECTED_MCP_URL ||
        testConfig.mcp?.[EXPECTED_MCP_NAME]?.oauth !== false
      ) {
        fail(`OpenCode plugin hook did not inject ${EXPECTED_MCP_NAME} MCP config`);
      }
      const expectedSkillsDir = join(REPO_ROOT, "plugins/workaholic/skills");
      if (!testConfig.skills?.paths?.includes(expectedSkillsDir)) {
        fail(`OpenCode plugin hook did not inject skills directory '${expectedSkillsDir}'`);
      }
      ok("OpenCode plugin hook verified");
    }
  }

  // Pi package & extension verification
  if (pkg.dependencies && Object.keys(pkg.dependencies).length > 0) {
    fail("package.json must not declare runtime dependencies (host-provided Pi packages belong in peerDependencies)");
  }
  if (pkg.peerDependencies?.["@sinclair/typebox"] !== "*") {
    fail('package.json must declare peerDependencies["@sinclair/typebox"] = "*" for Pi');
  }
  const piSkills = pkg.pi?.skills ?? [];
  const piExts = pkg.pi?.extensions ?? [];
  if (!piSkills.includes("./plugins/workaholic/skills")) {
    fail("package.json pi.skills must include './plugins/workaholic/skills'");
  }
  if (!piExts.includes("./plugins/workaholic/pi/qmu-mcp.ts")) {
    fail("package.json pi.extensions must include './plugins/workaholic/pi/qmu-mcp.ts'");
  }
  const piExtPath = join(REPO_ROOT, "plugins/workaholic/pi/qmu-mcp.ts");
  if (!existsSync(piExtPath)) {
    fail("plugins/workaholic/pi/qmu-mcp.ts does not exist");
  } else {
    const piSrc = readFileSync(piExtPath, "utf8");
    for (const requiredToken of [
      EXPECTED_MCP_URL,
      "qmu_search_content",
      "qmu_get_article",
      "qmu_list_collections",
      "MCP-Protocol-Version",
    ]) {
      if (!piSrc.includes(requiredToken)) {
        fail(`plugins/workaholic/pi/qmu-mcp.ts missing '${requiredToken}'`);
      }
    }

    if (typeof nodeModule.registerHooks === "function") {
      nodeModule.registerHooks({
        resolve(specifier, context, nextResolve) {
          if (specifier === "@sinclair/typebox") {
            const stub =
              "export const Type = { Object: (p) => ({ type: 'object', properties: p }), String: (o) => ({ type: 'string', ...o }), Integer: (o) => ({ type: 'integer', ...o }), Optional: (t) => ({ ...t, optional: true }), Literal: (v, o) => ({ const: v, ...o }) };";
            return {
              shortCircuit: true,
              url: `data:text/javascript,${encodeURIComponent(stub)}`,
            };
          }
          return nextResolve(specifier, context);
        },
      });

      const piMod = await import(pathToFileURL(piExtPath).href);
      const registeredTools = new Map();
      piMod.default({
        registerTool(tool) {
          registeredTools.set(tool.name, tool);
        },
      });

      for (const expectedTool of ["qmu_search_content", "qmu_get_article", "qmu_list_collections"]) {
        if (!registeredTools.has(expectedTool)) {
          fail(`Pi extension did not register '${expectedTool}' at runtime`);
        }
      }

      const origFetch = globalThis.fetch;
      let capturedReq = null;
      globalThis.fetch = async (url, init) => {
        capturedReq = { url, init };
        return new Response(
          JSON.stringify({
            jsonrpc: "2.0",
            id: 1,
            result: {
              content: [{ type: "text", text: '{"results":[]}' }],
              structuredContent: { results: [] },
              isError: false,
            },
          }),
          { status: 200, headers: { "content-type": "application/json" } },
        );
      };
      try {
        const res = await registeredTools.get("qmu_search_content").execute("call-1", {
          query: "design",
          limit: 3,
        });
        const body = JSON.parse(capturedReq.init.body);
        if (
          capturedReq.url !== EXPECTED_MCP_URL ||
          capturedReq.init.headers["MCP-Protocol-Version"] !== "2025-11-25" ||
          body.method !== "tools/call" ||
          body.params.name !== "search_content" ||
          body.params.arguments.query !== "design" ||
          res.content?.[0]?.text !== '{"results":[]}'
        ) {
          fail("Pi extension runtime tool execution sent unexpected MCP payload");
        }
      } finally {
        globalThis.fetch = origFetch;
      }
    }
    ok("Pi package manifest and qmu-mcp.ts extension verified");
  }

  // Skill and rule verification
  for (const skillName of EXPECTED_SKILLS) {
    const skillPath = join(REPO_ROOT, `plugins/workaholic/skills/${skillName}/SKILL.md`);
    if (!existsSync(skillPath)) {
      fail(`plugins/workaholic/skills/${skillName}/SKILL.md missing`);
    } else {
      const skillMd = readFileSync(skillPath, "utf8");
      const namePattern = new RegExp(`^---\\n[\\s\\S]*?name:\\s*${skillName}\\b[\\s\\S]*?description:\\s*.+[\\s\\S]*?\\n---\\n`);
      if (!namePattern.test(skillMd)) {
        fail(`${skillName}/SKILL.md missing valid YAML frontmatter with name: ${skillName} and description`);
      }
    }
  }

  const rulePath = join(REPO_ROOT, "plugins/workaholic/rules/AGENTS.md");
  if (!existsSync(rulePath)) {
    fail("plugins/workaholic/rules/AGENTS.md missing");
  } else if (statSync(rulePath).size > 24000) {
    fail("plugins/workaholic/rules/AGENTS.md exceeds Antigravity 24 KB rule limit");
  }
  if (existsSync(join(REPO_ROOT, "outputs"))) {
    fail("outputs/ directory should not exist in the zero-build layout");
  }
  ok(`All ${EXPECTED_SKILLS.length} skills, rules, and zero-build layout verified`);
}

if (failures > 0) {
  console.error(`\nValidation failed with ${failures} error(s).`);
  process.exit(1);
}
console.log("\nAll multi-harness checks passed.");
