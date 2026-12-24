'use client';

import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BUILTIN_CHAPTERS, CAST } from '@/data/chapters';
import {
  apiJson,
  type AuthUser,
  initSession,
  logout,
  onAuthChange,
  renderGoogleButton,
} from '@/lib/auth-client';
import {
  type CellMap,
  type CellPrimitive,
  computeSpill,
  evaluateSafe,
} from '@/lib/formula-engine';
import type { ChapterContent, ChapterMeta, GameProgress, LevelDef } from '@/lib/game-types';
import { ExcelGrid } from './ExcelGrid';
import styles from './game.module.css';

const STORAGE_KEY = 'lembur_bab1_v2';

type Screen = 'home' | 'map' | 'play';

interface InfoBanner {
  pengumuman?: string | null;
  pengumuman_aktif?: boolean;
  kopi_target?: number;
}

function loadProgress(): GameProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as GameProgress) : {};
  } catch {
    return {};
  }
}

function saveProgress(next: GameProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors in restricted contexts.
  }
}

function matchesAnswer(actual: CellPrimitive, expected: CellPrimitive): boolean {
  if (typeof expected === 'number' && typeof actual === 'number') {
    return Math.abs(actual - expected) < 0.01;
  }
  return String(actual).trim().toLowerCase() === String(expected).trim().toLowerCase();
}

