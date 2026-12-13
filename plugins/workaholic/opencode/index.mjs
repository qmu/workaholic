import { readFileSync, readdirSync, existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// MCP_SERVERS is stamped from plugin.spec.json by scripts/sync-manifests.mjs.
export const MCP_SERVERS = {"qmu":"https://handbook.qmu.co.jp/mcp","plgg":"https://plgg.qmu.co.jp/mcp","plggpress":"https://plggpress.qmu.co.jp/mcp","plggstrap":"https://plggstrap.qmu.co.jp/mcp","plgg-flow":"https://plgg-flow.qmu.co.jp/mcp","hrns":"https://hrns.qmu.co.jp/mcp"};
const PLUGIN_DIR = resolve(dirname(fileURLToPath(import.meta.url)), "..");
export const SKILLS_DIR = resolve(PLUGIN_DIR, "skills");
export const RULES_FILE = resolve(PLUGIN_DIR, "rules/AGENTS.md");

const remote = (url) => ({ type: "remote", url, oauth: false });

// Minimal frontmatter reader for this plugin's own SKILL.md files
// (scalar `name`, scalar or folded `description`).
export function readSkill(dir) {
  const path = resolve(SKILLS_DIR, dir, "SKILL.md");
  const text = readFileSync(path, "utf8");
  const match = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) return undefined;
  const [, front, content] = match;
  const field = (key) => {
    const m = front.match(new RegExp(`^${key}:\\s*(.*)$`, "m"));
    if (!m) return undefined;
    if (!/^[>|]-?$/.test(m[1].trim())) return m[1].trim();
    const rest = front.slice(front.indexOf(m[0]) + m[0].length).split("\n").slice(1);
    const lines = [];
    for (const line of rest) {
      if (!/^\s+\S/.test(line)) break;
      lines.push(line.trim());
    }
    return lines.join(" ");
  };
  const name = field("name") ?? dir;
  const description = field("description");
  return { id: dir, name, ...(description ? { description } : {}), path, content };
}

export function listSkills() {
  if (!existsSync(SKILLS_DIR)) return [];
  return readdirSync(SKILLS_DIR, { withFileTypes: true })
    .filter((e) => e.isDirectory() && existsSync(resolve(SKILLS_DIR, e.name, "SKILL.md")))
    .map((e) => readSkill(e.name))
    .filter(Boolean);
}

// OpenCode 2.x: a default definition with an id and a setup function.
export default {
  id: "workaholic",
  setup(api) {
    const disposers = [
      api.mcp.transform((servers) => {
        for (const [name, url] of Object.entries(MCP_SERVERS)) {
          if (!servers.get(name)) servers.set(name, remote(url));
        }
      }),
      api.skill.transform((skills) => {
        for (const skill of listSkills()) skills.add(skill);
      }),
    ];
    return async () => {
      for (const d of await Promise.all(disposers)) d?.dispose?.();
    };
  },
};

// OpenCode 1.x: a plugin function whose `config` hook edits the loaded config.
export const WorkaholicPlugin = async () => ({
  async config(config) {
    config.mcp ??= {};
    for (const [name, url] of Object.entries(MCP_SERVERS)) config.mcp[name] ??= { ...remote(url), enabled: true };
    config.skills ??= {};
    config.skills.paths ??= [];
    if (!config.skills.paths.includes(SKILLS_DIR)) config.skills.paths.push(SKILLS_DIR);
    config.instructions ??= [];
    if (!config.instructions.includes(RULES_FILE)) config.instructions.push(RULES_FILE);
  },
});
