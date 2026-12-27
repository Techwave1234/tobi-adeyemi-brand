import type { Metadata } from "next";
import Image from "next/image";
import { BadgeCheck, Compass, Layers } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { siteConfig } from "@/lib/content";

export const metadata: Metadata = {
  title: "About Tobi Adeyemi",
  description:
    "Meet Tobi Adeyemi, a Lagos-based creator economy coach who helps Nigerian creators turn attention into naira with practical courses and WhatsApp-first sales systems.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Tobi Adeyemi",
    description:
      "Meet the creator economy coach helping Nigerian creators turn attention into naira.",
    url: `${siteConfig.url}/about`,
  },
};

const values = [
  {
    icon: Compass,
    title: "Clarity over hype",
    description:
      "No vague advice, no overnight-success stories. You get simple steps you can use today, even if you are starting with a small audience and a busy week.",
  },
  {
    icon: Layers,
    title: "Systems over virality",
    description:
      "One viral video can pay the bills. A simple system pays you every month. We build the system.",
  },
  {
    icon: BadgeCheck,
    title: "Proof over promises",
    description:
      "Every lesson is tested with real creators, in real Nigerian conditions — with real customers, real data limits and real naira.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink pb-16 pt-28 sm:pt-36 lg:pb-24">
        <div
          className="absolute inset-0 bg-grid opacity-35"
          aria-hidden="true"
        />
        <div
          className="absolute -left-24 top-20 h-[420px] w-[420px] rounded-full bg-gold/15 blur-[120px]"
          aria-hidden="true"
        />

        <div className="container-shell relative grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr]">
          <div>
            <Reveal>
              <span className="eyebrow">
                <span className="h-px w-6 bg-current" aria-hidden="true" />
                About Tobi
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-5 text-balance text-4xl font-extrabold leading-[1.04] tracking-tightest text-cream sm:text-5xl lg:text-[3.7rem]">
                I help Nigerian creators turn attention into naira — without
                waiting for brands.
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-6 max-w-xl text-base leading-7 text-cream/65 sm:text-lg">
                I am Tobi Adeyemi — a content creator, coach and digital product
                strategist based in Lagos. I teach creators how to turn the
                attention they already have into income they can count on,
                using the phone in their hand and the tools they already know.
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="/courses" size="lg">
                  Explore Courses
                </ButtonLink>
                <ButtonLink href="/contact" variant="outline" size="lg">
                  Work With Me
                </ButtonLink>
              </div>
            </Reveal>
            <Reveal delay={0.32}>
              <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-white/10 pt-6">
                {siteConfig.stats.slice(0, 3).map((stat) => (
                  <div key={stat.label}>
                    <dt className="font-display text-2xl font-bold text-cream sm:text-3xl">
                      {stat.value}
                    </dt>
                    <dd className="mt-1 text-xs leading-5 text-cream/45">
                      {stat.label}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <div className="relative mx-auto max-w-[430px]">
              <div
                className="absolute -inset-4 rounded-[2.5rem] border border-gold/20"
                aria-hidden="true"
              />
              <div className="relative aspect-[3/4] overflow-hidden rounded-[2.25rem] border border-white/10 bg-ink-800 shadow-card">
                <Image
                  src="/images/hero-tobi.jpg"
                  alt="Tobi Adeyemi, creator economy coach, in a studio portrait"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 430px"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-ink/80 p-4 backdrop-blur-xl">
                  <div>
                    <p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-gold">
                      Based in
                    </p>
                    <p className="mt-1 font-display text-lg font-bold text-cream">
                      Lagos, Nigeria
                    </p>
                  </div>
                  <span className="rounded-full border border-gold/25 bg-gold/10 px-3 py-1 text-[0.62rem] font-semibold text-gold">
                    Since 2019
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Story */}
      <section className="bg-cream py-20 sm:py-28">
        <div className="container-shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <span className="eyebrow-dark">
              <span className="h-px w-6 bg-current" aria-hidden="true" />
              The short story
            </span>
            <h2 className="mt-4 text-balance text-3xl font-bold tracking-tightest text-ink sm:text-4xl">
              From posting for likes to building a business that pays.
            </h2>
          </div>

          <div className="space-y-5 text-base leading-8 text-ink/70">
            <p>
              In 2019, I was posting every day and watching the likes come in.
              My bank alert stayed silent. I had attention, but I had no offer.
              I was waiting for brands to notice me while my data finished and
              my battery died.
            </p>
            <p>
              Then I changed one thing. I stopped asking, &ldquo;What will get
              views?&rdquo; and started asking, &ldquo;What can I sell to the
              people already watching?&rdquo; I packaged a small guide, wrote
              about it for two weeks, and made my first ₦85,000. It was not
              life-changing money. It was proof that the system worked.
            </p>
            <p>
              Since then, I have helped over 12,500 students and creators across
              Nigeria do the same — from fashion creators in Lagos to fitness
              coaches in Ibadan and skincare founders in Kano. No big team. No
              office in Victoria Island. No waiting for a brand deal.
            </p>
            <p>
              Some weeks the light will go, the data will finish, and Instagram
              will show your post to 300 people. I built this system for those
              weeks too — so your income does not depend on perfect conditions.
            </p>

            <blockquote className="rounded-3xl border-l-4 border-gold bg-white/60 p-6 font-display text-xl font-semibold leading-8 tracking-tight text-ink sm:p-7 sm:text-2xl">
              &ldquo;Attention is not the finish line. A clear offer is.&rdquo;
            </blockquote>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-ink py-20 sm:py-28">
        <div className="container-shell">
          <SectionHeading
            align="center"
            eyebrow="What I believe"
            title="Simple advice. Honest work. Real results."
            description="These three ideas shape every course, template and coaching session I create."
          />

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Reveal key={value.title} delay={index * 0.08}>
                  <div className="group h-full rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-7 transition duration-300 hover:-translate-y-1 hover:border-gold/30 hover:bg-white/[0.05]">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-gold/25 bg-gold/10 text-gold">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-6 text-2xl font-bold tracking-tight text-cream">
                      {value.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-cream/60">
                      {value.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured in */}
      <section className="border-y border-white/10 bg-ink-900 py-10">
        <div className="container-shell flex flex-col items-center gap-5 sm:flex-row sm:justify-between">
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
      </section>

      {/* CTA */}
      <section className="bg-cream py-20 sm:py-24">
        <div className="container-shell">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2.25rem] bg-gold p-8 text-ink sm:p-12">
              <div
                className="absolute inset-0 bg-grid-dark opacity-60"
                aria-hidden="true"
              />
              <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_auto]">
                <div>
                  <p className="text-[0.68rem] font-bold uppercase tracking-[0.22em] text-ink/55">
                    Let&apos;s work together
                  </p>
                  <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-tightest sm:text-4xl">
                    Have an audience? Let&apos;s give them something worth
                    buying.
                  </h2>
                  <p className="mt-4 max-w-2xl text-sm leading-7 text-ink/70 sm:text-base">
                    Start with a course or send me a message about coaching, a
                    partnership or an event.
                  </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                  <ButtonLink href="/courses" variant="dark" size="lg">
                    Explore Courses
                  </ButtonLink>
                  <ButtonLink href="/contact" variant="secondary" size="lg">
                    Work With Me
                  </ButtonLink>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
