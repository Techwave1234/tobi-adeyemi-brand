import type { Metadata } from "next";
import Image from "next/image";
import {
  BookOpen,
  Check,
  CheckCircle2,
  Layers,
  Sparkles,
  Star,
  TrendingUp,
} from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { EbookMockup } from "@/components/ebook-mockup";
import { LeadMagnetForm } from "@/components/lead-magnet-form";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { TestimonialCard } from "@/components/testimonial-card";
import {
  formatNaira,
  getCourseBuyLink,
  getFeaturedCourse,
  siteConfig,
  testimonials,
} from "@/lib/content";

export const metadata: Metadata = {
  title: {
    absolute: "Tobi Adeyemi — Turn Your Content Into Income",
  },
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
};

const steps = [
  {
    icon: BookOpen,
    title: "Learn the system",
    description:
      "Go through short, practical lessons built for how creators actually sell in Nigeria.",
  },
  {
    icon: Layers,
    title: "Package your offer",
    description:
      "Use the templates to shape what you know into a digital offer people want to buy.",
  },
  {
    icon: TrendingUp,
    title: "Sell with confidence",
    description:
      "Follow the scripts and content plan to start real conversations and close sales.",
  },
];

export default function HomePage() {
  const featured = getFeaturedCourse();
  const buyLink = getCourseBuyLink(featured);

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    url: siteConfig.url,
    jobTitle: siteConfig.role,
    description: siteConfig.description,
    email: `mailto:${siteConfig.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lagos",
      addressCountry: "NG",
    },
    sameAs: Object.values(siteConfig.socials),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-ink pb-16 pt-28 sm:pt-36 lg:pb-24">
        <div
          className="absolute inset-0 bg-grid opacity-40"
          aria-hidden="true"
        />
        <div
          className="absolute -right-32 top-0 h-[520px] w-[520px] rounded-full bg-gold/20 blur-[130px]"
          aria-hidden="true"
        />
        <div
          className="absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-gold/10 blur-[110px]"
          aria-hidden="true"
        />

        <div className="container-shell relative grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/10 px-4 py-2 text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-gold">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                For Nigerian creators ready to earn online
              </span>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="mt-6 text-balance text-[2.7rem] font-extrabold leading-[1.02] tracking-tightest text-cream sm:text-6xl lg:text-[4.2rem]">
                Your content gets attention.{" "}
                <span className="text-gradient-gold">
                  Let&apos;s turn it into income.
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-6 max-w-xl text-pretty text-base leading-7 text-cream/65 sm:text-lg">
                I help Nigerian creators, coaches and consultants package what
                they know into digital offers that sell — without chasing brand
                deals or dancing for algorithms.
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="/courses" size="lg">
                  Explore Courses
                </ButtonLink>
                <ButtonLink
                  href="/resources#community"
                  variant="outline"
                  size="lg"
                >
                  Join Free Community
                </ButtonLink>
              </div>
            </Reveal>

            <Reveal delay={0.32}>
              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
                <div className="flex -space-x-3">
                  {testimonials.slice(0, 3).map((testimonial) => (
                    <Image
                      key={testimonial.id}
                      src={testimonial.image}
                      alt=""
                      width={40}
                      height={40}
                      sizes="40px"
                      className="h-10 w-10 rounded-full border-2 border-ink object-cover object-top"
                    />
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1 text-gold">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star
                        key={index}
                        className="h-3.5 w-3.5 fill-gold text-gold"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="mt-1 text-xs text-cream/55">
                    Trusted by{" "}
                    <span className="font-semibold text-cream">12,500+</span>{" "}
                    students across Nigeria
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="relative">
            <div className="relative mx-auto max-w-[460px]">
              <div
                className="absolute -inset-4 rounded-[2.5rem] border border-gold/20"
                aria-hidden="true"
              />
              <div
                className="absolute -inset-10 rounded-full bg-gold/15 blur-3xl"
                aria-hidden="true"
              />

              <div className="relative aspect-[3/4] overflow-hidden rounded-[2.25rem] border border-white/10 bg-ink-800 shadow-card">
                <Image
                  src="/images/hero-a.jpg"
                  alt="Tobi Adeyemi, Nigerian content creator and creator economy coach"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 460px"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/5 to-transparent" />

                <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/10 bg-ink/80 p-4 backdrop-blur-xl">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-gold">
                        Creator Economy Coach
                      </p>
                      <p className="mt-1 font-display text-lg font-bold text-cream">
                        Tobi Adeyemi
                      </p>
                    </div>
                    <span className="rounded-full border border-gold/25 bg-gold/10 px-3 py-1 text-[0.62rem] font-semibold text-gold">
                      Lagos, NG
                    </span>
                  </div>
                </div>
              </div>

              <div className="absolute -right-2 top-8 hidden animate-float-slow rounded-2xl border border-white/10 bg-ink-800/95 p-4 shadow-card backdrop-blur-xl sm:block">
                <p className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-cream/45">
                  Student result
                </p>
                <p className="mt-1 font-display text-xl font-bold text-gold">
                  ₦312k
                </p>
                <p className="mt-0.5 text-xs text-cream/55">in 21 days</p>
              </div>

              <div className="absolute -left-2 bottom-32 hidden rounded-2xl border border-white/10 bg-ink-800/95 p-4 shadow-card backdrop-blur-xl sm:block">
                <div className="flex items-center gap-1 text-gold">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={index}
                      className="h-3 w-3 fill-gold text-gold"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="mt-1.5 text-xs text-cream/60">
                  4.9 from 1,200+ reviews
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Social proof */}
      <section className="border-y border-white/10 bg-ink-900/70">
        <div className="container-shell py-8">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {siteConfig.stats.map((stat) => (
              <Reveal key={stat.label} className="text-center md:text-left">
                <p className="font-display text-2xl font-bold text-cream sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-cream/45">{stat.label}</p>
              </Reveal>
            ))}
          </div>

          <div className="mt-8 flex flex-col items-center gap-4 border-t border-white/10 pt-6 sm:flex-row sm:justify-between">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-cream/35">
              Featured in
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
              {siteConfig.featuredIn.map((name) => (
                <span
                  key={name}
                  className="font-display text-sm font-semibold tracking-wide text-cream/50"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured course */}
      <section className="bg-cream py-20 sm:py-28">
        <div className="container-shell">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              tone="dark"
              eyebrow="Flagship course"
              title="The fastest way to start earning from what you know."
              description="A complete, Nigeria-first system for creators who are ready to stop posting for likes and start selling with purpose."
            />
            <ButtonLink href="/courses" variant="dark" className="w-fit">
              View all courses
            </ButtonLink>
          </div>

          <Reveal className="mt-12">
            <div className="overflow-hidden rounded-[2rem] bg-ink text-cream shadow-card">
              <div className="grid lg:grid-cols-[0.95fr_1.05fr]">
                <div className="relative min-h-[320px] lg:min-h-full">
                  <Image
                    src={featured.coverImage}
                    alt={featured.coverAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-ink" />
                  <span className="absolute left-5 top-5 rounded-full bg-gold px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-ink">
                    {featured.badge}
                  </span>
                  <div className="absolute bottom-5 left-5 rounded-2xl border border-white/10 bg-ink/85 px-4 py-3 backdrop-blur-xl">
                    <p className="text-[0.6rem] uppercase tracking-[0.18em] text-cream/45">
                      Lifetime access
                    </p>
                    <p className="mt-1 font-display text-xl font-bold text-gold">
                      {formatNaira(featured.price)}
                    </p>
                    {featured.compareAtPrice ? (
                      <p className="text-xs text-cream/40 line-through">
                        {formatNaira(featured.compareAtPrice)}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="p-7 sm:p-10 lg:p-12">
                  <div className="flex flex-wrap items-center gap-3 text-xs text-cream/50">
                    <span className="inline-flex items-center gap-1 text-gold">
                      <Star
                        className="h-3.5 w-3.5 fill-gold text-gold"
                        aria-hidden="true"
                      />
                      {featured.rating}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {featured.students.toLocaleString("en-NG")}+ students
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{featured.duration}</span>
                  </div>

                  <h3 className="mt-4 text-balance text-3xl font-bold tracking-tightest sm:text-4xl">
                    {featured.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-cream/65 sm:text-base">
                    {featured.tagline}
                  </p>

                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {featured.outcomes.slice(0, 4).map((outcome) => (
                      <li
                        key={outcome}
                        className="flex gap-2.5 text-sm leading-6 text-cream/75"
                      >
                        <Check
                          className="mt-1 h-4 w-4 shrink-0 text-gold"
                          aria-hidden="true"
                        />
                        {outcome}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
                    <ButtonLink href={buyLink} external size="lg">
                      Enroll Now — {formatNaira(featured.price)}
                    </ButtonLink>
                    <ButtonLink
                      href={`/courses/${featured.slug}`}
                      variant="ghost"
                      size="lg"
                    >
                      See the curriculum
                    </ButtonLink>
                  </div>
                  <p className="mt-4 text-xs text-cream/40">
                    Pay in full or ask about the 2-part plan. Instant access
                    after payment.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-ink py-20 sm:py-28">
        <div className="container-shell">
          <SectionHeading
            align="center"
            eyebrow="How it works"
            title="Three steps from attention to income."
            description="No complicated funnels. No big team. Just a clear path you can follow in your spare time."
          />

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.title} delay={index * 0.08}>
                  <div className="group relative h-full overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-7 transition duration-300 hover:border-gold/30 hover:bg-white/[0.05]">
                    <span
                      className="absolute right-6 top-5 font-display text-6xl font-extrabold text-white/[0.04]"
                      aria-hidden="true"
                    >
                      0{index + 1}
                    </span>
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-gold/25 bg-gold/10 text-gold">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <p className="mt-6 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-gold">
                      Step 0{index + 1}
                    </p>
                    <h3 className="mt-2 text-2xl font-bold tracking-tight text-cream">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-cream/60">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-y border-white/10 bg-ink-900 py-20 sm:py-28">
        <div className="container-shell">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Real results"
              title="They stopped waiting for brand deals."
              description="These are creators who turned their content into offers people actually pay for."
            />
            <ButtonLink href="/courses" variant="outline" className="w-fit">
              Start with a course
            </ButtonLink>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {testimonials.slice(0, 3).map((testimonial, index) => (
              <Reveal
                key={testimonial.id}
                delay={index * 0.08}
                className="h-full"
              >
                <TestimonialCard testimonial={testimonial} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Lead magnet */}
      <section className="bg-cream py-20 sm:py-28">
        <div className="container-shell">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2.25rem] bg-ink p-7 text-cream sm:p-10 lg:p-16">
              <div
                className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-gold/20 blur-[110px]"
                aria-hidden="true"
              />
              <div
                className="absolute inset-0 bg-grid opacity-25"
                aria-hidden="true"
              />

              <div className="relative grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
                <div className="group">
                  <EbookMockup />
                </div>

                <div>
                  <span className="eyebrow">
                    <span className="h-px w-6 bg-current" aria-hidden="true" />
                    Free lead magnet
                  </span>
                  <h2 className="mt-4 text-balance text-3xl font-bold tracking-tightest sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]">
                    Get the 7-Day Content Planner — free.
                  </h2>
                  <p className="mt-5 max-w-xl text-sm leading-7 text-cream/65 sm:text-base">
                    A simple one-week plan to help you post with purpose, start
                    real conversations and move closer to your first (or next)
                    sale. Enter your email and it opens right away.
                  </p>

                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {[
                      "Daily 30-minute action steps",
                      "A simple offer post framework",
                      "Your daily 20-minute checklist",
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex gap-2.5 text-sm leading-6 text-cream/70"
                      >
                        <CheckCircle2
                          className="mt-1 h-4 w-4 shrink-0 text-gold"
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <LeadMagnetForm />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-gold text-ink">
        <div
          className="absolute inset-0 bg-grid-dark opacity-60"
          aria-hidden="true"
        />
        <div className="container-shell relative py-16 sm:py-20">
          <Reveal className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.22em] text-ink/55">
                Your next move
              </p>
              <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-tightest sm:text-5xl">
                Ready to turn your audience into a real business?
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-ink/70 sm:text-base">
                Start with a course, download the free planner, or send me a
                message. I will meet you where you are.
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <ButtonLink href="/courses" variant="dark" size="lg">
                Explore Courses
              </ButtonLink>
              <ButtonLink href="/contact" variant="secondary" size="lg">
                Work With Me
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