export default function ExcelGame() {
  const [screen, setScreen] = useState<Screen>('home');
  const [showSplash, setShowSplash] = useState(true);
  const [progress, setProgress] = useState<GameProgress>({});
  const [user, setUser] = useState<AuthUser | null>(null);
  const [info, setInfo] = useState<InfoBanner | null>(null);
  const [releases, setReleases] = useState<ChapterMeta[]>([]);
  const [activeBab, setActiveBab] = useState(1);
  const [activeLvIdx, setActiveLvIdx] = useState(0);
  const [cells, setCells] = useState<CellMap>({});
  const [selected, setSelected] = useState('A1');
  const [formulaDraft, setFormulaDraft] = useState('');
  const [hintIdx, setHintIdx] = useState(-1);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  const [bugOpen, setBugOpen] = useState(false);
  const [bugText, setBugText] = useState('');
  const [bugStatus, setBugStatus] = useState<string | null>(null);
  const [loginOpen, setLoginOpen] = useState(false);
  const googleBtnRef = useRef<HTMLDivElement | null>(null);

  // Expose minimal window.AES bridge for compatibility during strangler transition.
  useEffect(() => {
    const win = window as unknown as { AES?: Record<string, unknown> };
    win.AES = {
      get user() {
        return user;
      },
      siap: initSession,
      keluar: logout,
      req: apiJson,
    };
  }, [user]);

  useEffect(() => {
    const saved = loadProgress();
    setProgress(saved);
    if (saved.intro && saved.baru) {
      setShowSplash(false);
    }

    const unsub = onAuthChange((u) => setUser(u));
    void initSession();

    fetch('/api/info')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d) setInfo(d as InfoBanner);
      })
      .catch(() => {});

    fetch('/api/rilis')
      .then((r) => (r.ok ? r.json() : null))
      .then((rows) => {
        if (Array.isArray(rows)) setReleases(rows as ChapterMeta[]);
      })
      .catch(() => {});

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }

    return unsub;
  }, []);

  useEffect(() => {
    if (loginOpen && googleBtnRef.current) {
      renderGoogleButton(googleBtnRef.current, {
        onSuccess: () => setLoginOpen(false),
      }).catch(() => {});
    }
  }, [loginOpen]);

  const activeChapter: ChapterContent = useMemo(
    () => BUILTIN_CHAPTERS.find((c) => c.bab === activeBab) ?? BUILTIN_CHAPTERS[0],
    [activeBab],
  );

  const activeLevel: LevelDef = useMemo(
    () => activeChapter.lv[activeLvIdx] ?? activeChapter.lv[0],
    [activeChapter, activeLvIdx],
  );

  const editableSet = useMemo(() => new Set(activeLevel.edit ?? []), [activeLevel]);

  const spillState = useMemo(() => computeSpill(cells), [cells]);

  const startLevel = useCallback((bab: number, idx: number) => {
    const ch = BUILTIN_CHAPTERS.find((c) => c.bab === bab) ?? BUILTIN_CHAPTERS[0];
    const lv = ch.lv[idx] ?? ch.lv[0];
    setActiveBab(ch.bab);
    setActiveLvIdx(idx);
    const initialCells: CellMap = { ...(lv.data ?? {}) };
    setCells(initialCells);
    const firstEdit = (lv.edit && lv.edit[0]) || 'A1';
    setSelected(firstEdit);
    const raw = initialCells[firstEdit];
    setFormulaDraft(raw == null ? '' : String(raw));
    setHintIdx(-1);
    setFeedback(null);
    setScreen('play');
  }, []);

  const handleSelectCell = useCallback(
    (id: string) => {
      setSelected(id);
      const raw = cells[id];
      setFormulaDraft(raw == null ? '' : String(raw));
    },
    [cells],
  );

  const commitFormula = useCallback(() => {
    setCells((prev) => {
      const next = { ...prev };
      const trimmed = formulaDraft.trim();
      if (trimmed === '') {
        delete next[selected];
      } else if (/^-?\d+(\.\d+)?$/.test(trimmed)) {
        next[selected] = Number(trimmed);
      } else {
        next[selected] = trimmed;
      }
      return next;
    });
    setFeedback(null);
  }, [formulaDraft, selected]);

  const checkAnswer = useCallback(() => {
    const ans = activeLevel.ans;
    if (!ans || Object.keys(ans).length === 0) {
      setFeedback({ ok: true, msg: 'Level selesai! Lanjut ke level berikutnya.' });
      return;
    }
    const ctx = { cells, spill: spillState.spill, spillErr: spillState.spillErr };
    const wrong: string[] = [];
    for (const [ref, accepted] of Object.entries(ans)) {
      const val = evaluateSafe(ref, ctx);
      if (typeof val === 'object' && val !== null && 'err' in val) {
        wrong.push(`${ref} (${val.err})`);
        continue;
      }
      const ok = accepted.some((exp) => matchesAnswer(val, exp));
      if (!ok) wrong.push(ref);
    }

    if (wrong.length > 0) {
      setFeedback({ ok: false, msg: `Cek lagi sel: ${wrong.join(', ')}.` });
      return;
    }

    const nextProgress: GameProgress = {
      ...progress,
      coins: (progress.coins ?? 0) + 25,
      bs: { ...(progress.bs ?? {}) },
    };
    const key = String(activeBab);
    const cur = nextProgress.bs?.[key] ?? { stars: {}, unlocked: 1 };
    nextProgress.bs![key] = {
      stars: { ...cur.stars, [String(activeLvIdx)]: Math.max(cur.stars[String(activeLvIdx)] ?? 0, 3) },
      unlocked: Math.max(cur.unlocked, activeLvIdx + 2),
    };
    setProgress(nextProgress);
    saveProgress(nextProgress);
    setFeedback({ ok: true, msg: 'Mantap! Semua sel benar (+25 koin).' });
  }, [activeBab, activeLevel, activeLvIdx, cells, progress, spillState]);

  const submitBug = useCallback(async () => {
    if (!bugText.trim()) return;
    setBugStatus('Mengirim…');
    try {
      await apiJson('/bug', {
        method: 'POST',
        body: JSON.stringify({
          pesan: bugText.trim(),
          posisi: `${screen}:b${activeBab}:l${activeLvIdx + 1}`,
          perangkat: navigator.userAgent.slice(0, 120),
        }),
      });
      setBugStatus('Terima kasih! Laporan terkirim.');
      setBugText('');
    } catch {
      setBugStatus('Gagal mengirim laporan.');
    }
  }, [activeBab, activeLvIdx, bugText, screen]);

  const totalStars = useMemo(() => {
    let sum = 0;
    for (const ch of Object.values(progress.bs ?? {})) {
      for (const s of Object.values(ch.stars ?? {})) sum += s;
    }
    return sum;
  }, [progress]);

  const upcomingReleases = useMemo(
    () => releases.filter((r) => r.bab >= 4),
    [releases],
  );

  const dismissSplash = () => {
    setShowSplash(false);
    const next = { ...progress, intro: true, baru: true };
    setProgress(next);
    saveProgress(next);
  };

  return (
    <div className={styles.app}>
      {showSplash && (
        <div
          id="sSplash"
          className={styles.splash}
          role="button"
          tabIndex={0}
          onClick={dismissSplash}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') dismissSplash();
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/game/assets/icon-192.png" alt="Admin Excel Simulator" className={styles.splashLogo} />
          <h1 className={styles.splashTitle}>Admin Excel Simulator</h1>
          <p className={styles.splashSub}>
            Belajar rumus Excel sambil memecahkan misteri kantor berhantu. Gratis, langsung main di browser.
          </p>
          <button type="button" className={styles.splashBtn}>
            Mulai Main
          </button>
        </div>
      )}

      <header className={styles.topbar}>
        <div className={styles.brand} onClick={() => setScreen('home')}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/game/assets/icon-192.png" alt="" />
          <span>Admin Excel</span>
        </div>
        <span className={styles.spacer} />
        <button id="bBug" type="button" className={styles.pill} onClick={() => { setBugStatus(null); setBugOpen(true); }}>
          Lapor bug
        </button>
        {user ? (
          <>
            {user.admin && (
              <Link href="/admin" className={styles.pill}>
                Admin
              </Link>
            )}
            <button type="button" className={styles.pill} onClick={() => void logout()}>
              Keluar
            </button>
          </>
        ) : (
          <button type="button" className={styles.pill} onClick={() => setLoginOpen(true)}>
            Masuk
          </button>
        )}
      </header>

      {info?.pengumuman_aktif && info.pengumuman && (
        <div className={styles.banner}>{info.pengumuman}</div>
      )}

      <main className={styles.container}>
        {screen === 'home' && (
          <>
            <section className={styles.hero}>
              <div>
                <h1>Karyawan yang sudah tiada masih absen tiap hari.</h1>
                <p>
                  Buka file spreadsheet kantor, pecahkan misteri PT Mencari Cinta Sejati, dan kuasai 60 level Excel dari SUM sampai XLOOKUP.
                </p>
                <div className={styles.heroActions}>
                  <button
                    type="button"
                    className={styles.btnPrimary}
                    onClick={() => startLevel(1, 0)}
                  >
                    Main Sekarang
                  </button>
                  <button
                    type="button"
                    className={styles.btnSecondary}
                    onClick={() => setScreen('map')}
                  >
                    Pilih Level
                  </button>
                </div>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/game/assets/wajah/home.webp" alt="Karakter Admin Excel" className={styles.heroMascot} />
            </section>

            <div className={styles.statsRow}>
              <div className={styles.statCard}>
                <small>Koin</small>
                <b>{progress.coins ?? 0}</b>
              </div>
              <div className={styles.statCard}>
                <small>Bintang</small>
                <b>{totalStars}</b>
              </div>
              <div className={styles.statCard}>
                <small>Level Tersedia</small>
                <b>60</b>
              </div>
            </div>

            <h2 className={styles.sectionTitle}>Bab Cerita</h2>
            <div className={styles.chapterGrid}>
              {BUILTIN_CHAPTERS.map((ch) => (
                <button
                  key={ch.bab}
                  type="button"
                  className={styles.chapterCard}
                  onClick={() => {
                    setActiveBab(ch.bab);
                    setScreen('map');
                  }}
                >
                  <span className={styles.chapterMeta}>Bab {ch.bab} · {ch.lv.length} level</span>
                  <h3>{ch.judul}</h3>
                  <p>{ch.sub}</p>
                </button>
              ))}
              {upcomingReleases.slice(0, 3).map((r) => (
                <button key={r.bab} type="button" className={styles.chapterCard} disabled>
                  <span className={styles.chapterMeta}>Bab {r.bab} · Segera hadir</span>
                  <h3>{r.judul}</h3>
                  <p>Konten sedang disiapkan oleh admin.</p>
                </button>
              ))}
            </div>

            <div className={styles.quickLinks}>
              <a href="https://saweria.co/kwakibk" target="_blank" rel="noopener noreferrer" className={styles.chipLink}>
                ☕ Traktir Kopi
              </a>
              <a href="https://www.threads.com/@kwakibk" target="_blank" rel="noopener noreferrer" className={styles.chipLink}>
                Threads @kwakibk
              </a>
              <a href="https://kawakib.ai.id/" target="_blank" rel="noopener noreferrer" className={styles.chipLink}>
                kawakib.ai.id
              </a>
              <Link href="/ketentuan.html" className={styles.chipLink}>
                Ketentuan
              </Link>
              <Link href="/privasi.html" className={styles.chipLink}>
                Privasi
              </Link>
            </div>
          </>
        )}

        {screen === 'map' && (
          <section>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <button type="button" className={styles.btnGhost} onClick={() => setScreen('home')}>
                ‹ Beranda
              </button>
              <h2 style={{ margin: 0 }}>
                Bab {activeChapter.bab}: {activeChapter.judul}
              </h2>
            </div>
            <div className={styles.levelGrid}>
              {activeChapter.lv.map((lv, idx) => {
                const stars = progress.bs?.[String(activeChapter.bab)]?.stars?.[String(idx)] ?? 0;
                return (
                  <button
                    key={lv.t + idx}
                    type="button"
                    className={styles.levelCard}
                    onClick={() => startLevel(activeChapter.bab, idx)}
                  >
                    <small className={styles.chapterMeta}>
                      Level {idx + 1}
                      {lv.boss && <span className={styles.bossBadge}>BOSS</span>}
                    </small>
                    <strong>{lv.t}</strong>
                    <small style={{ color: '#52635a' }}>
                      {lv.skill || 'Latihan Excel'} {stars > 0 ? `· ${'★'.repeat(stars)}` : ''}
                    </small>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {screen === 'play' && (
          <section>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10, flexWrap: 'wrap' }}>
              <button type="button" className={styles.btnGhost} onClick={() => setScreen('map')}>
                ‹ Peta Bab {activeBab}
              </button>
              <strong id="pTitle">
                Bab {activeBab} · Level {activeLvIdx + 1} · {activeLevel.t}
              </strong>
            </div>

            <div className={styles.playLayout}>
              <div className={styles.panel}>
                {activeLevel.task && (
                  <div className={styles.taskBox}>
                    <strong>Tugas:</strong> {activeLevel.task}
                  </div>
                )}

                <div className={styles.formulaBar}>
                  <span className={styles.cellBadge}>{selected}</span>
                  <span className={styles.fxLabel}>fx</span>
                  <input
                    className={styles.formulaInput}
                    value={formulaDraft}
                    placeholder="Ketik angka atau =RUMUS(...)"
                    onChange={(e) => setFormulaDraft(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        commitFormula();
                      }
                    }}
                  />
                  <button id="fOk" type="button" className={styles.btnOk} onClick={commitFormula}>
                    ✓
                  </button>
                </div>

                {activeLevel.chips && activeLevel.chips.length > 0 && (
                  <div className={styles.chips}>
                    {activeLevel.chips.map((c) => (
                      <button
                        key={c}
                        type="button"
                        className={styles.chip}
                        onClick={() => setFormulaDraft((prev) => prev + c)}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                )}

                <ExcelGrid
                  cols={activeLevel.cols || 'ABCD'}
                  rows={activeLevel.rows || 6}
                  cells={cells}
                  spill={spillState.spill}
                  spillErr={spillState.spillErr}
                  editableSet={editableSet}
                  selected={selected}
                  onSelect={handleSelectCell}
                />

                <div className={styles.actionBar}>
                  <button type="button" className={styles.btnCheck} onClick={checkAnswer}>
                    Periksa Jawaban
                  </button>
                  {activeLevel.hints && activeLevel.hints.length > 0 && (
                    <button
                      type="button"
                      className={styles.btnGhost}
                      onClick={() =>
                        setHintIdx((prev) => Math.min((activeLevel.hints?.length ?? 1) - 1, prev + 1))
                      }
                    >
                      Bantuan
                    </button>
                  )}
                  <button
                    type="button"
                    className={styles.btnGhost}
                    onClick={() => startLevel(activeBab, activeLvIdx)}
                  >
                    Reset
                  </button>
                </div>

                {feedback && (
                  <div className={feedback.ok ? styles.statusOk : styles.statusErr}>
                    <span>{feedback.msg}</span>
                    {feedback.ok && activeLvIdx + 1 < activeChapter.lv.length && (
                      <button
                        type="button"
                        className={styles.btnPrimary}
                        onClick={() => startLevel(activeBab, activeLvIdx + 1)}
                      >
                        Level Berikutnya ›
                      </button>
                    )}
                  </div>
                )}
              </div>

              <aside className={styles.panel}>
                <div className={styles.chatPane}>
                  {(activeLevel.intro ?? []).map((entry, idx) => {
                    if (!Array.isArray(entry)) return null;
                    const [who, text] = entry;
                    const meta = CAST[who] ?? ['Rekan', '#107c41', '?'];
                    return (
                      <div key={idx} className={styles.msg}>
                        <div className={styles.avatar} style={{ background: meta[1] }}>
                          {meta[2]}
                        </div>
                        <div className={styles.bubble}>
                          <small style={{ color: meta[1] }}>{meta[0]}</small>
                          {text}
                        </div>
                      </div>
                    );
                  })}
                  {hintIdx >= 0 && activeLevel.hints && (
                    <div className={styles.hintBox}>
                      <strong>Petunjuk {hintIdx + 1}:</strong> {activeLevel.hints[hintIdx]}
                    </div>
                  )}
                </div>
              </aside>
            </div>
          </section>
        )}
      </main>

      <footer className={styles.footer}>
        Dikelola oleh{' '}
        <a href="https://kawakib.ai.id/" target="_blank" rel="noopener noreferrer">
          Kawakib
        </a>{' '}
        ·{' '}
        <a href="https://www.threads.com/@kwakibk" target="_blank" rel="noopener noreferrer">
          @kwakibk
        </a>{' '}
        · <Link href="/ketentuan.html">Ketentuan</Link> · <Link href="/privasi.html">Privasi</Link>
      </footer>

      {bugOpen && (
        <div className={styles.modalBackdrop} onClick={() => setBugOpen(false)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h3>Lapor bug</h3>
            <textarea
              id="bugIn"
              placeholder="Ceritakan bug yang kamu temui..."
              value={bugText}
              onChange={(e) => setBugText(e.target.value)}
            />
            {bugStatus && <p style={{ margin: '0 0 8px', fontSize: 13 }}>{bugStatus}</p>}
            <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
              <button type="button" className={styles.btnGhost} onClick={() => setBugOpen(false)}>
                Tutup
              </button>
              <button type="button" className={styles.btnCheck} onClick={() => void submitBug()}>
                Kirim
              </button>
            </div>
          </div>
        </div>
      )}

      {loginOpen && (
        <div className={styles.modalBackdrop} onClick={() => setLoginOpen(false)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h3>Masuk dengan Google</h3>
            <p style={{ margin: '0 0 12px', fontSize: 14, color: '#52635a' }}>
              Simpan progres di cloud, klaim kode redeem, dan sinkron lintas perangkat.
            </p>
            <div ref={googleBtnRef} style={{ display: 'flex', justifyContent: 'center', minHeight: 44 }} />
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 12 }}>
              <button type="button" className={styles.btnGhost} onClick={() => setLoginOpen(false)}>
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
