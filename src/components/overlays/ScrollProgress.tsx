import { motion, useScroll, useSpring } from "framer-motion";

export const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, { stiffness: 160, damping: 30, mass: 0.25 });

  return (
    <div aria-hidden="true" className="pointer-events-none fixed bottom-6 right-5 top-6 z-50 hidden w-1 md:block">
      <div className="absolute inset-0 rounded-full bg-gradient-to-b from-transparent via-paper/10 to-transparent" />
      <motion.div
        className="absolute bottom-0 left-0 right-0 origin-bottom rounded-full bg-gradient-to-t from-gold/80 via-paper/35 to-transparent shadow-[0_0_30px_hsl(var(--gold)/0.35)]"
        style={{ scaleY }}
      />
    </div>
  );
};
