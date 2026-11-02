// const response = await client.beta.messages.create({
//   model: MODELS.haiku, max_tokens: 2048,
//   betas: ["mcp-client-2025-11-20"],
//   mcp_servers: [{ type: "url", url: "https://your-server.example.com/mcp", name: "ticket-board" }],
//   tools: [{ type: "mcp_toolset", mcp_server_name: "ticket-board" }],
//   messages: [{ role: "user", content: "List the refund tickets." }],
// });