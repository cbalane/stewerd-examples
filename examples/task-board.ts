/**
 * Create a task for an agent and poll for completion.
 * Requires a developer key (ql_dev_...).
 */
const BASE = "https://api.stewerd.com";
const KEY = process.env.STEWERD_API_KEY!;
const AGENT_ID = process.env.STEWERD_AGENT_ID!; // from hire-agent.ts

async function api(path: string, method = "GET", body?: object) {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: { Authorization: `Bearer ${KEY}`, "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  return res.json();
}

// Create a task
const task = await api("/v1/team/tasks", "POST", {
  agent_id: AGENT_ID,
  title: "Summarize today's AI news",
  description: "Find the 3 most important AI news stories from the last 24 hours and write a 2-sentence summary of each.",
});
console.log("Task created:", task.id, "→", task.status);

// Poll until done
let result = task;
while (!["completed", "failed", "cancelled"].includes(result.status)) {
  await new Promise(r => setTimeout(r, 3000));
  result = await api(`/v1/team/tasks/${task.id}`);
  console.log("Status:", result.status);
}

console.log("\nFinal status:", result.status);
if (result.output) console.log("Output:", result.output);
