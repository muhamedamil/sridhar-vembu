import { motion, useReducedMotion } from "framer-motion";
import { useCallback, useMemo, useRef, useState } from "react";
import { Slider } from "@/components/ui/slider";

type Beat = { at: number; text: string; x: string; y: string };

const BEATS: Beat[] = [
  { at: 0.22, text: "“Kids like you are rare here.”", x: "18%", y: "58%" },
  { at: 0.48, text: "“You will leave and never come back.”", x: "42%", y: "46%" },
  { at: 0.72, text: "“Don’t forget this village.”", x: "66%", y: "38%" },
];

export const Origin = () => {
  const shouldReduceMotion = useReducedMotion();
  const [scrub, setScrub] = useState<number[]>([12]);
  const progress = scrub[0] / 100;

  const mapRef = useRef<HTMLDivElement>(null);
  const scrubbing = useRef(false);

  const setFromPointer = useCallback((clientX: number) => {
    const el = mapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    setScrub([Math.round(p * 100)]);
  }, []);

  const onPointerDown = useCallback(
    (e: React.PointerEvent) => {
      scrubbing.current = true;
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
      setFromPointer(e.clientX);
    },
    [setFromPointer],
  );

  const onPointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!scrubbing.current) return;
      setFromPointer(e.clientX);
    },
    [setFromPointer],
  );

  const onPointerUp = useCallback(() => {
    scrubbing.current = false;
  }, []);

  const nodes = useMemo(
    () => [
      { id: "umayalpuram", label: "Umayalpuram", sub: "Where the music stayed.", x: 26, y: 62 },
      { id: "promise", label: "Thanjavur (village)", sub: "Where the promise was made.", x: 44, y: 52 },
    ],
    [],
  );

  const roadOpacity = Math.max(0, (progress - 0.84) / 0.16);

  return (
    <section id="origin" data-tone="soil" className="relative overflow-hidden bg-soil-dark py-32">
      <div className="container relative">
        <div className="mb-14 max-w-3xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-gold/70">
            SECTION 02 · ORIGIN · THE PROMISE
          </span>
          <h2 className="mt-4 font-display text-5xl leading-tight text-paper md:text-7xl">
            Thanjavur. Tamil medium. <span className="italic text-grad-gold">The vow.</span>
          </h2>
          <p className="mt-6 max-w-2xl font-serif-body text-lg leading-relaxed text-paper/70">
            Not poverty porn. Constraint. Merit. A boy from Tamil-medium government schools who broke into IIT with an
            All-India Rank of 27 — and a quiet sentence from an old woman that he carried for decades.
          </p>
        </div>

        <div className="grid gap-12 md:grid-cols-[1.3fr_1fr] md:items-start">
          {/* Map / scrub */}
          <div className="space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="font-mono text-[10px] uppercase tracking-[0.35em] text-paper/55">
                Memory scrub
              </div>
              <div className="w-full md:w-[340px]">
                <Slider value={scrub} onValueChange={setScrub} min={0} max={100} step={1} aria-label="Scrub through the promise" />
                <div className="mt-2 flex justify-between font-mono text-[10px] uppercase tracking-[0.35em] text-paper/45">
                  <span>River</span>
                  <span>Road</span>
                </div>
              </div>
            </div>

            <div
              ref={mapRef}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              className="relative aspect-[4/3] select-none overflow-hidden rounded-sm border border-border/40 bg-soil-mid/25"
              role="application"
              aria-label="Interactive map scrubber"
            >
              <div className="absolute inset-0 opacity-70 [background:radial-gradient(circle_at_25%_25%,hsl(var(--field-bright)/0.16),transparent_60%),radial-gradient(circle_at_80%_65%,hsl(var(--gold)/0.12),transparent_55%)]" />

              <svg viewBox="0 0 100 75" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
                <defs>
                  <pattern id="grid" width="6" height="6" patternUnits="userSpaceOnUse">
                    <path d="M 6 0 L 0 0 0 6" fill="none" stroke="hsl(var(--gold))" strokeWidth="0.12" opacity="0.12" />
                  </pattern>
                  <linearGradient id="ink" x1="0" x2="1">
                    <stop offset="0" stopColor="hsl(var(--paper) / 0.15)" />
                    <stop offset="0.55" stopColor="hsl(var(--gold) / 0.75)" />
                    <stop offset="1" stopColor="hsl(var(--paper) / 0.25)" />
                  </linearGradient>
                </defs>
                <rect width="100" height="75" fill="url(#grid)" />

                {/* river outline */}
                <path
                  d="M 6 58 C 20 52, 28 62, 40 54 C 52 46, 62 56, 74 44 C 84 34, 92 40, 98 30"
                  fill="none"
                  stroke="hsl(var(--paper) / 0.16)"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />

                {/* river ink */}
                <motion.path
                  d="M 6 58 C 20 52, 28 62, 40 54 C 52 46, 62 56, 74 44 C 84 34, 92 40, 98 30"
                  fill="none"
                  stroke="url(#ink)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  initial={false}
                  animate={{ pathLength: progress }}
                  transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.18, ease: "linear" }}
                />

                {/* road (exit transition) */}
                <motion.path
                  d="M 8 64 L 96 18"
                  fill="none"
                  stroke="hsl(var(--gold) / 0.65)"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  initial={false}
                  animate={{ opacity: roadOpacity }}
                  transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.22 }}
                />
              </svg>

              {/* nodes */}
              {nodes.map((n) => {
                const glow = Math.max(0, Math.min(1, (progress - 0.1) / 0.2));
                return (
                  <div
                    key={n.id}
                    className="absolute"
                    style={{ left: `${n.x}%`, top: `${n.y}%`, transform: "translate(-50%,-50%)" }}
                  >
                    <div className="relative">
                      <div
                        className="absolute inset-0 -translate-x-1/2 -translate-y-1/2 rounded-full"
                        style={{
                          left: "50%",
                          top: "50%",
                          width: 34,
                          height: 34,
                          background: "hsl(var(--gold) / 0.10)",
                          filter: "blur(0px)",
                          opacity: glow,
                        }}
                      />
                      <div className="h-3 w-3 rounded-full bg-gold shadow-[0_0_24px_hsl(var(--gold)/0.35)]" />
                    </div>
                    <div className="mt-2 w-max">
                      <div className="font-mono text-[10px] uppercase tracking-[0.35em] text-paper/80">{n.label}</div>
                      <div className="mt-1 font-serif-body text-sm italic text-paper/60">{n.sub}</div>
                    </div>
                  </div>
                );
              })}

              {/* beats */}
              {BEATS.map((b) => {
                const show = progress >= b.at;
                return (
                  <motion.div
                    key={b.text}
                    initial={false}
                    animate={{ opacity: show ? 1 : 0, y: show ? 0 : 8 }}
                    transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.25 }}
                    className="pointer-events-none absolute rounded-sm border border-gold/25 bg-soil-dark/60 px-3 py-2 font-hand text-xl text-paper/80 shadow-[0_30px_80px_-20px_hsl(0_0%_0%/0.55)]"
                    style={{ left: b.x, top: b.y, transform: "translate(-50%,-50%)" }}
                  >
                    {b.text}
                  </motion.div>
                );
              })}

              {/* Mridangam “photo frame” */}
              <motion.div
                initial={false}
                animate={{ rotate: progress > 0.34 ? -2 : 0 }}
                transition={shouldReduceMotion ? { duration: 0 } : { type: "spring", stiffness: 220, damping: 16 }}
                className="absolute right-4 top-4 w-[160px] rounded-sm border border-border/40 bg-soil-dark/60 p-3 shadow-[0_30px_80px_-20px_hsl(0_0%_0%/0.6)]"
              >
                <div className="flex items-center gap-3">
                  <svg width="26" height="26" viewBox="0 0 26 26" className="text-gold">
                    <ellipse cx="13" cy="13" rx="10" ry="8" fill="hsl(var(--gold) / 0.18)" stroke="hsl(var(--gold) / 0.7)" />
                    <path d="M6 13 L20 13" stroke="hsl(var(--gold) / 0.7)" strokeWidth="1.2" />
                  </svg>
                  <div className="min-w-0">
                    <div className="truncate font-mono text-[10px] uppercase tracking-[0.35em] text-paper/70">mridangam</div>
                    <div className="mt-1 font-serif-body text-xs italic text-paper/55">“The music stayed. I left.”</div>
                  </div>
                </div>
              </motion.div>

              {/* Exit: small cyclist on the new road */}
              <motion.div
                aria-hidden="true"
                initial={false}
                animate={{ opacity: roadOpacity, x: roadOpacity ? 0 : -10 }}
                transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.25 }}
                className="pointer-events-none absolute left-[12%] top-[78%]"
              >
                <svg width="44" height="28" viewBox="0 0 44 28" className="opacity-80">
                  <g fill="none" stroke="hsl(var(--paper) / 0.65)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="20" r="6" stroke="hsl(var(--gold) / 0.8)" />
                    <circle cx="30" cy="20" r="6" stroke="hsl(var(--gold) / 0.8)" />
                    <path d="M12 20 L18 10 L24 20 L30 20" />
                    <path d="M18 10 L27 10 L30 20" />
                  </g>
                </svg>
              </motion.div>
            </div>

            <div className="font-mono text-[10px] uppercase tracking-[0.35em] text-paper/45">
              Tip: drag the map (or use the slider).
            </div>
          </div>

          {/* Fact panel */}
          <div className="space-y-6">
            <div className="rounded-sm border border-border/40 bg-card/25 p-6">
              <div className="font-mono text-[10px] uppercase tracking-[0.35em] text-paper/55">Key facts</div>
              <ul className="mt-4 space-y-3 font-serif-body text-base leading-relaxed text-paper/70">
                <li>
                  Born in 1968 in Thanjavur district, Tamil Nadu — in a family of seven on a modest government salary.
                </li>
                <li>
                  Tamil-medium schooling. No metropolitan English advantage. Still cracked IIT-JEE with an All-India Rank
                  of 27.
                </li>
                <li>
                  Family roots near the Kaveri; a quiet tie to a deep Carnatic lineage he jokes “escaped” his side of
                  the family.
                </li>
              </ul>
            </div>

            <div className="rounded-sm border border-gold/25 bg-soil-mid/25 p-6">
              <div className="font-mono text-[10px] uppercase tracking-[0.35em] text-gold/80">The promise</div>
              <p className="mt-3 font-display text-2xl italic leading-snug text-paper md:text-3xl">
                “Don’t forget this village.”
              </p>
              <p className="mt-3 font-serif-body text-sm leading-relaxed text-paper/65">
                The kind of sentence that doesn’t sound like destiny until you see a one-way ticket, decades later.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
