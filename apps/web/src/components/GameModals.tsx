'use client';

import { useEffect, useState } from 'react';
import {
  BADGES,
  DESK_ITEMS,
  getRank,
  THEMES,
} from '@/data/game-extras';
import type { SoundKind, ThemeId } from '@/lib/audio';
import { apiJson, type AuthUser } from '@/lib/auth-client';
import type { GameProgress } from '@/lib/game-types';
import styles from './game.module.css';

export type ModalKind = 'meja' | 'lencana' | 'papan' | 'ulasan' | 'redeem' | 'tema' | null;

interface PapanRow {
  nama?: string;
  bintang?: number;
  lencana?: number;
  lembur?: number;
}

interface UlasanRow {
  id?: number;
  nama?: string;
  rating?: number;
  isi?: string;
  balasan?: string | null;
}

export interface GameModalsProps {
  active: ModalKind;
  onClose: () => void;
  progress: GameProgress;
  totalStars: number;
  theme: ThemeId;
  user: AuthUser | null;
  onSound: (kind: SoundKind) => void;
  onThemeChange: (t: ThemeId) => void;
  onBuyDeskItem: (id: string, price: number) => void;
  onRedeemSuccess: () => void;
}

export function GameModals({
  active,
  onClose,
  progress,
  totalStars,
  theme,
  user,
  onSound,
  onThemeChange,
  onBuyDeskItem,
  onRedeemSuccess,
}: GameModalsProps) {
  const [papan, setPapan] = useState<PapanRow[]>([]);
  const [ulasan, setUlasan] = useState<UlasanRow[]>([]);
  const [ulNama, setUlNama] = useState('');
  const [ulRating, setUlRating] = useState(5);
  const [ulIsi, setUlIsi] = useState('');
  const [ulMsg, setUlMsg] = useState<string | null>(null);
  const [kode, setKode] = useState('');
  const [redeemMsg, setRedeemMsg] = useState<string | null>(null);
  const [loadingList, setLoadingList] = useState(false);

  useEffect(() => {
    if (active === 'papan') {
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
  }, [active]);

  if (!active) return null;

  const meja = (progress.meja ?? {}) as { punya?: Record<string, number> };
  const owned = meja.punya ?? {};
  const badgeMap = (progress.lencana ?? {}) as Record<string, number>;
  const rank = getRank(totalStars);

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
        setRedeemMsg('Kode valid! Silakan Masuk dengan Google untuk mengklaim.');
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
          kode: progress.kode || 'AE-WEB',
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

  return (
    <div className={styles.modalBackdrop} onClick={onClose}>
      <div className={`${styles.modal} ${styles.modalWide}`} onClick={(e) => e.stopPropagation()}>
        {active === 'meja' && (
          <>
            <h3>Meja Kerjaku · Koin: {progress.coins ?? 0}</h3>
            <div className={styles.itemGrid}>
              {DESK_ITEMS.map((item) => {
                const isOwned = Boolean(owned[item.id]);
                const canAfford = (progress.coins ?? 0) >= item.price;
                return (
                  <div key={item.id} className={styles.shopCard}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.image} alt={item.name} className={styles.shopImg} />
                    <strong>{item.name}</strong>
                    <small>{item.desc}</small>
                    {isOwned ? (
                      <span className={styles.ownedTag}>Dimiliki ✓</span>
                    ) : (
                      <button
                        type="button"
                        className={styles.btnCheck}
                        disabled={!canAfford}
                        onClick={() => onBuyDeskItem(item.id, item.price)}
                      >
                        Beli ({item.price} koin)
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </>
        )}

        {active === 'lencana' && (
          <>
            <h3>Lencana & Jabatan</h3>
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
            <h3>Ulasan Pemain</h3>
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

        {active === 'redeem' && (
          <>
            <h3>Kode Redeem & Paket Pentraktir</h3>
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
