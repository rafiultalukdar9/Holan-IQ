/** Equivalent of jQuery's default "swing" easing. */
export const swing = (t: number): number => 0.5 - Math.cos(t * Math.PI) / 2

/** Smooth ease-in-out used for the circular progress rings. */
export const easeInOutCubic = (t: number): number =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
