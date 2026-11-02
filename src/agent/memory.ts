import { betaMemoryTool } from "@anthropic-ai/sdk/helpers/beta/memory";
import { BetaLocalFilesystemMemoryTool } from "@anthropic-ai/sdk/tools/memory/node";
import { client, MODELS } from "../client.js";

const memory = betaMemoryTool(await BetaLocalFilesystemMemoryTool.init("./memory"));

async function run(prompt: string) {
  const final = await client.beta.messages.toolRunner({
    model: MODELS.haiku, max_tokens: 2048, max_iterations: 8,
    tools: [memory],
    messages: [{ role: "user", content: prompt }],
  });
  return final.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("");
}

console.log(await run("Remember that customer Acme Corp prefers email follow-ups, never phone calls."));
console.log("--- new conversation ---");
console.log(await run("Acme Corp just emailed us. How should we follow up with them?"));