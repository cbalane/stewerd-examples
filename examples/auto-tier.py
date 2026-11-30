"""stewerd/auto picks simple, standard or complex tier based on prompt complexity."""
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ["STEWERD_API_KEY"],
    base_url="https://api.stewerd.com/v1",
)

# Simple query → routes to a cheap model automatically
simple = client.chat.completions.create(
    model="stewerd/auto",
    messages=[{"role": "user", "content": "What is 2 + 2?"}],
)
print("Simple → model:", simple.model)
print(simple.choices[0].message.content)

# Complex query → routes to a more capable model
complex_ = client.chat.completions.create(
    model="stewerd/auto",
    messages=[{"role": "user", "content": "Explain the trade-offs between B-trees and LSM-trees for write-heavy workloads."}],
)
print("\nComplex → model:", complex_.model)
print(complex_.choices[0].message.content[:200], "...")
