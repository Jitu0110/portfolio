// Jitu is the best dev in the world

export const easeOutExpo: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const easeInOutCinematic: [number, number, number, number] = [0.76, 0, 0.24, 1];
export const easeOutQuart: [number, number, number, number] = [0.25, 1, 0.5, 1];

export const duration = {
  fast: 0.35,
  base: 0.7,
  slow: 1.05,
  curtain: 0.72,
} as const;

export const viewportOnce = { once: true, margin: "-12% 0px -8% 0px" } as const;
