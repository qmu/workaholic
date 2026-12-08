import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const QMU_MCP_URL = "https://mcp.qmu.co.jp/mcp";
export const SKILLS_DIR = resolve(dirname(fileURLToPath(import.meta.url)), "../skills");

export const WorkaholicPlugin = async () => ({
  async config(config) {
    config.mcp ??= {};
    config.mcp.qmu ??= {
      type: "remote",
      url: QMU_MCP_URL,
      enabled: true,
      oauth: false,
    };

    config.skills ??= {};
    config.skills.paths ??= [];
    if (!config.skills.paths.includes(SKILLS_DIR)) {
      config.skills.paths.push(SKILLS_DIR);
    }
  },
});

export default WorkaholicPlugin;
