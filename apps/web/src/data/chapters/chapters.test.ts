import { describe, expect, it } from 'vitest';
import { BUILTIN_CHAPTERS, CAST, getBuiltinChapter } from './index';

describe('extracted chapter JSON data', () => {
  it('includes chapters 1-3 with 20 levels each (60 total)', () => {
    expect(BUILTIN_CHAPTERS.map((c) => c.bab)).toEqual([1, 2, 3]);
    expect(BUILTIN_CHAPTERS.every((c) => c.lv.length === 20)).toBe(true);
    expect(getBuiltinChapter(1)?.judul).toBe('Dasar-dasar Excel');
    expect(getBuiltinChapter(2)?.judul).toBe('JANGAN_DIBUKA');
    expect(getBuiltinChapter(3)?.judul).toBe('Sang Kepala Gudang');
  });

  it('has valid title and grid metadata on every level', () => {
    for (const ch of BUILTIN_CHAPTERS) {
      for (const lv of ch.lv) {
        expect(typeof lv.t).toBe('string');
        expect(lv.t.length).toBeGreaterThan(0);
        if (lv.cols) expect(lv.cols).toMatch(/^[A-Z]+$/);
        if (lv.rows) expect(lv.rows).toBeGreaterThan(0);
      }
    }
  });

  it('includes all 5 cast characters', () => {
    expect(Object.keys(CAST)).toEqual(['darto', 'sari', 'r', 'oyen', 'w']);
  });
});
