export function EbookMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[300px]">
      <div
        className="absolute -inset-10 rounded-full bg-gold/25 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative aspect-[3/4] -rotate-3 rounded-l-md rounded-r-2xl bg-gradient-to-br from-ink-600 via-ink-800 to-ink-950 p-7 shadow-[30px_35px_70px_rgba(0,0,0,0.45)] ring-1 ring-white/10 transition duration-500 group-hover:rotate-0">
        <div
          className="absolute inset-y-0 left-0 w-3 rounded-l-md bg-gradient-to-b from-gold-200 via-gold-500 to-gold-700"
          aria-hidden="true"
        />
        <div
          className="absolute right-5 top-5 flex h-14 w-14 rotate-12 items-center justify-center rounded-full border border-gold/60 bg-gold text-[0.6rem] font-extrabold uppercase tracking-[0.14em] text-ink"
          aria-hidden="true"
        >
          Free
        </div>

        <div className="flex h-full flex-col justify-between pl-3">
          <div>
            <p className="text-[0.58rem] font-semibold uppercase tracking-[0.28em] text-gold">
              Free checklist
            </p>
            <p className="mt-5 max-w-[190px] font-display text-[2rem] font-extrabold leading-[1.02] tracking-tightest text-cream">
              The 7-Day Content Planner
            </p>
            <p className="mt-4 max-w-[170px] text-xs leading-5 text-cream/50">
              Turn scattered posting into a simple week that attracts buyers.
            </p>
          </div>

          <div>
            <div className="h-px w-10 bg-gold/60" aria-hidden="true" />
            <p className="mt-4 text-xs font-medium text-cream/60">
              Tobi Adeyemi
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
