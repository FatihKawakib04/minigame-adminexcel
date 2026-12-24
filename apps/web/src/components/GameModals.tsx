'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  BADGES,
  type DeskLayoutMap,
  getRank,
  THEMES,
} from '@/data/game-extras';
import {
  BAYU_NOTES,
  DAILY_MISSIONS,
  KAMUS_ENTRIES,
} from '@/data/kamus-data';
import type { SoundKind, ThemeId } from '@/lib/audio';
import { apiJson, type AuthUser } from '@/lib/auth-client';
import { evaluateFormula } from '@/lib/formula-engine';
import type { GameProgress } from '@/lib/game-types';
import { DeskCanvas } from './DeskCanvas';
import styles from './game.module.css';

export type ModalKind =
  | 'koleksi'
  | 'pintasan'
  | 'meja'
  | 'catatan'
  | 'misi'
  | 'lencana'
  | 'kamus'
  | 'papan'
  | 'ulasan'
  | 'pentraktir'
  | 'ajak'
  | 'rapor'
  | 'redeem'
  | 'tema'
  | null;

interface PapanRow {
  nama?: string;
  bintang?: number;
  lencana?: number;
}

interface UlasanRow {
  id?: number;
  nama?: string;
  rating?: number;
  isi?: string;
  balasan?: string | null;
}

interface TraktirRow {
  id?: number;
  nama?: string;
  jumlah?: number;
  pesan?: string;
}

export interface GameModalsProps {
  active: ModalKind;
  onClose: () => void;
  progress: GameProgress;
  totalStars: number;
  theme: ThemeId;
  user: AuthUser | null;
  todayWins: number;
  todayOyen: number;
  todayKamus: number;
  claimedMissions: Record<string, boolean>;
  onClaimMission: (id: string, reward: number) => void;
  onSound: (kind: SoundKind) => void;
  onThemeChange: (t: ThemeId) => void;
  onBuyDeskItem: (id: string, price: number) => void;
  onUpdateDeskLayout: (next: DeskLayoutMap) => void;
  onOpenModal: (next: ModalKind) => void;
  onStartOvertime: () => void;
  onPetOyen: () => void;
  onRedeemSuccess: () => void;
}

