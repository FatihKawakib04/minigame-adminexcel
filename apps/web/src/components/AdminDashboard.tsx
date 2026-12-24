'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  type ApiError,
  apiJson,
  type AuthUser,
  initSession,
  logout,
  onAuthChange,
  renderGoogleButton,
} from '@/lib/auth-client';
import styles from './admin.module.css';

type TabKey =
  | 'ringkas'
  | 'rilis'
  | 'redeem'
  | 'klaim'
  | 'traktir'
  | 'level'
  | 'pemain'
  | 'ajak'
  | 'ulasan'
  | 'bug'
  | 'info';

const TABS: Array<[TabKey, string]> = [
  ['ringkas', 'Ringkasan'],
  ['rilis', 'Rilis Bab'],
  ['redeem', 'Kode Redeem'],
  ['klaim', 'Klaim'],
  ['traktir', 'Traktiran'],
  ['level', 'Analisis Level'],
  ['pemain', 'Pemain'],
  ['ajak', 'Ajak Teman'],
  ['ulasan', 'Ulasan'],
  ['bug', 'Laporan Bug'],
  ['info', 'Pengumuman'],
];

type AnyRow = Record<string, unknown>;

const fmtNum = (n: unknown) => Number(n || 0).toLocaleString('id-ID');
const fmtRp = (n: unknown) => `Rp${fmtNum(n)}`;
const fmtDate = (t: unknown) =>
  t
    ? new Date(String(t)).toLocaleString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    : '-';

function toSnake(v: unknown): unknown {
  if (Array.isArray(v)) return v.map(toSnake);
  if (v && typeof v === 'object') {
    return Object.fromEntries(
      Object.entries(v as AnyRow).map(([k, x]) => [
        k.replace(/[A-Z]/g, (c) => `_${c.toLowerCase()}`),
        toSnake(x),
      ]),
    );
  }
  return v;
}

