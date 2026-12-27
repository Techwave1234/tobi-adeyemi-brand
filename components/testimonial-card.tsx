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
        "group flex h-full flex-col rounded-[1.75rem] border p-6 transition duration-300 hover:-translate-y-1 sm:p-7",
        light
          ? "border-ink/10 bg-cream-50 hover:border-gold/50 hover:bg-white"
          : "border-white/10 bg-white/[0.035] hover:border-gold/30 hover:bg-white/[0.055]"
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <Quote
          className={cn("h-7 w-7", light ? "text-gold-700/35" : "text-gold/35")}
          aria-hidden="true"
        />
        <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
          {Array.from({ length: 5 }).map((_, index) => (
            <Star
              key={index}
              className="h-3.5 w-3.5 fill-gold text-gold"
              aria-hidden="true"
            />
          ))}
        </div>
      </div>

      <blockquote
        className={cn(
          "mt-5 flex-1 text-[0.95rem] leading-7",
          light ? "text-ink/75" : "text-cream/80"
        )}
      >
        “{testimonial.quote}”
      </blockquote>

      {testimonial.result ? (
        <span
          className={cn(
            "mt-5 inline-flex w-fit rounded-full border px-3 py-1 text-xs font-semibold",
            light
              ? "border-gold-700/20 bg-gold/10 text-gold-700"
              : "border-gold/20 bg-gold/10 text-gold"
          )}
        >
          {testimonial.result}
        </span>
      ) : null}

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
          className="h-12 w-12 rounded-full object-cover object-top ring-2 ring-gold/20"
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
