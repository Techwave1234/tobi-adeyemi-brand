import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, CheckCircle2, PlayCircle, Star } from "lucide-react";
import { Accordion } from "@/components/accordion";
import { ButtonLink } from "@/components/button-link";
import { CourseCard } from "@/components/course-card";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { StickyBuyBar } from "@/components/sticky-buy-bar";
import { TestimonialCard } from "@/components/testimonial-card";
import {
  courses,
  formatNaira,
  getCourse,
  getCourseBuyLink,
  getCourseQuestionLink,
  getOtherCourses,
  getSplitPayment,
  getTestimonials,
  siteConfig,
} from "@/lib/content";
import { cn } from "@/lib/utils";

type CoursePageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({
  params,
}: CoursePageProps): Promise<Metadata> {
  const course = getCourse(params.slug);

  if (!course) {
    return { title: "Course not found" };
  }

  return {
    title: course.title,
    description: course.seoDescription,
    alternates: {
      canonical: `/courses/${course.slug}`,
    },
    openGraph: {
      title: `${course.title} | ${siteConfig.name}`,
      description: course.seoDescription,
      url: `${siteConfig.url}/courses/${course.slug}`,
      type: "article",
      images: [
        {
          url: course.coverImage,
          width: 1200,
          height: 630,
          alt: course.coverAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: course.title,
      description: course.seoDescription,
      images: [course.coverImage],
    },
  };
}

export default function CourseDetailPage({ params }: CoursePageProps) {
  const course = getCourse(params.slug);

  if (!course) {
    notFound();
  }

  const buyLink = getCourseBuyLink(course);
  const questionLink = getCourseQuestionLink(course);
  const courseTestimonials = getTestimonials(course.testimonialIds);
  const otherCourses = getOtherCourses(course.slug).slice(0, 2);
  const splitPayment = getSplitPayment(course.price);

  const curriculumItems = course.curriculum.map((module, index) => ({
    id: `module-${index + 1}`,
    title: `${index + 1}. ${module.title}`,
    meta: `${module.duration} · ${module.lessons.length} lessons`,
    content: (
      <div>
        <p className="mb-4 text-sm leading-6 text-ink/65">{module.summary}</p>
        <ul className="space-y-2.5">
          {module.lessons.map((lesson) => (
            <li
              key={lesson}
              className="flex gap-2.5 text-sm leading-6 text-ink/75"
            >
              <PlayCircle
                className="mt-0.5 h-4 w-4 shrink-0 text-gold-700"
                aria-hidden="true"
              />
              {lesson}
            </li>
          ))}
        </ul>
      </div>
    ),
  }));

  const faqItems = course.faq.map((item) => ({
    title: item.question,
    content: <p className="text-sm leading-7 text-ink/65">{item.answer}</p>,
  }));

  const courseJsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.seoDescription,
    provider: {
      "@type": "Organization",
      name: siteConfig.name,
      sameAs: siteConfig.url,
    },
    offers: {
      "@type": "Offer",
      price: course.price,
      priceCurrency: "NGN",
      availability: "https://schema.org/InStock",
      url: `${siteConfig.url}/courses/${course.slug}`,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: course.rating,
      reviewCount: Math.max(1, Math.round(course.students / 3)),
    },
  };

  return (
    <div className="pb-20 md:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd) }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-ink pb-16 pt-28 sm:pt-36 lg:pb-24">
        <div
          className="absolute inset-0 bg-grid opacity-35"
          aria-hidden="true"
        />
        <div
          className="absolute -right-24 top-10 h-[420px] w-[420px] rounded-full bg-gold/20 blur-[120px]"
          aria-hidden="true"
        />

        <div className="container-shell relative">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-cream/45"
          >
            <Link href="/" className="transition hover:text-gold">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/courses" className="transition hover:text-gold">
              Courses
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-cream/70">{course.title}</span>
          </nav>

          <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <Reveal>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-gold px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-ink">
                    {course.badge}
                  </span>
                  <span className="rounded-full border border-white/15 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-cream/60">
                    {course.level}
                  </span>
                </div>

                <h1 className="mt-5 text-balance text-4xl font-extrabold leading-[1.03] tracking-tightest text-cream sm:text-5xl lg:text-[3.6rem]">
                  {course.title}
                </h1>
                <p className="mt-5 max-w-xl text-base leading-7 text-cream/65 sm:text-lg">
                  {course.tagline}
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-4">
                    <p className="text-[0.6rem] font-bold uppercase tracking-[0.18em] text-gold">
                      Who it&apos;s for
                    </p>
                    <p className="mt-2 text-sm leading-6 text-cream/75">
                      {course.audience}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-gold/20 bg-gold/[0.06] p-4">
                    <p className="text-[0.6rem] font-bold uppercase tracking-[0.18em] text-gold">
                      What you leave with
                    </p>
                    <p className="mt-2 text-sm leading-6 text-cream/75">
                      {course.primaryOutcome}
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-cream/55">
                  <span className="inline-flex items-center gap-1.5 text-gold">
                    <Star
                      className="h-4 w-4 fill-gold text-gold"
                      aria-hidden="true"
                    />
                    {course.rating}
                  </span>
                  <span>{course.students.toLocaleString("en-NG")}+ students</span>
                  <span>{course.lessonCount} lessons</span>
                  <span>{course.duration}</span>
                </div>

                <div className="mt-8">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-[0.65rem] font-bold uppercase tracking-[0.18em] text-gold">
                      Enrolment open
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[0.65rem] font-semibold text-cream/50">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-gold"
                        aria-hidden="true"
                      />
                      Instant access
                    </span>
                  </div>
                  <div className="mt-2 flex flex-wrap items-end gap-3">
                    <span className="font-display text-4xl font-bold text-cream sm:text-5xl">
                      {formatNaira(course.price)}
                    </span>
                    {course.compareAtPrice ? (
                      <>
                        <span className="pb-1.5 text-sm text-cream/40 line-through">
                          {formatNaira(course.compareAtPrice)}
                        </span>
                        <span className="mb-1.5 rounded-full bg-gold/15 px-2.5 py-1 text-[0.62rem] font-semibold text-gold">
                          Save {formatNaira(course.compareAtPrice - course.price)}
                        </span>
                      </>
                    ) : null}
                  </div>
                  <p className="mt-2 text-xs leading-5 text-cream/50">
                    or 2 payments of{" "}
                    <span className="font-semibold text-gold">
                      {formatNaira(splitPayment)}
                    </span>
                    . Ask on WhatsApp to set it up.
                  </p>
                </div>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <ButtonLink href={buyLink} external size="lg">
                    Enrol Now — {formatNaira(course.price)}
                  </ButtonLink>
                  <ButtonLink
                    href={questionLink}
                    external
                    variant="outline"
                    size="lg"
                  >
                    Ask a question on WhatsApp
                  </ButtonLink>
                </div>

                <p className="mt-4 text-xs leading-5 text-cream/40">
                  Secure Paystack checkout or bank transfer. Access is sent
                  immediately after payment.
                </p>

                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-cream/45">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2
                      className="h-3.5 w-3.5 text-gold"
                      aria-hidden="true"
                    />
                    Instant access
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2
                      className="h-3.5 w-3.5 text-gold"
                      aria-hidden="true"
                    />
                    Lifetime updates
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2
                      className="h-3.5 w-3.5 text-gold"
                      aria-hidden="true"
                    />
                    Learn on your phone
                  </span>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.15}>
              <div className="relative mx-auto max-w-[500px]">
                <div
                  className="absolute -inset-4 rounded-[2.25rem] border border-gold/20"
                  aria-hidden="true"
                />
                <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-white/10 shadow-card">
                  <Image
                    src={course.coverImage}
                    alt={course.coverAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 90vw, 500px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  {course.includes.slice(0, 4).map((item) => (
                    <div
                      key={item}
                      className="rounded-2xl border border-white/10 bg-white/[0.035] p-4 text-xs leading-5 text-cream/65"
                    >
                      <Check
                        className="mb-2 h-4 w-4 text-gold"
                        aria-hidden="true"
                      />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* What you'll learn */}
      <section className="bg-cream py-20 sm:py-24">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <span className="eyebrow-dark">
              <span className="h-px w-6 bg-current" aria-hidden="true" />
              Outcomes, not theory
            </span>
            <h2 className="mt-4 text-balance text-3xl font-bold tracking-tightest text-ink sm:text-4xl">
              What you walk away with.
            </h2>
            <p className="mt-5 text-base leading-7 text-ink/65">
              Each module ends with an action you can take the same day — not
              notes you will never open again. Here is what changes after you
              go through the course:
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {course.outcomes.map((outcome, index) => (
              <Reveal key={outcome} delay={index * 0.04}>
                <div className="flex h-full gap-3 rounded-2xl border border-ink/10 bg-cream-50 p-5">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold-700">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <p className="text-sm leading-6 text-ink/75">{outcome}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum */}
      <section className="bg-cream-200 py-20 sm:py-24">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <span className="eyebrow-dark">
              <span className="h-px w-6 bg-current" aria-hidden="true" />
              Curriculum
            </span>
            <h2 className="mt-4 text-balance text-3xl font-bold tracking-tightest text-ink sm:text-4xl">
              Inside the course.
            </h2>
            <p className="mt-5 text-base leading-7 text-ink/65">
              {course.lessonCount} short lessons across {course.curriculum.length}{" "}
              modules. Total runtime: {course.duration}. Watch in order or jump
              to what you need.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/50 px-4 py-2 text-xs font-medium text-ink/60">
              <PlayCircle className="h-4 w-4 text-gold-700" aria-hidden="true" />
              {course.format}
            </div>
          </div>

          <Accordion
            tone="light"
            defaultOpen={0}
            items={curriculumItems}
          />
        </div>
      </section>

      {/* Who this is for */}
      <section className="bg-ink py-20 sm:py-24">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            eyebrow="Who this is for"
            title="This course is for you if..."
            description="You do not need a big audience. You need a clear offer and the willingness to show up."
          />

          <div className="grid gap-4 sm:grid-cols-2">
            {course.whoFor.map((item, index) => (
              <Reveal key={item} delay={index * 0.06}>
                <div className="flex h-full gap-3 rounded-2xl border border-white/10 bg-white/[0.035] p-5">
                  <span className="font-display text-sm font-bold text-gold">
                    0{index + 1}
                  </span>
                  <p className="text-sm leading-6 text-cream/70">{item}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-cream py-20 sm:py-24">
        <div className="container-shell">
          <SectionHeading
            tone="dark"
            align="center"
            eyebrow="Student stories"
            title="Results from this course."
            description="Real feedback from creators who used this system and did the work."
          />

          <div
            className={cn(
              "mx-auto mt-12 grid max-w-4xl gap-5 md:grid-cols-2",
              courseTestimonials.length >= 3 && "lg:max-w-none lg:grid-cols-3"
            )}
          >
            {courseTestimonials.map((testimonial, index) => (
              <Reveal
                key={testimonial.id}
                delay={index * 0.08}
                className="h-full"
              >
                <TestimonialCard testimonial={testimonial} tone="light" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-cream-200 py-20 sm:py-24">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <span className="eyebrow-dark">
              <span className="h-px w-6 bg-current" aria-hidden="true" />
              FAQ
            </span>
            <h2 className="mt-4 text-balance text-3xl font-bold tracking-tightest text-ink sm:text-4xl">
              Questions before you buy.
            </h2>
            <p className="mt-5 text-base leading-7 text-ink/65">
              Still not sure?{" "}
              <a
                href={questionLink}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-gold-700 underline decoration-gold/40 underline-offset-4 transition hover:text-ink"
              >
                Send me a message on WhatsApp
              </a>
              .
            </p>
          </div>

          <Accordion tone="light" defaultOpen={-1} items={faqItems} />
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-ink py-20 sm:py-24">
        <div className="container-shell">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2.25rem] border border-gold/20 bg-gradient-to-br from-ink-800 to-ink p-8 text-center sm:p-12">
              <div
                className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-gold/20 blur-[100px]"
                aria-hidden="true"
              />
              <div className="relative">
                <span className="eyebrow justify-center">
                  <span className="h-px w-6 bg-current" aria-hidden="true" />
                  Ready when you are
                </span>
                <h2 className="mx-auto mt-4 max-w-3xl text-balance text-3xl font-bold tracking-tightest text-cream sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]">
                  Start building your income with {course.title}.
                </h2>
                <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-cream/60 sm:text-base">
                  Join {course.students.toLocaleString("en-NG")}+ students who
                  are learning to sell what they know. Pay in full or split it
                  into 2 payments of {formatNaira(splitPayment)}. Instant access
                  after payment.
                </p>
                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                  <ButtonLink href={buyLink} external size="lg">
                    Enroll Now — {formatNaira(course.price)}
                  </ButtonLink>
                  <ButtonLink
                    href={questionLink}
                    external
                    variant="outline"
                    size="lg"
                  >
                    Ask a question
                  </ButtonLink>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* More courses */}
      {otherCourses.length > 0 ? (
        <section className="bg-cream py-20 sm:py-24">
          <div className="container-shell">
            <SectionHeading
              tone="dark"
              eyebrow="Keep learning"
              title="Other courses you may like."
            />

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {otherCourses.map((otherCourse, index) => (
                <Reveal
                  key={otherCourse.slug}
                  delay={index * 0.08}
                  className="h-full"
                >
                  <CourseCard course={otherCourse} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <StickyBuyBar
        title={course.title}
        price={formatNaira(course.price)}
        buyHref={buyLink}
      />
    </div>
  );
}
