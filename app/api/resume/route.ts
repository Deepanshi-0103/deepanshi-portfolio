import { readFile, access } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import { constants as fsConstants } from "fs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const CANDIDATES = [
  path.join(process.cwd(), "data", "uploads", "resume.pdf"),
  path.join(process.cwd(), "public", "resume.pdf"),
];

async function resolveResumePath() {
  for (const file of CANDIDATES) {
    try {
      await access(file, fsConstants.R_OK);
      return file;
    } catch {
      /* try next */
    }
  }
  return null;
}

/** Serves the live resume PDF (uploaded override first, then public default). */
export async function GET() {
  const file = await resolveResumePath();
  if (!file) {
    return NextResponse.json({ error: "Resume not found" }, { status: 404 });
  }

  const buffer = await readFile(file);
  return new NextResponse(buffer, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'inline; filename="Deepanshi_Singhal_Resume.pdf"',
      "Cache-Control": "no-store, max-age=0",
    },
  });
}
