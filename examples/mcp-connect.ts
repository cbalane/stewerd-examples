/**
 * Connect to Stewerd's MCP server and use team_* tools.
 *
 * Add this to your MCP client config (Claude Desktop, Cursor, etc.):
 *
 * {
 *   "mcpServers": {
 *     "stewerd": {
 *       "url": "https://api.stewerd.com/mcp",
 *       "headers": { "Authorization": "Bearer ql_..." }
 *     }
 *   }
 * }
 *
 * Available MCP tools:
 *   list_models        — list all available models with pricing
 *   chat               — send a chat completion
 *   team_hire_agent    — hire a new agent
 *   team_create_task   — create a task for an agent
 *   team_list_agents   — list all agents
 *   team_update_agent  — update agent config (budget, model allow-list, etc.)
 *   team_wake_agent    — wake a paused agent
 *   team_list_tasks    — list tasks (filterable by agent/status)
 *   team_list_approvals — list pending approval requests
 *   team_approve       — approve a pending tool call
 *   team_reject        — reject a pending tool call
 *
 * Example prompt to Claude (with Stewerd MCP connected):
 * "Use team_hire_agent to hire a researcher agent with a $2/day budget,
 *  then use team_create_task to give it a task to summarize AI news."
 */

export {}; // This file documents the MCP integration — no code to run directly.
