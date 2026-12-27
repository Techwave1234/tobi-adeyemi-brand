"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { whatsappUrl } from "@/lib/content";

type ApiResponse = {
  ok?: boolean;
  error?: string;
};

const topics = [
  "Brand partnership",
  "Speaking or event",
  "1:1 coaching or consulting",
  "Course support",
  "Something else",
];

const fieldClass =
  "w-full rounded-2xl border border-ink/10 bg-cream-50 px-4 py-3 text-sm text-ink placeholder:text-ink/35 transition focus:border-gold focus:outline-none";

const labelClass =
  "mb-2 block text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-ink/55";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [fallbackLink, setFallbackLink] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const topic = String(formData.get("topic") ?? "General").trim();
    const body = String(formData.get("message") ?? "").trim();

    setStatus("loading");
    setMessage("");
    setFallbackLink(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          topic,
          message: body,
          website: honeypot,
        }),
      });
      const data = (await response.json()) as ApiResponse;

      if (!response.ok || !data.ok) {
        if (response.status === 503) {
          setFallbackLink(
            whatsappUrl(
              `Hi Tobi, I am ${name} (${email}). I want to talk about ${topic}.\n\n${body}`
            )
          );
        }
        throw new Error(data.error || "Something went wrong. Please try again.");
      }

      setStatus("success");
      setMessage("Message received. I usually reply within 2 business days.");
      setFallbackLink(null);
      form.reset();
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
    <div>
      <AnimatePresence>
        {status === "success" ? (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            role="status"
            aria-live="polite"
            className="mb-6 flex items-start gap-3 rounded-2xl border border-gold/30 bg-gold/10 p-4"
          >
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-gold-700"
              aria-hidden="true"
            />
            <p className="text-sm font-medium leading-6 text-ink">{message}</p>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className={labelClass}>
              Your name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder="Adaeze Nwosu"
              className={fieldClass}
            />
          </div>
          <div>
            <label htmlFor="contact-email" className={labelClass}>
              Email address
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@email.com"
              className={fieldClass}
            />
          </div>
        </div>

        <div>
          <label htmlFor="contact-topic" className={labelClass}>
            What can I help with?
          </label>
          <select
            id="contact-topic"
            name="topic"
            defaultValue={topics[0]}
            className={fieldClass}
          >
            {topics.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="contact-message" className={labelClass}>
            Your message
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={6}
            placeholder="Tell me a little about your brand, your audience and what you need."
            className={`${fieldClass} min-h-[160px] resize-y`}
          />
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

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={status === "loading"}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-ink px-7 text-sm font-semibold text-cream transition hover:bg-ink-700 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {status === "loading" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Sending...
              </>
            ) : (
              <>
                Send message
                <Send className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
          <p className="text-xs leading-5 text-ink/45">
            Prefer WhatsApp?{" "}
            <a
              href={whatsappUrl(
                "Hi Tobi, I would like to talk about working together."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-gold-700 underline decoration-gold/40 underline-offset-4 transition hover:text-ink"
            >
              Send your message there
            </a>
            .
          </p>
        </div>

        {status === "error" ? (
          <div
            role="alert"
            className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            <p className="font-medium leading-6">{message}</p>
            {fallbackLink ? (
              <a
                href={fallbackLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-xs font-semibold text-cream transition hover:bg-ink-700"
              >
                Send it on WhatsApp instead
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        ) : null}
      </form>
    </div>
  );
}
