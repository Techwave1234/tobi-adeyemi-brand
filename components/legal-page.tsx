type LegalPageProps = {
  eyebrow: string;
  title: string;
  updated: string;
  children: React.ReactNode;
};

export function LegalPage({
  eyebrow,
  title,
  updated,
  children,
}: LegalPageProps) {
  return (
    <>
      <section className="relative overflow-hidden bg-ink pb-14 pt-32 sm:pb-16 sm:pt-40">
        <div
          className="absolute inset-0 bg-grid opacity-30"
          aria-hidden="true"
        />
        <div className="container-shell relative">
          <span className="eyebrow">
            <span className="h-px w-6 bg-current" aria-hidden="true" />
            {eyebrow}
          </span>
          <h1 className="mt-4 max-w-3xl text-balance text-4xl font-extrabold leading-[1.04] tracking-tightest text-cream sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 text-sm text-cream/45">Last updated: {updated}</p>
        </div>
      </section>

      <section className="bg-cream py-16 sm:py-20">
        <div className="container-shell max-w-4xl">
          <div className="legal-copy">{children}</div>
        </div>
      </section>
    </>
  );
}
