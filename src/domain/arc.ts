/** A point on a circle of the given radius around (0, 0). Angle 0 is 12 o'clock, clockwise, in turns. */
export function point(radius: number, turns: number): [number, number] {
  const a = turns * 2 * Math.PI;
  const round = (n: number) => Math.round(n * 100) / 100 || 0;
  return [round(radius * Math.sin(a)), round(-radius * Math.cos(a))];
}

/** SVG path for part of a ring, from turn a to turn b (less than a whole turn). */
export function ringSlice(inner: number, outer: number, a: number, b: number): string {
  const large = b - a > 0.5 ? 1 : 0;
  return [
    `M${point(outer, a)}`,
    `A${outer},${outer} 0 ${large} 1 ${point(outer, b)}`,
    `L${point(inner, b)}`,
    `A${inner},${inner} 0 ${large} 0 ${point(inner, a)}`,
    'Z',
  ].join(' ');
}
