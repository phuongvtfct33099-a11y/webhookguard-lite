// HMAC-SHA256 webhook verification on the RAW body (Node built-ins only).
// Verify BEFORE JSON.parse — re-serializing JSON changes bytes and breaks signatures.
import crypto from "node:crypto";

export function verifyWebhookSignature({ rawBody, signature, secret, timestamp, toleranceSec = 300, nowMs = Date.now() }) {
  if (!secret || !signature || !Buffer.isBuffer(rawBody)) return false;
  const provided = String(signature).trim().toLowerCase().replace(/^sha256=/, "");
  if (!/^[0-9a-f]{64}$/.test(provided)) return false;
  let payload = rawBody;
  if (timestamp !== undefined && timestamp !== null && timestamp !== "") {
    const ts = Number(timestamp);
    if (!Number.isFinite(ts)) return false;
    const tsMs = ts > 1e12 ? ts : ts * 1000;
    if (Math.abs(nowMs - tsMs) > toleranceSec * 1000) return false; // anti-replay
    payload = Buffer.concat([Buffer.from(`${timestamp}.`, "utf8"), rawBody]);
  }
  const expected = crypto.createHmac("sha256", secret).update(payload).digest("hex");
  return crypto.timingSafeEqual(Buffer.from(provided), Buffer.from(expected));
}

// Money rule that saves ledgers: parse to integer micro-USD, reject NaN/Infinity.
export function parseUsdToMicro(value) {
  if (typeof value !== "number" && typeof value !== "string") return null;
  const text = String(value).trim();
  if (!/^\d+(\.\d{1,6})?$/.test(text)) return null;
  const [whole, frac = ""] = text.split(".");
  const micro = Number(whole) * 1_000_000 + Number(frac.padEnd(6, "0"));
  return Number.isSafeInteger(micro) ? micro : null;
}
