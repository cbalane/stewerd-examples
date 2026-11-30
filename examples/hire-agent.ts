/**
 * Hire an AI agent with a $1/day spend cap via the Stewerd Team API.
 * Requires a developer key (ql_dev_...).
 */
const BASE = "https://api.stewerd.com";
const KEY = process.env.STEWERD_API_KEY!;

// Hire the agent
const res = await fetch(`${BASE}/v1/team/agents`, {
  method: "POST",
  headers: {
    Authorization: `Bearer ${KEY}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    name: "Research Agent",
    role: "researcher",
    goal: "Research and summarize news articles on a given topic",
    daily_limit_micros: 1_000_000, // $1.00 USD per day
    model_allow: ["deepseek-v3", "qwen-plus"],
  }),
});

const agent = await res.json();
console.log("Agent hired:", agent.id);
console.log("Agent key:", agent.key); // ql_agent_...
console.log("Daily limit: $", agent.daily_limit_micros / 1_000_000);

// The agent key can now be used as a normal OpenAI-compatible key
// but spend is capped at $1/day and scoped to allowed models only.
