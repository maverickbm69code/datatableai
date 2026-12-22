/** Courbe commune à toutes les animations d'apparition. */
export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Les animations se déclenchent une seule fois, un peu avant d'être entièrement visibles. */
export const REVEAL_VIEWPORT = { once: true, amount: 0.18 } as const;
