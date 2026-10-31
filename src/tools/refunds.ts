import { findOrder } from "./orders.js";

export function issueRefund(orderId: string, reason: string) {
  const order = findOrder(orderId);
  if ("error" in order) return order;
  if (order.status !== "delivered") return { error: `Order ${order.id} is ${order.status}, not delivered` };
  return { refund_id: `RF-${order.id}`, amount: order.total, reason, status: "issued" };
}

export function escalate(orderId: string, summary: string) {
  return { handoff_id: `HO-${orderId.replace("#", "")}`, summary, status: "queued for a human" };
}