import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import { verifyResumeToken } from "@/lib/resume-auth";

export const runtime = "nodejs";

const MAX_BYTES = 8 * 1024 * 1024; // 8MB

/** Replaces the live resume after keyword unlock. */
export async function POST(req: Request) {
  const auth = req.headers.get("authorization");
  const token = auth?.startsWith("Bearer ") ? auth.slice(7) : null;
  if (!verifyResumeToken(token)) {
    return NextResponse.json(
      { error: "Unlock expired or invalid. Enter the keyword again." },
      { status: 401 },
    );
  }

  const form = await req.formData();
  const file = form.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "PDF file is required." }, { status: 400 });
  }

  if (
    file.type !== "application/pdf" &&
    !file.name.toLowerCase().endsWith(".pdf")
  ) {
    return NextResponse.json({ error: "Only PDF resumes are allowed." }, { status: 400 });
  }

  if (file.size <= 0 || file.size > MAX_BYTES) {
    return NextResponse.json({ error: "PDF must be under 8MB." }, { status: 400 });
  }

  const bytes = Buffer.from(await file.arrayBuffer());
  const uploadDir = path.join(process.cwd(), "data", "uploads");
  const uploadPath = path.join(uploadDir, "resume.pdf");
  const publicPath = path.join(process.cwd(), "public", "resume.pdf");

  try {
    await mkdir(uploadDir, { recursive: true });
    await writeFile(uploadPath, bytes);
    try {
      await writeFile(publicPath, bytes);
    } catch {
      /* public may be read-only on some hosts */
    }
  } catch {
    return NextResponse.json(
      {
        error:
          "Could not write resume on this host. On Vercel serverless the filesystem is ephemeral — redeploy with the new PDF in public/resume.pdf for a permanent update.",
      },
      { status: 500 },
    );
  }

  return NextResponse.json({
    ok: true,
    url: `/api/resume?v=${Date.now()}`,
    message: "Resume updated. Main-page View Resume links will serve the new file.",
  });
}
