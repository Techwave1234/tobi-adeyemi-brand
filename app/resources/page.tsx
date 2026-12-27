import type { Metadata } from "next";
import {
  ArrowUpRight,
  CheckCircle2,
  Instagram,
  Users,
  Youtube,
} from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { EbookMockup } from "@/components/ebook-mockup";
import { LeadMagnetForm } from "@/components/lead-magnet-form";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { siteConfig, whatsappUrl } from "@/lib/content";

export const metadata: Metadata = {
  title: "Free Resources & Content Planner",
  description:
    "Get The 7-Day Content Planner for free and join Tobi Adeyemi's creator community. Simple resources to help Nigerian creators post with purpose and sell digital products.",
  alternates: {
    canonical: "/resources",
  },
  openGraph: {
    title: "Free Resources & Content Planner | Tobi Adeyemi",
    description:
      "Download The 7-Day Content Planner and get simple weekly prompts for Nigerian creators.",
    url: `${siteConfig.url}/resources`,
  },
};

const extraResources = [
  {
    icon: Instagram,
    title: "Weekly creator prompts",
    description:
      "Short prompts, behind-the-scenes lessons and content ideas every week on Instagram.",
    cta: "Follow on Instagram",
    href: siteConfig.socials.instagram,
  },
  {
    icon: Youtube,
    title: "Free video lessons",
    description:
      "Free tips on offers, content and selling digital products, broken into short videos.",
    cta: "Subscribe on YouTube",
    href: siteConfig.socials.youtube,
  },
  {
    icon: Users,
    title: "Free creator community",
    description:
      "Ask questions, share wins and get feedback from other creators building online income.",
    cta: "See the community",
    href: "#community",
  },
];

const communityWeek = [
  {
    day: "Monday",
    title: "One content prompt",
    text: "A simple idea you can post the same day.",
  },
  {
    day: "Wednesday",
    title: "Offer feedback thread",
    text: "Share your offer and get honest, useful feedback.",
  },
  {
    day: "Friday",
    title: "Win of the week",
    text: "Celebrate a sale, a launch or a brave first step.",
  },
];

