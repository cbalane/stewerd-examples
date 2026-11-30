/**
 * Configure a fallback chain so Stewerd tries models in order if one fails.
 * Uses the x-stewerd-fallback header.
 */
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.STEWERD_API_KEY,
  baseURL: "https://api.stewerd.com/v1",
  defaultHeaders: {
    // Try deepseek-v3 first, fall back to qwen-plus, then kimi-k2
    "x-stewerd-fallback": "qwen-plus,kimi-k2",
  },
});

const response = await client.chat.completions.create({
  model: "deepseek-v3",
  messages: [{ role: "user", content: "Hello from the fallback chain!" }],
});

console.log("Model used:", response.model);
console.log(response.choices[0].message.content);
