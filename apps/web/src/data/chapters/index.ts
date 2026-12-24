import type { ChapterContent } from '@/lib/game-types';
import bab1 from './bab1.json';
import bab2 from './bab2.json';
import bab3 from './bab3.json';
import cast from './cast.json';

export const BUILTIN_CHAPTERS: ChapterContent[] = [
  bab1 as unknown as ChapterContent,
  bab2 as unknown as ChapterContent,
  bab3 as unknown as ChapterContent,
];

export const CAST = cast as unknown as Record<string, [string, string, string]>;

export function getBuiltinChapter(bab: number): ChapterContent | undefined {
  return BUILTIN_CHAPTERS.find((c) => c.bab === bab);
}
