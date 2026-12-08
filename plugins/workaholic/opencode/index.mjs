import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// QMU_MCP_URL is stamped from plugin.spec.json by scripts/sync-manifests.mjs.
export const QMU_MCP_URL = "https://mcp.qmu.co.jp/mcp";
const PLUGIN_DIR = resolve(dirname(fileURLToPath(import.meta.url)), "..");
export const SKILLS_DIR = resolve(PLUGIN_DIR, "skills");
export const RULES_FILE = resolve(PLUGIN_DIR, "rules/AGENTS.md");

const addUnique = (list, item) => {
  if (!list.includes(item)) list.push(item);
};

export const WorkaholicPlugin = async () => ({
  async config(config) {
    config.mcp ??= {};
    config.mcp.qmu ??= { type: "remote", url: QMU_MCP_URL, enabled: true, oauth: false };

    config.skills ??= {};
    config.skills.paths ??= [];
    addUnique(config.skills.paths, SKILLS_DIR);

    // Always-on rules: OpenCode does not read rules/AGENTS.md on its own.
    config.instructions ??= [];
    addUnique(config.instructions, RULES_FILE);
  },
});

export default WorkaholicPlugin;
