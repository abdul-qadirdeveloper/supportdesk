import { z } from "zod";
import { betaZodTool } from "@anthropic-ai/sdk/helpers/beta/zod";
import { findOrder } from "../tools/orders.js";
import { issueRefund, escalate } from "../tools/refunds.js";

export type Variant = "vague" | "precise";

const REFUND_DESC = {
  vague: "Refund an order.",
  precise:
    "Refund a delivered order. Call this ONLY when the order status is delivered AND damage_reported is true. " +
    "Never call it for change of mind, for undelivered orders, or when the order total is above 100. " +
    "In those cases use escalate_to_human instead.",
};

export function buildTools(variant: Variant, log: (line: string) => void) {
  const orderId = z.string().describe("Order number, e.g. 1042");
  return [
    betaZodTool({
      name: "get_order",
      description: "Look up an order by its number. Returns item, status, total, delivery date and damage_reported.",
      inputSchema: z.object({ order_id: orderId }),
      run: async ({ order_id }) => (log(`get_order(${order_id})`), JSON.stringify(findOrder(order_id))),
    }),
    betaZodTool({
        name: "issue_refund",
        description: REFUND_DESC[variant],
        inputSchema: z.object({ order_id: orderId, reason: z.string().describe("Why the refund is justified") }),
        run: async ({ order_id, reason }) => (log(`issue_refund(${order_id})`), JSON.stringify(issueRefund(order_id, reason))),
    }),
    betaZodTool({
        name: "escalate_to_human",
        description: "Hand the ticket to a human agent, with a one-sentence summary of the situation.",
        inputSchema: z.object({ order_id: orderId, summary: z.string() }),
        run: async ({ order_id, summary }) => (log(`escalate_to_human(${order_id})`), JSON.stringify(escalate(order_id, summary))),
    }),
  ];
}