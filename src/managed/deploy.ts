import { client } from "../client.js";
import { ticketsMessage } from "./tickets-message.js";

const deployment = await client.beta.deployments.create({
  name: "Weekday shift brief",
  agent: process.env.MANAGED_AGENT_ID!,
  environment_id: process.env.MANAGED_ENV_ID!,
  schedule: { type: "cron", expression: "0 9 * * 1-5", timezone: "UTC" },
  budget: { type: "limit", max_list_cost: { amount: "100", currency: "USD" } },
  initial_events: [{ type: "user.message", content: [{ type: "text", text: ticketsMessage() }] }],
});

console.log("deployment id:", deployment.id);
console.log("next runs:", deployment.schedule?.upcoming_runs_at);