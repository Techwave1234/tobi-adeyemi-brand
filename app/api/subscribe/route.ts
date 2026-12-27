import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DOWNLOAD_URL = "/downloads/7-day-content-planner.html";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const email =
      typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const source =
      typeof body.source === "string"
        ? body.source.slice(0, 80)
        : "website";
    const website = typeof body.website === "string" ? body.website : "";

    // Honeypot: real users leave this field empty.
    if (website) {
      return NextResponse.json({ ok: true, downloadUrl: DOWNLOAD_URL });
    }

    if (!EMAIL_PATTERN.test(email) || email.length > 254) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const payload = {
      type: "lead",
      email,
      source,
      createdAt: new Date().toISOString(),
    };

    // Optional form webhook for hosted deployments (Formspree, Make, Zapier, etc.).
    const webhook = process.env.FORMS_WEBHOOK_URL;
    if (webhook) {
      const response = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Form webhook failed.");
      }

      return NextResponse.json({ ok: true, downloadUrl: DOWNLOAD_URL });
    }

    // Vercel functions do not have a permanent local disk. Until a form service
    // or webhook is set, return a clear message instead of silently losing data.
    if (process.env.VERCEL) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "The email list is not connected yet. Please use WhatsApp or email for now.",
        },
        { status: 503 }
      );
    }

    // Local development: save leads on this machine in .data/leads.jsonl.
    const dataDir = path.join(process.cwd(), ".data");
    await mkdir(dataDir, { recursive: true });
    await appendFile(
      path.join(dataDir, "leads.jsonl"),
      `${JSON.stringify(payload)}\n`,
      "utf8"
    );

    return NextResponse.json({ ok: true, downloadUrl: DOWNLOAD_URL });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not save your email. Please try again." },
      { status: 500 }
    );
  }
}
