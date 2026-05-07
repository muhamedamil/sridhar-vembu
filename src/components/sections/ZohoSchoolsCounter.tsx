import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Slider } from "@/components/ui/slider";

// Cohort growth model — illustrative.
// 2005: 6 students → ~2k+ graduates by ~2026 (cap visual dots for performance).
const cohortFor = (year: number) => {
  const t = Math.max(0, year - 2005);
  return Math.round(6 * Math.pow(1.32, t));
};

const seeded = (i: number) => {
  const x = Math.sin(i * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

type Avatar = { id: string; tag: string; leader: boolean };

export const ZohoSchoolsCounter = () => {
  const shouldReduceMotion = useReducedMotion();
  const [year, setYear] = useState<number[]>([2005]);
  const y = year[0];
  const count = useMemo(() => cohortFor(y), [y]);
  const pct = Math.min(10, ((y - 2005) / (2026 - 2005)) * 10);

  const rendered = Math.min(count, 240);
  const extra = Math.max(0, count - rendered);

  const avatars: Avatar[] = useMemo(() => {
    return Array.from({ length: 240 }).map((_, i) => {
      const r = seeded(i);
      const leader = seeded(i + 800) > 0.94;
      const tag =
        r > 0.92
          ? "Team lead — Mail"
          : r > 0.86
            ? "Security engineer"
            : r > 0.78
              ? "Product engineer"
              : r > 0.68
                ? "Support specialist"
                : r > 0.58
                  ? "UX designer"
                  : "Apprentice";
      return { id: `a${i}`, tag, leader };
    });
  }, []);

  const leadershipOn = y >= 2020;
  const showTags = y >= 2015;

  return (
    <section id="schools-counter" data-tone="soil" className="relative overflow-hidden bg-soil-mid py-32">
      <div className="container relative">
        <div className="mb-12">
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-gold">
            SECTION 06 · ZOHO SCHOOLS COUNTER
          </span>
          <h2 className="mt-4 max-w-4xl font-display text-5xl leading-tight text-paper md:text-7xl">
            From 6 kids <span className="italic text-grad-gold">to hundreds.</span>
          </h2>
          <p className="mt-6 max-w-2xl font-serif-body text-lg leading-relaxed text-paper/80">
            Scrub the years. Watch the cohort grid thicken. The point isn’t the number — it’s the replacement of a
            conventional “college + loan + placement” pipeline with paid, contextual learning and real work.
          </p>
        </div>

        <div className="rounded-sm border border-gold/30 bg-soil-dark/60 p-6 md:p-8">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.35em] text-paper/55">Year</div>
              <div className="mt-2 font-display text-6xl text-grad-gold">{y}</div>
              <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.35em] text-paper/45">
                2005 → now
              </div>
            </div>
            <div className="text-right">
              <div className="font-mono text-[10px] uppercase tracking-[0.35em] text-paper/55">Total graduates</div>
              <div className="mt-2 font-display text-5xl text-paper">{count.toLocaleString()}</div>
              <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.35em] text-gold/80">
                ~{pct.toFixed(1)}% of workforce (illustrative)
              </div>
            </div>
            <div className="w-full md:max-w-[520px]">
              <Slider value={year} onValueChange={setYear} min={2005} max={2026} step={1} aria-label="Zoho Schools timeline slider" />
              <div className="mt-2 flex justify-between font-mono text-[10px] uppercase tracking-[0.35em] text-paper/45">
                <span>2005 · 6 students</span>
                <span>2026 · compounding</span>
              </div>
            </div>
          </div>

          <div className="mt-10 rounded-sm border border-border/40 bg-soil-dark/70 p-5">
            <div className="mb-4 flex items-center justify-between">
              <div className="font-mono text-[10px] uppercase tracking-[0.35em] text-paper/55">Cohort grid</div>
              <div className="font-mono text-[10px] uppercase tracking-[0.35em] text-paper/55">
                showing <span className="text-gold">{rendered}</span>
                {extra > 0 ? ` + ${extra.toLocaleString()} more` : ""}
              </div>
            </div>

            <div className="grid grid-cols-[repeat(20,minmax(0,1fr))] gap-2 sm:grid-cols-[repeat(24,minmax(0,1fr))]">
              {avatars.slice(0, rendered).map((a, i) => {
                const leader = leadershipOn && a.leader;
                return (
                  <motion.div
                    key={a.id}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={shouldReduceMotion ? { duration: 0 } : { delay: Math.min(i * 0.004, 0.6), duration: 0.26 }}
                    className="group relative"
                  >
                    <div
                      className={`mx-auto h-3.5 w-3.5 rounded-full ${leader ? "bg-gold" : "bg-gold/75"} ${
                        leader ? "shadow-[0_0_30px_hsl(var(--gold)/0.22)]" : ""
                      }`}
                    />
                    {leader && <div className="pointer-events-none absolute inset-0 rounded-full ring-2 ring-gold/35" />}
                    {showTags && (
                      <div className="pointer-events-none absolute left-1/2 top-5 w-max -translate-x-1/2 whitespace-nowrap rounded-sm border border-gold/20 bg-soil-dark/80 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.35em] text-paper/70 opacity-0 transition group-hover:opacity-100">
                        {a.tag}
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-6 grid gap-3 border-t border-border/40 pt-5 md:grid-cols-3">
              {[
                { k: "Stipend", v: "Paid to learn" },
                { k: "Filter", v: "Proof, not paper" },
                { k: "Outcome", v: "Work, not waiting" },
              ].map((s) => (
                <div key={s.k} className="border-l-2 border-gold/40 pl-4">
                  <div className="font-mono text-[10px] uppercase tracking-[0.35em] text-paper/55">{s.k}</div>
                  <div className="mt-2 font-display text-2xl text-paper">{s.v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-10 max-w-2xl font-hand text-3xl text-gold">
          Not because they had to. Because they chose to learn.
        </p>
      </div>
    </section>
  );
};
