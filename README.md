# stewerd-examples

Code examples and integrations for [Stewerd](https://stewerd.com) — the AI agent
spend-control platform and OpenAI-compatible LLM router.

> **Give agents the work, not the wallet.**

## What is Stewerd?

Stewerd is two things in one:

1. **LLM router** — one OpenAI-compatible API key for DeepSeek, Qwen, Kimi, GLM and
   MiniMax. Change the base URL, keep your existing SDK.
2. **Agent workspace** — hire AI agents with named roles and task boards. Each gets a
   scoped key with a hard daily spend cap and optional human approval gates for
   sensitive tool calls.

Sign up and get an API key at [stewerd.com](https://stewerd.com).

## Quick start (60 seconds)

```python
from openai import OpenAI

client = OpenAI(
    api_key="ql_...",          # your Stewerd key
    base_url="https://api.stewerd.com/v1",
)

response = client.chat.completions.create(
    model="deepseek-v3",       # or "stewerd/auto" to pick the tier automatically
    messages=[{"role": "user", "content": "Hello!"}],
)
print(response.choices[0].message.content)
```

```typescript
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.STEWERD_API_KEY,
  baseURL: "https://api.stewerd.com/v1",
});

const response = await client.chat.completions.create({
  model: "qwen-turbo",
  messages: [{ role: "user", content: "Hello!" }],
});
```

## Examples

### Models and routing

| File | What it shows |
|---|---|
| `examples/basic-chat.py` | Simple chat completion with DeepSeek |
| `examples/auto-tier.py` | Using `stewerd/auto` to auto-select model tier |
| `examples/list-models.py` | Fetch the live model list with pricing |
| `examples/fallback-chain.ts` | Configuring a fallback chain via request header |

### Agent management (Team API)

| File | What it shows |
|---|---|
| `examples/hire-agent.ts` | Hire an agent with a daily spend cap via the Team API |
| `examples/task-board.ts` | Create tasks and monitor agent progress |
| `examples/approval-gate.ts` | Pause on risky tool calls and wait for human approval |
| `examples/mcp-connect.ts` | Connect to Stewerd's MCP server and use `team_*` tools |

### Cost control

| File | What it shows |
|---|---|
| `examples/spend-headers.ts` | Reading TTFT, TPS and cost headers from responses |
| `examples/pii-masking.py` | Enabling PII masking on requests |
| `examples/response-cache.py` | Exact-match response caching with `x-stewerd-cache: on` |

## Supported models

| Model | Provider | Type |
|---|---|---|
| `deepseek-v3` | DeepSeek | Text |
| `deepseek-r1` | DeepSeek | Reasoning |
| `qwen-turbo` | Alibaba | Text |
| `qwen-plus` | Alibaba | Text |
| `kimi-k2` | Moonshot | Text |
| `glm-4` | Zhipu AI | Text |
| `minimax-text-01` | MiniMax | Text |
| `stewerd/auto` | Stewerd | Auto-routing |

Full list: `GET https://api.stewerd.com/v1/models`

## MCP server

Stewerd exposes an MCP server at `https://api.stewerd.com/mcp`:

```json
{
  "mcpServers": {
    "stewerd": {
      "url": "https://api.stewerd.com/mcp",
      "headers": { "Authorization": "Bearer ql_..." }
    }
  }
}
```

Available tools: `list_models`, `chat`, `team_hire_agent`, `team_create_task`,
`team_list_agents`, `team_update_agent`, `team_wake_agent`, `team_set_agent_status`,
`team_list_tasks`, `team_list_approvals`, `team_approve`, `team_reject`.

## Links

- [Docs](https://stewerd.com/docs)
- [Pricing](https://stewerd.com/pricing)
- [Sign up](https://stewerd.com)
- [Main repo](https://github.com/cbalane/stewerd)

## License

MIT
