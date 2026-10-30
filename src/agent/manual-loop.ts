import type Anthropic from "@anthropic-ai/sdk";
import { client, MODELS } from "../client.js";
import { findOrder } from "../tools/orders.js";

const SYSTEM = `You are a support agent for an online store.
Look up the order before answering. Reply in two or three friendly sentences.`;

const tools: Anthropic.Tool[] = [{
  name: "get_order",
  description: "Look up an order by its number. Returns item, status, total and delivery date.",
  input_schema: {
    type: "object",
    properties: { order_id: { type: "string", description: "Order number, e.g. 1042" } },
    required: ["order_id"],
  },
}];

export async function runAgent(ticket: string) {
  const messages: Anthropic.MessageParam[] = [{ role: "user", content: ticket }];
  for (let turn = 0; turn < 8; turn++) {
    const response = await client.messages.create({
      model: MODELS.haiku, max_tokens: 2048, system: SYSTEM, tools, messages,
    });
    messages.push({ role: "assistant", content: response.content });
    if (response.stop_reason !== "tool_use") {
      return response.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("");
    }
    const results: Anthropic.ToolResultBlockParam[] = [];
    for (const block of response.content) {
      if (block.type !== "tool_use") continue;
      const { order_id } = block.input as { order_id: string };
      console.log(`[turn ${turn}] tool call: ${block.name}(${order_id})`);
      results.push({ type: "tool_result", tool_use_id: block.id, content: JSON.stringify(findOrder(order_id)) });
    }
    messages.push({ role: "user", content: results });
  }
  throw new Error("Agent did not finish within 8 turns");
}