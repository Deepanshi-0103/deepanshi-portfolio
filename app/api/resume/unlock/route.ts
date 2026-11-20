import { NextResponse } from "next/server";
import {
  getResumeUnlockKeyword,
  safeEqualString,
  signResumeToken,
} from "@/lib/resume-auth";

export const runtime = "nodejs";

/** Validates the env keyword and returns a short-lived upload token. */
export async function POST(req: Request) {
  const secret = getResumeUnlockKeyword();
  if (!secret) {
    return NextResponse.json(
      { error: "RESUME_UNLOCK_KEYWORD is not configured on the server." },
      { status: 503 },
    );
  }

  let body: { keyword?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const keyword = body.keyword?.trim() ?? "";
  if (!keyword || !safeEqualString(keyword, secret)) {
    return NextResponse.json({ error: "Keyword did not match." }, { status: 401 });
  }

  return NextResponse.json({
    ok: true,
    token: signResumeToken(),
    expiresInSec: 15 * 60,
  });
}
