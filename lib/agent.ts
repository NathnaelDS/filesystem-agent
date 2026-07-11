/**
 * Fill in the agent by following the course instructions:
 * https://vercel.com/academy/filesystem-agents/agent-skeleton
 */

import { ToolLoopAgent } from "ai";
import { Sandbox } from "@vercel/sandbox";
import { createBashTool } from "./tools";

const MODEL = "anthropic/claude-opus-4.6";

const sandbox = await Sandbox.create();
const bashTool = createBashTool(sandbox);

export const agent = new ToolLoopAgent({
  model: MODEL,
  instructions: "",
  tools: { bashTool },
});
