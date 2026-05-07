import { motion, useReducedMotion } from "framer-motion";
import { useMemo, useState } from "react";
import { PHILOSOPHY } from "@/data/vembu";

const TENSIONS = [0.86, 0.78, 0.62, 0.92];

export const Philosophy = () => {
  const shouldReduceMotion = useReducedMotion();
  const [active, setActive] = useState<number | null>(null);

  const items = useMemo(() => PHILOSOPHY.map((p, i) => ({ ...p, tension: TENSIONS[i] ?? 0.7 })), []);

  return (
    <section id="philosophy" data-tone="mixed" className="relative overflow-hidden bg-background py-32">
      <div className="container relative">
        <div className="mb-12">
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-gold/70">
            SECTION 09 · THE PHILOSOPHY
          </span>
          <h2 className="mt-4 max-w-4xl font-display text-5xl leading-tight text-paper md:text-7xl">
            Patients vs <span className="italic text-grad-gold">patients.</span>
          </h2>
          <p className="mt-6 max-w-2xl font-serif-body text-lg leading-relaxed text-paper/70">
            Hover (or tap) a belief. Conventional wisdom appears beside it. The contrast is the content.
          </p>
        </div>

        <div className="space-y-10">
          {items.map((p, i) => {
            const isActive = active === i;
            return (
              <div
                key={p.sridhar}
                className="relative overflow-hidden rounded-sm border border-border/40 bg-card/20"
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive((v) => (v === i ? null : v))}
              >
                <button
                  type="button"
                  onClick={() => setActive((v) => (v === i ? null : i))}
                  className="block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  aria-expanded={isActive}
                >
                  <div className="relative min-h-[320px] px-6 py-10 md:min-h-[420px] md:px-10">
                    <motion.div
                      initial={false}
                      animate={{ opacity: isActive ? 0.08 : 1, y: isActive ? -6 : 0 }}
                      transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.25 }}
                      className="relative z-10"
                    >
                      <div className="font-mono text-[10px] uppercase tracking-[0.35em] text-gold/75">— Sridhar</div>
                      <p className="mt-4 max-w-4xl font-display text-3xl italic leading-snug text-paper md:text-5xl">
                        “{p.sridhar}”
                      </p>
                    </motion.div>

                    {/* Hover reveal */}
                    <motion.div
                      initial={false}
                      animate={{ opacity: isActive ? 1 : 0, pointerEvents: isActive ? "auto" : "none" }}
                      transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.2 }}
                      className="absolute inset-0 z-20 grid grid-cols-1 gap-px md:grid-cols-2"
                      aria-hidden={!isActive}
                    >
                      <motion.div
                        initial={false}
                        animate={{ x: isActive ? -10 : 0 }}
                        transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.25 }}
                        className="flex flex-col justify-end bg-silicon-mid/40 px-6 py-10 md:px-10"
                      >
                        <div className="font-mono text-[10px] uppercase tracking-[0.35em] text-paper/60">— The world</div>
                        <p className="mt-4 font-display text-2xl leading-snug text-paper/70 md:text-4xl">{p.world}</p>
                      </motion.div>
                      <motion.div
                        initial={false}
                        animate={{ x: isActive ? 10 : 0 }}
                        transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.25 }}
                        className="flex flex-col justify-end bg-soil-mid/35 px-6 py-10 md:px-10"
                      >
                        <div className="font-mono text-[10px] uppercase tracking-[0.35em] text-gold/70">— Sridhar</div>
                        <p className="mt-4 font-display text-2xl italic leading-snug text-paper md:text-4xl">“{p.sridhar}”</p>
                      </motion.div>
                    </motion.div>

                    {/* Tension meter */}
                    <div className="absolute bottom-5 left-6 right-6 z-30 md:left-10 md:right-10">
                      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.35em] text-paper/45">
                        <span>tension</span>
                        <span>{Math.round(p.tension * 100)}%</span>
                      </div>
                      <div className="mt-2 h-2 overflow-hidden rounded-full bg-border/40">
                        <motion.div
                          initial={false}
                          animate={{ width: `${(isActive ? p.tension : 0.5) * 100}%` }}
                          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.35, ease: [0.2, 1, 0.2, 1] }}
                          className="h-full bg-gradient-to-r from-paper/30 via-gold/60 to-destructive/70"
                        />
                      </div>
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-16 border-t border-border/40 pt-10">
          <div className="font-mono text-[10px] uppercase tracking-[0.35em] text-paper/50">Dateline</div>
          <p className="mt-3 font-display text-3xl italic text-grad-gold md:text-5xl">Contemplating death. Calmly.</p>
        </div>
      </div>
    </section>
  );
};
