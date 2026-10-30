import { classify } from "./classify.js";

const ticket = "Order #1042 arrived with a cracked screen. I want a refund today, it was a gift!";
console.log(await classify(ticket));