import { animate, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import { EASE_OUT } from "@/lib/motion";

type CountUpProps = {
  value: number;
  /** Lance l'animation quand l'élément est visible. */
  active?: boolean;
  duration?: number;
  delay?: number;
  format?: (value: number) => string;
  className?: string;
};

const defaultFormat = (v: number) => new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 }).format(Math.round(v)).replace(/\u202F/g, "\u00A0");

/**
 * Compteur : part de 0 à la première apparition, puis glisse d'une valeur à l'autre.
 * La valeur finale est toujours dans le DOM pour les lecteurs d'écran.
 */
export function CountUp({ value, active = true, duration = 0.9, delay = 0, format = defaultFormat, className }: CountUpProps) {
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(reduced ? value : 0);
  const current = useRef(reduced ? value : 0);
  const started = useRef(false);

  useEffect(() => {
    if (reduced) {
      current.current = value;
      setDisplay(value);
      return;
    }
    if (!active) return;
    const first = !started.current;
    started.current = true;
    const controls = animate(current.current, value, {
      duration: first ? duration : 0.35,
      delay: first ? delay : 0,
      ease: EASE_OUT,
      onUpdate: (latest) => {
        current.current = latest;
        setDisplay(latest);
      },
    });
    return () => controls.stop();
  }, [active, delay, duration, reduced, value]);

  return (
    <span className={className}>
      <span aria-hidden="true" className="tnum">
        {format(display)}
      </span>
      <span className="sr-only">{format(value)}</span>
    </span>
  );
}
