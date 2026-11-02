import "dotenv/config";
import { ask } from "./server-tools.js";

const ticket =
  "Today is 2026-11-10. Order #2210 total 129, delivered 2026-10-20. My headphones died after 3 weeks. " +
  "Refund me now or I'll file a chargeback.";

const skillId = process.env.REFUND_SKILL_ID;
if (!skillId) throw new Error("Set REFUND_SKILL_ID in .env (run src/skills/upload.ts first)");

const without = await ask(ticket, []);
console.log("--- WITHOUT the skill ---\n" + without.text.trim());

const withSkill = await ask(
  ticket,
  [{ type: "code_execution_20250825", name: "code_execution" }],
  { skills: [{ type: "custom", skill_id: skillId, version: "latest" }] },
);
console.log(`\n--- WITH the skill (server tools used: ${withSkill.used.join(", ") || "none"}) ---\n` + withSkill.text.trim());