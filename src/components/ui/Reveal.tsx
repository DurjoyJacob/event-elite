"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ease } from "@/lib/motion";

type Props = { children: React.ReactNode; delay?: number; className?: string };

/** Scroll-triggered entrance, played once. Renders static content when the visitor prefers reduced motion. */
export function Reveal({ children, delay = 0, className }: Props) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease, delay }}
    >
      {children}
    </motion.div>
  );
}
