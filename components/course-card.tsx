import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { type Course, formatNaira } from "@/lib/content";
import { cn } from "@/lib/utils";

export function CourseCard({ course }: { course: Course }) {
  return (
    <article
      id={course.slug}
      className={cn(
        "group relative h-full scroll-mt-28 overflow-hidden rounded-[1.85rem] border bg-cream-50 shadow-[0_10px_40px_rgba(8,8,10,0.06)] transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_28px_70px_rgba(8,8,10,0.16)]",
        course.featured
          ? "border-gold/50 ring-1 ring-gold/20"
          : "border-ink/10"
      )}
    >
      <Link href={`/courses/${course.slug}`} className="flex h-full flex-col">
        <div className="relative aspect-[16/10] overflow-hidden bg-ink">
          <Image
            src={course.coverImage}
            alt={course.coverAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/5 to-transparent" />
          <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-gold/25 bg-ink/85 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-gold backdrop-blur">
              {course.badge}
            </span>
            {course.featured ? (
              <span className="rounded-full bg-gold px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-ink">
                Start here
              </span>
            ) : null}
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-ink/50">
            <span>{course.level}</span>
            <span aria-hidden="true">·</span>
            <span>{course.lessonCount} lessons</span>
            <span aria-hidden="true">·</span>
            <span>{course.duration}</span>
          </div>

          <h3 className="mt-3 text-2xl font-bold tracking-tight text-ink">
            {course.title}
          </h3>

          <div className="mt-4 rounded-2xl border border-ink/10 bg-white/65 p-3.5">
            <p className="text-[0.58rem] font-bold uppercase tracking-[0.18em] text-gold-700">
              Who it&apos;s for
            </p>
            <p className="mt-1.5 text-sm leading-6 text-ink/70">
              {course.audience}
            </p>
          </div>

          <div className="mt-2.5 rounded-2xl border border-gold/25 bg-gold/[0.08] p-3.5">
            <p className="text-[0.58rem] font-bold uppercase tracking-[0.18em] text-gold-700">
              Main outcome
            </p>
            <p className="mt-1.5 text-sm leading-6 text-ink/80">
              {course.primaryOutcome}
            </p>
          </div>

          <div className="mt-auto pt-5">
            <div className="flex items-end justify-between gap-4 border-t border-ink/10 pt-4">
              <div>
                <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-ink/40">
                  One-time payment
                </span>
                <span className="mt-1 block font-display text-2xl font-bold text-ink">
                  {formatNaira(course.price)}
                </span>
                {course.compareAtPrice ? (
                  <span className="text-xs text-ink/40 line-through">
                    {formatNaira(course.compareAtPrice)}
                  </span>
                ) : null}
              </div>
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink text-gold transition duration-300 group-hover:bg-gold group-hover:text-ink">
                <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
              </span>
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}
