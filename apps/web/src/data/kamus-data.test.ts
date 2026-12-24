import { describe, expect, it } from 'vitest';
import { evaluateFormula } from '../lib/formula-engine';
import { BAYU_NOTES, DAILY_MISSIONS, KAMUS_ENTRIES, OYEN_MOOD_LABEL, RIBBON_TABS } from './kamus-data';

describe('kamus-data', () => {
  it('evaluates every Kamus Excel sandbox formula cleanly', () => {
    for (const entry of KAMUS_ENTRIES) {
      if (entry.formula && entry.data) {
        const res = evaluateFormula(entry.formula.slice(1), { cells: entry.data });
        expect(res, entry.id).not.toBeUndefined();
      }
    }
  });

  it('defines all 8 Excel ribbon tabs, daily missions, notes, and 5 Oyen moods', () => {
    expect(RIBBON_TABS).toHaveLength(8);
    expect(DAILY_MISSIONS).toHaveLength(4);
    expect(BAYU_NOTES).toHaveLength(4);
    expect(Object.keys(OYEN_MOOD_LABEL)).toEqual(['none', 'm-senang', 'm-tidur', 'm-sedih', 'm-takut']);
  });
});
