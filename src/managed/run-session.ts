import { client } from "../client.js";
import { ticketsMessage } from "./tickets-message.js";

const session = await client.beta.sessions.create({
  agent: process.env.MANAGED_AGENT_ID!,
  environment_id: process.env.MANAGED_ENV_ID!,
  title: "Shift brief (manual run)",
});

// Open the stream first, then send the message.
const stream = await client.beta.sessions.events.stream(session.id);

await client.beta.sessions.events.send(session.id, {
  events: [{ type: "user.message", content: [{ type: "text", text: ticketsMessage() }] }],
});

loop: for await (const event of stream) {
  switch (event.type) {
    case "agent.message":
      for (const block of event.content) if (block.type === "text") process.stdout.write(block.text);
      break;
    case "agent.tool_use":
      console.log(`\n[using tool: ${event.name}]`);
      break;
    case "session.status_idle":
      console.log("\n\nAgent finished.");
      break loop;
  }
}