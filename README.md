# SupportDesk

An AI customer support agent built step by step with the Claude API and TypeScript. It is the companion code for **From Chat to Agent**, an 11-part series on [LinkedIn](https://www.linkedin.com/in/abdul-qadir-memon-ai) by Abdul Qadir Memon. It is an independent series, not an Anthropic publication.

SupportDesk starts by classifying support tickets and grows into an agent that looks up orders, issues refunds, escalates to a human and runs on a schedule. The orders and tickets are sample data, and refunds are simulated.

## Setup

You need a recent version of Node.js and an [Anthropic API key](https://platform.claude.com).

```bash
git clone https://github.com/abdul-qadirdeveloper/supportdesk.git
cd supportdesk
npm install
cp .env.example .env    # then add your ANTHROPIC_API_KEY
npm run check           # type-check
npx tsx src/demo.ts     # classify a sample ticket
```

Run all commands from the repository root. **Scripts that call the API are billed to your account.**

## Examples

| Topic | Command |
|---|---|
| Ticket classifier | `npx tsx src/demo.ts` |
| Model eval across four models | `npx tsx src/eval/run-eval.ts` |
| Agent loop by hand | `npx tsx src/agent/demo.ts manual` |
| Agent loop with the SDK Tool Runner | `npx tsx src/agent/demo.ts runner` |
| Vague vs. precise tool descriptions | `npx tsx src/agent/compare.ts` |
| Thinking and effort levels | `npx tsx src/agent/thinking-demo.ts` |
| Web search, code execution, web fetch | `npx tsx src/agent/server-demo.ts` |
| MCP ticket board | `npx tsx src/agent/mcp.ts` |
| Prompt caching | `npx tsx src/agent/caching.ts` |
| Memory | `npx tsx src/agent/memory.ts` |

### Refund policy as a Skill

```bash
npx tsx src/skills/upload.ts        # add the printed id to .env as REFUND_SKILL_ID
npx tsx src/agent/skill-demo.ts
```

### Managed agent

```bash
npx tsx src/managed/create-agent.ts    # add MANAGED_AGENT_ID and MANAGED_ENV_ID to .env
npx tsx src/managed/run-session.ts     # one manual run
npx tsx src/managed/deploy.ts          # creates a recurring weekday schedule (09:00 UTC)
npx tsx src/managed/runs.ts <deployment-id> pause
```

`deploy.ts` keeps running on the schedule until you pause it. Check the budget in the file before you run it.

## Project layout

| Path | Contents |
|---|---|
| `src/client.ts` | API client and model IDs |
| `src/agent/` | Agent loops and feature demos |
| `src/tools/` | Order lookup, refunds and escalation |
| `src/mcp/` | MCP ticket board server |
| `src/managed/` | Managed agent and scheduled runs |
| `src/eval/` | Model evaluation |
| `skills/refund-policy/` | Refund policy Skill |
| `data/` | Sample orders, tickets and store FAQ |

## Following the series

Parts are tagged in Git, so you can check out the code as it stood at that point:

```bash
git checkout part-03
```

Tags: `part-01` to `part-03` and `part-05` to `part-11`. There is no separate tag for Part 4; its refund and escalation tools are included in `part-05`.