export default function ResourcesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink pb-16 pt-32 sm:pb-20 sm:pt-40">
        <div
          className="absolute inset-0 bg-grid opacity-40"
          aria-hidden="true"
        />
        <div
          className="absolute -left-24 top-10 h-[420px] w-[420px] rounded-full bg-gold/15 blur-[120px]"
          aria-hidden="true"
        />

        <div className="container-shell relative">
          <Reveal>
            <span className="eyebrow">
              <span className="h-px w-6 bg-current" aria-hidden="true" />
              Free resources
            </span>
            <h1 className="mt-4 max-w-4xl text-balance text-4xl font-extrabold leading-[1.03] tracking-tightest text-cream sm:text-6xl">
              Free resources for creators who are ready to sell, not just post.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-cream/65 sm:text-lg">
              Start with the 7-Day Content Planner. Then join the WhatsApp
              community for weekly prompts, honest feedback and simple lessons
              that help you earn from what you already know.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="#planner" size="lg">
                Get the free planner
              </ButtonLink>
              <ButtonLink href="#community" variant="outline" size="lg">
                Join Free Community
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/10 pt-6 text-xs text-cream/45">
              <span>100% free</span>
              <span>Made for Nigerian creators</span>
              <span>Use it today</span>
              <span>No experience needed</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Lead magnet */}
      <section id="planner" className="scroll-mt-24 bg-cream py-20 sm:py-28">
        <div className="container-shell">
          <div className="grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr]">
            <Reveal className="group">
              <EbookMockup />
            </Reveal>

            <Reveal delay={0.1}>
              <span className="eyebrow-dark">
                <span className="h-px w-6 bg-current" aria-hidden="true" />
                Free lead magnet
              </span>
              <h2 className="mt-4 text-balance text-3xl font-bold tracking-tightest text-ink sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]">
                Your next 7 posts can bring in your next customer.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-ink/65">
                The free 7-Day Content Planner gives you one sharp post idea per
                day, plus the offer post framework I use to turn attention into
                WhatsApp conversations and real payments.
              </p>

              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  "7 daily prompts — no blank-page panic",
                  "The 'soft offer' post template that gets replies",
                  "A 20-minute daily checklist",
                  "Works on Instagram, WhatsApp status and TikTok",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex gap-2.5 text-sm leading-6 text-ink/70"
                  >
                    <CheckCircle2
                      className="mt-1 h-4 w-4 shrink-0 text-gold-700"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-8 rounded-[1.75rem] bg-ink p-6 text-cream sm:p-8">
                <p className="font-display text-xl font-bold tracking-tight">
                  Send me the planner
                </p>
                <p className="mt-2 text-sm leading-6 text-cream/60">
                  Enter your email and the planner opens right away. Read it on
                  your phone, print it or save it as a PDF.
                </p>
                <LeadMagnetForm />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* More free resources */}
      <section className="bg-cream-200 py-20 sm:py-24">
        <div className="container-shell">
          <SectionHeading
            tone="dark"
            align="center"
            eyebrow="More free resources"
            title="Learn with me every week."
            description="No cost. No complicated setup. Just useful ideas you can use for your next post or offer."
          />

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {extraResources.map((resource, index) => {
              const Icon = resource.icon;
              const isExternal = resource.href.startsWith("http");
              return (
                <Reveal key={resource.title} delay={index * 0.08}>
                  <div className="group flex h-full flex-col rounded-[1.75rem] border border-ink/10 bg-cream-50 p-6 transition duration-300 hover:-translate-y-1 hover:border-gold/60 hover:bg-white sm:p-7">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-gold/30 bg-gold/10 text-gold-700">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 text-xl font-bold tracking-tight text-ink">
                      {resource.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-7 text-ink/65">
                      {resource.description}
                    </p>
                    <a
                      href={resource.href}
                      {...(isExternal
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold-700 transition hover:text-ink"
                    >
                      {resource.cta}
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Community */}
      <section
        id="community"
        className="scroll-mt-24 bg-ink py-20 sm:py-28"
      >
        <div className="container-shell grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <span className="eyebrow">
              <span className="h-px w-6 bg-current" aria-hidden="true" />
              Free community
            </span>
            <h2 className="mt-4 text-balance text-3xl font-bold tracking-tightest text-cream sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]">
              You do not have to build alone.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-cream/65">
              Join the free WhatsApp community for weekly prompts, honest
              feedback and first access to new resources and free classes.
            </p>

            <ul className="mt-6 space-y-3">
              {[
                "Weekly content prompts you can use immediately",
                "Feedback on your offer from other creators",
                "First access to free classes and new guides",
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

            <div className="mt-8">
              <ButtonLink
                href={whatsappUrl(
                  "Hi Tobi, I want to join your free creator community."
                )}
                external
                size="lg"
              >
                Join Free Community
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.035] p-6 sm:p-8">
              <p className="eyebrow">A normal week inside</p>
              <div className="mt-6 space-y-4">
                {communityWeek.map((item) => (
                  <div
                    key={item.day}
                    className="flex gap-4 rounded-2xl border border-white/10 bg-ink/50 p-4"
                  >
                    <span className="w-20 shrink-0 pt-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-gold">
                      {item.day}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-cream">
                        {item.title}
                      </p>
                      <p className="mt-1 text-sm leading-6 text-cream/55">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-xs leading-5 text-cream/40">
                Free to join. Leave at any time. Be kind and keep it useful.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-gold text-ink">
        <div
          className="absolute inset-0 bg-grid-dark opacity-60"
          aria-hidden="true"
        />
        <div className="container-shell relative py-16 sm:py-20">
          <Reveal className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.22em] text-ink/55">
                Want the full system?
              </p>
              <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-tightest sm:text-5xl">
                Turn the free plan into your first paying offer.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-ink/70 sm:text-base">
                The courses go deeper into offers, content and selling — with
                templates, scripts and real examples.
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
