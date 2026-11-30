"""Fetch the live model list with pricing from Stewerd."""
import os
import requests

headers = {"Authorization": f"Bearer {os.environ['STEWERD_API_KEY']}"}
resp = requests.get("https://api.stewerd.com/v1/models", headers=headers)
models = resp.json()["data"]

print(f"{'Model':<30} {'Input ($/1M tok)':<20} {'Output ($/1M tok)'}")
print("-" * 70)
for m in sorted(models, key=lambda x: x["id"]):
    pricing = m.get("pricing", {})
    inp = pricing.get("prompt", 0) * 1_000_000
    out = pricing.get("completion", 0) * 1_000_000
    print(f"{m['id']:<30} ${inp:<19.4f} ${out:.4f}")
