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

function shuffled<T>(items: readonly T[], rand: () => number): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/**
 * A pool in the order to deal it, given what was asked before (`asked`, ids
 * oldest first): never asked first, in random order, then the older half of
 * what was asked, shuffled, then the newer half, newest last. Nothing comes
 * back until everything else has had its turn, the last rounds stay at the
 * back, and a second pass doesn't deal the same groups in the same order.
 */
export function freshFirst<T>(pool: readonly T[], getId: (item: T) => string, asked: readonly string[], rand: () => number = random): T[] {
  const age = new Map<string, number>();
  asked.forEach((id, i) => age.set(id, i));
  const unseen = pool.filter((item) => !age.has(getId(item)));
  const seen = pool.filter((item) => age.has(getId(item))).sort((a, b) => age.get(getId(a))! - age.get(getId(b))!);
  const older = Math.ceil(seen.length / 2);
  return [...shuffled(unseen, rand), ...shuffled(seen.slice(0, older), rand), ...seen.slice(older)];
}
