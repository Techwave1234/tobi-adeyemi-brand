import { ButtonLink } from "@/components/button-link";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden bg-ink pb-20 pt-28">
      <div className="absolute inset-0 bg-grid opacity-35" aria-hidden="true" />
      <div
        className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/15 blur-[120px]"
        aria-hidden="true"
      />

      <div className="container-shell relative text-center">
        <p className="font-display text-7xl font-extrabold tracking-tightest text-gold sm:text-8xl">
          404
        </p>
        <h1 className="mx-auto mt-4 max-w-2xl text-balance text-3xl font-bold tracking-tightest text-cream sm:text-5xl">
          This page took a different path.
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-cream/60">
          The link may be old, or the page may have moved. Head back home or
          browse the courses.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/" size="lg">
            Back home
          </ButtonLink>
          <ButtonLink href="/courses" variant="outline" size="lg">
            Explore courses
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
