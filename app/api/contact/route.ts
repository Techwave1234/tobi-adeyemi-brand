import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email =
      typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const topic =
      typeof body.topic === "string" ? body.topic.slice(0, 80) : "General";
    const message =
      typeof body.message === "string" ? body.message.trim() : "";
    const website = typeof body.website === "string" ? body.website : "";

    if (website) {
      return NextResponse.json({ ok: true });
    }

    if (!name || name.length > 120) {
      return NextResponse.json(
        { ok: false, error: "Please enter your name." },
        { status: 400 }
      );
    }

    if (!EMAIL_PATTERN.test(email) || email.length > 254) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (message.length < 10 || message.length > 5000) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please write a message between 10 and 5,000 characters.",
        },
        { status: 400 }
      );
    }

    const payload = {
      type: "contact",
      name,
      email,
      topic,
      message,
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

      return NextResponse.json({ ok: true });
    }

    // Vercel functions do not have a permanent local disk. Until a form service
    // or webhook is set, return a clear message instead of silently losing data.
    if (process.env.VERCEL) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "The contact form is not connected yet. Please use WhatsApp or email for now.",
        },
        { status: 503 }
      );
    }

    // Local development: save messages on this machine in .data/messages.jsonl.
    const dataDir = path.join(process.cwd(), ".data");
    await mkdir(dataDir, { recursive: true });
    await appendFile(
      path.join(dataDir, "messages.jsonl"),
      `${JSON.stringify(payload)}\n`,
      "utf8"
    );

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not send your message. Please try again." },
      { status: 500 }
    );
  }
}
