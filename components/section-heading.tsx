import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow ? (
        <span className={tone === "light" ? "eyebrow" : "eyebrow-dark"}>
          <span className="h-px w-6 bg-current" aria-hidden="true" />
          {eyebrow}
        </span>
      ) : null}
      <h2
        className={cn(
          "mt-4 text-balance text-3xl font-bold tracking-tightest sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]",
          tone === "light" ? "text-cream" : "text-ink"
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-5 text-pretty text-base leading-7 sm:text-lg",
            tone === "light" ? "text-cream/65" : "text-ink/65"
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
