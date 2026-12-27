import Image from "next/image";
import { Quote, Star } from "lucide-react";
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
        "group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border p-6 transition duration-500 hover:-translate-y-1.5 sm:p-7",
        light
          ? "border-ink/10 bg-cream-50 hover:border-gold/50 hover:bg-white hover:shadow-[0_24px_60px_rgba(8,8,10,0.10)]"
          : "border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] hover:border-gold/35 hover:shadow-[0_24px_70px_rgba(0,0,0,0.28)]"
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
          {Array.from({ length: 5 }).map((_, index) => (
            <Star
              key={index}
              className="h-3.5 w-3.5 fill-gold text-gold"
              aria-hidden="true"
            />
          ))}
        </div>
        <Quote
          className={cn(
            "h-7 w-7 transition duration-500 group-hover:scale-110",
            light ? "text-gold-700/30" : "text-gold/35"
          )}
          aria-hidden="true"
        />
      </div>

      {testimonial.result ? (
        <div className="mt-5">
          <p
            className={cn(
              "text-[0.6rem] font-bold uppercase tracking-[0.2em]",
              light ? "text-ink/40" : "text-cream/40"
            )}
          >
            The result
          </p>
          <p
            className={cn(
              "mt-1 font-display text-[1.65rem] font-extrabold leading-tight tracking-tight",
              light ? "text-gold-700" : "text-gold"
            )}
          >
            {testimonial.result}
          </p>
        </div>
      ) : null}

      <blockquote
        className={cn(
          "mt-4 flex-1 text-[0.95rem] leading-7",
          light ? "text-ink/75" : "text-cream/75"
        )}
      >
        “{testimonial.quote}”
      </blockquote>

      <figcaption
        className={cn(
          "mt-6 flex items-center gap-3 border-t pt-5",
          light ? "border-ink/10" : "border-white/10"
        )}
      >
        <Image
          src={testimonial.image}
          alt={testimonial.name}
          width={48}
          height={48}
          sizes="48px"
          className="h-12 w-12 rounded-full object-cover object-top ring-2 ring-gold/25 transition duration-500 group-hover:ring-gold/60"
        />
        <div>
          <p
            className={cn(
              "text-sm font-semibold",
              light ? "text-ink" : "text-cream"
            )}
          >
            {testimonial.name}
          </p>
          <p
            className={cn(
              "mt-0.5 text-xs",
              light ? "text-ink/45" : "text-cream/45"
            )}
          >
            {testimonial.role} · {testimonial.location}
          </p>
        </div>
      </figcaption>
    </figure>
  );
}
