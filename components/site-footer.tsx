import Link from "next/link";
import { Instagram, Linkedin, Mail, MapPin, Music2, Youtube } from "lucide-react";
import { siteConfig, whatsappUrl } from "@/lib/content";

const exploreLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Courses", href: "/courses" },
  { label: "Free Resources", href: "/resources" },
];

const workLinks = [
  { label: "Contact", href: "/contact" },
  { label: "Brand partnerships", href: "/contact#partnerships" },
  { label: "1:1 coaching", href: "/contact#coaching" },
  { label: "Course support", href: "/contact#support" },
];

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer id="site-footer" className="border-t border-white/10 bg-ink-950">
      <div className="container-shell py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_0.7fr_0.8fr_1fr]">
          <div className="max-w-md">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-gold/30 bg-gold/10 font-display text-sm font-extrabold text-gold">
                TA
              </span>
              <span className="font-display text-lg font-bold tracking-tight text-cream">
                {siteConfig.name}
              </span>
            </Link>
            <p className="mt-5 text-sm leading-7 text-cream/55">
              I help Nigerian creators turn attention into income with clear
              offers, better content and simple systems that sell.
            </p>
            <div className="mt-6 flex items-center gap-2">
              <a
                href={siteConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-cream/60 transition hover:border-gold hover:text-gold"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-cream/60 transition hover:border-gold hover:text-gold"
              >
                <Youtube className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.socials.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-cream/60 transition hover:border-gold hover:text-gold"
              >
                <Music2 className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-cream/60 transition hover:border-gold hover:text-gold"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.socials.x}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-xs font-bold text-cream/60 transition hover:border-gold hover:text-gold"
              >
                X
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-cream/40">
              Explore
            </h3>
            <ul className="mt-5 space-y-3">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-cream/65 transition hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-cream/40">
              Work with me
            </h3>
            <ul className="mt-5 space-y-3">
              {workLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-cream/65 transition hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-cream/40">
              Say hello
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-cream/65">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-start gap-3 transition hover:text-gold"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span>{siteConfig.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-3 transition hover:text-gold"
                >
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] bg-whatsapp/20 text-[9px] font-bold text-whatsapp">
                    W
                  </span>
                  <span>WhatsApp: {siteConfig.phoneDisplay}</span>
                </a>
              </li>
              <li className="inline-flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{siteConfig.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-cream/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy" className="transition hover:text-gold">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition hover:text-gold">
              Terms of Service
            </Link>
            <span>Built with care in Lagos.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
