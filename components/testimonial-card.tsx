import Image from "next/image";
import { Quote } from "lucide-react";
import { type Testimonial } from "@/lib/content";
import { cn } from "@/lib/utils";

export function TestimonialCard({
  testimonial,
  tone = "dark",
}: {
  testimonial: Testimonial;
  tone?: "dark" | "light";
}) {
  const light = tone === "light";

  return (
    <figure
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border p-5 transition duration-500 hover:-translate-y-1.5 sm:p-6",
        light
          ? "border-ink/10 bg-cream-50 hover:border-gold/50 hover:bg-white hover:shadow-[0_24px_60px_rgba(8,8,10,0.10)]"
          : "border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] hover:border-gold/35 hover:shadow-[0_24px_70px_rgba(0,0,0,0.28)]"
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <Image
            src={testimonial.image}
            alt={testimonial.name}
            width={52}
            height={52}
            sizes="52px"
            className="h-[52px] w-[52px] shrink-0 rounded-full object-cover object-top ring-2 ring-gold/25 transition duration-500 group-hover:ring-gold/60"
          />
          <div className="min-w-0">
            <p
              className={cn(
                "truncate text-sm font-semibold",
                light ? "text-ink" : "text-cream"
              )}
            >
              {testimonial.name}
            </p>
            <p
              className={cn(
                "mt-0.5 truncate text-xs",
                light ? "text-ink/45" : "text-cream/45"
              )}
            >
              {testimonial.role} · {testimonial.location}
            </p>
          </div>
        </div>
        <Quote
          className={cn(
            "h-6 w-6 shrink-0 transition duration-500 group-hover:scale-110",
            light ? "text-gold-700/30" : "text-gold/35"
          )}
          aria-hidden="true"
        />
      </div>

      {testimonial.result ? (
        <div className="mt-5">
          <p
            className={cn(
              "text-[0.58rem] font-bold uppercase tracking-[0.2em]",
              light ? "text-ink/40" : "text-cream/40"
            )}
          >
            The result
          </p>
          <p
            className={cn(
              "mt-1 font-display text-[1.55rem] font-extrabold leading-tight tracking-tight",
              light ? "text-gold-700" : "text-gold"
            )}
          >
            {testimonial.result}
          </p>
          {testimonial.offer ? (
            <span
              className={cn(
                "mt-2 inline-flex w-fit rounded-full border px-2.5 py-1 text-[0.62rem] font-semibold",
                light
                  ? "border-gold-700/20 bg-gold/[0.08] text-gold-700"
                  : "border-gold/20 bg-gold/10 text-gold"
              )}
            >
              Sold: {testimonial.offer}
            </span>
          ) : null}
        </div>
      ) : null}

      <blockquote
        className={cn(
          "mt-4 flex-1 text-[0.92rem] leading-7",
          light ? "text-ink/75" : "text-cream/75"
        )}
      >
        “{testimonial.quote}”
      </blockquote>
    </figure>
  );
}
