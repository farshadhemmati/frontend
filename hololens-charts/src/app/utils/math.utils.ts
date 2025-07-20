export const lerpAngle = (a: number, b: number, t: number): number => {
  const x1 = Math.cos(a);
  const y1 = Math.sin(a);
  const x2 = Math.cos(b);
  const y2 = Math.sin(b);

  const x = lerp(x1, x2, t);
  const y = lerp(y1, y2, t);

  return Math.atan2(y, x);
};

const lerp = (a: number, b: number, t: number): number => {
  return a + (b - a) * t;
};
