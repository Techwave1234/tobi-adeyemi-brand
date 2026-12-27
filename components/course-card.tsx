import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { type Course, formatNaira } from "@/lib/content";

export function CourseCard({ course }: { course: Course }) {
  return (
    <article className="group h-full overflow-hidden rounded-[1.75rem] border border-ink/10 bg-cream-50 shadow-[0_10px_40px_rgba(8,8,10,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_25px_60px_rgba(8,8,10,0.14)]">
      <Link href={`/courses/${course.slug}`} className="flex h-full flex-col">
        <div className="relative aspect-[16/10] overflow-hidden bg-ink">
          <Image
            src={course.coverImage}
            alt={course.coverAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
          <span className="absolute left-4 top-4 rounded-full border border-gold/25 bg-ink/85 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-gold backdrop-blur">
            {course.badge}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-ink/50">
            <span>{course.level}</span>
            <span aria-hidden="true">·</span>
            <span>{course.lessonCount} lessons</span>
          </div>

          <h3 className="mt-3 text-2xl font-bold tracking-tight text-ink">
            {course.title}
          </h3>
          <p className="mt-3 text-sm leading-6 text-ink/65">{course.tagline}</p>

          <div className="mt-6 flex items-end justify-between gap-4 border-t border-ink/10 pt-5">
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
      </Link>
    </article>
  );
}
