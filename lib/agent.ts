/**
 * Fill in the agent by following the course instructions:
 * https://vercel.com/academy/filesystem-agents/agent-skeleton
 */

import { ToolLoopAgent } from "ai";
import { Sandbox } from "@vercel/sandbox";
import { createBashTool } from "./tools";
import path from "path";
import fs from "fs/promises";

const MODEL = "anthropic/claude-opus-4.6";

const INSTRUCTIONS = `
    You are a helpful assistant that answers questions about customer calls. 
    Use bashTool to explore the files and find relevant information pertaining to the user's query. 
    Using the information you find, craft a response for the user and output it as text.
`;

const sandbox = await Sandbox.create();

async function loadSandboxFiles(sandbox: Sandbox) {
  const callsDir = path.join(process.cwd(), "lib", "calls");
  const callFiles = await fs.readdir(callsDir);

  for (const file of callFiles) {
    const fileDir = path.join(callsDir, file);
    const buffer = await fs.readFile(fileDir);
    await sandbox.writeFiles([{ path: `calls/${file}`, content: buffer }]);
  }
}

await loadSandboxFiles(sandbox);

const agent = new ToolLoopAgent({
  model: MODEL,
  instructions: INSTRUCTIONS,
  tools: { bashTool: createBashTool(sandbox) },
});

export { agent, loadSandboxFiles };
