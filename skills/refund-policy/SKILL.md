---
name: refund-policy
description: Decide whether to refund, deny or escalate an online-store support ticket. Use when a customer asks for a refund, return or chargeback, or disputes a delivery or a defect.
---

# Refund policy

1. Read policy.md in this folder.
2. Apply its rules to the facts in the ticket: delivery date, today's date, order total, and whether the item is damaged or defective.
3. Reply with JSON only: {"decision": "refund" | "deny" | "escalate", "reason": "one sentence naming the rule", "reply": "two friendly sentences for the customer"}