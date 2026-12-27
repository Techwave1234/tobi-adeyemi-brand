"use client";

import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { getCourse, siteConfig, whatsappUrl } from "@/lib/content";

function getContextMessage(pathname: string) {
  if (pathname === "/") {
    return "Hi Tobi, I saw your site. I want to stop posting for likes and start selling my first offer. Is The Content-to-Cash System right for me?";
  }

  if (pathname === "/courses") {
    return "Hi Tobi, I want to sell my first digital offer. Is The Content-to-Cash System right for me, or should I start with another course?";
  }

  if (pathname.startsWith("/courses/")) {
    const slug = pathname.split("/")[2] ?? "";
    const course = getCourse(slug);
    if (course) {
      return `Hi Tobi, I want to enrol in "${course.title}". I have a quick question before I pay. Can you help me?`;
    }
  }

  if (pathname === "/resources") {
    return "Hi Tobi, I just got the 7-Day Content Planner. I want to turn it into my first offer. Where should I start?";
  }

  if (pathname === "/about") {
    return "Hi Tobi, I read your story and I want to start selling my first offer. Is The Content-to-Cash System right for me?";
  }

  if (pathname === "/contact") {
    return "Hi Tobi, I would like to talk about working together.";
  }

  return siteConfig.whatsappDefaultMessage;
}

export function WhatsAppFloat() {
  const pathname = usePathname();
  const href = whatsappUrl(getContextMessage(pathname));

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Tobi on WhatsApp"
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.95 }}
      className="group fixed bottom-24 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-[0_18px_40px_rgba(37,211,102,0.35)] md:bottom-6 md:right-6"
    >
      <span
        className="absolute inset-0 -z-10 rounded-full bg-whatsapp/35 blur-md transition duration-300 group-hover:bg-whatsapp/60"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full border border-white/10 bg-ink px-3 py-1.5 text-xs font-medium text-cream opacity-0 shadow-lg transition duration-300 group-hover:opacity-100 md:block"
        aria-hidden="true"
      >
        Chat with Tobi
      </span>
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-7 w-7"
        aria-hidden="true"
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.143 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
      </svg>
    </motion.a>
  );
}
