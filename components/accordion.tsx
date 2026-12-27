"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export type AccordionItem = {
  id?: string;
  title: string;
  meta?: string;
  content: React.ReactNode;
};

type AccordionProps = {
  items: AccordionItem[];
  defaultOpen?: number;
  tone?: "light" | "dark";
};

export function Accordion({
  items,
  defaultOpen = 0,
  tone = "dark",
}: AccordionProps) {
  const [open, setOpen] = useState<number | null>(
    defaultOpen >= 0 ? defaultOpen : null
  );

  return (
    <div
      className={cn(
        "divide-y rounded-[1.5rem] border",
        tone === "dark"
          ? "divide-white/10 border-white/10 bg-white/[0.03]"
          : "divide-ink/10 border-ink/10 bg-cream-50"
      )}
    >
      {items.map((item, index) => {
        const isOpen = open === index;
        return (
          <div key={item.id ?? item.title}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : index)}
              aria-expanded={isOpen}
              className={cn(
                "flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition sm:px-6 sm:py-5",
                tone === "dark"
                  ? "text-cream hover:text-gold"
                  : "text-ink hover:text-gold-700"
              )}
            >
              <span className="flex flex-col gap-1">
                <span className="text-sm font-semibold sm:text-base">
                  {item.title}
                </span>
                {item.meta ? (
                  <span
                    className={cn(
                      "text-xs font-normal",
                      tone === "dark" ? "text-cream/45" : "text-ink/45"
                    )}
                  >
                    {item.meta}
                  </span>
                ) : null}
              </span>
              <span
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition duration-300",
                  tone === "dark" ? "border-white/10" : "border-ink/10",
                  isOpen && "border-gold bg-gold text-ink"
                )}
              >
                <ChevronDown
                  className={cn(
                    "h-4 w-4 transition-transform duration-300",
                    isOpen && "rotate-180"
                  )}
                  aria-hidden="true"
                />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                  className="overflow-hidden"
                >
                  <div
                    className={cn(
                      "px-5 pb-5 sm:px-6 sm:pb-6",
                      tone === "dark" ? "text-cream/65" : "text-ink/65"
                    )}
                  >
                    {item.content}
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
