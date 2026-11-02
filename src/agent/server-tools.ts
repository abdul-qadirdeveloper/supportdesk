import type Anthropic from "@anthropic-ai/sdk";
import { client, MODELS } from "../client.js";

export async function ask(
  prompt: string,
  tools: Anthropic.ToolUnion[],
  container?: Anthropic.ContainerParams,
) {
  const messages: Anthropic.MessageParam[] = [{ role: "user", content: prompt }];
  const used: string[] = [];
  let text = "";
  for (let turn = 0; turn < 5; turn++) {
    const response = await client.messages.create({
      model: MODELS.sonnet, max_tokens: 4096, messages, container,
      ...(tools.length ? { tools } : {}),
    });
    for (const b of response.content) {
      if (b.type === "server_tool_use") used.push(b.name);
      if (b.type === "text") text += b.text;
    }
    if (response.stop_reason !== "pause_turn") return { text, used, usage: response.usage };
    messages.push({ role: "assistant", content: response.content });
  }
  throw new Error("Still paused after 5 turns");
}