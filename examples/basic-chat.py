"""Basic DeepSeek chat via Stewerd's OpenAI-compatible API."""
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ["STEWERD_API_KEY"],
    base_url="https://api.stewerd.com/v1",
)

response = client.chat.completions.create(
    model="deepseek-v3",
    messages=[{"role": "user", "content": "What is the capital of France?"}],
    max_tokens=100,
)
print(response.choices[0].message.content)

# Cost headers (micro-USD)
print("Cost:", response.headers.get("x-stewerd-cost"))
print("TTFT ms:", response.headers.get("x-stewerd-ttft-ms"))
