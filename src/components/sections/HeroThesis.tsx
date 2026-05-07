import {
  motion,
  useAnimate,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useCallback, useEffect, useRef } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import paddy from "@/assets/paddy-dawn.jpg";
import silicon from "@/assets/silicon-night.jpg";
import { HERO } from "@/data/vembu";

export const HeroThesis = () => {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  // “Opposite direction” in motion: the halves compress together, then the village wins the frame.
  const leftX = useTransform(scrollYProgress, [0, 0.45, 0.55], ["0%", "-8%", "0%"]);
  const rightX = useTransform(scrollYProgress, [0, 0.45, 0.55], ["0%", "8%", "0%"]);
  const seamOpacity = useTransform(scrollYProgress, [0, 0.55, 0.78], [1, 0.7, 0]);
  const leftFade = useTransform(scrollYProgress, [0.55, 0.92], [1, 0]);
  const zoomVillage = useTransform(scrollYProgress, [0.55, 1], [1, 1.12]);
  const warmBleed = useTransform(scrollYProgress, [0.55, 1], [0, 1]);

  const titleY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const titleX = useTransform(scrollYProgress, [0, 1], [0, 18]); // subtle “against the scroll” drift
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const cyclistX = useTransform(scrollYProgress, [0.05, 0.95], ["36%", "-36%"]);
  const cyclistScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const cyclistOpacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);

  // Subtle depth: pointer parallax + a warm spotlight.
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(45);

  const rotateXSpring = useSpring(rotateX, { stiffness: 160, damping: 26, mass: 0.5 });
  const rotateYSpring = useSpring(rotateY, { stiffness: 160, damping: 26, mass: 0.5 });
  const spotXSpring = useSpring(spotX, { stiffness: 120, damping: 22, mass: 0.4 });
  const spotYSpring = useSpring(spotY, { stiffness: 120, damping: 22, mass: 0.4 });

  const spotlight = useMotionTemplate`radial-gradient(700px circle at ${spotXSpring}% ${spotYSpring}%, hsl(var(--gold) / 0.14), transparent 55%)`;

  const onPointerMove = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      if (shouldReduceMotion) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      rotateY.set(px * 6);
      rotateX.set(-py * 4);
      spotX.set((px + 0.5) * 100);
      spotY.set((py + 0.5) * 100);
    },
    [rotateX, rotateY, shouldReduceMotion, spotX, spotY],
  );

  const onPointerLeave = useCallback(() => {
    rotateX.set(0);
    rotateY.set(0);
    spotX.set(50);
    spotY.set(45);
  }, [rotateX, rotateY, spotX, spotY]);

  // Stagger-in the thesis lines (under ~10s of scroll).
  const [scope, animate] = useAnimate();
  useEffect(() => {
    if (shouldReduceMotion || !scope.current) return;
    animate(
      "[data-hero-line]",
      { opacity: [0, 1], y: [16, 0] },
      { duration: 0.8, ease: [0.2, 1, 0.2, 1], delay: (i) => i * 0.12 },
    );
  }, [animate, scope, shouldReduceMotion]);

  return (
    <section id="hero" data-tone="mixed" ref={ref} className="relative h-[155vh] [perspective:1200px]">
      <motion.div
        className="sticky top-0 h-screen overflow-hidden [transform-style:preserve-3d]"
        style={shouldReduceMotion ? undefined : { rotateX: rotateXSpring, rotateY: rotateYSpring }}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
      >
        {/* Split background */}
        <motion.div style={{ x: leftX, opacity: leftFade }} className="absolute inset-y-0 left-0 w-1/2 overflow-hidden">
          <img src={silicon} alt="Silicon Valley at night" className="h-full w-full object-cover opacity-70" />
          <div className="absolute inset-0 bg-gradient-to-r from-silicon-dark/90 via-silicon-dark/40 to-transparent" />
        </motion.div>
        <motion.div
          style={{ x: rightX, scale: zoomVillage }}
          className="absolute inset-y-0 right-0 w-1/2 origin-right overflow-hidden"
        >
          <img src={paddy} alt="Paddy fields near Mathalamparai at dawn" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-l from-soil-dark/80 via-transparent to-transparent" />
        </motion.div>

        {/* Spotlight / depth */}
        {!shouldReduceMotion && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ backgroundImage: spotlight, mixBlendMode: "overlay" }}
          />
        )}

        {/* Center seam */}
        <motion.div aria-hidden="true" style={{ opacity: seamOpacity }} className="pointer-events-none absolute inset-y-0 left-1/2 w-px vline" />

        {/* Warm bleed (Valley → village) */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            opacity: warmBleed,
            background:
              "radial-gradient(circle at 60% 55%, hsl(var(--gold) / 0.25), transparent 55%), linear-gradient(90deg, transparent, hsl(var(--soil-warm) / 0.35))",
            mixBlendMode: "screen",
          }}
        />

        {/* Top bar */}
        <div className="absolute left-0 right-0 top-0 z-20 flex items-center justify-between px-6 py-5 md:px-10">
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-paper/70">{HERO.eyebrow}</span>
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-paper/70">SECTION 01 · HERO THESIS</span>
        </div>

        {/* Cyclist — scrubbed to scroll */}
        <motion.div
          aria-hidden="true"
          style={shouldReduceMotion ? undefined : { x: cyclistX, opacity: cyclistOpacity, scale: cyclistScale }}
          className="pointer-events-none absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
        >
          <svg width="220" height="140" viewBox="0 0 220 140" className="opacity-90 drop-shadow-[0_30px_70px_hsl(0_0%_0%/0.55)]">
            <g fill="none" stroke="hsl(var(--paper) / 0.7)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="70" cy="98" r="22" stroke="hsl(var(--gold) / 0.85)" />
              <circle cx="150" cy="98" r="22" stroke="hsl(var(--gold) / 0.85)" />
              <path d="M70 98 L95 70 L118 98 L150 98" />
              <path d="M95 70 L132 70 L150 98" />
              <path d="M118 98 L108 58" />
              <path d="M108 58 C102 46 96 42 88 40" />
              <path d="M108 58 C120 50 130 46 140 44" />
            </g>
          </svg>
        </motion.div>

        {/* Center content */}
        <motion.div
          style={{ y: titleY, x: titleX, opacity: contentOpacity }}
          className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center"
        >
          <span className="mb-6 font-hand text-2xl text-gold/80">your only job is to scroll</span>
          <h1 ref={scope} className="font-display text-[clamp(3rem,11vw,11rem)] font-black leading-[0.9] tracking-tight text-paper">
            <span data-hero-line className="block">
              He went
            </span>
            <span data-hero-line className="block italic text-grad-gold">
              the other way.
            </span>
          </h1>
          <p className="mt-10 max-w-2xl font-serif-body text-base leading-relaxed text-paper/80 md:text-lg">
            Sridhar Vembu. Founder of Zoho. Billionaire. Lives in a mud house in a Tamil village. Still building for the
            next decade.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.45em] text-paper/55">
            {["130M+ users", "50+ products", "$0 VC", "No IPO", "Not for sale"].map((t, i) => (
              <span key={t} className={i === 0 ? "" : "before:mx-3 before:content-['·'] before:text-paper/30"}>
                {t}
              </span>
            ))}
          </div>
          <p className="mt-6 max-w-3xl font-display text-xl italic text-paper/75 md:text-2xl">
            “Why does India export talent to global giants but fail to build a homegrown technology powerhouse?”
          </p>
          <div className="mt-10 font-mono text-[11px] uppercase tracking-[0.4em] text-paper/60">
            {HERO.name} &nbsp;·&nbsp; {HERO.role}
          </div>
        </motion.div>

        {/* Scroll cue */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.4em] text-paper/50 animate-drift">
          ↓ begin
        </div>
      </motion.div>
    </section>
  );
};
