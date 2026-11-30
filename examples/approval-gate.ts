/**
 * Approval gates: an agent pauses before executing a sensitive tool call
 * and waits for a human to approve or reject it from the dashboard.
 *
 * To set up: go to your agent's MCP connections in the Stewerd dashboard
 * and mark specific tools as "require approval". The agent will pause
 * and create an approval row whenever it tries to call that tool.
 */
const BASE = "https://api.stewerd.com";
const KEY = process.env.STEWERD_API_KEY!;
const AGENT_ID = process.env.STEWERD_AGENT_ID!;

async function api(path: string, method = "GET", body?: object) {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: { Authorization: `Bearer ${KEY}`, "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  return res.json();
}

// List pending approvals for an agent
const approvals = await api(`/v1/team/approvals?agent_id=${AGENT_ID}&status=pending`);
console.log("Pending approvals:", approvals.data?.length ?? 0);

for (const approval of approvals.data ?? []) {
  console.log(`\nApproval #${approval.id}`);
  console.log("Tool:", approval.tool_name);
  console.log("Args:", JSON.stringify(approval.args, null, 2));

  // Approve it programmatically (or reject with action: "reject")
  const result = await api(`/v1/team/approvals/${approval.id}`, "POST", {
    action: "approve",
    comment: "Looks safe, proceeding.",
  });
  console.log("→", result.status);
}
