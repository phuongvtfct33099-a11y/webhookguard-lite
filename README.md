# WebhookGuard Lite — USDC webhook snippets (free)

Free, copy-paste pieces from **WebhookGuard**, a zero-dependency Node.js kit for
accepting USDC payments without double-crediting anyone.

## What's here
- `hmac-verify.js` — HMAC-SHA256 verification on the **raw body** (plain +
  timestamped anti-replay), timing-safe comparison, and integer micro-USD
  parsing that rejects `NaN`/`Infinity` before they poison a ledger.

## The three traps this prevents
1. **Verify after `JSON.parse`** — re-serialized JSON ≠ signed bytes. Always
   verify the raw buffer first.
2. **Duplicate deliveries** — providers retry. Make `tx_hash` a primary key
   (SQLite) and move payments `credited → applied`, so a retry after a
   downstream outage resumes instead of double-crediting or losing the credit.
3. **LiteLLM `budget_duration`** — setting it resets `spend` every period,
   turning `max_budget` into a renewing allowance. If you want a lifetime fund
   plus a daily cap from one field, keep `budget_duration: null`, read
   `total_spend` from `/key/info`, and sync
   `max_budget = spend + min(remaining_fund, daily_cap − spent_today)`.

## Full kit ($2 launch)
Billing worker (SQLite ledger, budget sync, Telegram alerts), fund-aware
orchestrator that pauses when money runs out, 10 automated tests, signed-webhook
simulator, Docker deploy pack:
**https://phuongvtfct33099-a11y.github.io/webhookguard/**

Questions: https://github.com/phuongvtfct33099-a11y/webhookguard/issues
