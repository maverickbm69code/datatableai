import { m, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

import { EASE_OUT, REVEAL_VIEWPORT } from "@/lib/motion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
};

/** Apparition douce au défilement. Statique pour qui préfère moins d'animations. */
export function Reveal({ children, className, delay = 0, y = 18, duration = 0.6 }: RevealProps) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={REVEAL_VIEWPORT}
      transition={{ duration, delay, ease: EASE_OUT }}
    >
      {children}
    </m.div>
  );
}
