import { CalendarDays, FileText } from "lucide-react";

const days = [
  "The trust story",
  "The offer post",
  "The proof post",
  "The DM starter",
  "The objection post",
  "Behind the scenes",
  "The soft launch",
];

export function EbookMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[360px] py-4">
      <div
        className="absolute -inset-10 rounded-full bg-gold/25 blur-3xl"
        aria-hidden="true"
      />

      {/* Back sheet: a peek inside the planner */}
      <div className="absolute inset-x-8 bottom-2 top-10 rotate-[5deg] rounded-l-md rounded-r-2xl border border-white/10 bg-cream/95 p-6 shadow-[20px_30px_60px_rgba(0,0,0,0.35)]">
        <div className="flex items-center gap-2 text-gold-700">
          <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="text-[0.55rem] font-bold uppercase tracking-[0.22em]">
            Inside the planner
          </span>
        </div>
        <ul className="mt-5 space-y-2.5">
          {days.map((day, index) => (
            <li
              key={day}
              className="flex items-center gap-2 text-[0.68rem] font-medium text-ink/70"
            >
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-gold/15 text-[0.52rem] font-bold text-gold-700">
                {index + 1}
              </span>
              {day}
            </li>
          ))}
        </ul>
      </div>

      {/* Front cover */}
      <div className="relative mr-10 aspect-[3/4] -rotate-3 overflow-hidden rounded-l-md rounded-r-2xl bg-gradient-to-br from-ink-600 via-ink-800 to-ink-950 p-7 shadow-[30px_40px_80px_rgba(0,0,0,0.5)] ring-1 ring-white/10 transition duration-500 group-hover:-rotate-1 group-hover:scale-[1.015]">
        <div
          className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gold/25 blur-3xl"
          aria-hidden="true"
        />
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

        <div className="relative flex h-full flex-col justify-between pl-3">
          <div>
            <p className="text-[0.56rem] font-semibold uppercase tracking-[0.28em] text-gold">
              7-day action plan
            </p>
            <p className="mt-5 max-w-[200px] font-display text-[2.05rem] font-extrabold leading-[1.02] tracking-tightest text-cream">
              The 7-Day Content Planner
            </p>
            <p className="mt-4 max-w-[175px] text-xs leading-5 text-cream/55">
              One sharp post idea per day. One clear path to your next sale.
            </p>
          </div>

          <div>
            <div className="h-px w-10 bg-gold/60" aria-hidden="true" />
            <div className="mt-4 flex items-end justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-cream/65">
                  Tobi Adeyemi
                </p>
                <p className="mt-0.5 text-[0.6rem] text-cream/40">
                  Creator Economy Coach
                </p>
              </div>
              <span className="rounded-full border border-gold/25 bg-gold/10 px-2.5 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.14em] text-gold">
                Lagos
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating proof chip */}
      <div className="absolute -right-1 bottom-10 flex items-center gap-2.5 rounded-2xl border border-white/10 bg-ink/90 px-3.5 py-2.5 text-cream shadow-card backdrop-blur-xl sm:-right-3">
        <FileText className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
        <div>
          <p className="text-[0.64rem] font-semibold text-cream">
            Opens instantly
          </p>
          <p className="text-[0.58rem] text-cream/45">Read on your phone</p>
        </div>
      </div>
    </div>
  );
}
