import { client } from "../client.js";

const id = process.argv[2];
if (!id) throw new Error("Pass the deployment id printed by deploy.ts, optionally followed by run-now or pause");

if (process.argv[3] === "run-now") await client.beta.deployments.run(id);
if (process.argv[3] === "pause") await client.beta.deployments.pause(id);

for await (const run of client.beta.deploymentRuns.list({ deployment_id: id })) {
  console.log(run.created_at, run.session_id ?? run.error?.type);
}