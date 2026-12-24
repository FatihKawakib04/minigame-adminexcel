// Shared TypeScript contracts for Next.js strangler migration (grid, chapters, admin panel).

import type { CellMap, CellPrimitive } from './formula-engine';

export interface ChapterMeta {
  bab: number;
  judul: string;
  rilisAt: string | null;
  aktif: boolean;
  hasContent?: boolean;
}

export type ChatEntry = [string, string] | { choice?: Array<[string, ...unknown[]]>; [key: string]: unknown };

export interface LevelDef {
  t: string;
  skill?: string;
  goal?: string;
  par?: number;
  task?: string;
  cols?: string;
  rows?: number;
  data?: CellMap;
  edit?: string[];
  chips?: string[];
  ans?: Record<string, CellPrimitive[]>;
  phases?: Array<{
    task?: string;
    edit?: string[];
    ans?: Record<string, CellPrimitive[]>;
    after?: ChatEntry[];
    [key: string]: unknown;
  }>;
  hints?: string[];
  intro?: ChatEntry[];
  after?: ChatEntry[];
  boss?: boolean;
  boss2?: boolean;
  time?: number;
  night?: boolean;
  [key: string]: unknown;
}

export interface ChapterContent {
  bab: number;
  judul: string;
  sub?: string;
  lv: LevelDef[];
  kunci?: Record<string, unknown>;
}

export interface ChapterProgress {
  stars: Record<string, number>;
  unlocked: number;
}

export interface GameProgress {
  bs?: Record<string, ChapterProgress>;
  coins?: number;
  pack?: boolean;
  intro?: boolean;
  baru?: boolean;
  tut?: boolean;
  nama?: string;
  namaOk?: boolean;
  kode?: string;
  lencana?: Record<string, unknown>;
  kilatN?: number;
  elusN?: number;
  refN?: number;
  rel?: Record<string, number>;
  meja?: Record<string, unknown>;
  trial?: boolean;
}

export interface AdminSummary {
  baruTotal: number;
  baru7h: number;
  baruHariIni: number;
  aktifHariIni: number;
  aktifKemarin: number;
  aktifMulai: boolean;
  akun: number;
  akun7h: number;
  akunAktif7h: number;
  bukaHariIni: number;
  buka7h: number;
  menang7h: number;
  traktir: number;
  traktir7h: number;
  traktirRp: number;
  redeemPakai: number;
  ref: number;
  klaimBaru: number;
  bugBaru: number;
  dbMb: number;
}
