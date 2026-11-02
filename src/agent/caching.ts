import { readFileSync } from "node:fs";
import { client, MODELS } from "../client.js";

const faq = readFileSync("data/store-faq.md", "utf8");

async function ask(question: string) {
  const r = await client.messages.create({
    model: MODELS.haiku,
    max_tokens: 1024,
    system: [{ type: "text", text: `You are a support agent. Use this FAQ.\n\n${faq}`, cache_control: { type: "ephemeral" } }],
    messages: [{ role: "user", content: question }],
  });
  const u = r.usage;
  console.log(`cache written=${u.cache_creation_input_tokens} read=${u.cache_read_input_tokens} uncached=${u.input_tokens}`);
}

await ask("How long does express shipping take?");
await ask("What is the warranty on chargers?");