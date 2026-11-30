/**
 * Read TTFT, TPS and cost from Stewerd response headers.
 * Useful for monitoring and budgeting in your own code.
 */

const response = await fetch("https://api.stewerd.com/v1/chat/completions", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${process.env.STEWERD_API_KEY}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    model: "deepseek-v3",
    messages: [{ role: "user", content: "Write a haiku about software bugs." }],
  }),
});

const data = await response.json();

// Cost and latency headers
console.log("Content:", data.choices[0].message.content);
console.log("---");
console.log("Cost (micro-USD):  ", response.headers.get("x-stewerd-cost"));
console.log("TTFT (ms):         ", response.headers.get("x-stewerd-ttft-ms"));
console.log("TPS:               ", response.headers.get("x-stewerd-tps"));
console.log("Cache hit:         ", response.headers.get("x-stewerd-cache-hit"));
console.log("Prompt tokens:     ", data.usage?.prompt_tokens);
console.log("Completion tokens: ", data.usage?.completion_tokens);
