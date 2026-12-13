#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import * as nodeModule from "node:module";
import { join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

if (process.argv.includes("--help")) {
  console.log(`Usage: node scripts/validate.mjs

Hermetically validate every harness: manifest projections (sync-manifests
--check), the OpenCode and Pi bridges, skills, rules, and the zero-build layout.
Takes no arguments and prints one OK/FAIL line per check.

Exit codes:
  0  All checks passed
  1  At least one check failed (or an unexpected error occurred)`);
  process.exit(0);
}

const REPO_ROOT = resolve(fileURLToPath(import.meta.url), "../..");
const SPEC = JSON.parse(readFileSync(join(REPO_ROOT, "plugin.spec.json"), "utf8"));
const EXPECTED_MCP_NAME = SPEC.mcp.name;
const EXPECTED_MCP_URL = SPEC.mcp.url;
const EXPECTED_SKILLS = SPEC.skills;
// The policy server and every product docs server are registered by default.
const EXPECTED_SERVERS = { [EXPECTED_MCP_NAME]: EXPECTED_MCP_URL, ...SPEC.docsMcp };
const SKILL_SIZE_LIMIT = 4096;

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

// Manifest projections: every harness manifest must match plugin.spec.json.
const sync = spawnSync(process.execPath, [join(REPO_ROOT, "scripts/sync-manifests.mjs"), "--check"], {
  encoding: "utf8",
});
if (sync.status !== 0) fail(`manifest drift:\n${sync.stderr}`);
else console.log(sync.stdout.trim());

const pkg = readJson("package.json");
if (pkg) {
  // OpenCode plugin runtime hook verification
  const opencodeModPath = join(REPO_ROOT, pkg.main ?? "");
  if (!existsSync(opencodeModPath)) {
    fail(`package.json main '${pkg.main}' does not exist`);
  } else {
    const mod = await import(pathToFileURL(opencodeModPath).href);
    // OpenCode 2.x: default definition { id, setup(api) } registering MCP and skills.
    const def = mod.default;
    if (!def || typeof def.id !== "string" || typeof def.setup !== "function") {
      fail("plugins/workaholic/opencode/index.mjs: default export must be { id, setup } for OpenCode 2.x");
    } else {
      const servers = new Map();
      const skills = [];
      const api = {
        mcp: { transform: async (fn) => (fn({ get: (k) => servers.get(k), set: (k, v) => servers.set(k, v) }), { dispose() {} }) },
        skill: { transform: async (fn) => (fn({ add: (s) => skills.push(s) }), { dispose() {} }) },
      };
      const cleanup = await def.setup(api);
      for (const [name, url] of Object.entries(EXPECTED_SERVERS)) {
        const server = servers.get(name);
        if (server?.type !== "remote" || server?.url !== url || server?.oauth !== false) {
          fail(`OpenCode 2.x setup did not register ${name} remote MCP without auth`);
        }
      }
      const ids = skills.map((s) => s.id).sort();
      if (JSON.stringify(ids) !== JSON.stringify([...EXPECTED_SKILLS].sort())) {
        fail(`OpenCode 2.x setup registered skills ${JSON.stringify(ids)}`);
      }
      for (const s of skills) {
        if (!s.name || !s.description || !s.path || !s.content) fail(`OpenCode 2.x skill '${s.id}' is missing fields`);
      }
      if (typeof cleanup === "function") await cleanup();
    }
    // OpenCode 1.x: named plugin function with a config hook.
    const pluginFn = mod.WorkaholicPlugin;
    if (typeof pluginFn !== "function") {
      fail(`plugins/workaholic/opencode/index.mjs: missing WorkaholicPlugin export for OpenCode 1.x`);
    } else {
      const hooks = await pluginFn({});
      const testConfig = {};
      await hooks.config(testConfig);
      for (const [name, url] of Object.entries(EXPECTED_SERVERS)) {
        if (testConfig.mcp?.[name]?.url !== url || testConfig.mcp?.[name]?.oauth !== false) {
          fail(`OpenCode plugin hook did not inject ${name} MCP config`);
        }
      }
      const expectedSkillsDir = join(REPO_ROOT, "plugins/workaholic/skills");
      if (!testConfig.skills?.paths?.includes(expectedSkillsDir)) {
        fail(`OpenCode plugin hook did not inject skills directory '${expectedSkillsDir}'`);
      }
      const expectedRules = join(REPO_ROOT, "plugins/workaholic/rules/AGENTS.md");
      if (!testConfig.instructions?.includes(expectedRules)) {
        fail(`OpenCode plugin hook did not inject always-on rules '${expectedRules}'`);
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

      for (const name of Object.keys(EXPECTED_SERVERS)) {
        const prefix = name.replace(/-/g, "_");
        for (const expectedTool of [`${prefix}_search_content`, `${prefix}_get_article`]) {
          if (!registeredTools.has(expectedTool)) {
            fail(`Pi extension did not register '${expectedTool}' at runtime`);
          }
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
        await registeredTools.get("plgg_flow_get_article").execute("call-2", { path: "/en" });
        if (capturedReq.url !== EXPECTED_SERVERS["plgg-flow"] || JSON.parse(capturedReq.init.body).params.name !== "get_article") {
          fail("Pi extension plgg_flow_get_article did not call the plgg-flow MCP server");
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
      if (Buffer.byteLength(skillMd) > SKILL_SIZE_LIMIT) {
        fail(`${skillName}/SKILL.md exceeds ${SKILL_SIZE_LIMIT} bytes`);
      }
    }
  }

  const rulePath = join(REPO_ROOT, "plugins/workaholic/rules/AGENTS.md");
  if (!existsSync(rulePath)) {
    fail("plugins/workaholic/rules/AGENTS.md missing");
  } else if (statSync(rulePath).size > 24000) {
    fail("plugins/workaholic/rules/AGENTS.md exceeds Antigravity 24 KB rule limit");
  }
  const skillDirs = readdirSync(join(REPO_ROOT, "plugins/workaholic/skills"));
  for (const dir of skillDirs) {
    if (!EXPECTED_SKILLS.includes(dir)) fail(`skills/${dir} is not listed in plugin.spec.json skills`);
  }

  // Skill names must be unique: in plugin.spec.json and across SKILL.md frontmatter.
  const specDupes = EXPECTED_SKILLS.filter((n, i) => EXPECTED_SKILLS.indexOf(n) !== i);
  if (specDupes.length > 0) fail(`plugin.spec.json skills lists duplicate names: ${[...new Set(specDupes)].join(", ")}`);
  const skillNameOwners = new Map();
  for (const dir of skillDirs) {
    const mdPath = join(REPO_ROOT, "plugins/workaholic/skills", dir, "SKILL.md");
    if (!existsSync(mdPath)) continue;
    const name = readFileSync(mdPath, "utf8").match(/^---\n[\s\S]*?^name:\s*(\S+)/m)?.[1];
    if (!name) continue;
    if (skillNameOwners.has(name)) {
      fail(`skill name '${name}' is declared by both skills/${skillNameOwners.get(name)} and skills/${dir}`);
    } else skillNameOwners.set(name, dir);
  }

  // Claude Code has no always-on rules field; its manifest prints the pointer rule at session start.
  const claudeHooks = readJson("plugins/workaholic/.claude-plugin/plugin.json")?.hooks;
  if (!JSON.stringify(claudeHooks?.SessionStart ?? "").includes("rules/AGENTS.md")) {
    fail("Claude Code manifest: SessionStart hook must print rules/AGENTS.md");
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
