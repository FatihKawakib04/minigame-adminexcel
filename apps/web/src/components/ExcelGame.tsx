'use client';

import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BUILTIN_CHAPTERS, CAST } from '@/data/chapters';
import {
  type DeskLayoutMap,
  evaluateUnlockedBadges,
  getNextDeskSpot,
  getRank,
  todayKey,
} from '@/data/game-extras';
import { playSound, type SoundKind, type ThemeId } from '@/lib/audio';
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
import { CutscenePlayer } from './CutscenePlayer';
import { ExcelGrid } from './ExcelGrid';
import { GameModals, type ModalKind } from './GameModals';
import styles from './game.module.css';

const STORAGE_KEY = 'lembur_bab1_v2';

type Screen = 'home' | 'map' | 'play';

interface InfoBanner {
  pengumuman?: string | null;
  pengumuman_aktif?: boolean;
  kopi_target?: number;
}

function loadProgress(): GameProgress & { sound?: boolean; theme?: ThemeId; elusTgl?: string; subuh?: boolean } {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as GameProgress) : {};
  } catch {
    return {};
  }
}

function saveProgress(next: GameProgress & { sound?: boolean; theme?: ThemeId; elusTgl?: string; subuh?: boolean }): void {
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
  const [progress, setProgress] = useState<GameProgress & { sound?: boolean; theme?: ThemeId; elusTgl?: string; subuh?: boolean }>({});
  const [soundOn, setSoundOn] = useState(true);
  const [theme, setTheme] = useState<ThemeId>('std');
  const [user, setUser] = useState<AuthUser | null>(null);
  const [info, setInfo] = useState<InfoBanner | null>(null);
  const [releases, setReleases] = useState<ChapterMeta[]>([]);
  const [activeBab, setActiveBab] = useState(1);
  const [activeLvIdx, setActiveLvIdx] = useState(0);
  const [cells, setCells] = useState<CellMap>({});
  const [undoStack, setUndoStack] = useState<CellMap[]>([]);
  const [selected, setSelected] = useState('A1');
  const [formulaDraft, setFormulaDraft] = useState('');
  const [hintIdx, setHintIdx] = useState(-1);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const [modal, setModal] = useState<ModalKind>(null);
  const [cutsceneOpen, setCutsceneOpen] = useState(false);
  const [shakeBoard, setShakeBoard] = useState(false);
  const [bugOpen, setBugOpen] = useState(false);
  const [bugText, setBugText] = useState('');
  const [bugStatus, setBugStatus] = useState<string | null>(null);
  const [loginOpen, setLoginOpen] = useState(false);
  const googleBtnRef = useRef<HTMLDivElement | null>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  }, []);

  const sfx = useCallback(
    (kind: SoundKind) => {
      playSound(kind, soundOn, theme);
    },
    [soundOn, theme],
  );

  // Expose window.AES bridge for compatibility during full Next.js transition.
  useEffect(() => {
    const win = window as unknown as { AES?: Record<string, unknown> };
    win.AES = {
      get user() {
        return user;
      },
      siap: initSession,
      keluar: logout,
      req: apiJson,
      catat: () => {},
      ulasan: () => fetch('/api/ulasan').then((r) => (r.ok ? r.json() : [])),
      papan: () => fetch('/api/papan').then((r) => (r.ok ? r.json() : [])),
      info: () => fetch('/api/info').then((r) => (r.ok ? r.json() : null)),
      rilis: () => fetch('/api/rilis').then((r) => (r.ok ? r.json() : [])),
    };
  }, [user]);

  useEffect(() => {
    const saved = loadProgress();
    setProgress(saved);
    if (typeof saved.sound === 'boolean') setSoundOn(saved.sound);
    if (saved.theme) setTheme(saved.theme);
    if (saved.intro && saved.baru) setShowSplash(false);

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
        onSuccess: () => {
          sfx('ok');
          setLoginOpen(false);
        },
      }).catch(() => {});
    }
  }, [loginOpen, sfx]);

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

  const totalStars = useMemo(() => {
    let sum = 0;
    for (const ch of Object.values(progress.bs ?? {})) {
      for (const s of Object.values(ch.stars ?? {})) sum += s;
    }
    return sum;
  }, [progress]);

  const rank = useMemo(() => getRank(totalStars), [totalStars]);

  const startLevel = useCallback(
    (bab: number, idx: number) => {
      const ch = BUILTIN_CHAPTERS.find((c) => c.bab === bab) ?? BUILTIN_CHAPTERS[0];
      const lv = ch.lv[idx] ?? ch.lv[0];
      setActiveBab(ch.bab);
      setActiveLvIdx(idx);
      const initialCells: CellMap = { ...(lv.data ?? {}) };
      setCells(initialCells);
      setUndoStack([]);
      const firstEdit = (lv.edit && lv.edit[0]) || 'A1';
      setSelected(firstEdit);
      const raw = initialCells[firstEdit];
      setFormulaDraft(raw == null ? '' : String(raw));
      setHintIdx(-1);
      setFeedback(null);
      setCutsceneOpen(Boolean(lv.intro && lv.intro.length > 0));
      setScreen('play');
      sfx('tap');
    },
    [sfx],
  );

  const handleSelectCell = useCallback(
    (id: string) => {
      setSelected(id);
      const raw = cells[id];
      setFormulaDraft(raw == null ? '' : String(raw));
      sfx('tap');
    },
    [cells, sfx],
  );

  const commitFormula = useCallback(() => {
    setUndoStack((prev) => [...prev.slice(-29), { ...cells }]);
    setCells((prev) => {
      const next = { ...prev };
      const trimmed = formulaDraft.trim();
      if (trimmed === '') delete next[selected];
      else if (/^-?\d+(\.\d+)?$/.test(trimmed)) next[selected] = Number(trimmed);
      else next[selected] = trimmed;
      return next;
    });
    setFeedback(null);
    sfx('tap');
  }, [cells, formulaDraft, selected, sfx]);

  const handleUndo = useCallback(() => {
    if (undoStack.length === 0) return;
    const prev = undoStack[undoStack.length - 1];
    setUndoStack((s) => s.slice(0, -1));
    setCells(prev);
    const raw = prev[selected];
    setFormulaDraft(raw == null ? '' : String(raw));
    sfx('tap');
  }, [selected, sfx, undoStack]);

  // Arrow-key grid navigation & Ctrl+Z undo while playing.
  useEffect(() => {
    if (screen !== 'play' || bugOpen || loginOpen || modal) return;
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        handleUndo();
        return;
      }
      const cols = activeLevel.cols || 'ABCD';
      const rows = activeLevel.rows || 6;
      const ci = cols.indexOf(selected[0]);
      const ri = Number(selected.slice(1));
      if (e.key === 'ArrowRight' && ci < cols.length - 1) handleSelectCell(`${cols[ci + 1]}${ri}`);
      else if (e.key === 'ArrowLeft' && ci > 0) handleSelectCell(`${cols[ci - 1]}${ri}`);
      else if (e.key === 'ArrowDown' && ri < rows) handleSelectCell(`${cols[ci]}${ri + 1}`);
      else if (e.key === 'ArrowUp' && ri > 1) handleSelectCell(`${cols[ci]}${ri - 1}`);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeLevel, bugOpen, handleSelectCell, handleUndo, loginOpen, modal, screen, selected]);

  const checkAnswer = useCallback(() => {
    const ans = activeLevel.ans;
    if (!ans || Object.keys(ans).length === 0) {
      sfx('ok');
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
      if (!accepted.some((exp) => matchesAnswer(val, exp))) wrong.push(ref);
    }

    if (wrong.length > 0) {
      sfx('bad');
      setShakeBoard(true);
      window.setTimeout(() => setShakeBoard(false), 380);
      setFeedback({ ok: false, msg: `Cek lagi sel: ${wrong.join(', ')}.` });
      return;
    }

    const hour = new Date().getHours();
    const earned = Math.max(1, 3 - Math.max(0, hintIdx + 1));
    const draft = {
      ...progress,
      coins: (progress.coins ?? 0) + earned * 10,
      subuh: progress.subuh || hour < 4,
      bs: { ...(progress.bs ?? {}) },
    };
    const key = String(activeBab);
    const cur = draft.bs[key] ?? { stars: {}, unlocked: 1 };
    draft.bs[key] = {
      stars: { ...cur.stars, [String(activeLvIdx)]: Math.max(cur.stars[String(activeLvIdx)] ?? 0, earned) },
      unlocked: Math.max(cur.unlocked, activeLvIdx + 2),
    };
    const badgeRes = evaluateUnlockedBadges(draft);
    draft.lencana = badgeRes.map;
    setProgress(draft);
    saveProgress(draft);
    sfx('ok');
    if (badgeRes.newlyUnlocked.length > 0) {
      sfx('coin');
      showToast(`Lencana terbuka: ${badgeRes.newlyUnlocked.map((b) => b.name).join(', ')}!`);
    }
    setFeedback({ ok: true, msg: `Mantap! ${'★'.repeat(earned)} (+${earned * 10} koin).` });
  }, [activeBab, activeLevel, activeLvIdx, cells, hintIdx, progress, sfx, showToast, spillState]);

  const handleToggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    const nextProg = { ...progress, sound: next };
    setProgress(nextProg);
    saveProgress(nextProg);
    if (next) playSound('tap', true, theme);
  };

  const handleThemeChange = (t: ThemeId) => {
    setTheme(t);
    const nextProg = { ...progress, theme: t };
    setProgress(nextProg);
    saveProgress(nextProg);
    playSound('tap', soundOn, t);
  };

  const handleBuyDeskItem = (id: string, price: number) => {
    if ((progress.coins ?? 0) < price) return;
    const meja = (progress.meja ?? {}) as { punya?: Record<string, number>; l?: Record<string, DeskLayoutMap> };
    const curLayout: DeskLayoutMap = meja.l?.['1'] ?? {};
    const nextLayout: DeskLayoutMap = { ...curLayout, [id]: getNextDeskSpot(curLayout) };
    const nextProg = {
      ...progress,
      coins: (progress.coins ?? 0) - price,
      meja: {
        ...meja,
        t: 1,
        punya: { ...(meja.punya ?? {}), [id]: 1 },
        l: { ...(meja.l ?? {}), '1': nextLayout },
      },
    };
    setProgress(nextProg);
    saveProgress(nextProg);
    if (user) {
      void apiJson('/profile', {
        method: 'PUT',
        body: JSON.stringify({ data: nextProg }),
      }).catch(() => {});
    }
    sfx('coin');
    showToast('Barang langsung terpasang di mejamu!');
  };

  const handleUpdateDeskLayout = (nextLayout: DeskLayoutMap) => {
    setProgress((prev) => {
      const meja = (prev.meja ?? {}) as { punya?: Record<string, number>; l?: Record<string, DeskLayoutMap> };
      const nextProg = {
        ...prev,
        meja: {
          ...meja,
          t: 1,
          l: { ...(meja.l ?? {}), '1': nextLayout },
        },
      };
      saveProgress(nextProg);
      return nextProg;
    });
  };

  const handlePetOyen = () => {
    const today = todayKey();
    if (progress.elusTgl === today) {
      showToast('Oyen sudah senang hari ini 😺');
      sfx('tap');
      return;
    }
    const nextProg = {
      ...progress,
      elusTgl: today,
      elusN: (progress.elusN ?? 0) + 1,
      coins: (progress.coins ?? 0) + 10,
    };
    const badgeRes = evaluateUnlockedBadges(nextProg);
    nextProg.lencana = badgeRes.map;
    setProgress(nextProg);
    saveProgress(nextProg);
    sfx('coin');
    showToast('Oyen purring! +10 koin.');
  };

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
      sfx('ok');
      setBugStatus('Terima kasih! Laporan terkirim.');
      setBugText('');
    } catch {
      sfx('bad');
      setBugStatus('Gagal mengirim laporan.');
    }
  }, [activeBab, activeLvIdx, bugText, screen, sfx]);

  const upcomingReleases = useMemo(() => releases.filter((r) => r.bab >= 4), [releases]);

  const dismissSplash = () => {
    setShowSplash(false);
    const next = { ...progress, intro: true, baru: true };
    setProgress(next);
    saveProgress(next);
    sfx('tap');
  };

  const themeClass =
    theme === 'malam'
      ? styles.themeMalam
      : theme === 'sakura'
        ? styles.themeSakura
        : theme === 'retro'
          ? styles.themeRetro
          : '';

  return (
    <div className={`${styles.app} ${themeClass}`}>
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
        <button id="bSound" type="button" className={styles.pill} onClick={handleToggleSound}>
          {soundOn ? 'Suara: nyala' : 'Suara: mati'}
        </button>
        <button id="bTheme" type="button" className={styles.pill} onClick={() => setModal('tema')}>
          Tema
        </button>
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
                  <button type="button" className={styles.btnPrimary} onClick={() => startLevel(1, 0)}>
                    Main Sekarang
                  </button>
                  <button type="button" className={styles.btnSecondary} onClick={() => setScreen('map')}>
                    Pilih Level
                  </button>
                  <button id="bOyen" type="button" className={styles.btnSecondary} onClick={handlePetOyen}>
                    🐱 Elus Oyen (+10)
                  </button>
                </div>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/game/assets/wajah/sari.webp" alt="Karakter Admin Excel" className={styles.heroMascot} />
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
                <small>Jabatan</small>
                <b>{rank.current.title}</b>
              </div>
            </div>

            <div className={styles.quickLinks}>
              <button id="bMeja" type="button" className={styles.chipLink} onClick={() => setModal('meja')}>
                🪑 Meja Kerjaku
              </button>
              <button id="bLencana" type="button" className={styles.chipLink} onClick={() => setModal('lencana')}>
                🏅 Lencana ({Object.keys(progress.lencana ?? {}).length}/12)
              </button>
              <button id="bPapan" type="button" className={styles.chipLink} onClick={() => setModal('papan')}>
                🏆 Papan Peringkat
              </button>
              <button id="bUlasan" type="button" className={styles.chipLink} onClick={() => setModal('ulasan')}>
                ⭐ Ulasan
              </button>
              <button id="bRedeem" type="button" className={styles.chipLink} onClick={() => setModal('redeem')}>
                🎁 Kode Redeem
              </button>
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
                    sfx('tap');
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
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14, flexWrap: 'wrap' }}>
              <button type="button" className={styles.btnGhost} onClick={() => setScreen('home')}>
                ‹ Beranda
              </button>
              <h2 style={{ margin: 0 }}>
                Bab {activeChapter.bab}: {activeChapter.judul}
              </h2>
            </div>
            <div className={styles.rankBox}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
                <b>Jabatan: {rank.current.title}</b>
                <span>★ {totalStars}</span>
              </div>
              <div className={styles.meter}>
                <i style={{ width: `${rank.pct}%` }} />
              </div>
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
              <div className={`${styles.panel} ${shakeBoard ? styles.shake : ''}`}>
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
                      if (e.key === 'Enter') commitFormula();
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
                        onClick={() => {
                          setFormulaDraft((prev) => prev + c);
                          sfx('tap');
                        }}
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
                  <button type="button" className={styles.btnGhost} onClick={handleUndo} disabled={undoStack.length === 0}>
                    Undo
                  </button>
                  {activeLevel.hints && activeLevel.hints.length > 0 && (
                    <button
                      type="button"
                      className={styles.btnGhost}
                      onClick={() => {
                        setHintIdx((prev) => Math.min((activeLevel.hints?.length ?? 1) - 1, prev + 1));
                        sfx('tap');
                      }}
                    >
                      Bantuan
                    </button>
                  )}
                  <button type="button" className={styles.btnGhost} onClick={() => startLevel(activeBab, activeLvIdx)}>
                    Reset
                  </button>
                </div>

                {feedback && (
                  <div className={feedback.ok ? styles.statusOk : styles.statusErr}>
                    <span className={feedback.ok ? styles.winStamp : undefined}>{feedback.msg}</span>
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
                  {feedback?.ok && activeLevel.after && activeLevel.after.length > 0 && (
                    <div className={styles.afterBox}>
                      {(activeLevel.after ?? []).map((entry, idx) =>
                        Array.isArray(entry) ? (
                          <p key={idx} style={{ margin: '4px 0' }}>
                            <strong>{CAST[entry[0]]?.[0] ?? entry[0]}:</strong> {entry[1]}
                          </p>
                        ) : null,
                      )}
                    </div>
                  )}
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

      <GameModals
        active={modal}
        onClose={() => setModal(null)}
        progress={progress}
        totalStars={totalStars}
        theme={theme}
        user={user}
        onSound={sfx}
        onThemeChange={handleThemeChange}
        onBuyDeskItem={handleBuyDeskItem}
        onUpdateDeskLayout={handleUpdateDeskLayout}
        onRedeemSuccess={() => {
          const next = { ...progress, pack: true };
          setProgress(next);
          saveProgress(next);
        }}
      />

      {cutsceneOpen && screen === 'play' && activeLevel.intro && activeLevel.intro.length > 0 && (
        <CutscenePlayer
          entries={activeLevel.intro}
          title={`Bab ${activeBab} · Level ${activeLvIdx + 1}: ${activeLevel.t}`}
          onSound={sfx}
          onComplete={() => setCutsceneOpen(false)}
        />
      )}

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

      {toast && <div className={styles.toast}>{toast}</div>}
    </div>
  );
}
