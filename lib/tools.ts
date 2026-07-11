import { tool } from "ai";
import { z } from "zod";
import type { Sandbox } from "@vercel/sandbox";

export function createBashTool(sandbox: Sandbox) {
  return tool({
    description: `
    Execute bash commands to explore transcript and instruction files.
    Examples (not exhaustive): ls, cat, less, head, tail, grep
    `,
    inputSchema: z.object({
      command: z.string().describe("The bash command to execute"),
      args: z
        .array(z.string())
        .describe("The arguments passed to the bash command"),
    }),
    execute: async ({ command, args }) => {
      // execute
      const result = await sandbox.runCommand(command, args);
      const textResults = result.stdout();
      const stderr = result.stderr();

      return {
        textResults,
        stderr,
        exitCode: result.exitCode,
      };
    },
  });
}
