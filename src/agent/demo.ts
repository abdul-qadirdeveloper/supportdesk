import { runAgent as manual } from "./manual-loop.js";
import { runAgent as runner } from "./runner.js";

const ticket = "Hi, I ordered something a while ago (order #3305). Where is it?";
const which = process.argv[2] ?? "manual";
console.log(await (which === "runner" ? runner : manual)(ticket));