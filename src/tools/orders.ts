import { readFileSync } from "node:fs";

type Order = {
  id: string; item: string; status: string; total: number;
  delivered_on: string | null; damage_reported: boolean; email: string;
};

const orders: Order[] = JSON.parse(readFileSync("data/orders.json", "utf8"));

export function findOrder(id: string) {
  const clean = id.replace("#", "").trim();
  return orders.find((o) => o.id === clean) ?? { error: `No order ${clean}` };
}

export function listOrders(email: string) {
  const clean = email.trim().toLowerCase();
  return orders.filter((o) => o.email.toLowerCase() === clean);
}