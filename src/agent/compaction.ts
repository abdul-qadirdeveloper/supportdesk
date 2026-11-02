import type Anthropic from "@anthropic-ai/sdk";
import { client, MODELS } from "../client.js";

const messages: Anthropic.Beta.BetaMessageParam[] = [];

export async function chat(text: string) {
  messages.push({ role: "user", content: text });
  const r = await client.beta.messages.create({
    betas: ["compact-2026-01-12"],
    model: MODELS.haiku,
    max_tokens: 2048,
    messages,
    context_management: {
      edits: [{ type: "compact_20260112", trigger: { type: "input_tokens", value: 150000 } }],
    },
  });
  messages.push({ role: "assistant", content: r.content });
  const billed = (r.usage.iterations ?? []).reduce((n, it) => n + it.input_tokens + it.output_tokens, 0);
  console.log(`billed tokens this turn: ${billed}`);
  return r.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("");
}