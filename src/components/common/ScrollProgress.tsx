import { motion, useScroll } from "motion/react";

/** Thin reading-progress bar pinned under the header. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-coral"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
