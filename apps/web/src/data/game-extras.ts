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
  filter?: string;
  size: number;
}

export const DESK_ITEMS: DeskItemDef[] = [
  { id: 'mug', name: 'Mug Kopi Kantor', price: 30, image: '/game/assets/meja/mug.webp', desc: 'Teman setia lembur malam.', size: 70 },
  { id: 'lampu', name: 'Lampu Meja Hangat', price: 60, image: '/game/assets/meja/lampu.webp', desc: 'Biar lembur tidak terlalu seram.', size: 112 },
  { id: 'kipas', name: 'Kipas Mini', price: 80, image: '/game/assets/meja/kipas.webp', desc: 'Menjaga pikiran tetap dingin.', size: 96 },
  { id: 'headphone', name: 'Headphone Fokus', price: 120, image: '/game/assets/meja/headphone.webp', desc: 'Redam suara printer misterius.', size: 92 },
  { id: 'oyen', name: 'Boneka Oyen', price: 150, image: '/game/assets/meja/oyen.webp', desc: 'Penjaga meja paling gemas.', size: 96 },
  // Legacy MJ_F CSS hue-rotate variants (zero extra asset downloads).
  { id: 'mug_biru', name: 'Mug Kopi (Biru)', price: 45, image: '/game/assets/meja/mug.webp', desc: 'Edisi dingin buat fokus.', filter: 'hue-rotate(190deg)', size: 70 },
  { id: 'mug_pink', name: 'Mug Kopi (Pink)', price: 45, image: '/game/assets/meja/mug.webp', desc: 'Warna cerah penangkal kantuk.', filter: 'hue-rotate(310deg)', size: 70 },
  { id: 'kipas_toska', name: 'Kipas Mini (Toska)', price: 100, image: '/game/assets/meja/kipas.webp', desc: 'Angin sepoi warna toska.', filter: 'hue-rotate(110deg)', size: 96 },
  { id: 'kipas_pink', name: 'Kipas Mini (Pink)', price: 100, image: '/game/assets/meja/kipas.webp', desc: 'Warna manis untuk meja rapi.', filter: 'hue-rotate(240deg)', size: 96 },
  { id: 'lampu_ungu', name: 'Lampu Meja (Ungu)', price: 110, image: '/game/assets/meja/lampu.webp', desc: 'Vibes lembur estetik.', filter: 'hue-rotate(160deg)', size: 112 },
  { id: 'lampu_pink', name: 'Lampu Meja (Pink)', price: 110, image: '/game/assets/meja/lampu.webp', desc: 'Cahaya lembut bikin betah.', filter: 'hue-rotate(250deg)', size: 112 },
  { id: 'headphone_ungu', name: 'Headphone (Ungu)', price: 140, image: '/game/assets/meja/headphone.webp', desc: 'Mode fokus tingkat lanjut.', filter: 'hue-rotate(170deg)', size: 92 },
  { id: 'oyen_emas', name: 'Patung Oyen Emas', price: 300, image: '/game/assets/meja/oyen.webp', desc: 'Jimat keberuntungan rumus.', filter: 'sepia(.6) saturate(2.2) hue-rotate(5deg) brightness(1.08)', size: 96 },
];

// Normalized desk coordinate space (percentages 0..100 for responsive scaling across viewports).
export type DeskPlacement = [x: number, y: number, flip: number];
export type DeskLayoutMap = Record<string, DeskPlacement>;

export function clampDeskPos(x: number, y: number): [number, number] {
  const cx = Math.max(8, Math.min(92, Math.round(x)));
  const cy = Math.max(22, Math.min(90, Math.round(y)));
  return [cx, cy];
}

export function getNextDeskSpot(existing: DeskLayoutMap): DeskPlacement {
  const spots: Array<[number, number]> = [
    [22, 68], [50, 62], [78, 68], [34, 48], [66, 48],
    [20, 44], [80, 44], [50, 78], [36, 76], [64, 76],
  ];
  const taken = Object.values(existing);
  for (const [sx, sy] of spots) {
    if (taken.every(([ox, oy]) => Math.hypot(sx - ox, sy - oy) >= 14)) {
      return [sx, sy, 0];
    }
  }
  const offset = (taken.length * 13) % 60;
  return [...clampDeskPos(20 + offset, 52 + ((taken.length * 9) % 28)), 0];
}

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
