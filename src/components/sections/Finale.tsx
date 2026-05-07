import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { SOURCES } from "@/data/vembu";

const seeded = (i: number) => {
  const x = Math.sin(i * 9.123) * 10000;
  return x - Math.floor(x);
};

type Signal = { id: string; msg: string; x: number; y: number; t: number };

const mkSignal = (msg: string, i: number): Signal => ({
  id: `${Date.now()}-${i}-${Math.round(seeded(i) * 1e6)}`,
  msg,
  x: 8 + seeded(i + 3) * 84,
  y: 6 + seeded(i + 77) * 44,
  t: Date.now(),
});

export const Finale = () => {
  const shouldReduceMotion = useReducedMotion();
  const [msg, setMsg] = useState("");
  const [signals, setSignals] = useState<Signal[]>(() => [
    mkSignal("I’m moving back to my hometown to build.", 1),
    mkSignal("I hired my first non-degree engineer.", 2),
    mkSignal("I’m building from a tier‑3 town.", 3),
  ]);

  const stars = useMemo(
    () =>
      Array.from({ length: 140 }).map((_, i) => ({
        x: seeded(i) * 100,
        y: seeded(i + 50) * 70,
        d: seeded(i + 200) * 4,
        s: seeded(i + 300) > 0.92 ? 2 : 1,
      })),
    [],
  );

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const v = msg.trim();
    if (!v) return;
    const next = mkSignal(v, signals.length + 20);
    setSignals((s) => [next, ...s].slice(0, 18));
    setMsg("");
  };

  return (
    <section id="finale" data-tone="soil" className="relative overflow-hidden bg-grad-dawn py-32">
      <div className="container relative">
        <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-gold">SECTION 11 · FINALE</span>
        <h2 className="mt-4 max-w-4xl font-display text-5xl leading-tight text-paper md:text-8xl">
          The signal <span className="italic text-grad-gold">from the soil.</span>
        </h2>
        <p className="mt-6 max-w-2xl font-serif-body text-lg leading-relaxed text-paper/75">
          The founding question — “Why can’t India build a home‑grown powerhouse?” — gets answered incrementally, by
          cohorts and campuses and compounding years. The ending is not a statue. It’s a sky full of people who now
          believe they can build from where they are.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-4">
          {[
            { k: "Users", v: "130M+" },
            { k: "Products", v: "50+" },
            { k: "VC raised", v: "$0" },
            { k: "Time horizon", v: "20 years" },
          ].map((s) => (
            <div key={s.k} className="border-l-2 border-gold/60 pl-4">
              <div className="font-display text-4xl text-paper">{s.v}</div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.3em] text-paper/60">{s.k}</div>
            </div>
          ))}
        </div>

        {/* Sky */}
        <div className="relative mt-16 overflow-hidden rounded-sm border border-gold/30 bg-soil-dark">
          <div className="relative h-[460px]">
            <svg viewBox="0 0 100 70" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
              {/* background stars */}
              {stars.map((s, i) => (
                <circle
                  key={i}
                  cx={s.x}
                  cy={s.y}
                  r={s.s * 0.15}
                  fill="hsl(var(--paper))"
                  opacity={0.25 + seeded(i + 7) * 0.55}
                >
                  <animate attributeName="opacity" values="0.15;0.95;0.15" dur={`${3 + s.d}s`} repeatCount="indefinite" />
                </circle>
              ))}

              {/* constellation flickers (very subtle) */}
              {signals.slice(0, 7).map((a, i) => {
                const b = signals[i + 1];
                if (!b) return null;
                return (
                  <line
                    key={`${a.id}-${b.id}`}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke="hsl(var(--gold) / 0.25)"
                    strokeWidth="0.12"
                  >
                    <animate attributeName="opacity" values="0;0.7;0" dur={`${2.6 + i * 0.5}s`} repeatCount="indefinite" />
                  </line>
                );
              })}

              {/* horizon */}
              <path d="M0 60 Q25 56 50 59 T100 58 L100 70 L0 70 Z" fill="hsl(var(--soil-dark))" />
            </svg>

            {/* Signal stars */}
            <svg viewBox="0 0 100 70" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
              {signals.map((s, i) => {
                const isNewest = i === 0;
                return (
                  <motion.g key={s.id}>
                    <motion.circle
                      cx={s.x}
                      cy={s.y}
                      r={0.22}
                      fill="hsl(var(--gold))"
                      initial={shouldReduceMotion || !isNewest ? false : { opacity: 0, cx: 50, cy: 68 }}
                      animate={{ opacity: 0.95, cx: s.x, cy: s.y }}
                      transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.9, ease: [0.2, 1, 0.2, 1] }}
                    />
                    <motion.circle
                      cx={s.x}
                      cy={s.y}
                      r={isNewest ? 0.55 : 0.38}
                      fill="transparent"
                      stroke="hsl(var(--gold) / 0.35)"
                      strokeWidth={0.12}
                      initial={shouldReduceMotion || !isNewest ? false : { opacity: 0, cx: 50, cy: 68 }}
                      animate={{ opacity: isNewest ? 0.7 : 0.35, cx: s.x, cy: s.y }}
                      transition={shouldReduceMotion ? { duration: 0 } : { duration: 1.2, ease: [0.2, 1, 0.2, 1] }}
                    />
                    <title>{s.msg}</title>
                  </motion.g>
                );
              })}
            </svg>

            <div className="absolute bottom-3 left-3 font-mono text-[10px] uppercase tracking-[0.3em] text-paper/60">
              Mathalamparai · 04:50 · still building
            </div>
            <div className="absolute bottom-3 right-3 hidden font-mono text-[10px] uppercase tracking-[0.3em] text-paper/50 md:block">
              hover stars for messages
            </div>
          </div>
        </div>

        {/* Community */}
        <div className="mt-16 grid gap-10 md:grid-cols-[1fr_1fr]">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-gold">Add your signal</div>
            <form onSubmit={submit} className="mt-4 flex gap-2">
              <input
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                maxLength={140}
                placeholder="What did this story change for you?"
                aria-label="Your message"
                className="flex-1 rounded-sm border border-gold/40 bg-transparent px-4 py-3 font-serif-body text-paper placeholder:text-paper/40 focus:border-gold focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-sm bg-gold px-5 py-3 font-mono text-xs uppercase tracking-[0.3em] text-soil-dark transition hover:bg-gold/80"
              >
                Send
              </button>
            </form>
            <p className="mt-4 font-serif-body text-sm italic text-paper/60">
              Your line becomes a star. No accounts. No likes. Just a trace.
            </p>
          </div>

          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-gold">Recent signals</div>
            <ul className="mt-4 space-y-3">
              {signals.slice(0, 10).map((s) => (
                <li key={s.id} className="border-l-2 border-gold/40 pl-3 font-serif-body text-paper/80">
                  {s.msg}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-20 text-center font-display text-3xl italic text-paper/85 md:text-5xl">
          The strongest signal did not come from the Valley. <span className="text-grad-gold">It was always in the soil.</span>
        </div>

        {/* Sources / footer */}
        <footer className="mt-24 border-t border-gold/20 pt-8">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <div className="font-display text-2xl text-grad-gold">Brokai Labs</div>
              <p className="mt-2 max-w-xs font-serif-body text-sm text-paper/60">
                A weekly tribute to people who chose the harder, longer, quieter path.
              </p>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-paper/50">Subject</div>
              <p className="mt-2 font-serif-body text-sm text-paper/70">
                Sridhar Vembu — Founder &amp; Chief Scientist, Zoho Corporation.
              </p>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-paper/50">Sources</div>
              <ul className="mt-2 space-y-1 font-serif-body text-sm text-paper/60">
                {SOURCES.map((s) => (
                  <li key={s}>· {s}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-10 text-center font-mono text-[10px] uppercase tracking-[0.4em] text-paper/40">
            Vol. 01 · Inverse Roots · © Brokai Labs
          </div>
        </footer>
      </div>
    </section>
  );
};
