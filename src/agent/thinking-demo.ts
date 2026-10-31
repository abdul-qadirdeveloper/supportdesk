import { decide, type Effort } from "./thinking.js";

const tickets = {
  easy: "Order #1042 arrived yesterday (2026-11-09) with a cracked screen. Please refund it.",
  dispute:
    "Order #2210: my headphones died after 3 weeks. I already contacted you twice and nobody helped. " +
    "They were delivered 2026-10-20. Refund me now or I'll file a chargeback.",
};

for (const [name, ticket] of Object.entries(tickets)) {
  for (const effort of ["low", "medium", "high"] as Effort[]) {
    try {
      const r = await decide(ticket, effort);
      console.log(`${name.padEnd(8)} ${effort.padEnd(7)} decision=${r.decision.padEnd(9)} thinking=${r.thinkingTokens} output=${r.outputTokens} ms=${r.ms}`);
      if (name === "dispute" && effort === "high") console.log(`\nThinking summary:\n${r.thinking.slice(0, 400)}\n`);
    } catch (err) {
      console.log(`${name.padEnd(8)} ${effort.padEnd(7)} FAILED: ${(err as Error).message}`);
    }
  }
}