export function GameModals({
  active,
  onClose,
  progress,
  totalStars,
  theme,
  user,
  todayWins,
  todayOyen,
  todayKamus,
  claimedMissions,
  onClaimMission,
  onSound,
  onThemeChange,
  onBuyDeskItem,
  onUpdateDeskLayout,
  onOpenModal,
  onStartOvertime,
  onPetOyen,
  onRedeemSuccess,
}: GameModalsProps) {
  const [papan, setPapan] = useState<PapanRow[]>([]);
  const [ulasan, setUlasan] = useState<UlasanRow[]>([]);
  const [traktir, setTraktir] = useState<TraktirRow[]>([]);
  const [ulNama, setUlNama] = useState('');
  const [ulRating, setUlRating] = useState(5);
  const [ulIsi, setUlIsi] = useState('');
  const [ulMsg, setUlMsg] = useState<string | null>(null);
  const [kode, setKode] = useState('');
  const [redeemMsg, setRedeemMsg] = useState<string | null>(null);
  const [loadingList, setLoadingList] = useState(false);
  const [sandboxIdx, setSandboxIdx] = useState(0);
  const [sandboxFormula, setSandboxFormula] = useState(KAMUS_ENTRIES[0].formula || '=SUM(A2:A4)');
  const [copyMsg, setCopyMsg] = useState<string | null>(null);

  useEffect(() => {
    if (active === 'papan' || active === 'lencana') {
      setLoadingList(true);
      fetch('/api/papan')
        .then((r) => (r.ok ? r.json() : []))
        .then((rows) => setPapan(Array.isArray(rows) ? (rows as PapanRow[]) : []))
        .catch(() => setPapan([]))
        .finally(() => setLoadingList(false));
    }
    if (active === 'ulasan') {
      setLoadingList(true);
      fetch('/api/ulasan')
        .then((r) => (r.ok ? r.json() : []))
        .then((rows) => setUlasan(Array.isArray(rows) ? (rows as UlasanRow[]) : []))
        .catch(() => setUlasan([]))
        .finally(() => setLoadingList(false));
    }
    if (active === 'pentraktir') {
      setLoadingList(true);
      fetch('/api/traktir')
        .then((r) => (r.ok ? r.json() : []))
        .then((rows) => setTraktir(Array.isArray(rows) ? (rows as TraktirRow[]) : []))
        .catch(() => setTraktir([]))
        .finally(() => setLoadingList(false));
    }
  }, [active]);

  const sandboxEntry = KAMUS_ENTRIES[sandboxIdx] ?? KAMUS_ENTRIES[0];
  const sandboxResult = useMemo(() => {
    try {
      const f = sandboxFormula.trim();
      const src = f.startsWith('=') ? f.slice(1) : f;
      const val = evaluateFormula(src, { cells: sandboxEntry.data ?? {} });
      return String(val);
    } catch (e) {
      return typeof e === 'string' ? e : '#ERROR!';
    }
  }, [sandboxEntry, sandboxFormula]);

  if (!active) return null;

  const meja = (progress.meja ?? {}) as { punya?: Record<string, number>; l?: Record<string, DeskLayoutMap> };
  const owned = meja.punya ?? {};
  const deskLayout: DeskLayoutMap = meja.l?.['1'] ?? {};
  const badgeMap = (progress.lencana ?? {}) as Record<string, number>;
  const rank = getRank(totalStars);
  const myRefCode = progress.kode || 'AE-WEB';

  const handleCheckRedeem = async () => {
    const clean = kode.trim().toUpperCase();
    if (!clean) return;
    setRedeemMsg('Memeriksa kode…');
    try {
      const res = await fetch('/api/redeem/cek', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kode: clean }),
      });
      const j = (await res.json()) as { valid?: boolean; message?: string };
      if (!j.valid) {
        onSound('bad');
        setRedeemMsg(j.message || 'Kode tidak valid atau sudah habis.');
        return;
      }
      if (!user) {
        onSound('coin');
        setRedeemMsg('Kode valid! Masuk dengan Google untuk mengklaim.');
        return;
      }
      await apiJson('/redeem', {
        method: 'POST',
        body: JSON.stringify({ kode: clean }),
      });
      onSound('ok');
      setRedeemMsg('Berhasil! Paket Pentraktir aktif.');
      setKode('');
      onRedeemSuccess();
    } catch (e) {
      onSound('bad');
      setRedeemMsg(e instanceof Error ? e.message : 'Gagal menukar kode.');
    }
  };

  const handleSubmitReview = async () => {
    if (ulIsi.trim().length < 5) {
      setUlMsg('Ulasan minimal 5 karakter.');
      return;
    }
    setUlMsg('Mengirim…');
    try {
      await apiJson('/ulasan', {
        method: 'POST',
        body: JSON.stringify({
          kode: myRefCode,
          nama: ulNama.trim() || progress.nama || 'Pemain',
          rating: ulRating,
          isi: ulIsi.trim(),
        }),
      });
      onSound('ok');
      setUlMsg('Terima kasih! Ulasan tersimpan.');
      setUlIsi('');
      const rows = await fetch('/api/ulasan').then((r) => (r.ok ? r.json() : []));
      if (Array.isArray(rows)) setUlasan(rows as UlasanRow[]);
    } catch (e) {
      onSound('bad');
      setUlMsg(e instanceof Error ? e.message : 'Gagal mengirim ulasan.');
    }
  };

  const handlePostScore = async () => {
    if (!user) return;
    try {
      await apiJson('/papan', {
        method: 'POST',
        body: JSON.stringify({
          nama: progress.nama || user.nama || 'Pemain',
          bintang: totalStars,
          lencana: Object.keys(badgeMap).length,
          lembur: progress.kilatN ?? 0,
          minggu: new Date().toISOString().slice(0, 10),
        }),
      });
      onSound('ok');
      const rows = await fetch('/api/papan').then((r) => (r.ok ? r.json() : []));
      if (Array.isArray(rows)) setPapan(rows as PapanRow[]);
    } catch {
      onSound('bad');
    }
  };

  const copyText = (text: string) => {
    navigator.clipboard?.writeText(text).then(
      () => {
        setCopyMsg('Disalin!');
        setTimeout(() => setCopyMsg(null), 2000);
      },
      () => setCopyMsg(text),
    );
  };

  return (
    <div className={styles.modalBackdrop} onClick={onClose}>
      <div className={`${styles.modal} ${styles.modalWide}`} onClick={(e) => e.stopPropagation()}>
        {active === 'koleksi' && (
          <>
            <h3>Koleksi &amp; Fitur Tambahan</h3>
            <p className={styles.muted}>Semua fitur game di luar Beranda utama ada di sini.</p>
            <div className={styles.koleksiGrid}>
              <button type="button" className={styles.htile} onClick={() => onOpenModal('meja')}>
                <span className={styles.hi}>MJ</span>
                <span><b>Meja_Kerjaku.xlsx</b><small>Hias meja drag-and-drop</small></span>
              </button>
              <button type="button" className={styles.htile} onClick={() => onOpenModal('catatan')}>
                <span className={styles.hi}>CB</span>
                <span><b>Catatan_Bayu.xlsx</b><small>Catatan misteri</small></span>
              </button>
              <button type="button" className={styles.htile} onClick={() => onOpenModal('misi')}>
                <span className={styles.hi}>MS</span>
                <span><b>Misi harian</b><small>Bonus koin</small></span>
              </button>
              <button type="button" className={styles.htile} onClick={() => onOpenModal('lencana')}>
                <span className={styles.hi}>LC</span>
                <span><b>Lencana</b><small>{Object.keys(badgeMap).length}/12 terbuka</small></span>
              </button>
              <button type="button" className={styles.htile} onClick={() => onOpenModal('papan')}>
                <span className={styles.hi}>PP</span>
                <span><b>Papan peringkat</b><small>Skor bintang</small></span>
              </button>
              <button type="button" className={styles.htile} onClick={() => onOpenModal('ulasan')}>
                <span className={styles.hi}>UL</span>
                <span><b>Ulasan pemain</b><small>Baca &amp; tulis</small></span>
              </button>
              <button type="button" className={styles.htile} onClick={() => onOpenModal('pentraktir')}>
                <span className={styles.hi}>TR</span>
                <span><b>Para pentraktir</b><small>Saweria @kwakibk</small></span>
              </button>
              <button type="button" className={styles.htile} onClick={() => onOpenModal('ajak')}>
                <span className={styles.hi}>AJ</span>
                <span><b>Ajak teman</b><small>Salin tautan</small></span>
              </button>
              <button type="button" className={styles.htile} onClick={() => onOpenModal('rapor')}>
                <span className={styles.hi}>RP</span>
                <span><b>Rapor Excel</b><small>Kartu gelar</small></span>
              </button>
              <button type="button" className={styles.htile} onClick={() => { onClose(); onStartOvertime(); }}>
                <span className={styles.hi}>LM</span>
                <span><b>Lembur acak</b><small>60 level acak</small></span>
              </button>
              <button type="button" className={styles.htile} onClick={onPetOyen}>
                <span className={styles.hi}>OY</span>
                <span><b>Elus Oyen</b><small>Bonus +10 koin</small></span>
              </button>
              <button type="button" className={styles.htile} onClick={() => onOpenModal('kamus')}>
                <span className={styles.hi}>KM</span>
                <span><b>Kamus Excel</b><small>Sandbox rumus</small></span>
              </button>
            </div>
          </>
        )}

        {active === 'pintasan' && (
          <>
            <h3>Pintasan keyboard</h3>
            <table className={styles.miniTable}>
              <tbody>
                <tr><td><b>Panah</b></td><td>Pindah sel aktif</td></tr>
                <tr><td><b>Enter</b></td><td>Simpan rumus / nilai sel</td></tr>
                <tr><td><b>Escape</b></td><td>Batal edit / tutup dialog</td></tr>
                <tr><td><b>Ctrl + Z</b></td><td>Urungkan perubahan terakhir</td></tr>
              </tbody>
            </table>
          </>
        )}

        {active === 'meja' && (
          <>
            <h3>Meja_Kerjaku.xlsx</h3>
            <DeskCanvas
              coins={progress.coins ?? 0}
              owned={owned}
              layout={deskLayout}
              onSound={onSound}
              onBuy={onBuyDeskItem}
              onUpdateLayout={onUpdateDeskLayout}
            />
          </>
        )}

        {active === 'catatan' && (
          <>
            <h3>Catatan_Bayu.xlsx</h3>
            <p className={styles.muted}>Catatan misteri yang terbuka seiring progres bab dan levelmu.</p>
            {BAYU_NOTES.map((n) => {
              const unlocked =
                (progress.bs?.[String(n.unlockBab)]?.unlocked ?? 1) >= n.unlockLv;
              return (
                <div key={n.id} className={`${styles.noteCard} ${unlocked ? '' : styles.noteLocked}`}>
                  <small>{n.date}</small>
                  <strong style={{ display: 'block' }}>{unlocked ? n.title : 'Terkunci'}</strong>
                  <p style={{ margin: '4px 0 0', fontSize: 13.5 }}>
                    {unlocked ? n.body : `Selesaikan Bab ${n.unlockBab} Level ${n.unlockLv} untuk membuka.`}
                  </p>
                </div>
              );
            })}
          </>
        )}

        {active === 'misi' && (
          <>
            <h3>Misi_Harian.xlsx</h3>
            <p className={styles.muted}>Selesaikan misi harian untuk tambahan koin.</p>
            {DAILY_MISSIONS.map((m) => {
              const val =
                m.kind === 'menang' ? todayWins : m.kind === 'oyen' ? todayOyen : todayKamus;
              const done = val >= m.target;
              const claimed = Boolean(claimedMissions[m.id]);
              return (
                <div key={m.id} className={styles.missionRow}>
                  <div>
                    <strong>{m.label}</strong>
                    <small style={{ display: 'block', color: 'var(--mute)' }}>
                      Progres: {Math.min(val, m.target)}/{m.target} · Hadiah +{m.reward} koin
                    </small>
                  </div>
                  {claimed ? (
                    <span className={styles.ownedTag}>Diklaim ✓</span>
                  ) : (
                    <button
                      type="button"
                      className={styles.btnCheck}
                      disabled={!done}
                      onClick={() => onClaimMission(m.id, m.reward)}
                    >
                      Klaim
                    </button>
                  )}
                </div>
              );
            })}
          </>
        )}

        {active === 'kamus' && (
          <>
            <h3>Kamus_Excel.xlsx · Sandbox Rumus</h3>
            <div className={styles.chips} style={{ padding: 0, border: 0, marginBottom: 10 }}>
              {KAMUS_ENTRIES.map((entry, idx) => (
                <button
                  key={entry.id}
                  type="button"
                  className={idx === sandboxIdx ? styles.btnCheck : styles.ribCmd}
                  onClick={() => {
                    setSandboxIdx(idx);
                    setSandboxFormula(entry.formula || '=SUM(A2:A4)');
                  }}
                >
                  {entry.title.split(':')[0]}
                </button>
              ))}
            </div>
            <div className={styles.noteCard}>
              <strong>{sandboxEntry.title}</strong> ({sandboxEntry.bab})
              <p style={{ margin: '4px 0', fontSize: 13.5 }}>{sandboxEntry.what}</p>
              <ul style={{ margin: '4px 0', paddingLeft: 18, fontSize: 13 }}>
                {sandboxEntry.how.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </div>
            {sandboxEntry.formula && (
              <div>
                <label className={styles.muted} style={{ display: 'block' }}>
                  Coba rumus langsung (sandbox):
                </label>
                <input
                  className={styles.inputField}
                  style={{ width: '100%', fontFamily: 'ui-monospace, monospace' }}
                  value={sandboxFormula}
                  onChange={(e) => setSandboxFormula(e.target.value)}
                />
                <div className={styles.sandboxOut}>Hasil: {sandboxResult}</div>
              </div>
            )}
          </>
        )}

        {active === 'lencana' && (
          <>
            <h3>Lencana_dan_Peringkat.xlsx</h3>
            <div className={styles.rankBox}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
                <b>{rank.current.title}</b>
                <span>★ {totalStars}</span>
              </div>
              <div className={styles.meter}>
                <i style={{ width: `${rank.pct}%` }} />
              </div>
              <small>
                {rank.next
                  ? `${rank.next.minStars - totalStars} bintang lagi menuju ${rank.next.title}.`
                  : 'Jabatan tertinggi tercapai!'}
              </small>
            </div>
            <div className={styles.badgeGrid}>
              {BADGES.map((b) => {
                const unlocked = Boolean(badgeMap[b.id]);
                return (
                  <div key={b.id} className={`${styles.badgeCard} ${unlocked ? styles.badgeOn : ''}`}>
                    <span className={styles.badgeIcon}>{b.icon}</span>
                    <div>
                      <strong>{b.name}</strong>
                      <small>{b.desc}</small>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {active === 'papan' && (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
              <h3 style={{ margin: 0 }}>Papan Peringkat</h3>
              {user && (
                <button type="button" className={styles.btnCheck} onClick={() => void handlePostScore()}>
                  Kirim Skor
                </button>
              )}
            </div>
            {loadingList ? (
              <p className={styles.muted}>Memuat…</p>
            ) : papan.length === 0 ? (
              <p className={styles.muted}>Belum ada skor minggu ini.</p>
            ) : (
              <table className={styles.miniTable}>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Nama</th>
                    <th>Bintang</th>
                    <th>Lencana</th>
                  </tr>
                </thead>
                <tbody>
                  {papan.slice(0, 20).map((r, i) => (
                    <tr key={`${r.nama ?? 'p'}-${i}`}>
                      <td>{i + 1}</td>
                      <td>{r.nama || 'Anonim'}</td>
                      <td>{r.bintang ?? 0}</td>
                      <td>{r.lencana ?? 0}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </>
        )}

        {active === 'ulasan' && (
          <>
            <h3>Ulasan_Pemain.xlsx</h3>
            <div className={styles.reviewForm}>
              <input
                className={styles.inputField}
                placeholder="Nama tampilan"
                value={ulNama}
                onChange={(e) => setUlNama(e.target.value)}
              />
              <select
                className={styles.inputField}
                value={ulRating}
                onChange={(e) => setUlRating(Number(e.target.value))}
              >
                {[5, 4, 3, 2, 1].map((n) => (
                  <option key={n} value={n}>
                    {'★'.repeat(n)} ({n})
                  </option>
                ))}
              </select>
              <textarea
                placeholder="Tulis pengalamanmu bermain Admin Excel Simulator…"
                value={ulIsi}
                onChange={(e) => setUlIsi(e.target.value)}
              />
              {ulMsg && <p className={styles.muted}>{ulMsg}</p>}
              <button type="button" className={styles.btnCheck} onClick={() => void handleSubmitReview()}>
                Kirim Ulasan
              </button>
            </div>
            {loadingList ? (
              <p className={styles.muted}>Memuat…</p>
            ) : (
              <div className={styles.reviewList}>
                {ulasan.slice(0, 12).map((u, i) => (
                  <div key={u.id ?? i} className={styles.reviewItem}>
                    <strong>
                      {u.nama || 'Pemain'} · {'★'.repeat(u.rating ?? 5)}
                    </strong>
                    <p>{u.isi}</p>
                    {u.balasan && <small className={styles.reply}>Balasan @kwakibk: {u.balasan}</small>}
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {active === 'pentraktir' && (
          <>
            <h3>Para_Pentraktir.xlsx</h3>
            <p className={styles.muted}>
              Terima kasih kepada semua pendukung lewat{' '}
              <a href="https://saweria.co/kwakibk" target="_blank" rel="noopener noreferrer">
                Saweria @kwakibk
              </a>
              .
            </p>
            {loadingList ? (
              <p className={styles.muted}>Memuat…</p>
            ) : traktir.length === 0 ? (
              <p className={styles.muted}>Belum ada pentraktir tercatat. Jadilah yang pertama!</p>
            ) : (
              <div className={styles.reviewList}>
                {traktir.slice(0, 15).map((t, i) => (
                  <div key={t.id ?? i} className={styles.reviewItem}>
                    <strong>☕ {t.nama || 'Seseorang'}</strong>
                    {t.pesan && <p>{t.pesan}</p>}
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {active === 'ajak' && (
          <>
            <h3>Ajak_Teman.xlsx</h3>
            <p className={styles.muted}>
              Bagikan tautan berikut ke temanmu untuk bermain Admin Excel Simulator bareng.
            </p>
            <div className={styles.sandboxOut}>
              https://adminexcel.tih.biz.id/?ref={myRefCode}
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
              <button
                type="button"
                className={styles.btnCheck}
                onClick={() => copyText(`https://adminexcel.tih.biz.id/?ref=${myRefCode}`)}
              >
                Salin Tautan
              </button>
              {copyMsg && <span className={styles.muted}>{copyMsg}</span>}
            </div>
          </>
        )}

        {active === 'rapor' && (
          <>
            <h3>Rapor_Excel.xlsx</h3>
            <div className={styles.raporCard}>
              <h4>{rank.current.title}</h4>
              <p style={{ margin: '0 0 8px', opacity: 0.9 }}>
                {progress.nama || user?.nama || 'Karyawan Magang'} · PT Mencari Cinta Sejati
              </p>
              <strong>
                ★ {totalStars} bintang · 🏅 {Object.keys(badgeMap).length}/12 lencana · 🪙 {progress.coins ?? 0} koin
              </strong>
            </div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <button
                type="button"
                className={styles.btnCheck}
                onClick={() =>
                  copyText(
                    `Rapor Admin Excel Simulator: gelar "${rank.current.title}" (${totalStars} bintang, ${Object.keys(badgeMap).length}/12 lencana). Main gratis di https://adminexcel.tih.biz.id/`,
                  )
                }
              >
                Salin Teks Rapor
              </button>
              {copyMsg && <span className={styles.muted}>{copyMsg}</span>}
            </div>
          </>
        )}

        {active === 'redeem' && (
          <>
            <h3>Traktir Kopi & Kode Redeem</h3>
            <p className={styles.muted}>
              Dukung pengembangan lewat{' '}
              <a href="https://saweria.co/kwakibk" target="_blank" rel="noopener noreferrer">
                Saweria @kwakibk
              </a>{' '}
              atau masukkan kode redeem kamu di bawah ini.
            </p>
            <div style={{ display: 'flex', gap: 8, margin: '10px 0' }}>
              <input
                className={styles.inputField}
                style={{ flex: 1 }}
                placeholder="Contoh: DEMO10"
                value={kode}
                onChange={(e) => setKode(e.target.value)}
              />
              <button type="button" className={styles.btnCheck} onClick={() => void handleCheckRedeem()}>
                Cek / Tukar
              </button>
            </div>
            {redeemMsg && <p className={styles.muted}>{redeemMsg}</p>}
          </>
        )}

        {active === 'tema' && (
          <>
            <h3>Pilih Tema</h3>
            <div className={styles.itemGrid}>
              {THEMES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={`${styles.themeCard} ${theme === t.id ? styles.themeActive : ''}`}
                  onClick={() => onThemeChange(t.id)}
                >
                  <span className={styles.themeSwatch} style={{ background: t.accent }} />
                  <strong>{t.label}</strong>
                </button>
              ))}
            </div>
          </>
        )}

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 14 }}>
          <button type="button" className={styles.btnGhost} onClick={onClose}>
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}
