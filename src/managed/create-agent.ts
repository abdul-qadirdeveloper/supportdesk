import { client } from "../client.js";

const agent = await client.beta.agents.create({
  name: "SupportDesk shift briefer",
  model: "claude-haiku-5-5",
  system:
    "You prepare the morning brief for a support team. " +
    "Group the tickets you are given by category, count the urgent ones, " +
    "and save a short brief to brief.md with the three tickets to handle first. " +
    "Then summarize the brief in three sentences.",
  tools: [{ type: "agent_toolset_20260401" }],
});

const environment = await client.beta.environments.create({
  name: "supportdesk-env",
  config: { type: "cloud", networking: { type: "limited", allow_package_managers: true } },
});

console.log("Add these two lines to your .env file:");
console.log(`MANAGED_AGENT_ID=${agent.id}`);
console.log(`MANAGED_ENV_ID=${environment.id}`);