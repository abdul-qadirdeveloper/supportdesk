import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { mcpTools, type MCPCallToolResultLike } from "@anthropic-ai/sdk/helpers/beta/mcp";
import { client, MODELS } from "../client.js";

const mcp = new Client({ name: "supportdesk", version: "1.0.0" });
await mcp.connect(
  new StdioClientTransport({
    command: process.execPath,
    args: ["--import", "tsx", "src/mcp/ticket-board-server.ts"],
  }),
);

// The MCP SDK's callTool type is broader than the helper expects, so we narrow it here.
const callable = {
  callTool: async (p: { name: string; arguments?: Record<string, unknown> }) =>
    (await mcp.callTool(p)) as MCPCallToolResultLike,
};

const { tools } = await mcp.listTools();
console.log("tools from the MCP server:", tools.map((t) => t.name).join(", "));

const final = await client.beta.messages.toolRunner({
  model: MODELS.haiku, max_tokens: 2048, max_iterations: 8,
  tools: mcpTools(tools, callable),
  messages: [{ role: "user", content: "List the refund tickets, then add a note to the most urgent one saying 'needs review today'." }],
});

console.log(final.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join(""));
await mcp.close();