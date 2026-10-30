import { z } from "zod";
import { betaZodTool } from "@anthropic-ai/sdk/helpers/beta/zod";
import { client, MODELS } from "../client.js";
import { findOrder } from "../tools/orders.js";

const getOrder = betaZodTool({
  name: "get_order",
  description: "Look up an order by its number. Returns item, status, total and delivery date.",
  inputSchema: z.object({ order_id: z.string().describe("Order number, e.g. 1042") }),
  run: async ({ order_id }) => JSON.stringify(findOrder(order_id)),
});

export async function runAgent(ticket: string) {
  const final = await client.beta.messages.toolRunner({
    model: MODELS.haiku,
    max_tokens: 2048,
    max_iterations: 8,
    system: "You are a support agent for an online store.\nLook up the order before answering. Reply in two or three friendly sentences.",
    tools: [getOrder],
    messages: [{ role: "user", content: ticket }],
  });
  return final.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("");
}


