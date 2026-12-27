import type { Metadata } from "next";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { CourseCard } from "@/components/course-card";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { courses, siteConfig, whatsappUrl } from "@/lib/content";

export const metadata: Metadata = {
  title: "Courses for Nigerian Creators",
  description:
    "Explore practical digital courses by Tobi Adeyemi: The Content-to-Cash System, Reels That Convert and The Digital Product Blueprint. Learn to sell your offer on WhatsApp, Instagram and simple payment links.",
  alternates: {
    canonical: "/courses",
  },
  openGraph: {
    title: "Courses for Nigerian Creators | Tobi Adeyemi",
    description:
      "Three focused, self-paced courses that help Nigerian creators turn attention into naira.",
    url: `${siteConfig.url}/courses`,
  },
};

export default function CoursesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink pb-12 pt-28 sm:pb-16 sm:pt-36">
        <div
          className="absolute inset-0 bg-grid opacity-40"
          aria-hidden="true"
        />
        <div
          className="absolute -right-24 top-10 h-[420px] w-[420px] rounded-full bg-gold/20 blur-[120px]"
          aria-hidden="true"
        />

        <div className="container-shell relative">
          <Reveal>
            <span className="eyebrow">
              <span className="h-px w-6 bg-current" aria-hidden="true" />
              Courses
            </span>
            <h1 className="mt-4 max-w-4xl text-balance text-4xl font-extrabold leading-[1.03] tracking-tightest text-cream sm:text-6xl">
              Learn the system. Package the offer.{" "}
              <span className="text-gradient-gold">Get paid.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-cream/65 sm:text-lg">
              Three focused programmes for Nigerian creators. No 40-hour
              lectures. No theory you cannot use on Monday. Just the offer, the
              content and the sales scripts you need for your next step.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="#courses-list" size="lg">
                Browse the courses
              </ButtonLink>
              <ButtonLink
                href={whatsappUrl(
                  "Hi Tobi, I am not sure which course is right for me. Can you help me choose?"
                )}
                external
                variant="outline"
                size="lg"
              >
                Ask which course fits
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/10 pt-5 text-xs text-cream/45">
              <span className="inline-flex items-center gap-2">
                <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                Lifetime access
              </span>
              <span>Templates and scripts included</span>
              <span>Learn on your phone or laptop</span>
              <span>Prices in Naira</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Course grid */}
      <section id="courses-list" className="bg-cream py-16 sm:py-24">
        <div className="container-shell">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              tone="dark"
              eyebrow="Start here"
              title="One of these is your next step."
              description="The flagship helps you sell your first offer. Reels That Convert sharpens your short videos. The Digital Product Blueprint helps you launch a product that keeps selling."
            />
            <div className="flex w-fit items-center gap-2 rounded-full border border-ink/10 bg-white/60 px-4 py-2 text-xs font-medium text-ink/60">
              <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true" />
              Prices in Naira
            </div>
          </div>

          <div className="mt-8 grid gap-3 md:grid-cols-3">
            {courses.map((course, index) => (
              <a
                key={course.slug}
                href={`#${course.slug}`}
                className="group rounded-2xl border border-ink/10 bg-cream-50 p-4 transition duration-300 hover:-translate-y-0.5 hover:border-gold/60 hover:bg-white hover:shadow-[0_14px_36px_rgba(8,8,10,0.08)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[0.6rem] font-bold uppercase tracking-[0.18em] text-gold-700">
                    Path 0{index + 1}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-ink/35 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-700"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2 font-display text-base font-bold leading-snug text-ink">
                  {course.title}
                </p>
                <p className="mt-1 text-xs leading-5 text-ink/55">
                  {course.audience}
                </p>
              </a>
            ))}
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {courses.map((course, index) => (
              <Reveal key={course.slug} delay={index * 0.08} className="h-full">
                <CourseCard course={course} />
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.15}>
            <div className="mt-8 flex flex-col gap-4 rounded-[1.75rem] border border-ink/10 bg-cream-50 p-5 text-sm leading-6 text-ink/60 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <p>
                Every course comes with lifetime access, templates and free
                updates. You can pay in full or split it into 2 payments — just
                ask on WhatsApp before you buy.
              </p>
              <a
                href={whatsappUrl(
                  "Hi Tobi, I would like to ask about a payment plan for your course."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 font-semibold text-gold-700 underline decoration-gold/40 underline-offset-4 transition hover:text-ink"
              >
                Ask about a payment plan
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Help choosing */}
      <section className="bg-ink py-16 sm:py-20">
        <div className="container-shell">
          <Reveal>
            <div className="grid gap-6 rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <span className="eyebrow">
                  <span className="h-px w-6 bg-current" aria-hidden="true" />
                  Need help choosing?
                </span>
                <h2 className="mt-4 max-w-3xl text-balance text-3xl font-bold tracking-tightest text-cream sm:text-4xl">
                  Tell me what you sell and where you are stuck. I will tell you
                  which course fits — or if you should not buy yet.
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-cream/60 sm:text-base">
                  One WhatsApp message is enough. I read and answer them myself,
                  usually within a few hours. No pressure.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <ButtonLink
                  href={whatsappUrl(
                    "Hi Tobi, I am not sure which course is right for me. Can you help me choose?"
                  )}
                  external
                  size="lg"
                >
                  Ask on WhatsApp
                </ButtonLink>
                <ButtonLink href="/contact" variant="outline" size="lg">
                  Send a message
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
