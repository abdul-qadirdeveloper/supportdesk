import { readFileSync, readdirSync } from "node:fs";
import { toFile } from "@anthropic-ai/sdk";
import { client } from "../client.js";

const dir = "skills/refund-policy";

const files = await Promise.all(
  readdirSync(dir).map((name) => toFile(readFileSync(`${dir}/${name}`), `refund-policy/${name}`)),
);

const skill = await client.skills.create({ files, display_name: "Refund policy" });
console.log("skill id:        ", skill.id);
console.log("latest version:  ", skill.latest_version_id);