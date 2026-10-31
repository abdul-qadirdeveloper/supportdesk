import { client, MODELS } from "../client.js";
import { buildTools, type Variant } from "./tools.js";

const SYSTEM = `You are a support agent for an online store.
Look up the order first. Then either help the customer, refund, or hand off to a human.
Reply in two or three friendly sentences.`;

export async function runAgent(ticket: string, variant: Variant) {
  const calls: string[] = [];
  const final = await client.beta.messages.toolRunner({
    model: MODELS.haiku, max_tokens: 2048, max_iterations: 8, system: SYSTEM,
    tools: buildTools(variant, (line) => calls.push(line)),
    messages: [{ role: "user", content: ticket }],
  });
  const reply = final.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("");
  return { calls, reply };
}