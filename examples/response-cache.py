"""
Exact-match response caching. Stewerd caches responses in KV and returns
them instantly on a cache hit — zero upstream cost, zero latency.
Enable with x-stewerd-cache: on header or per-key in the dashboard.
"""
import os
import time
from openai import OpenAI

client = OpenAI(
    api_key=os.environ["STEWERD_API_KEY"],
    base_url="https://api.stewerd.com/v1",
    default_headers={
        "x-stewerd-cache": "on",
    },
)

prompt = [{"role": "user", "content": "What is the boiling point of water in Celsius?"}]

# First request — goes to the upstream model
t0 = time.time()
r1 = client.chat.completions.create(model="deepseek-v3", messages=prompt)
print(f"First call:  {(time.time()-t0)*1000:.0f}ms  cache={r1.headers.get('x-stewerd-cache-hit')}")
print(r1.choices[0].message.content)

# Second request — identical prompt, served from cache instantly
t0 = time.time()
r2 = client.chat.completions.create(model="deepseek-v3", messages=prompt)
print(f"\nSecond call: {(time.time()-t0)*1000:.0f}ms  cache={r2.headers.get('x-stewerd-cache-hit')}")
print(r2.choices[0].message.content)
