import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useMemo, useRef, useState } from "react";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { BrokenTypewriter } from "@/components/motion/BrokenTypewriter";

const VC_OUTCOMES = [
  "Series A. Board seats traded for survival.",
  "Hire to plan, not to need.",
  "Pressure to chase a rebound that never comes.",
  "Year 5: a forced exit. Founders diluted.",
];
const BUILD_OUTCOMES = [
  "Refuse capital. Cut nothing essential.",
  "2002 — pivot to ManageEngine.",
  "2005 — Zoho.com cloud SaaS begins.",
  "Decades later: still bootstrapped. Still not for sale.",
];

type Choice = "vc" | "build" | null;

export const FirstRiskAndCliff = () => {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const boothOpacity = useTransform(scrollYProgress, [0, 0.35, 0.55], [1, 0.35, 0.18]);
  const boothBlur = useTransform(scrollYProgress, [0, 0.35, 0.55], ["blur(0px)", "blur(0.8px)", "blur(1.4px)"]);
  // Pull the "cliff" content in sooner so the scene never feels empty under the booth.
  const chartOpacity = useTransform(scrollYProgress, [0.12, 0.32], [0, 1]);
  const chartY = useTransform(scrollYProgress, [0.12, 0.32], [22, 0]);
  const draw = useTransform(scrollYProgress, [0.12, 0.5], [0, 1]);

  const [choice, setChoice] = useState<Choice>(null);
  const [hover, setHover] = useState<Exclude<Choice, null> | null>(null);

  const timeline = useMemo(() => {
    if (hover === "vc") {
      return [
        { x: 56, y: 18, t: "Board meeting silhouettes" },
        { x: 72, y: 28, t: "Headcount spike" },
        { x: 86, y: 38, t: "Exit?" },
      ];
    }
    if (hover === "build" || choice === "build") {
      return [
        { x: 58, y: 18, t: "ManageEngine 2002" },
        { x: 72, y: 30, t: "Zoho.com 2005" },
        { x: 86, y: 42, t: "Suite compounding" },
      ];
    }
    return [];
  }, [choice, hover]);

  return (
    <section id="first-risk" data-tone="silicon" className="relative overflow-hidden bg-silicon-dark py-32">
      <div className="container mb-12">
        <div className="flex items-baseline justify-between gap-6">
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-gold/70">
            SECTION 03 · FIRST RISK &amp; THE CLIFF
          </span>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.3em] text-paper/40 md:block">
            1996 → 2001
          </span>
        </div>
        <h2 className="mt-4 max-w-4xl font-display text-5xl leading-tight text-paper md:text-7xl">
          From trade-show booth <span className="italic text-grad-gold">to zero.</span>
        </h2>
        <p className="mt-6 max-w-2xl font-serif-body text-lg leading-relaxed text-paper/70">
          Compress the myth into one moment: a Princeton PhD in a salesman badge, a telecom boom that looked like proof,
          and a crash that forced a single question — do you borrow time, or build more time?
        </p>
      </div>

      <div ref={ref} className="relative h-[180vh]">
        <div className="sticky top-0 h-screen">
          <div className="container relative h-full py-10">
            {/* Booth band */}
            <motion.div
              style={shouldReduceMotion ? { opacity: 1 } : { opacity: boothOpacity, filter: boothBlur }}
              className="relative overflow-hidden rounded-sm border border-gold/25 bg-silicon-mid/25"
            >
              <div className="flex items-center justify-between px-5 py-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.35em] text-paper/60">
                  The booth · Atlanta · 1996
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.35em] text-paper/50">
                  AdventNet · SNMP network management
                </div>
              </div>

              <div className="relative aspect-[16/5] overflow-hidden bg-gradient-to-b from-silicon-dark/60 via-silicon-mid/25 to-transparent">
                <svg viewBox="0 0 100 30" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="boothGlow" x1="0" x2="1">
                      <stop offset="0" stopColor="hsl(var(--silicon-accent) / 0.0)" />
                      <stop offset="0.5" stopColor="hsl(var(--gold) / 0.22)" />
                      <stop offset="1" stopColor="hsl(var(--gold) / 0.0)" />
                    </linearGradient>
                  </defs>
                  <rect
                    x="6"
                    y="6"
                    width="88"
                    height="12"
                    rx="0.4"
                    fill="none"
                    stroke="hsl(var(--gold) / 0.45)"
                    strokeWidth="0.35"
                  />
                  <rect x="10" y="20" width="80" height="1.2" fill="url(#boothGlow)" opacity="0.7" />
                  <text
                    x="50"
                    y="12"
                    textAnchor="middle"
                    fill="hsl(var(--paper))"
                    fontSize="2.8"
                    fontFamily="Playfair Display"
                    fontStyle="italic"
                  >
                    AdventNet
                  </text>
                  <text
                    x="50"
                    y="16"
                    textAnchor="middle"
                    fill="hsl(var(--paper) / 0.65)"
                    fontSize="1.5"
                    fontFamily="IBM Plex Mono"
                    letterSpacing="1.5"
                  >
                    PRINCETON PHD · SALESMAN BADGE
                  </text>
                  {/* Lone figure */}
                  <circle cx="50" cy="25" r="1.2" fill="hsl(var(--paper) / 0.85)" />
                  <rect x="48.8" y="26.3" width="2.4" height="3.3" fill="hsl(var(--paper) / 0.75)" />
                </svg>

                {/* Hotspots */}
                <div className="absolute inset-0">
                  {[
                    {
                      x: "26%",
                      y: "46%",
                      label: "Princeton PhD in a salesman badge",
                      body: "The first job wasn’t research. It was asking strangers to care.",
                    },
                    {
                      x: "52%",
                      y: "62%",
                      label: "SNMP manuals, taped together",
                      body: "The first product was unglamorous — but real.",
                    },
                    {
                      x: "76%",
                      y: "52%",
                      label: "First contract conversations",
                      body: "Bootstrapped from savings. No VC. No angels.",
                    },
                  ].map((h) => (
                    <HoverCard key={h.label} openDelay={120} closeDelay={80}>
                      <HoverCardTrigger asChild>
                        <button
                          type="button"
                          className="absolute grid h-7 w-7 place-items-center rounded-full border border-gold/40 bg-silicon-dark/35 text-gold/80 shadow-[0_0_0_3px_hsl(var(--gold)/0.08)] transition hover:bg-silicon-dark/55 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                          style={{ left: h.x, top: h.y, transform: "translate(-50%,-50%)" }}
                          aria-label={h.label}
                        >
                          <span className="block h-1.5 w-1.5 rounded-full bg-gold" />
                        </button>
                      </HoverCardTrigger>
                      <HoverCardContent className="border-gold/25 bg-silicon-dark/95 text-paper shadow-[0_30px_80px_-20px_hsl(0_0%_0%/0.7)]">
                        <div className="font-mono text-[10px] uppercase tracking-[0.35em] text-gold/80">{h.label}</div>
                        <p className="mt-2 font-serif-body text-sm leading-relaxed text-paper/75">{h.body}</p>
                      </HoverCardContent>
                    </HoverCard>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Cliff + choice */}
            <motion.div style={shouldReduceMotion ? undefined : { opacity: chartOpacity, y: chartY }} className="mt-10">
              <div className="rounded-sm border border-border/40 bg-background/45 p-6">
                <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.35em] text-paper/55">
                  <span>Revenue · 1996 — 2001</span>
                  <span className="text-destructive/90">the cliff</span>
                </div>

                <div className="relative">
                  <svg viewBox="0 0 400 130" className="h-36 w-full">
                    <defs>
                      <linearGradient id="revGrad" x1="0" x2="1">
                        <stop offset="0" stopColor="hsl(var(--paper) / 0.25)" />
                        <stop offset="0.55" stopColor="hsl(var(--gold) / 0.65)" />
                        <stop offset="1" stopColor="hsl(var(--destructive) / 0.7)" />
                      </linearGradient>
                    </defs>
                    <motion.path
                      d="M 10 98 L 82 82 L 154 62 L 226 40 L 284 110 L 340 122 L 390 124"
                      fill="none"
                      stroke="url(#revGrad)"
                      strokeWidth="2.2"
                      style={shouldReduceMotion ? undefined : { pathLength: draw }}
                    />
                    <path
                      d="M 10 98 L 82 82 L 154 62 L 226 40 L 284 110 L 340 122 L 390 124 L 390 126 L 10 126 Z"
                      fill="hsl(var(--destructive) / 0.10)"
                    />
                    <line x1="10" y1="126" x2="390" y2="126" stroke="hsl(var(--border) / 0.75)" strokeWidth="0.7" />
                    {["1996", "1998", "2000", "2001"].map((y, i) => (
                      <text
                        key={y}
                        x={10 + i * 126}
                        y="129"
                        fill="hsl(var(--paper) / 0.55)"
                        fontSize="7"
                        fontFamily="IBM Plex Mono"
                      >
                        {y}
                      </text>
                    ))}
                    {/* hover/choice timeline */}
                    {timeline.map((t) => (
                      <g key={t.t}>
                        <circle
                          cx={t.x * 4}
                          cy={t.y * 3}
                          r="2"
                          fill={hover === "vc" ? "hsl(var(--silicon-accent))" : "hsl(var(--gold))"}
                          opacity="0.8"
                        />
                        <text
                          x={t.x * 4 + 8}
                          y={t.y * 3 + 2.2}
                          fontSize="6"
                          fontFamily="IBM Plex Mono"
                          fill="hsl(var(--paper) / 0.7)"
                        >
                          {t.t}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>

                <p className="mt-3 max-w-2xl font-serif-body italic text-paper/65">
                  “Business pretty much dried up.” VCs were available as a lifeline. He refused them — on purpose.
                </p>

                <div className="mt-6 max-w-3xl rounded-sm border border-gold/25 bg-background/20 p-5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.35em] text-paper/45">The refusal</div>
                  <div className="mt-3 font-display text-2xl italic leading-snug text-paper md:text-3xl">
                    <BrokenTypewriter text="So, like a good man, I said no." />
                  </div>
                </div>
              </div>

              <div className="mt-10">
                <div className="mb-5 font-mono text-[11px] uppercase tracking-[0.35em] text-gold/75">
                  Choose the door
                </div>
                <div className="grid gap-6 md:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setChoice("vc")}
                    onMouseEnter={() => setHover("vc")}
                    onMouseLeave={() => setHover(null)}
                    className={`group rounded-sm border p-8 text-left transition ${
                      choice === "vc"
                        ? "border-silicon-accent bg-silicon-mid/45"
                        : "border-border/40 bg-card/25 hover:border-silicon-accent/60"
                    }`}
                  >
                    <div className="font-mono text-[10px] uppercase tracking-[0.35em] text-silicon-accent">Take the VC</div>
                    <div className="mt-3 font-display text-3xl text-paper">Borrow time.</div>
                    <div className="mt-2 font-serif-body text-paper/60">Survive on someone else’s calendar.</div>
                    {choice === "vc" && (
                      <ul className="mt-6 space-y-2 font-serif-body text-paper/80">
                        {VC_OUTCOMES.map((t, i) => (
                          <motion.li
                            key={t}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.12 }}
                            className="border-l-2 border-silicon-accent/60 pl-3 text-sm"
                          >
                            {t}
                          </motion.li>
                        ))}
                      </ul>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setChoice("build")}
                    onMouseEnter={() => setHover("build")}
                    onMouseLeave={() => setHover(null)}
                    className={`group rounded-sm border p-8 text-left transition ${
                      choice === "build"
                        ? "border-gold bg-soil-mid/40 glow-gold"
                        : "border-border/40 bg-card/25 hover:border-gold/60"
                    }`}
                  >
                    <div className="font-mono text-[10px] uppercase tracking-[0.35em] text-gold">Build</div>
                    <div className="mt-3 font-display text-3xl text-paper">Build your way out.</div>
                    <div className="mt-2 font-serif-body text-paper/60">Slower. Quieter. Yours.</div>
                    {choice === "build" && (
                      <ul className="mt-6 space-y-2 font-serif-body text-paper/80">
                        {BUILD_OUTCOMES.map((t, i) => (
                          <motion.li
                            key={t}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.12 }}
                            className="border-l-2 border-gold/60 pl-3 text-sm"
                          >
                            {t}
                          </motion.li>
                        ))}
                      </ul>
                    )}
                  </button>
                </div>

                {choice === "build" && (
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-8 font-hand text-3xl text-gold">
                    That refusal became an operating system.
                  </motion.p>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="container mt-10">
        <div className="grid gap-6 border-t border-border/40 pt-10 sm:grid-cols-3">
          {[
            { k: "Co-founded", v: "1996" },
            { k: "Capital raised", v: "$0" },
            { k: "Revenue cliff", v: "2001" },
          ].map((s) => (
            <div key={s.k}>
              <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-paper/40">{s.k}</div>
              <div className="mt-2 font-display text-3xl text-paper">{s.v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
