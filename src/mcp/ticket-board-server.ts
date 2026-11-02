import { readFileSync } from "node:fs";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

type Ticket = { id: number; text: string; category: string; priority: string };
const tickets: Ticket[] = JSON.parse(readFileSync("data/tickets.sample.json", "utf8"));
const notes = new Map<number, string[]>();

const reply = (data: unknown) => ({ content: [{ type: "text" as const, text: JSON.stringify(data) }] });

const server = new McpServer({ name: "ticket-board", version: "1.0.0" });

server.registerTool(
  "list_tickets",
  {
    description: "List open support tickets, optionally filtered by category (shipping, refund, account, product, other).",
    inputSchema: { category: z.string().optional() },
  },
  async ({ category }) =>
    reply(tickets.filter((t) => !category || t.category === category).map(({ id, text, priority }) => ({ id, text, priority }))),
);
server.registerTool(
  "get_ticket",
  { description: "Get one ticket by its id, including any internal notes.", inputSchema: { id: z.number() } },
  async ({ id }) => {
    const t = tickets.find((x) => x.id === id);
    return reply(t ? { ...t, notes: notes.get(id) ?? [] } : { error: `No ticket ${id}` });
  },
);

server.registerTool(
  "add_note",
  { description: "Add an internal note to a ticket.", inputSchema: { id: z.number(), note: z.string() } },
  async ({ id, note }) => {
    notes.set(id, [...(notes.get(id) ?? []), note]);
    return reply({ ok: true, id, notes: notes.get(id) });
  },
);

await server.connect(new StdioServerTransport());
console.error("ticket-board MCP server running on stdio");