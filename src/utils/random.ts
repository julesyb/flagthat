import { mulberry32 } from './fakeFlags';

/*
 * One swappable random source for question building. Normally Math.random;
 * inside withSeed() a seeded generator, so a friend given the same seed builds
 * exactly the same round (GeoFacts challenges).
 */
let source: () => number = Math.random;

export function random(): number {
  return source();
}

/** Runs fn with every random() call drawn from the seed, then restores Math.random. */
export function withSeed<T>(seed: number, fn: () => T): T {
  const previous = source;
  source = mulberry32(seed);
  try { return fn(); } finally { source = previous; }
}
