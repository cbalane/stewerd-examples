"""
Enable PII masking on requests. Stewerd detects and redacts PII before
sending to the upstream model, then rehydrates it in the response.
Enable it per-key in the Stewerd dashboard or via the x-stewerd-pii header.
"""
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ["STEWERD_API_KEY"],
    base_url="https://api.stewerd.com/v1",
    default_headers={
        "x-stewerd-pii": "mask",  # or set per-key in the dashboard
    },
)

# This prompt contains PII — Stewerd masks it before sending to the model
response = client.chat.completions.create(
    model="deepseek-v3",
    messages=[{
        "role": "user",
        "content": (
            "My name is John Smith, my email is john@example.com and my "
            "phone is 555-123-4567. Can you help me write a professional bio?"
        ),
    }],
)

# The model never saw the real PII — Stewerd masked it and rehydrated
# the response so the output still makes sense.
print(response.choices[0].message.content)
