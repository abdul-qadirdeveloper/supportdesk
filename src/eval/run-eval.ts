import { readFileSync } from "node:fs";
import { classify } from "../classify.js";
import { MODELS, type ModelId } from "../client.js";
import { PRICES } from "./prices.js";

type Ticket = { id: number; text: string; category: string; priority: string };

const tickets: Ticket[] = JSON.parse(
  readFileSync("data/tickets.sample.json", "utf8"),
);

async function evalModel(model: ModelId) {
  let catOk = 0, priOk = 0, failed = 0, ms = 0, cost = 0;
  for (const t of tickets) {
    const start = Date.now();
    try {
      const { result, usage } = await classify(t.text, model);
      ms += Date.now() - start;
      const [pin, pout] = PRICES[model];
      cost += (usage.input_tokens * pin + usage.output_tokens * pout) / 1e6;
      if (result.category === t.category) catOk++;
      if (result.priority === t.priority) priOk++;
    } catch (err) {
      failed++;
      console.error(`${model} ticket ${t.id} failed:`, (err as Error).message);
    }
  }
  const done = tickets.length - failed;
  return { model, catOk, priOk, failed, avgMs: Math.round(ms / Math.max(done, 1)), cost };
}

const rows = [];
for (const model of Object.values(MODELS)) rows.push(await evalModel(model));

const base = rows[0].cost || 1; // Haiku runs first, so it is the baseline
console.table(rows.map((r) => ({
  model: r.model,
  category: `${r.catOk}/${tickets.length}`,
  priority: `${r.priOk}/${tickets.length}`,
  failed: r.failed,
  "avg ms": r.avgMs,
  "cost vs haiku": `${(r.cost / base).toFixed(1)}x`,
})));