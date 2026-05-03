export const MathUtils = {
  lerp: (a, b, n) => (1 - n) * a + n * b,
  map: (x, a, b, c, d) => ((x - a) * (d - c)) / (b - a) + c,
  getRandomFloat: (min, max) => (Math.random() * (max - min) + min).toFixed(2)
};
