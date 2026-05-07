import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const MIN_MS = 1800;

export const PreDawnLoader = ({ onComplete }: { onComplete: () => void }) => {
  const reduce = useReducedMotion();
  const startedAt = useRef<number>(typeof performance !== "undefined" ? performance.now() : Date.now());

  useEffect(() => {
    let cancelled = false;

    const settle = async () => {
      try {
        if ("fonts" in document) {
          await document.fonts.ready;
        }
      } catch {
        // ignore
      }

      const handleComplete = () => {
        const elapsed = (typeof performance !== "undefined" ? performance.now() : Date.now()) - startedAt.current;
        const remaining = Math.max(0, MIN_MS - elapsed);
        window.setTimeout(() => {
          if (!cancelled) onComplete();
        }, remaining);
      };

      if (document.readyState === "complete") {
        handleComplete();
      } else {
        window.addEventListener("load", handleComplete, { once: true });
      }
    };

    void settle();
    return () => {
      cancelled = true;
    };
  }, [onComplete]);

  return (
    <motion.div
      aria-label="Loading"
      className="fixed inset-0 z-[60] grid place-items-center overflow-hidden bg-soil-dark"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
    >
      <div className="pointer-events-none absolute inset-0 bg-grad-dawn opacity-90" />
      <div className="pointer-events-none absolute inset-0 [background:radial-gradient(circle_at_50%_35%,hsl(var(--gold)/0.16),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 grain" />

      <motion.div 
        className="relative w-[min(520px,86vw)]"
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <div className="mb-8 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.45em] text-paper/60">
          <span>4:00 AM</span>
          <span>first light</span>
        </div>

        {/* Horizon progress line (narrative loading) */}
        <div className="relative h-[3px] overflow-hidden rounded-full bg-paper/10">
          <motion.div
            className="absolute inset-y-0 left-0 bg-gradient-to-r from-gold/70 via-paper/60 to-transparent"
            initial={{ width: "12%" }}
            animate={reduce ? { width: "95%" } : { width: ["12%", "35%", "65%", "95%"] }}
            transition={reduce ? { duration: 0 } : { duration: 2, ease: "easeInOut" }}
          />
        </div>

        {/* Single star */}
        <motion.div
          className="absolute -top-10 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-gold shadow-[0_0_30px_hsl(var(--gold)/0.6)]"
          initial={{ opacity: 0.4, y: 0 }}
          animate={reduce ? { opacity: 0.6 } : { opacity: [0.35, 0.9, 0.35], y: [0, -4, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div 
          className="mt-10 text-center font-display text-3xl italic text-paper/85"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 1.2 }}
        >
          He went the other way.
        </motion.div>
      </motion.div>
    </motion.div>
  );
};
