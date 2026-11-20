import { createHmac, timingSafeEqual } from "crypto";

export function getResumeUnlockKeyword() {
  return process.env.RESUME_UNLOCK_KEYWORD?.trim() ?? "";
}

function getSigningKey() {
  return (
    process.env.RESUME_TOKEN_SECRET?.trim() ||
    process.env.RESUME_UNLOCK_KEYWORD?.trim() ||
    "portfolio-resume"
  );
}

export function signResumeToken(ttlMs = 15 * 60 * 1000) {
  const exp = Date.now() + ttlMs;
  const payload = `resume:${exp}`;
  const sig = createHmac("sha256", getSigningKey())
    .update(payload)
    .digest("hex");
  return Buffer.from(`${payload}.${sig}`).toString("base64url");
}

export function verifyResumeToken(token: string | null | undefined) {
  if (!token) return false;
  try {
    const raw = Buffer.from(token, "base64url").toString("utf8");
    const [payload, sig] = raw.split(".");
    if (!payload || !sig) return false;
    const expected = createHmac("sha256", getSigningKey())
      .update(payload)
      .digest("hex");
    const a = Buffer.from(sig);
    const b = Buffer.from(expected);
    if (a.length !== b.length || !timingSafeEqual(a, b)) return false;
    const exp = Number(payload.split(":")[1]);
    return Number.isFinite(exp) && Date.now() <= exp;
  } catch {
    return false;
  }
}

export function safeEqualString(a: string, b: string) {
  const aa = Buffer.from(a);
  const bb = Buffer.from(b);
  if (aa.length !== bb.length) return false;
  return timingSafeEqual(aa, bb);
}
