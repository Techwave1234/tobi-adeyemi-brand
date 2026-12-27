import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline" | "dark" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  external?: boolean;
  showArrow?: boolean;
};

const variants = {
  primary: "bg-gold text-ink hover:bg-gold-300",
  secondary: "bg-cream text-ink hover:bg-white",
  outline: "border border-white/20 text-cream hover:border-gold hover:text-gold",
  dark: "bg-ink text-cream hover:bg-ink-700",
  ghost: "text-cream hover:text-gold",
};

const sizes = {
  sm: "px-4 py-2.5 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-7 py-3.5 text-[0.95rem]",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  external,
  showArrow = true,
}: ButtonLinkProps) {
  const classes = cn(
    "group inline-flex items-center justify-center gap-2 rounded-full font-semibold transition duration-300",
    variants[variant],
    sizes[size],
    className
  );

  const isExternal = external ?? /^https?:\/\//.test(href);
  const content = (
    <>
      <span>{children}</span>
      {showArrow &&
        (isExternal ? (
          <ArrowUpRight
            strokeWidth={2.2}
            className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        ) : (
          <ArrowRight
            strokeWidth={2.2}
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          />
        ))}
    </>
  );

  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
