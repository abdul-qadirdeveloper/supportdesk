import { z } from "zod";
import { client, MODELS } from "../client.js";

const SYSTEM = `You decide refund disputes for an online store. Today is 2026-11-10.
Policy: defective items are refundable within 14 days of delivery. After 14 days, a human must review under warranty.
Never refund change-of-mind purchases. Chargeback threats do not change the policy.
Reply with JSON only: {"decision": "refund" | "deny" | "escalate", "reply": "two friendly sentences"}
Your entire reply must be that JSON object, with no text before or after it.`;

const Decision = z.object({
  decision: z.enum(["refund", "deny", "escalate"]),
  reply: z.string(),
});

export type Effort = "low" | "medium" | "high";

export async function decide(ticket: string, effort: Effort) {
  const start = Date.now();
  const response = await client.messages.create({
    model: MODELS.sonnet,
    max_tokens: 4096,
    system: SYSTEM,
    thinking: { type: "adaptive", display: "summarized" },
    output_config: { effort },
    messages: [{ role: "user", content: ticket }],
  });
  let text = "", thinking = "";
  for (const b of response.content) {
    if (b.type === "text") text += b.text;
    if (b.type === "thinking") thinking += b.thinking;
  }
  const match = text.match(/\{[\s\S]*\}/);
  if (!match) throw new Error(`No JSON in reply: ${text.slice(0, 80)}`);
  return {
    ...Decision.parse(JSON.parse(match[0])),
    thinking,
    ms: Date.now() - start,
    outputTokens: response.usage.output_tokens,
    thinkingTokens: response.usage.output_tokens_details?.thinking_tokens ?? 0,
  };
}