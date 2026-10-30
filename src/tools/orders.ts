import { readFileSync } from "node:fs";

type Order = {
  id: string; item: string; status: string; total: number;
  delivered_on: string | null; damage_reported: boolean;
};

const orders: Order[] = JSON.parse(readFileSync("data/orders.json", "utf8"));

export function findOrder(id: string) {
  const clean = id.replace("#", "").trim();
  return orders.find((o) => o.id === clean) ?? { error: `No order ${clean}` };
}