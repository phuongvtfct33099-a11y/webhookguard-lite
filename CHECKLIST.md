# Integration traps checklist
- [ ] Verify HMAC on the raw body BEFORE JSON.parse; timing-safe compare.
- [ ] Reject missing/malformed signature headers; cap body size; anti-replay timestamp if your provider signs one.
- [ ] Idempotency: tx_hash/event_id as a primary key; retries must be no-ops.
- [ ] State machine credited → applied: downstream outage returns 5xx so the provider retries the sync, not the credit.
- [ ] Money in integer micro-USD; reject NaN/Infinity/negative/overflow (NaN <= 0 is false).
- [ ] LiteLLM: budget_duration resets spend; for lifetime fund + daily cap keep it null and sync max_budget from total_spend.
- [ ] Never log secrets, stack traces, or raw sensitive payloads to responses.
- [ ] Test: valid, forged, duplicate, pending, proxy-down-then-retry, day rollover.
Full kit ($2 launch): https://phuongvtfct33099-a11y.github.io/webhookguard/
