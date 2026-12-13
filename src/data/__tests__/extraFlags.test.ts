import { EXTRA_FLAGS, extraFlagNamesByLocale } from '../extraFlags';
import { countries } from '../countries';
import * as fs from 'fs';
import * as path from 'path';
import { CATEGORIES, isFlagSet } from '../../types';
import { getFlagsForCategory, getFlagById, getFlagByName, getAllFlags } from '../index';
import { checkAnswer } from '../../utils/gameEngine';
import { STANDARD_CHOICE_COUNT } from '../../utils/config';

const SETS = CATEGORIES.filter((c) => c.type === 'set').map((c) => c.id);

describe('flags beyond the 195 countries', () => {
  it('have unique ids that are not countries', () => {
    const ids = EXTRA_FLAGS.map((f) => f.id);
    expect(new Set(ids).size).toBe(ids.length);
    const countryIds = new Set(countries.map((c) => c.id));
    expect(ids.filter((id) => countryIds.has(id))).toEqual([]);
  });

  it('never share a name with a country or each other', () => {
    const names = [...countries, ...EXTRA_FLAGS].map((f) => f.name);
    expect(new Set(names).size).toBe(names.length);
  });

  it('leave out disputed places and Northern Ireland', () => {
    const ids = new Set(EXTRA_FLAGS.map((f) => f.id));
    for (const id of ['tw', 'xk', 'fk', 'gi', 'eh', 'yt', 'nc', 'gs', 'io', 'gb-nir']) {
      expect(ids.has(id)).toBe(false);
    }
  });

  it('each belong to a set, and every set can fill a four-choice question', () => {
    for (const f of EXTRA_FLAGS) {
      expect(f.tags.length).toBeGreaterThan(0);
      expect(f.tags.every((tag) => isFlagSet(tag))).toBe(true);
    }
    for (const set of SETS) {
      expect(getFlagsForCategory(set).length).toBeGreaterThanOrEqual(STANDARD_CHOICE_COUNT);
    }
  });

  it('ship an image and a small copy for every flag', () => {
    // Read from disk: Jest can't load the PNGs flagAssets.ts requires
    const root = path.join(__dirname, '..', '..', '..');
    const table = fs.readFileSync(path.join(root, 'src', 'data', 'flagAssets.ts'), 'utf8');
    for (const f of EXTRA_FLAGS) {
      expect(fs.existsSync(path.join(root, 'assets', 'flags', `${f.id}.png`))).toBe(true);
      expect(fs.existsSync(path.join(root, 'assets', 'flags-small', `${f.id}.png`))).toBe(true);
      expect(table).toContain(`require('../../assets/flags-small/${f.id}.png')`);
    }
  });

  it('have a name in every language', () => {
    for (const locale of ['fr', 'es', 'de', 'pt-BR', 'zh']) {
      const names = extraFlagNamesByLocale[locale];
      const missing = EXTRA_FLAGS.filter((f) => !names?.[f.id]?.trim()).map((f) => f.id);
      expect({ locale, missing }).toEqual({ locale, missing: [] });
    }
  });

  it('stay out of everything that counts countries', () => {
    expect(getAllFlags()).toBe(countries);
    expect(getFlagsForCategory('all')).toBe(countries);
    expect(getFlagById('us-ca')).toBeUndefined();
    expect(getFlagById('gl')).toBeUndefined();
    // Answers are names, so a pick from a set is still found by name
    expect(getFlagByName('Greenland')?.id).toBe('gl');
  });

  it('take a typed answer without its note, and never another place', () => {
    expect(checkAnswer('Georgia', 'Georgia (US)')).toBe(true);
    expect(checkAnswer('Georgia', 'Georgia')).toBe(true);
    expect(checkAnswer('Jersey', 'New Jersey')).toBe(false);
    expect(checkAnswer('Kansas', 'Arkansas')).toBe(false);
    expect(checkAnswer('Califronia', 'California')).toBe(true);
    // Step 2 names that sit close to others
    expect(checkAnswer('Saxony', 'Lower Saxony')).toBe(false);
    expect(checkAnswer('Saxony', 'Saxony-Anhalt')).toBe(false);
    expect(checkAnswer('Mexico', 'Mexico City')).toBe(false);
    expect(checkAnswer('Washington', 'Washington, D.C.')).toBe(false);
    expect(checkAnswer('Australia', 'South Australia')).toBe(false);
    expect(checkAnswer('Bavaria', 'Bavaria')).toBe(true);
    expect(checkAnswer('Zurich', 'Zürich')).toBe(true);
  });
});
