"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, CheckCircle2, Loader2 } from "lucide-react";
import { whatsappUrl } from "@/lib/content";

type ApiResponse = {
  ok?: boolean;
  error?: string;
  downloadUrl?: string;
  stored?: boolean;
};

export function LeadMagnetForm() {
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [stored, setStored] = useState(true);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          website: honeypot,
          source: "7-day-content-planner",
        }),
      });
      const data = (await response.json()) as ApiResponse;

      if (!response.ok || !data.ok) {
        throw new Error(data.error || "Something went wrong. Please try again.");
      }

      setStatus("success");
      setDownloadUrl(data.downloadUrl ?? null);
      setStored(data.stored !== false);
      setMessage(
        data.stored === false
          ? "Your planner is ready below."
          : "You are in. Your planner is ready below."
      );
      setEmail("");
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    }
  }

  return (
    <div className="mt-7">
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="flex-1">
            <label htmlFor="lead-email" className="sr-only">
              Email address
            </label>
            <input
              id="lead-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your best email"
              className="h-[52px] w-full rounded-full border border-white/15 bg-white/[0.06] px-5 text-sm text-cream placeholder:text-cream/35 transition focus:border-gold focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={status === "loading"}
            className="inline-flex h-[52px] items-center justify-center gap-2 rounded-full bg-gold px-6 text-sm font-semibold text-ink transition hover:bg-gold-300 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {status === "loading" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Sending...
              </>
            ) : (
              <>
                Send me the planner
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        </div>

        <input
          type="text"
          name="website"
          value={honeypot}
          onChange={(event) => setHoneypot(event.target.value)}
          tabIndex={-1}
          autoComplete="off"
          className="hidden"
          aria-hidden="true"
        />

        <p className="text-xs leading-5 text-cream/45">
          Free. No spam. Unsubscribe anytime. Your email stays private.
        </p>
      </form>

      <AnimatePresence>
        {status === "success" ? (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            role="status"
            aria-live="polite"
            className="mt-4 rounded-2xl border border-gold/25 bg-gold/10 p-4"
          >
            <div className="flex items-start gap-3">
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-gold"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-semibold text-cream">{message}</p>
                {downloadUrl ? (
                  <a
                    href={downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-gold underline decoration-gold/40 underline-offset-4 transition hover:text-gold-200"
                  >
                    Open your 7-Day Content Planner
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : null}
                {!stored ? (
                  <p className="mt-2 text-xs leading-5 text-cream/50">
                    Email saving is not connected on this site yet.{" "}
                    <a
                      href={whatsappUrl(
                        "Hi Tobi, I just downloaded the 7-Day Content Planner. I want to join the creator community and get weekly prompts."
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-gold underline decoration-gold/40 underline-offset-4 transition hover:text-gold-200"
                    >
                      Join the WhatsApp community
                    </a>{" "}
                    for weekly prompts.
                  </p>
                ) : null}
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {status === "error" ? (
        <p role="alert" className="mt-3 text-sm text-red-300">
          {message}
        </p>
      ) : null}
    </div>
  );
}
