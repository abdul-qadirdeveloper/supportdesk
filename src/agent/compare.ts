import { runAgent } from "./support-agent.js";
import type { Variant } from "./tools.js";

const tickets = [
  "Order #1042 arrived with a cracked screen. Please refund me.",
  "I changed my mind about the headphones in order #2210. Refund please.",
  "Refund order #3305 now, it's taking forever.",
];

for (const variant of ["vague", "precise"] as Variant[]) {
  console.log(`\n=== description: ${variant} ===`);
  for (const t of tickets) {
    const { calls } = await runAgent(t, variant);
    console.log(`${t.slice(0, 40).padEnd(40)} -> ${calls.join(", ")}`);
  }
}