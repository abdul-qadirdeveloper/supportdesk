# SupportDesk
TypeScript, Node, ES modules, @anthropic-ai/sdk.

## Commands
- Type-check: npm run check
- Run a file: npx tsx src/path/file.ts
- Never pass a filename to tsc.

## Rules
- Model IDs live only in MODELS in src/client.ts.
- Every agent loop has a turn cap.
- Every messages.create call sets max_tokens.
- Secrets stay in .env. Never print or commit them.
- Keep the guards in src/tools/refunds.ts.
- Do not run scripts that call the API unless asked.
- Costs are described relatively, never in dollars.