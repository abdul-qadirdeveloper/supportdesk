import { readFileSync } from "node:fs";
import type Anthropic from "@anthropic-ai/sdk";
import { ask } from "./server-tools.js";

const orders = readFileSync("data/orders.json", "utf8");

const jobs: { label: string; prompt: string; tools: Anthropic.ToolUnion[] }[] = [
  {
    label: "web_search",
    prompt: "Search the web: are there any current delivery delays or service alerts for DHL Express? Answer in two sentences.",
    tools: [{ type: "web_search_20260318", name: "web_search", max_uses: 2 }],
  },
  {
    label: "code_execution",
    prompt: `Here are our orders as JSON:\n${orders}\nUse code to compute the total value of orders with status "delivered" and the average total of all orders.`,
    tools: [{ type: "code_execution_20260120", name: "code_execution" }],
  },
    {
    label: "web_fetch",
    prompt: "Fetch https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-fetch-tool and tell me in one sentence whether the web fetch tool has an extra fee.",
    tools: [{ type: "web_fetch_20260318", name: "web_fetch", max_uses: 1 }],
  },
];

for (const job of jobs) {
  const r = await ask(job.prompt, job.tools);
  console.log(`\n--- ${job.label} ---\nserver tools used: ${r.used.join(", ") || "none"}\n${r.text.trim()}`);
}