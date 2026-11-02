import { readFileSync } from "node:fs";

type Ticket = { id: number; text: string; category: string; priority: string };

export function ticketsMessage() {
  const tickets: Ticket[] = JSON.parse(readFileSync("data/tickets.sample.json", "utf8"));
  const lines = tickets.map((t) => `#${t.id} [${t.category}, ${t.priority}] ${t.text}`);
  return `Here are today's open tickets. Prepare the shift brief.\n\n${lines.join("\n")}`;
}