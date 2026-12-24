import { describe, expect, it } from 'vitest';
import {
  BADGES,
  clampDeskPos,
  DESK_ITEMS,
  evaluateUnlockedBadges,
  getNextDeskSpot,
  getRank,
  THEMES,
} from './game-extras';

describe('game-extras', () => {
  it('computes rank progression accurately', () => {
    expect(getRank(0).current.title).toBe('Staff Magang');
    expect(getRank(0).next?.title).toBe('Staff Admin');
    expect(getRank(20).current.title).toBe('Staff Admin');
    expect(getRank(54).current.title).toBe('Ahli Excel');
    expect(getRank(54).next).toBeNull();
    expect(getRank(54).pct).toBe(100);
  });

  it('unlocks badges based on progress thresholds', () => {
    const res = evaluateUnlockedBadges({
      intro: true,
      elusN: 7,
      kilatN: 10,
      bs: { '1': { stars: {}, unlocked: 21 } },
    });
    const ids = res.newlyUnlocked.map((b) => b.id);
    expect(ids).toContain('baru');
    expect(ids).toContain('hantu');
    expect(ids).toContain('kilat');
    expect(ids).toContain('oyen');
    expect(BADGES.length).toBe(12);
  });

  it('exposes desk items using valid local assets, color variants, and coordinate helpers', () => {
    expect(DESK_ITEMS.length).toBe(13);
    for (const item of DESK_ITEMS) {
      expect(item.image.startsWith('/game/assets/meja/')).toBe(true);
      expect(item.price).toBeGreaterThan(0);
      expect(item.size).toBeGreaterThan(0);
    }
    expect(clampDeskPos(-10, 150)).toEqual([8, 90]);
    expect(clampDeskPos(45, 62)).toEqual([45, 62]);
    const first = getNextDeskSpot({});
    const second = getNextDeskSpot({ mug: first });
    expect(second).not.toEqual(first);
    expect(THEMES.map((t) => t.id)).toEqual(['std', 'malam', 'sakura', 'retro']);
  });
});
