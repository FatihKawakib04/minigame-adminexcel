'use client';

import type { OyenMood } from '@/data/kamus-data';

export interface OyenMascotProps {
  mood?: OyenMood;
  size?: number;
  className?: string;
}

// Inline SVG mascot ported verbatim from legacy d6ffc66^:apps/web/public/game/index.html.
export function OyenMascot({ mood = 'none', size = 48, className }: OyenMascotProps) {
  const showClosedEyes = mood === 'm-senang' || mood === 'm-tidur';
  const showSadEyes = mood === 'm-sedih';
  const showScared = mood === 'm-takut';

  return (
    <svg
      viewBox="0 0 80 80"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label="Oyen, kucing pendamping"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M58 62C74 60 75 40 64 35" stroke="#e8892f" strokeWidth="7" fill="none" strokeLinecap="round" />
      <ellipse cx="40" cy="61" rx="20" ry="14" fill="#f4a347" />
      {showScared && (
        <g stroke="#e8892f" strokeWidth="3" strokeLinecap="round">
          <path d="M22 52l-5-4M58 52l5-4M30 47l-2-6M50 47l2-6" />
        </g>
      )}
      <path d="M22 27L25 8L37 20Z" fill="#f4a347" />
      <path d="M58 27L55 8L43 20Z" fill="#f4a347" />
      <path d="M25 22L26 13L32 19Z" fill="#f7a8b8" />
      <path d="M55 22L54 13L48 19Z" fill="#f7a8b8" />
      <circle cx="40" cy="33" r="17" fill="#f4a347" />
      <path d="M34 18l2 6M40 16v7M46 18l-2 6" stroke="#d9782a" strokeWidth="2.5" strokeLinecap="round" />
      {!showClosedEyes && !showSadEyes && (
        <g>
          <circle cx="33" cy="33" r={showScared ? 4.2 : 3.4} fill="#2b1d14" />
          <circle cx="47" cy="33" r={showScared ? 4.2 : 3.4} fill="#2b1d14" />
          <circle cx="34" cy="32" r="1.1" fill="#fff" />
          <circle cx="48" cy="32" r="1.1" fill="#fff" />
        </g>
      )}
      {showClosedEyes && (
        <g stroke="#2b1d14" strokeWidth="2.2" fill="none" strokeLinecap="round">
          <path d="M30 34q3-4 6 0M44 34q3-4 6 0" />
        </g>
      )}
      {showSadEyes && (
        <g stroke="#2b1d14" strokeWidth="2.2" strokeLinecap="round">
          <path d="M30 34h6M44 34h6" />
        </g>
      )}
      <path d="M38 39h4l-2 2.4z" fill="#e06b8b" />
      <path d="M40 41q-2 3-5 1.5M40 41q2 3 5 1.5" stroke="#2b1d14" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      <path d="M24 40h-8M24 43l-7 2M56 40h8M56 43l7 2" stroke="#2b1d14" strokeWidth="1" opacity=".5" />
      <path d="M36.5 48h7l-1.5 3 3 11-5.5 4.5-5.5-4.5 3-11z" fill="#c62828" />
      {mood === 'm-tidur' && (
        <g fill="#5b6b62" fontFamily="system-ui, sans-serif" fontWeight="800">
          <text x="58" y="16" fontSize="10">z</text>
          <text x="65" y="9" fontSize="8">z</text>
        </g>
      )}
    </svg>
  );
}
