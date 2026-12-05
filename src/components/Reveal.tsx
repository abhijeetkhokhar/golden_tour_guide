import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

// Gentle, one-time entrance: 12px rise, 450ms. Reduced-motion users get no movement
// (MotionConfig reducedMotion="user" at the root).
const makeVariants = (delay: number): Variants => ({
  // 0.001 instead of 0: looks identical, but browsers treat fully transparent text as "not painted",
  // which would make Google measure the page as loading only after the animation runs.
  hidden: { opacity: 0.001, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1], delay },
  },
});

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      variants={makeVariants(delay)}
      className={className}
    >
      {children}
    </motion.div>
  );
}
