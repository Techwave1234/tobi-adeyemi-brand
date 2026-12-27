import type { Metadata } from "next";
import {
  ArrowUpRight,
  CheckCircle2,
  Headphones,
  Mail,
  MapPin,
  Megaphone,
  Mic,
  Users,
} from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { siteConfig, whatsappUrl } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact & Work With Me",
  description:
    "Work with Tobi Adeyemi on a brand partnership, speaking event, 1:1 coaching or course support. Send a message or reach out on WhatsApp.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact & Work With Me | Tobi Adeyemi",
    description:
      "Brand partnerships, speaking, 1:1 coaching and course support. Let's build something that moves your business forward.",
    url: `${siteConfig.url}/contact`,
  },
};

const options = [
  {
    id: "partnerships",
    icon: Megaphone,
    title: "Brand partnerships",
    description:
      "Creator-led campaigns, product launches and long-term ambassador work for brands that fit my audience.",
    detail:
      "Best for: fintech, education, lifestyle, tech and consumer brands.",
  },
  {
    id: "speaking",
    icon: Mic,
    title: "Speaking & events",
    description:
      "Panels, workshops and keynotes for teams, schools, communities and founder events.",
    detail:
      "Topics: the creator economy, personal branding and selling digital products.",
  },
  {
    id: "coaching",
    icon: Users,
    title: "1:1 coaching",
    description:
      "Private support for your offer, content plan or launch. We work on your business, not just theory.",
    detail: "4-week or 8-week options. Limited slots each month.",
  },
  {
    id: "support",
    icon: Headphones,
    title: "Course support",
    description:
      "Questions about a course, payment, access or your student account. I will help you sort it out quickly.",
    detail:
      "Include the email you used to buy so I can find your order faster.",
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink pb-16 pt-32 sm:pb-20 sm:pt-40">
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
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/10 px-4 py-2 text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-gold">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
              Open for selected work in 2027
            </span>
            <h1 className="mt-5 max-w-4xl text-balance text-4xl font-extrabold leading-[1.03] tracking-tightest text-cream sm:text-6xl">
              Let&apos;s build something that moves your business forward.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-cream/65 sm:text-lg">
              For brand partnerships, speaking, private coaching or course
              support, send me a message. I read every one myself — no
              gatekeepers.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="#contact-form" size="lg">
                Start a conversation
              </ButtonLink>
              <ButtonLink
                href={whatsappUrl(
                  "Hi Tobi, I would like to talk about working together."
                )}
                external
                variant="outline"
                size="lg"
              >
                Message on WhatsApp
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Options */}
      <section className="bg-cream py-20 sm:py-28">
        <div className="container-shell">
          <SectionHeading
            tone="dark"
            align="center"
            eyebrow="Ways to work together"
            title="Pick the lane that fits."
            description="Not sure which one is right? Send a short message and I will point you in the right direction."
          />

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {options.map((option, index) => {
              const Icon = option.icon;
              return (
                <Reveal key={option.id} delay={index * 0.06}>
                  <div
                    id={option.id}
                    className="group flex h-full scroll-mt-28 flex-col rounded-[1.75rem] border border-ink/10 bg-cream-50 p-6 transition duration-300 hover:-translate-y-1 hover:border-gold/60 hover:bg-white sm:p-7"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-gold/30 bg-gold/10 text-gold-700">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 text-2xl font-bold tracking-tight text-ink">
                      {option.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-ink/65">
                      {option.description}
                    </p>
                    <p className="mt-4 text-xs leading-5 text-ink/45">
                      {option.detail}
                    </p>
                    <a
                      href="#contact-form"
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold-700 transition hover:text-ink"
                    >
                      Start a conversation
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

      {/* Contact form */}
      <section
        id="contact-form"
        className="scroll-mt-24 bg-cream-200 py-20 sm:py-24"
      >
        <div className="container-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <span className="eyebrow-dark">
              <span className="h-px w-6 bg-current" aria-hidden="true" />
              Send a message
            </span>
            <h2 className="mt-4 text-balance text-3xl font-bold tracking-tightest text-ink sm:text-4xl">
              Tell me what you are building.
            </h2>
            <p className="mt-5 max-w-lg text-base leading-7 text-ink/65">
              Use the form or contact me directly. I usually reply within 2
              business days.
            </p>

            <div className="mt-8 space-y-4 rounded-[1.75rem] border border-ink/10 bg-cream-50 p-6">
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-start gap-3 transition hover:text-gold-700"
              >
                <Mail
                  className="mt-0.5 h-5 w-5 shrink-0 text-gold-700"
                  aria-hidden="true"
                />
                <span>
                  <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-ink/45">
                    Email
                  </span>
                  <span className="mt-1 block text-sm font-semibold text-ink">
                    {siteConfig.email}
                  </span>
                </span>
              </a>

              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 transition hover:text-gold-700"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-whatsapp/15 text-[10px] font-bold text-whatsapp">
                  W
                </span>
                <span>
                  <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-ink/45">
                    WhatsApp
                  </span>
                  <span className="mt-1 block text-sm font-semibold text-ink">
                    {siteConfig.phoneDisplay}
                  </span>
                </span>
              </a>

              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-gold-700"
                  aria-hidden="true"
                />
                <span>
                  <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-ink/45">
                    Location
                  </span>
                  <span className="mt-1 block text-sm font-semibold text-ink">
                    {siteConfig.location}
                  </span>
                </span>
              </div>
            </div>

            <p className="mt-4 flex items-start gap-2 text-xs leading-5 text-ink/50">
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-gold-700"
                aria-hidden="true"
              />
              For course access issues, include the email you used at checkout.
            </p>
          </div>

          <Reveal delay={0.08}>
            <div className="rounded-[2rem] border border-ink/10 bg-white/70 p-6 shadow-[0_20px_60px_rgba(8,8,10,0.08)] sm:p-8 lg:p-10">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Small CTA */}
      <section className="bg-ink py-16 sm:py-20">
        <div className="container-shell flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div>
            <span className="eyebrow">
              <span className="h-px w-6 bg-current" aria-hidden="true" />
              Not sure where to start?
            </span>
            <h2 className="mt-4 max-w-2xl text-balance text-3xl font-bold tracking-tightest text-cream sm:text-4xl">
              Start with the free planner or the flagship course.
            </h2>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <ButtonLink href="/resources#planner" size="lg">
              Get the free planner
            </ButtonLink>
            <ButtonLink href="/courses" variant="outline" size="lg">
              Explore courses
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
