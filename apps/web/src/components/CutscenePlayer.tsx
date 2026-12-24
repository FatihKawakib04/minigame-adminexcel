'use client';

import { useEffect, useState } from 'react';
import { CAST } from '@/data/chapters';
import type { SoundKind } from '@/lib/audio';
import type { ChatEntry } from '@/lib/game-types';
import styles from './game.module.css';

export interface CutscenePlayerProps {
  entries: ChatEntry[];
  title: string;
  playerName?: string;
  onSound: (kind: SoundKind) => void;
  onComplete: () => void;
}

interface NormalizedLine {
  who: string;
  text: string;
  isScare?: boolean;
  choices?: string[];
  replies?: string[];
}

function normalizeEntries(entries: ChatEntry[], playerName = 'Kamu'): NormalizedLine[] {
  const out: NormalizedLine[] = [];
  for (const e of entries) {
    if (Array.isArray(e) && e.length >= 2) {
      const who = String(e[0]);
      const text = String(e[1]).replace(/\{nama\}/g, playerName);
      const isScare = /mati|hantu|bayu|hilang|darah|jangan|!!!/i.test(text) && who !== 'sari';
      out.push({ who, text, isScare });
    } else if (e && typeof e === 'object' && !Array.isArray(e)) {
      const rec = e as Record<string, unknown>;
      if (Array.isArray(rec.choice)) {
        out.push({
          who: String(rec.who || 'sari'),
          text: String(rec.text || 'Pilih jawabanmu:').replace(/\{nama\}/g, playerName),
          choices: rec.choice.map((c) => String(c).replace(/\{nama\}/g, playerName)),
          replies: Array.isArray(rec.reply) ? rec.reply.map((r) => String(r).replace(/\{nama\}/g, playerName)) : [],
        });
      }
    }
  }
  return out;
}

export function CutscenePlayer({ entries, title, playerName = 'Kamu', onSound, onComplete }: CutscenePlayerProps) {
  const lines = normalizeEntries(entries, playerName);
  const [step, setStep] = useState(0);
  const [typing, setTyping] = useState(true);
  const [replyLine, setReplyLine] = useState<{ who: string; text: string } | null>(null);
  const [scareActive, setScareActive] = useState(false);

  const current = lines[step];

  useEffect(() => {
    if (!current) {
      onComplete();
      return;
    }
    setTyping(true);
    setReplyLine(null);
    const delay = Math.min(480, Math.max(180, current.text.length * 8));
    const timer = window.setTimeout(() => {
      setTyping(false);
      if (current.isScare) {
        setScareActive(true);
        onSound('scare');
        window.setTimeout(() => setScareActive(false), 700);
      } else {
        onSound('tap');
      }
    }, delay);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onComplete();
      } else if (e.key === 'Enter' || e.key === ' ') {
        if (!current?.choices || replyLine) {
          e.preventDefault();
          handleNext();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, typing, replyLine]);

  if (!current) return null;

  const meta = current.who === 'sys' ? ['Catatan', '#5b6b62', '•'] : CAST[current.who] ?? ['Rekan', '#107c41', '?'];
  const isLast = step >= lines.length - 1;

  const handleNext = () => {
    if (typing) {
      setTyping(false);
      return;
    }
    if (isLast) {
      onComplete();
      return;
    }
    setStep((s) => s + 1);
  };

  const handleChoice = (idx: number) => {
    onSound('tap');
    const rep = current.replies?.[idx];
    if (rep) {
      setReplyLine({ who: current.who, text: rep });
    } else if (isLast) {
      onComplete();
    } else {
      setStep((s) => s + 1);
    }
  };

  return (
    <div id="sCutscene" className={`${styles.cutsceneBackdrop} ${scareActive ? styles.scareFlash : ''}`}>
      <div className={styles.cutsceneCard} role="dialog" aria-label={title}>
        <div className={styles.cutsceneHead}>
          <strong>{title}</strong>
          <button id="bSkipCutscene" type="button" className={styles.btnGhost} onClick={onComplete}>
            Lewati ›
          </button>
        </div>

        <div className={styles.cutsceneBody}>
          <div className={styles.cutscenePortrait} style={{ background: meta[1] }}>
            {current.who === 'sari' || current.who === 'r' ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={`/game/assets/wajah/${current.who === 'sari' ? 'sari' : 'rangga'}.webp`}
                alt={meta[0]}
              />
            ) : (
              <span>{meta[2]}</span>
            )}
          </div>
          <div className={styles.cutsceneText}>
            <small style={{ color: meta[1] }}>{meta[0]}</small>
            {typing ? (
              <div className={styles.typing} aria-label="Sedang mengetik">
                <i />
                <i />
                <i />
              </div>
            ) : (
              <p className={styles.cutsceneLine}>{replyLine ? replyLine.text : current.text}</p>
            )}
          </div>
        </div>

        {!typing && current.choices && !replyLine && (
          <div className={styles.choiceList}>
            {current.choices.map((c, idx) => (
              <button key={idx} type="button" className={styles.choiceBtn} onClick={() => handleChoice(idx)}>
                {c}
              </button>
            ))}
          </div>
        )}

        <div className={styles.cutsceneFoot}>
          <span className={styles.muted}>
            {step + 1} / {lines.length}
          </span>
          {(!current.choices || replyLine) && (
            <button id="bNextCutscene" type="button" className={styles.btnCheck} onClick={handleNext}>
              {isLast ? 'Mulai ›' : 'Lanjut ›'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
