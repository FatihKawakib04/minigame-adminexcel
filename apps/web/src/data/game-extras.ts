// Ranks, badges, themes, and desk shop items ported from legacy index.html.

import type { ThemeId } from '@/lib/audio';
import type { GameProgress } from '@/lib/game-types';

export interface RankDef {
  minStars: number;
  title: string;
}

export const RANKS: RankDef[] = [
  { minStars: 0, title: 'Staff Magang' },
  { minStars: 20, title: 'Staff Admin' },
  { minStars: 40, title: 'Senior Admin' },
  { minStars: 54, title: 'Ahli Excel' },
];

export function getRank(totalStars: number): { current: RankDef; next: RankDef | null; pct: number } {
  let current = RANKS[0];
  let next: RankDef | null = null;
  for (let i = 0; i < RANKS.length; i++) {
    if (totalStars >= RANKS[i].minStars) {
      current = RANKS[i];
      next = RANKS[i + 1] ?? null;
    }
  }
  const pct = next
    ? Math.min(100, Math.round(((totalStars - current.minStars) / (next.minStars - current.minStars)) * 100))
    : 100;
  return { current, next, pct };
}

export interface BadgeDef {
  id: string;
  name: string;
  desc: string;
  icon: string;
  check: (p: GameProgress) => boolean;
}

const chapterDone = (p: GameProgress, bab: number) =>
  (p.bs?.[String(bab)]?.unlocked ?? 1) > 20;

const chapterUnlocked = (p: GameProgress, bab: number) =>
  p.bs?.[String(bab)]?.unlocked ?? 1;

const chapterStars = (p: GameProgress, bab: number) =>
  Object.values(p.bs?.[String(bab)]?.stars ?? {}).reduce((a, b) => a + b, 0);

export const BADGES: BadgeDef[] = [
  { id: 'baru', name: 'Anak Baru', desc: 'Lulus orientasi hari pertama', icon: '🪪', check: (p) => Boolean(p.tut || p.intro) },
  { id: 'hantu', name: 'Tidak Takut Hantu', desc: 'Tamat Bab 1, termasuk lembur malam', icon: '👻', check: (p) => chapterDone(p, 1) },
  { id: 'vlookup', name: 'Raja VLOOKUP', desc: 'Tamat Bab 2', icon: '👑', check: (p) => chapterDone(p, 2) },
  { id: 'na', name: 'Pemburu #N/A', desc: 'Menaklukkan IFERROR', icon: '🎯', check: (p) => chapterUnlocked(p, 2) > 13 },
  { id: 'rangga', name: 'Penyelamat Rangga', desc: 'Membersihkan nama baik Rangga', icon: '💘', check: (p) => chapterUnlocked(p, 2) > 14 },
  { id: 'rapi', name: 'Si Paling Rapi', desc: 'Menghapus duplikat pertama', icon: '🧹', check: (p) => chapterUnlocked(p, 3) > 11 },
  { id: 'pivot', name: 'Penakluk Pivot', desc: 'Membuat PivotTable pertama', icon: '📊', check: (p) => chapterUnlocked(p, 3) > 13 },
  { id: 'detektif', name: 'Detektif Gudang', desc: 'Tamat Bab 3', icon: '🕵️', check: (p) => chapterDone(p, 3) },
  { id: 'kilat', name: 'Kilat Bagai Petir', desc: 'Dapat bonus Kilat 10 kali', icon: '⚡', check: (p) => (p.kilatN ?? 0) >= 10 },
  { id: 'subuh', name: 'Lembur Sampai Subuh', desc: 'Menang level antara pukul 00.00–04.00', icon: '🌙', check: (p) => Boolean((p as { subuh?: boolean }).subuh) },
  { id: 'oyen', name: 'Sahabat Oyen', desc: 'Mengelus Oyen 7 hari', icon: '🐱', check: (p) => (p.elusN ?? 0) >= 7 },
  { id: 'sempurna', name: 'Bintang Sempurna', desc: 'Semua ★★★ di satu bab', icon: '🌟', check: (p) => [1, 2, 3].some((b) => chapterStars(p, b) >= 60) },
];

export function evaluateUnlockedBadges(progress: GameProgress): { newlyUnlocked: BadgeDef[]; map: Record<string, number> } {
  const existing = { ...(progress.lencana ?? {}) } as Record<string, number>;
  const newlyUnlocked: BadgeDef[] = [];
  for (const b of BADGES) {
    if (!existing[b.id] && b.check(progress)) {
      existing[b.id] = Date.now();
      newlyUnlocked.push(b);
    }
  }
  return { newlyUnlocked, map: existing };
}

export interface DeskItemDef {
  id: string;
  name: string;
  price: number;
  image: string;
  desc: string;
}

export const DESK_ITEMS: DeskItemDef[] = [
  { id: 'mug', name: 'Mug Kopi Kantor', price: 30, image: '/game/assets/meja/mug.webp', desc: 'Teman setia lembur malam.' },
  { id: 'lampu', name: 'Lampu Meja Hangat', price: 60, image: '/game/assets/meja/lampu.webp', desc: 'Biar lembur tidak terlalu seram.' },
  { id: 'kipas', name: 'Kipas Mini', price: 80, image: '/game/assets/meja/kipas.webp', desc: 'Menjaga pikiran tetap dingin.' },
  { id: 'headphone', name: 'Headphone Fokus', price: 120, image: '/game/assets/meja/headphone.webp', desc: 'Redam suara printer misterius.' },
  { id: 'oyen', name: 'Boneka Oyen', price: 150, image: '/game/assets/meja/oyen.webp', desc: 'Penjaga meja paling gemas.' },
];

export interface ThemeDef {
  id: ThemeId;
  label: string;
  accent: string;
}

export const THEMES: ThemeDef[] = [
  { id: 'std', label: 'Excel Hijau', accent: '#107c41' },
  { id: 'malam', label: 'Lembur Malam', accent: '#1e293b' },
  { id: 'sakura', label: 'Sakura', accent: '#be185d' },
  { id: 'retro', label: 'Retro 98', accent: '#0f766e' },
];

export function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}
