"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

type StickyBuyBarProps = {
  title: string;
  price: string;
  buyHref: string;
};

export function StickyBuyBar({ title, price, buyHref }: StickyBuyBarProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const footer = document.getElementById("site-footer");
    if (!footer) return;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { threshold: 0.08 }
    );

    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink/95 px-4 pt-3 backdrop-blur-xl transition-transform duration-300 md:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
      style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-[0.68rem] font-medium uppercase tracking-[0.14em] text-cream/45">
            {title}
          </p>
          <p className="mt-0.5 font-display text-lg font-bold text-cream">
            {price}
          </p>
        </div>
        <a
          href={buyHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-gold px-5 text-sm font-semibold text-ink transition active:scale-[0.98]"
        >
          Enrol Now
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