export default function AdminDashboard() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [ready, setReady] = useState(false);
  const [authorized, setAuthorized] = useState(false);
  const [tab, setTab] = useState<TabKey>('ringkas');
  const [data, setData] = useState<unknown>(null);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [searchQ, setSearchQ] = useState('');
  const [redeemNote, setRedeemNote] = useState('');
  const [infoText, setInfoText] = useState('');
  const [infoActive, setInfoActive] = useState(false);
  const [kopiTarget, setKopiTarget] = useState(20);
  const [kopiHadiah, setKopiHadiah] = useState('');
  const googleBtnRef = useRef<HTMLDivElement | null>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  }, []);

  const q = useCallback(
    async <T = unknown>(path: string, opts?: RequestInit): Promise<T> => {
      try {
        const res = await apiJson<unknown>(path, opts);
        return toSnake(res) as T;
      } catch (e) {
        const err = e as ApiError;
        showToast(`Gagal: ${err.message || 'error'}`);
        throw e;
      }
    },
    [showToast],
  );

  // Keep minimal window.AES bridge during strangler phase for E2E checks.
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

  const checkAdmin = useCallback(async () => {
    try {
      const r = await q<AnyRow>('/api/admin/ringkas');
      setAuthorized(true);
      setData(r);
    } catch (e) {
      const err = e as ApiError;
      if (err.status === 401 || err.status === 403) {
        setAuthorized(false);
      }
    }
  }, [q]);

  useEffect(() => {
    const unsub = onAuthChange((u) => setUser(u));
    void initSession().then(async (u) => {
      setUser(u);
      setReady(true);
      if (u) await checkAdmin();
    });
    return unsub;
  }, [checkAdmin]);

  useEffect(() => {
    if (ready && !user && googleBtnRef.current) {
      renderGoogleButton(googleBtnRef.current, {
        onSuccess: () => void checkAdmin(),
        onError: (e) => showToast(`Gagal masuk: ${String(e)}`),
      }).catch(() => {});
    }
  }, [ready, user, checkAdmin, showToast]);

  const loadTab = useCallback(
    async (t: TabKey) => {
      setTab(t);
      setLoading(true);
      try {
        if (t === 'ringkas') setData(await q('/api/admin/ringkas'));
        else if (t === 'rilis') setData(await q('/api/admin/rilis'));
        else if (t === 'redeem') setData(await q('/api/admin/kode'));
        else if (t === 'klaim') setData(await q('/api/admin/klaim'));
        else if (t === 'traktir') setData(await q('/api/admin/traktir'));
        else if (t === 'level') {
          const dari = new Date(Date.now() - 6 * 86400e3).toISOString().slice(0, 10);
          setData(await q(`/api/admin/stat?from=${encodeURIComponent(dari)}&limit=1000`));
        } else if (t === 'pemain') {
          setData(await q(`/api/admin/pemain${searchQ.trim() ? `?q=${encodeURIComponent(searchQ.trim())}` : ''}`));
        } else if (t === 'ajak') setData(await q('/api/admin/ref'));
        else if (t === 'ulasan') setData(await q('/api/admin/ulasan?semua=1&limit=100'));
        else if (t === 'bug') setData(await q('/api/admin/bug'));
        else if (t === 'info') {
          const r = (await q<AnyRow>('/api/admin/info')) || {};
          setData(r);
          setInfoText(String(r.pengumuman || ''));
          setInfoActive(Boolean(r.pengumuman_aktif));
          setKopiTarget(Number(r.kopi_target || 20));
          setKopiHadiah(String(r.kopi_hadiah || ''));
        }
      } catch {
        // Error surfaced via toast.
      } finally {
        setLoading(false);
      }
    },
    [q, searchQ],
  );

  const summary = (data && typeof data === 'object' ? data : {}) as AnyRow;
  const rows = Array.isArray(data) ? (data as AnyRow[]) : [];

  return (
    <div className={styles.page}>
      <header className={styles.top}>
        <b>Dasbor Admin · Admin Excel Simulator</b>
        <span className={styles.spacer} />
        {user && <span className={styles.who}>Masuk sebagai {user.email}</span>}
        <Link href="/" className={styles.topLink}>
          Ke game
        </Link>
      </header>

      {authorized && (
        <nav className={styles.tabs}>
          {TABS.map(([k, label]) => (
            <button
              key={k}
              type="button"
              className={`${styles.tabBtn} ${tab === k ? styles.tabActive : ''}`}
              onClick={() => void loadTab(k)}
            >
              {label}
            </button>
          ))}
        </nav>
      )}

      <main className={styles.main}>
        {!ready && <p className={styles.mute}>Memuat sesi…</p>}

        {ready && !user && (
          <div className={styles.gate}>
            <h2>Masuk sebagai admin</h2>
            <p className={styles.mute}>Gunakan akun Google admin.</p>
            <div ref={googleBtnRef} style={{ display: 'flex', justifyContent: 'center', minHeight: 44 }} />
          </div>
        )}

        {ready && user && !authorized && (
          <div className={styles.gate}>
            <h2>Bukan akun admin</h2>
            <p className={styles.mute}>Kamu masuk sebagai {user.email}.</p>
            <button
              type="button"
              className={styles.btn}
              onClick={() => void logout().then(() => setAuthorized(false))}
            >
              Keluar
            </button>
          </div>
        )}

        {authorized && loading && <p className={styles.mute}>Memuat…</p>}

        {authorized && !loading && tab === 'ringkas' && (
          <>
            <div className={styles.box}>
              <h3>Jumlah pemain</h3>
              <div className={styles.cards}>
                <div className={styles.card}>
                  <small>Total pemain</small>
                  <b>{fmtNum(summary.baru_total)}</b>
                  <small>+{fmtNum(summary.baru_7h)} 7 hari</small>
                </div>
                <div className={styles.card}>
                  <small>Aktif hari ini</small>
                  <b>{fmtNum(summary.aktif_hari_ini)}</b>
                </div>
                <div className={styles.card}>
                  <small>Akun Google</small>
                  <b>{fmtNum(summary.akun)}</b>
                  <small>+{fmtNum(summary.akun_7h)} baru</small>
                </div>
                <div className={styles.card}>
                  <small>Total traktiran</small>
                  <b>{fmtRp(summary.traktir_rp)}</b>
                  <small>{fmtNum(summary.traktir)} transaksi</small>
                </div>
              </div>
            </div>
            <div className={styles.box}>
              <h3>Kapasitas database</h3>
              <div className={styles.bar}>
                <i style={{ width: `${Math.min(100, Number(summary.db_mb || 0) / 5)}%` }} />
              </div>
              <p className={styles.mute}>{String(summary.db_mb || 0)} MB dari 500 MB (Neon Free tier).</p>
            </div>
          </>
        )}

        {authorized && !loading && tab === 'rilis' && (
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Bab</th>
                  <th>Judul</th>
                  <th>Jadwal Rilis</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={String(r.bab)}>
                    <td>{String(r.bab)}</td>
                    <td>{String(r.judul)}</td>
                    <td>{fmtDate(r.rilis_at)}</td>
                    <td>
                      <button
                        type="button"
                        className={styles.btnGhost}
                        onClick={async () => {
                          await q(`/api/admin/rilis/${r.bab}`, {
                            method: 'PUT',
                            body: JSON.stringify({ rilis_at: new Date().toISOString() }),
                          });
                          showToast('Bab dirilis');
                          void loadTab('rilis');
                        }}
                      >
                        Rilis sekarang
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {authorized && !loading && tab === 'redeem' && (
          <>
            <div className={styles.box}>
              <h3>Buat kode redeem</h3>
              <div className={styles.row}>
                <input
                  className={styles.input}
                  style={{ flex: 1 }}
                  placeholder="Catatan kode…"
                  value={redeemNote}
                  onChange={(e) => setRedeemNote(e.target.value)}
                />
                <button
                  type="button"
                  className={styles.btn}
                  onClick={async () => {
                    await q('/api/admin/kode', {
                      method: 'POST',
                      body: JSON.stringify({ jumlah: 1, catatan: redeemNote || null, maxUses: 1, awalan: 'TRAKTIR' }),
                    });
                    setRedeemNote('');
                    showToast('Kode dibuat');
                    void loadTab('redeem');
                  }}
                >
                  Buat 1 kode
                </button>
              </div>
            </div>
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Kode</th>
                    <th>Catatan</th>
                    <th>Dipakai</th>
                    <th>Aktif</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={String(r.id)}>
                      <td className={styles.code}>{String(r.kode)}</td>
                      <td>{String(r.catatan || '-')}</td>
                      <td className={styles.num}>
                        {String(r.dipakai)}/{String(r.max_uses)}
                      </td>
                      <td>{r.aktif ? 'Ya' : 'Tidak'}</td>
                      <td>
                        <button
                          type="button"
                          className={styles.btnDanger}
                          onClick={async () => {
                            await q(`/api/admin/kode/${r.id}`, { method: 'DELETE' });
                            void loadTab('redeem');
                          }}
                        >
                          Hapus
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {authorized && !loading && tab === 'klaim' && (
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Kode</th>
                  <th>Nama</th>
                  <th>Kontak</th>
                  <th>Cocok</th>
                  <th>Waktu</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={String(r.id ?? i)}>
                    <td className={styles.code}>{String(r.kode || '-')}</td>
                    <td>{String(r.nama || '-')}</td>
                    <td>{String(r.kontak || '-')}</td>
                    <td>{r.traktir_id ? 'Ya' : 'Belum'}</td>
                    <td>{fmtDate(r.created_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {authorized && !loading && tab === 'traktir' && (
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Waktu</th>
                  <th>Nama</th>
                  <th>Nominal</th>
                  <th>Pesan</th>
                  <th>Tampil</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={String(r.id)}>
                    <td>{fmtDate(r.created_at || r.dibuat_at)}</td>
                    <td>{String(r.nama || '-')}</td>
                    <td className={styles.num}>{fmtRp(r.jumlah)}</td>
                    <td>{String(r.pesan || '-')}</td>
                    <td>
                      <input
                        type="checkbox"
                        checked={Boolean(r.tampil)}
                        onChange={async (e) => {
                          await q(`/api/admin/traktir/${r.id}`, {
                            method: 'PATCH',
                            body: JSON.stringify({ tampil: e.target.checked }),
                          });
                          showToast('Tersimpan');
                          void loadTab('traktir');
                        }}
                      />
                    </td>
                    <td>
                      <button
                        type="button"
                        className={styles.btnDanger}
                        onClick={async () => {
                          await q(`/api/admin/traktir/${r.id}`, { method: 'DELETE' });
                          void loadTab('traktir');
                        }}
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {authorized && !loading && tab === 'level' && (
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Bab</th>
                  <th>Level</th>
                  <th>Event</th>
                  <th>Jumlah</th>
                </tr>
              </thead>
              <tbody>
                {rows.slice(0, 100).map((r, i) => (
                  <tr key={i}>
                    <td>{String(r.bab)}</td>
                    <td>{String(r.lv)}</td>
                    <td>{String(r.ev)}</td>
                    <td className={styles.num}>{String(r.n)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {authorized && !loading && tab === 'pemain' && (
          <>
            <div className={styles.box}>
              <div className={styles.row}>
                <input
                  className={styles.input}
                  style={{ flex: 1 }}
                  placeholder="Cari kode (AE-…) atau nama"
                  value={searchQ}
                  onChange={(e) => setSearchQ(e.target.value)}
                />
                <button type="button" className={styles.btn} onClick={() => void loadTab('pemain')}>
                  Cari
                </button>
              </div>
            </div>
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Nama</th>
                    <th>Kode</th>
                    <th>Progres</th>
                    <th>Update</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r, i) => (
                    <tr key={String(r.kode ?? i)}>
                      <td>{String(r.nama || '-')}</td>
                      <td className={styles.code}>{String(r.kode || '-')}</td>
                      <td>
                        Bab {String(r.bab_max)} · Lv {String(r.lv_max)}
                      </td>
                      <td>{fmtDate(r.updated_at)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {authorized && !loading && tab === 'ajak' && (
          <div className={styles.cards}>
            <div className={styles.card}>
              <small>Teman sah (total)</small>
              <b>{fmtNum(summary.total)}</b>
            </div>
            <div className={styles.card}>
              <small>Hari ini</small>
              <b>{fmtNum(summary.hari_ini)}</b>
            </div>
            <div className={styles.card}>
              <small>7 hari</small>
              <b>{fmtNum(summary.tujuh)}</b>
            </div>
            <div className={styles.card}>
              <small>Pengajak aktif</small>
              <b>{fmtNum(summary.perekrut)}</b>
            </div>
          </div>
        )}

        {authorized && !loading && tab === 'ulasan' && (
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Status</th>
                  <th>Nama</th>
                  <th>Rating</th>
                  <th>Ulasan</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={String(r.id)}>
                    <td>
                      <span
                        className={`${styles.pill} ${r.tampil ? styles.pillOk : styles.pillWait}`}
                      >
                        {r.tampil ? 'Tampil' : 'Sembunyi'}
                      </span>
                    </td>
                    <td>{String(r.nama || '-')}</td>
                    <td>{'★'.repeat(Number(r.rating || 0))}</td>
                    <td>{String(r.isi || '-')}</td>
                    <td>
                      <button
                        type="button"
                        className={styles.btnDanger}
                        onClick={async () => {
                          await q(`/api/admin/ulasan/${r.id}`, { method: 'DELETE' });
                          void loadTab('ulasan');
                        }}
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {authorized && !loading && tab === 'bug' && (
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Status</th>
                  <th>Laporan</th>
                  <th>Posisi</th>
                  <th>Waktu</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={String(r.id)}>
                    <td>
                      <span
                        className={`${styles.pill} ${r.selesai ? styles.pillOk : styles.pillWait}`}
                      >
                        {r.selesai ? 'Selesai' : 'Baru'}
                      </span>
                    </td>
                    <td>{String(r.pesan || '-')}</td>
                    <td>{String(r.posisi || '-')}</td>
                    <td>{fmtDate(r.created_at || r.dibuat_at)}</td>
                    <td>
                      <button
                        type="button"
                        className={styles.btnGhost}
                        onClick={async () => {
                          await q(`/api/admin/bug/${r.id}`, {
                            method: 'PATCH',
                            body: JSON.stringify({ selesai: !r.selesai }),
                          });
                          void loadTab('bug');
                        }}
                      >
                        {r.selesai ? 'Buka' : 'Selesai'}
                      </button>{' '}
                      <button
                        type="button"
                        className={styles.btnDanger}
                        onClick={async () => {
                          await q(`/api/admin/bug/${r.id}`, { method: 'DELETE' });
                          void loadTab('bug');
                        }}
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {authorized && !loading && tab === 'info' && (
          <div className={styles.box}>
            <h3>Pengumuman & Patungan Kopi</h3>
            <textarea
              className={styles.textarea}
              style={{ width: '100%' }}
              rows={3}
              value={infoText}
              onChange={(e) => setInfoText(e.target.value)}
              placeholder="Teks pengumuman beranda…"
            />
            <div className={styles.row}>
              <label>
                <input
                  type="checkbox"
                  checked={infoActive}
                  onChange={(e) => setInfoActive(e.target.checked)}
                />{' '}
                Tampilkan
              </label>
            </div>
            <div className={styles.row}>
              <label>
                Target kopi:{' '}
                <input
                  type="number"
                  className={styles.input}
                  style={{ width: 90 }}
                  value={kopiTarget}
                  onChange={(e) => setKopiTarget(Number(e.target.value || 20))}
                />
              </label>
              <input
                className={styles.input}
                style={{ flex: 1 }}
                placeholder="Hadiah target…"
                value={kopiHadiah}
                onChange={(e) => setKopiHadiah(e.target.value)}
              />
            </div>
            <button
              type="button"
              className={styles.btn}
              onClick={async () => {
                await q('/api/admin/info', {
                  method: 'PATCH',
                  body: JSON.stringify({
                    pengumuman: infoText.trim() || null,
                    pengumuman_aktif: infoActive,
                    kopi_target: kopiTarget || 20,
                    kopi_hadiah: kopiHadiah.trim() || null,
                  }),
                });
                showToast('Tersimpan');
              }}
            >
              Simpan
            </button>
          </div>
        )}
      </main>

      {toast && <div className={styles.toast}>{toast}</div>}
    </div>
  );
}
