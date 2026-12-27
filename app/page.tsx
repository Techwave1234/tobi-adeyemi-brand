import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Star,
  Wallet,
  Zap,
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
  getSplitPayment,
  siteConfig,
  testimonials,
  whatsappUrl,
} from "@/lib/content";

export const metadata: Metadata = {
  title: {
    absolute: "Tobi Adeyemi — Stop Posting for Likes. Start Selling for Naira.",
  },
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
};

const steps = [
  {
    icon: MessageCircle,
    title: "Mine your DMs for your first offer",
    description:
      "Look at the questions people already ask you on WhatsApp, Instagram and in group chats. That repeated question is your first offer — not a course you need to invent from scratch.",
  },
  {
    icon: Wallet,
    title: "Package it so people can pay you",
    description:
      "Turn that answer into a simple guide, mini-course or coaching plan. Price it in naira, set up a Paystack or Selar link, and make it easy for busy people to say yes.",
  },
  {
    icon: Zap,
    title: "Sell on WhatsApp and in your content",
    description:
      "Post proof, start real conversations, send payment details and follow up politely. You do not need 50k followers. You need a clear offer and a few people who trust you.",
  },
];

function StepVisual({ index }: { index: number }) {
  if (index === 0) {
    return (
      <div className="relative h-32 overflow-hidden rounded-2xl border border-white/10 bg-ink-900 p-4">
        <div className="flex items-start gap-2.5">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-gold/25 bg-gold/15 text-[0.58rem] font-bold text-gold">
            AO
          </span>
          <div className="rounded-2xl rounded-tl-sm bg-white/[0.06] px-3 py-2 text-xs leading-5 text-cream/75">
            Abeg, how do you price a makeup masterclass?
            <span className="ml-1.5 text-[0.6rem] text-gold">9:12</span>
          </div>
        </div>
        <div className="ml-9 mt-3 inline-flex items-center gap-1.5 rounded-full border border-gold/25 bg-gold/10 px-2.5 py-1 text-[0.6rem] font-semibold text-gold">
          <Sparkles className="h-3 w-3" aria-hidden="true" />
          Your first offer is hiding here
        </div>
      </div>
    );
  }

  if (index === 1) {
    return (
      <div className="relative h-32 overflow-hidden rounded-2xl border border-white/10 bg-ink-900 p-4">
        <div className="flex items-center justify-between gap-3 rounded-xl border border-gold/20 bg-gold/[0.07] px-3.5 py-3">
          <div>
            <p className="text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-cream/40">
              Your offer
            </p>
            <p className="mt-1 text-xs font-semibold text-cream">
              6-Week Home Training Plan
            </p>
          </div>
          <p className="shrink-0 font-display text-lg font-bold text-gold">
            ₦20,000
          </p>
        </div>
        <div className="mt-3 flex items-center gap-2 text-[0.62rem] text-cream/50">
          <span className="h-1.5 w-1.5 rounded-full bg-whatsapp" aria-hidden="true" />
          Pay on Selar, Paystack or bank transfer
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-32 overflow-hidden rounded-2xl border border-white/10 bg-ink-900 p-4">
      <div className="ml-auto w-fit max-w-[90%] rounded-2xl rounded-tr-sm border border-whatsapp/20 bg-whatsapp/15 px-3 py-2 text-xs leading-5 text-cream/80">
        I have sent the transfer. Thank you!
      </div>
      <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-gold/20 bg-gold/[0.08] px-3.5 py-2.5">
        <span className="text-[0.6rem] font-bold uppercase tracking-[0.16em] text-gold">
          New sale
        </span>
        <span className="font-display text-base font-bold text-gold">
          +₦45,000
        </span>
      </div>
    </div>
  );
}

export default function HomePage() {
  const featured = getFeaturedCourse();
  const buyLink = getCourseBuyLink(featured);
  const splitPayment = getSplitPayment(featured.price);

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
      <section className="relative overflow-hidden bg-ink pb-12 pt-28 sm:pt-32 lg:pb-16">
        <div
          className="absolute inset-0 bg-noise"
          aria-hidden="true"
        />
        <div
          className="absolute -right-32 top-0 h-[560px] w-[560px] rounded-full bg-gold/20 blur-[130px]"
          aria-hidden="true"
        />
        <div
          className="absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-gold/10 blur-[110px]"
          aria-hidden="true"
        />

        <div className="container-shell relative grid items-start gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12">
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/10 px-4 py-2 text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-gold">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                For Nigerian creators, coaches &amp; consultants
              </span>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="mt-6 text-balance text-[2.8rem] font-extrabold leading-[0.98] tracking-tightest text-cream sm:text-6xl lg:text-[4.3rem]">
                Stop posting for likes.{" "}
                <span className="block text-gradient-gold">
                  Start selling for naira.
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-6 max-w-xl text-pretty text-base leading-7 text-cream/70 sm:text-lg">
                You are not lazy. You are just tired of feeding the algorithm
                while your bank account stays quiet. I help Nigerian creators
                package what they already know into a simple offer people pay
                for on WhatsApp — even with a 9-to-5 and two free evenings a
                week.
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="/courses" size="lg">
                  Show me the system
                </ButtonLink>
                <ButtonLink
                  href="/resources#planner"
                  variant="outline"
                  size="lg"
                >
                  Get the free 7-day plan
                </ButtonLink>
              </div>
            </Reveal>

            <Reveal delay={0.32}>
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-4">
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
                  <p className="mt-1 text-xs leading-5 text-cream/60">
                    Trusted by{" "}
                    <span className="font-semibold text-cream">
                      12,500+ Nigerian creators
                    </span>{" "}
                    <span className="text-gold">•</span>{" "}
                    <span className="font-semibold text-cream">
                      4.9 average rating
                    </span>
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="relative">
            <div className="relative mx-auto max-w-[460px]">
              <div
                className="absolute -inset-3 rounded-[2.55rem] border border-gold/20"
                aria-hidden="true"
              />
              <div
                className="absolute -inset-12 rounded-full bg-gold/15 blur-3xl"
                aria-hidden="true"
              />

              <div className="relative aspect-[4/5] overflow-hidden rounded-[2.3rem] border border-white/10 bg-ink-800 shadow-card sm:aspect-[3/4]">
                <Image
                  src="/images/hero-tobi.jpg"
                  alt="Tobi Adeyemi, Nigerian creator economy coach"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 460px"
                  className="object-cover object-[center_22%] transition duration-700 hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent" />

                <div className="absolute right-5 top-5 rounded-full border border-gold/25 bg-ink/70 px-3 py-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-gold backdrop-blur-xl">
                  Lagos, NG
                </div>

                <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/10 bg-ink/85 p-4 backdrop-blur-xl sm:inset-x-5 sm:bottom-5 sm:p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-gold">
                        Creator Economy Coach
                      </p>
                      <p className="mt-1 font-display text-xl font-bold text-cream">
                        Tobi Adeyemi
                      </p>
                    </div>
                    <span className="rounded-full border border-gold/25 bg-gold/10 px-3 py-1 text-[0.62rem] font-semibold text-gold">
                      Since 2019
                    </span>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-3 border-t border-white/10 pt-3.5">
                    <div>
                      <p className="font-display text-lg font-bold leading-none text-gold">
                        ₦312k
                      </p>
                      <p className="mt-1.5 text-[0.62rem] leading-4 text-cream/50">
                        Adaeze · Lagos · 21 days
                      </p>
                    </div>
                    <div>
                      <p className="font-display text-lg font-bold leading-none text-gold">
                        47 buyers
                      </p>
                      <p className="mt-1.5 text-[0.62rem] leading-4 text-cream/50">
                        Fatima · Abuja · one Reel
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Social proof */}
      <section className="border-y border-white/10 bg-ink-900/70">
        <div className="container-shell py-7">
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

          <div className="mt-7 flex flex-col items-center gap-4 border-t border-white/10 pt-5 sm:flex-row sm:justify-between">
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

      {/* Meet Tobi */}
      <section className="relative overflow-hidden bg-cream py-16 sm:py-24">
        <div
          className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-gold/15 blur-[110px]"
          aria-hidden="true"
        />
        <div className="container-shell relative grid items-start gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          <Reveal>
            <div className="relative mx-auto max-w-[400px] pb-6 pr-5 lg:-rotate-1 sm:max-w-[440px]">
              <div
                className="absolute -inset-4 rounded-[2.5rem] border border-ink/10"
                aria-hidden="true"
              />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2.25rem] border border-ink/10 bg-ink shadow-card">
                <Image
                  src="/images/cover-digital.jpg"
                  alt="A creator's desk with a laptop, notebook and coffee"
                  fill
                  sizes="(max-width: 1024px) 85vw, 460px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
                <div className="absolute left-5 top-5 rounded-full border border-white/10 bg-ink/75 px-3 py-2 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-cream backdrop-blur-xl">
                  Lagos, Nigeria
                </div>
                <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-white/10 bg-ink/80 p-4 text-cream backdrop-blur-xl">
                  <p className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-gold">
                    The real office
                  </p>
                  <p className="mt-1.5 text-sm leading-6 text-cream/75">
                    A corner, a phone, a cup of coffee and a clear offer. That
                    is all this needs to start.
                  </p>
                </div>
              </div>

              <div className="absolute -right-3 -top-6 w-36 rotate-3 overflow-hidden rounded-[1.75rem] border-4 border-cream bg-ink shadow-card transition duration-500 hover:rotate-0 sm:w-44">
                <div className="relative aspect-[4/5]">
                  <Image
                    src="/images/hero-tobi.jpg"
                    alt="Tobi Adeyemi smiling in a portrait"
                    fill
                    sizes="176px"
                    className="object-cover object-[center_20%]"
                  />
                </div>
              </div>

              <div className="absolute -left-3 top-10 hidden rounded-2xl border border-ink/10 bg-cream-50 px-4 py-3 shadow-card sm:block">
                <p className="font-display text-2xl font-bold text-ink">
                  12,500+
                </p>
                <p className="mt-0.5 max-w-[110px] text-[0.65rem] leading-4 text-ink/50">
                  creators taught across Nigeria
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <span className="eyebrow-dark">
              <span className="h-px w-6 bg-current" aria-hidden="true" />
              Meet Tobi
            </span>
            <h2 className="mt-3 text-balance text-3xl font-bold tracking-tightest text-ink sm:text-4xl lg:text-[2.85rem] lg:leading-[1.06]">
              I know what it feels like to post every day and still not get
              paid.
            </h2>

            <div className="mt-5 space-y-3.5 text-[0.95rem] leading-7 text-ink/70 sm:text-base sm:leading-8">
              <p>
                In 2019, I was posting every day on Instagram and watching the
                likes climb. My bank alert stayed silent. I was waiting for
                brands to notice me while my data finished and my battery died.
              </p>
              <p>
                Then I changed one question. I stopped asking,{" "}
                <span className="font-semibold text-ink">
                  &ldquo;What will get views?&rdquo;
                </span>{" "}
                and started asking,{" "}
                <span className="font-semibold text-ink">
                  &ldquo;What can I sell to the people already watching?&rdquo;
                </span>{" "}
                I packaged a small guide, sent it to my WhatsApp contacts and
                made my first ₦85,000. That alert changed how I saw content.
              </p>
              <p>
                Since then, I have taught 12,500+ creators from Lagos to Kano —
                fashion creators, fitness coaches, food creators, skincare
                founders and 9-to-5 professionals. No big team. No website at
                the start. Just a clear offer and the courage to talk about it.
              </p>
            </div>

            <blockquote className="mt-6 border-l-2 border-gold pl-5 font-display text-lg font-semibold leading-7 tracking-tight text-ink sm:text-xl sm:leading-8">
              &ldquo;You do not need more followers to start. You need a clear
              offer and the courage to talk about it.&rdquo;
            </blockquote>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/about" variant="dark">
                Read my full story
              </ButtonLink>
              <ButtonLink href="/resources#planner" variant="outlineDark">
                Get the free planner
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Flagship course */}
      <section className="relative overflow-hidden bg-ink py-16 sm:py-24">
        <div
          className="absolute inset-0 bg-noise"
          aria-hidden="true"
        />
        <div
          className="absolute -right-24 top-20 h-[420px] w-[420px] rounded-full bg-gold/15 blur-[120px]"
          aria-hidden="true"
        />
        <div className="container-shell relative">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Flagship programme"
              title="One system. From attention to first payment."
              description="The Content-to-Cash System is the complete path: the offer, the content, the WhatsApp scripts and the 7-day launch plan."
            />
            <ButtonLink
              href="/courses"
              variant="outline"
              className="w-fit"
            >
              Compare all courses
            </ButtonLink>
          </div>

          <Reveal className="mt-10">
            <div className="relative overflow-hidden rounded-[2.25rem] border border-gold/20 bg-gradient-to-br from-ink-800 via-ink to-ink-950 shadow-card">
              <div className="grid lg:grid-cols-[0.84fr_1.16fr]">
                <div className="relative min-h-[220px] sm:min-h-[280px] lg:min-h-full">
                  <Image
                    src={featured.coverImage}
                    alt={featured.coverAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-ink/10 lg:to-ink" />
                  <span className="absolute left-5 top-5 rounded-full bg-gold px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-ink">
                    {featured.badge}
                  </span>

                  <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/10 bg-ink/85 p-3.5 backdrop-blur-xl sm:inset-x-5 sm:bottom-5 sm:p-4">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-cream/45">
                          Full programme
                        </p>
                        <p className="mt-1 font-display text-lg font-bold text-cream">
                          {featured.curriculum.length} modules ·{" "}
                          {featured.lessonCount} lessons
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full border border-gold/25 bg-gold/10 px-3 py-1 text-[0.62rem] font-semibold text-gold">
                        {featured.duration}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-6 sm:p-8 lg:p-10">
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
                    <span>{featured.format}</span>
                  </div>

                  <h3 className="mt-3 text-balance text-3xl font-bold tracking-tightest text-cream sm:text-4xl">
                    {featured.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-cream/70 sm:text-base">
                    {featured.tagline}
                  </p>

                  <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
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

                  <div className="mt-5 overflow-hidden rounded-2xl border border-white/10 bg-ink/55">
                    <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-5">
                      <p className="text-[0.6rem] font-bold uppercase tracking-[0.18em] text-gold">
                        Inside the system
                      </p>
                      <p className="text-[0.68rem] text-cream/45">
                        {featured.curriculum.length} modules · {featured.lessonCount} lessons
                      </p>
                    </div>
                    <ol className="divide-y divide-white/5">
                      {featured.curriculum.slice(0, 4).map((module, index) => (
                        <li
                          key={module.title}
                          className="flex items-center gap-3 px-4 py-2.5 sm:px-5"
                        >
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-gold/20 bg-gold/10 font-display text-[0.6rem] font-bold text-gold">
                            0{index + 1}
                          </span>
                          <span className="min-w-0 flex-1 text-[0.82rem] font-semibold leading-5 text-cream sm:text-sm">
                            {module.title}
                          </span>
                          <span className="shrink-0 text-[0.64rem] text-cream/35">
                            {module.duration}
                          </span>
                        </li>
                      ))}
                    </ol>
                    <div className="border-t border-white/10 px-4 py-3 sm:px-5">
                      <Link
                        href={`/courses/${featured.slug}`}
                        className="group/link inline-flex items-center gap-2 text-xs font-semibold text-gold transition hover:text-gold-200"
                      >
                        See all {featured.curriculum.length} modules and {featured.lessonCount} lessons
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>

                  <div className="mt-5 rounded-2xl border border-gold/25 bg-gradient-to-br from-gold/[0.11] via-gold/[0.05] to-transparent p-4 sm:p-5">
                    <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
                      <div>
                        <p className="flex items-center gap-2 text-[0.62rem] font-bold uppercase tracking-[0.18em] text-gold">
                          <span
                            className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-gold"
                            aria-hidden="true"
                          />
                          Enrolment open
                        </p>
                        <div className="mt-2 flex flex-wrap items-end gap-3">
                          <span className="font-display text-4xl font-extrabold leading-none text-cream">
                            {formatNaira(featured.price)}
                          </span>
                          {featured.compareAtPrice ? (
                            <>
                              <span className="pb-0.5 text-sm text-cream/40 line-through">
                                {formatNaira(featured.compareAtPrice)}
                              </span>
                              <span className="mb-0.5 rounded-full bg-gold/15 px-2.5 py-1 text-[0.62rem] font-semibold text-gold">
                                Save{" "}
                                {formatNaira(
                                  featured.compareAtPrice - featured.price
                                )}
                              </span>
                            </>
                          ) : null}
                        </div>
                        <p className="mt-2 max-w-md text-xs leading-5 text-cream/55">
                          Includes {featured.includes.slice(0, 4).join(" · ")}.
                        </p>
                      </div>
                      <div className="flex flex-col gap-3 sm:flex-row xl:flex-col">
                        <ButtonLink
                          href={buyLink}
                          external
                          size="lg"
                          className="whitespace-nowrap px-4 text-[0.85rem] sm:px-7 sm:text-[0.95rem]"
                        >
                          Enrol now — instant access
                        </ButtonLink>
                        <ButtonLink
                          href={`/courses/${featured.slug}`}
                          variant="outline"
                          size="lg"
                        >
                          See full curriculum
                        </ButtonLink>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/10 pt-3.5 text-[0.68rem] text-cream/55">
                      <span className="inline-flex items-center gap-1.5">
                        <ShieldCheck
                          className="h-3.5 w-3.5 text-gold"
                          aria-hidden="true"
                        />
                        Secure Paystack or bank transfer
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Zap
                          className="h-3.5 w-3.5 text-gold"
                          aria-hidden="true"
                        />
                        Instant access
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock
                          className="h-3.5 w-3.5 text-gold"
                          aria-hidden="true"
                        />
                        Lifetime updates
                      </span>
                    </div>
                    <p className="mt-3 text-xs leading-5 text-cream/50">
                      Prefer to split it?{" "}
                      <a
                        href={whatsappUrl(
                          `Hi Tobi, I want to enrol in "${featured.title}" with the 2-part plan of ${formatNaira(splitPayment)}. Please send me the details.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-gold underline decoration-gold/40 underline-offset-4 transition hover:text-gold-200"
                      >
                        Start with 2 payments of {formatNaira(splitPayment)} on WhatsApp
                      </a>
                      .
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-cream-100 py-16 sm:py-24">
        <div className="container-shell">
          <SectionHeading
            tone="dark"
            align="center"
            eyebrow="How it works"
            title="From “what do I even sell?” to your first payment."
            description="No complicated funnel. No website. No ads. Just three practical moves that fit around your job, your data and your real life."
          />

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.title} delay={index * 0.08} className={index === 1 ? "lg:mt-8" : ""}>
                  <div className="group relative flex h-full flex-col overflow-hidden rounded-[1.85rem] border border-ink/10 bg-ink p-5 text-cream shadow-[0_20px_50px_rgba(8,8,10,0.14)] transition duration-500 hover:-translate-y-1.5 hover:border-gold/40 hover:shadow-[0_30px_70px_rgba(8,8,10,0.24)] sm:p-6">
                    <span
                      className="absolute right-5 top-4 font-display text-5xl font-extrabold text-white/[0.05]"
                      aria-hidden="true"
                    >
                      0{index + 1}
                    </span>
                    <StepVisual index={index} />
                    <div className="mt-6 flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-gold/25 bg-gold/10 text-gold">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <p className="text-[0.62rem] font-bold uppercase tracking-[0.2em] text-gold">
                        Step 0{index + 1}
                      </p>
                    </div>
                    <h3 className="mt-3 text-[1.4rem] font-bold leading-tight tracking-tight text-cream">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-7 text-cream/60">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-7 flex flex-col items-center justify-center gap-2 text-center sm:flex-row sm:gap-3">
            <p className="text-sm text-ink/55">
              Want the full system, including the templates and scripts?
            </p>
            <Link
              href="/courses"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-gold-700 underline decoration-gold/40 underline-offset-4 transition hover:text-ink"
            >
              See the courses
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-y border-white/10 bg-ink-900 py-16 sm:py-24">
        <div className="container-shell">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Student receipts"
              title="Real creators. Real naira. Real receipts."
              description="No screenshots from strangers in another country. These are creators selling to Nigerian customers — mostly with a phone and a WhatsApp list."
            />
            <ButtonLink
              href="/courses"
              variant="outline"
              className="w-fit"
            >
              Start your story
            </ButtonLink>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {testimonials.slice(0, 4).map((testimonial, index) => (
              <Reveal
                key={testimonial.id}
                delay={index * 0.08}
                className={`h-full ${index % 2 === 1 ? "xl:mt-8" : ""}`}
              >
                <TestimonialCard testimonial={testimonial} />
              </Reveal>
            ))}
          </div>

          <p className="mt-5 text-center text-xs leading-5 text-cream/35">
            Results are from students who did the work. Your result depends on
            your offer, your audience and your consistency.
          </p>
        </div>
      </section>

      {/* Lead magnet */}
      <section className="bg-cream py-16 sm:py-24">
        <div className="container-shell">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2.25rem] bg-ink p-6 text-cream sm:p-8 lg:p-12">
              <div
                className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-gold/20 blur-[110px]"
                aria-hidden="true"
              />
              <div
                className="absolute inset-0 bg-noise"
                aria-hidden="true"
              />

              <div className="relative grid items-start gap-9 lg:grid-cols-[0.78fr_1.22fr] lg:gap-12">
                <div className="group">
                  <EbookMockup />
                </div>

                <div>
                  <span className="eyebrow">
                    <span className="h-px w-6 bg-current" aria-hidden="true" />
                    Free 7-day planner
                  </span>
                  <h2 className="mt-3 text-balance text-3xl font-bold tracking-tightest text-cream sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]">
                    Your next 7 posts can bring in your next customer.
                  </h2>
                  <p className="mt-4 max-w-xl text-sm leading-7 text-cream/65 sm:text-base">
                    The free 7-Day Content Planner gives you one sharp post idea
                    per day, plus the offer post framework I use to turn
                    attention into WhatsApp conversations and real payments.
                  </p>

                  <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                    {[
                      "7 daily prompts — no blank-page panic",
                      "The 'soft offer' post template that gets replies",
                      "A 20-minute daily checklist",
                      "Works on Instagram, WhatsApp status and TikTok",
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
          className="absolute inset-0 bg-noise"
          aria-hidden="true"
        />
        <div className="container-shell relative py-14 sm:py-16">
          <Reveal className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.22em] text-ink/55">
                Your next move
              </p>
              <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-tightest sm:text-5xl">
                You already have what people need. Let&apos;s make it easy for
                them to pay you.
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-ink/70 sm:text-base">
                Start with a course, grab the free planner, or send me one
                message. I will tell you the next step that fits where you are —
                even if it is not my course.
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <ButtonLink href="/courses" variant="dark" size="lg">
                Show me the courses
              </ButtonLink>
              <ButtonLink href="/contact" variant="secondary" size="lg">
                Talk to Tobi
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
