import en from '../en';
import fr from '../fr';
import es from '../es';
import de from '../de';
import ptBR from '../pt-BR';
import zh from '../zh';

type Tree = { [key: string]: string | Tree };

/** Flatten a locale into `section.key` paths. */
function flatten(tree: Tree, prefix = ''): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [key, value] of Object.entries(tree)) {
    if (typeof value === 'string') out[prefix + key] = value;
    else Object.assign(out, flatten(value, `${prefix}${key}.`));
  }
  return out;
}

const english = flatten(en as unknown as Tree);
const locales = { fr, es, de, 'pt-BR': ptBR, zh } as Record<string, unknown>;
const placeholders = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort().join(',');

describe.each(Object.entries(locales))('%s', (_name, locale) => {
  const strings = flatten(locale as Tree);

  // A missing key silently falls back to English on screen
  it('has every English key', () => {
    expect(Object.keys(english).filter((k) => !(k in strings))).toEqual([]);
  });

  it('has no keys English lacks', () => {
    expect(Object.keys(strings).filter((k) => !(k in english))).toEqual([]);
  });

  // {count}, {name}... must survive translation or the number never shows
  it('keeps every placeholder', () => {
    const broken = Object.keys(english).filter(
      (k) => k in strings && placeholders(strings[k]) !== placeholders(english[k]),
    );
    expect(broken).toEqual([]);
  });

  it('has no em dashes, emoji, exclamation marks or shouting', () => {
    const bad = Object.entries(strings).filter(([, v]) =>
      /—|\p{Extended_Pictographic}|[!¡]/u.test(v) || /\b[A-ZÀ-Ý]{4,}\b/.test(v.replace(/\{\w+\}/g, '')),
    );
    expect(bad).toEqual([]);
  });
});

describe('zh', () => {
  const strings = flatten(zh as unknown as Tree);

  // Chinese takes full-width （）： and no exclamation mark of either width.
  it('uses full-width punctuation and no exclamation marks', () => {
    const bad = Object.entries(strings).filter(([, v]) => /[！()「」]|:(?!\/\/)/.test(v.replace(/\{\w+\}/g, '')));
    expect(bad).toEqual([]);
  });
});

describe('en', () => {
  it('has no em dashes, emoji, exclamation marks or shouting', () => {
    const bad = Object.entries(english).filter(([, v]) =>
      /—|\p{Extended_Pictographic}|[!¡]/u.test(v) || /\b[A-Z]{4,}\b/.test(v.replace(/\{\w+\}/g, '')),
    );
    expect(bad).toEqual([]);
  });
});
