import { z } from "zod";
import { client, MODELS } from "./client.js";

const SYSTEM = `You triage tickets for an online store.
Reply with JSON only: {"category": "...", "priority": "..."}
category: shipping | refund | account | product | other
priority: low | normal | urgent`;

const Result = z.object({
  category: z.enum(["shipping", "refund", "account", "product", "other"]),
  priority: z.enum(["low", "normal", "urgent"]),
});

export async function classify(ticket: string) {
  const response = await client.messages.create({
    model: MODELS.haiku,
    max_tokens: 1024,
    system: SYSTEM,
    messages: [{ role: "user", content: ticket }],
  });
  let text = "";
  for (const block of response.content) {
    if (block.type === "text") text += block.text;
  }
  return { result: Result.parse(JSON.parse(text)), usage: response.usage };
}