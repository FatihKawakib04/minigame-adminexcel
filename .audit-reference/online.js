// Admin Excel Simulator: fitur online (akun Google, simpan cloud, kode redeem, klaim, referral, statistik, rilis bab).
// Dimuat setelah skrip utama game. Semua fungsi aman dipanggil walau internet mati (diam saja).
(() => {
const URL_SB = 'https://dtuejftlbsirvhtchhjp.supabase.co';
const KEY_SB = 'sb_publishable_4E-Sw8hgdZyrj9W7B4VOKA_iIPA8Vw1';
const GOOGLE_CLIENT_ID = '351324081150-1i45jt5ft13ktv16sskht6eni46fsqu1.apps.googleusercontent.com';
const ADMIN_EMAIL = 'adzoel@gmail.com';
const SESI_KEY = 'sb-dtuejftlbsirvhtchhjp-auth-token';
let client = null, user = null, libP = null;
const dengar = [];

// ---------- panggilan ringan tanpa pustaka (untuk pemain yang tidak login) ----------
async function rpc(fn, args) {
  if (client) { const { data, error } = await client.rpc(fn, args || {}); if (error) throw error; return data; }
  const r = await fetch(URL_SB + '/rest/v1/rpc/' + fn, { method: 'POST', headers: { apikey: KEY_SB, 'Content-Type': 'application/json' }, body: JSON.stringify(args || {}), signal: AbortSignal.timeout(9000) });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  const t = await r.text(); return t ? JSON.parse(t) : null;
}
async function ambil(path) {
  const r = await fetch(URL_SB + '/rest/v1/' + path, { headers: { apikey: KEY_SB }, signal: AbortSignal.timeout(9000) });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  return r.json();
}
async function kirim(tabel, row) {
  if (client) { const { error } = await client.from(tabel).insert(row); if (error) throw error; return; }
  const r = await fetch(URL_SB + '/rest/v1/' + tabel, { method: 'POST', headers: { apikey: KEY_SB, 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(row), signal: AbortSignal.timeout(9000) });
  if (!r.ok) throw new Error('HTTP ' + r.status);
}

// ---------- pustaka Supabase (hanya dimuat kalau perlu login) ----------
function muatLib() {
  if (libP) return libP;
  libP = new Promise((ok, gagal) => {
    if (window.supabase) return ok();
    const s = document.createElement('script'); s.src = 'vendor/supabase.js'; s.onload = ok; s.onerror = gagal; document.head.appendChild(s);
  }).then(async () => {
    client = window.supabase.createClient(URL_SB, KEY_SB, { auth: { persistSession: true, detectSessionInUrl: false } });
    const { data } = await client.auth.getSession();
    user = data.session ? data.session.user : null;
    client.auth.onAuthStateChange((ev, sesi) => { const lama = user; user = sesi ? sesi.user : null; if ((lama && lama.id) !== (user && user.id)) { terakhirKirim = ''; } if ((lama && lama.id) !== (user && user.id)) dengar.forEach((f) => f(user, lama)); });
  });
  return libP;
}
function muatGIS() {
  if (window.google && google.accounts && google.accounts.id) return Promise.resolve();
  return new Promise((ok, gagal) => { const s = document.createElement('script'); s.src = 'https://accounts.google.com/gsi/client'; s.async = true; s.onload = ok; s.onerror = () => gagal(new Error('Tidak bisa memuat Google. Cek internet.')); document.head.appendChild(s); });
}
async function sha256hex(t) { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)); return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join(''); }
async function tombolGoogle(el, { onMulai, onOk, onGagal } = {}) {
  await muatLib(); await muatGIS();
  const raw = [...crypto.getRandomValues(new Uint8Array(16))].map((x) => x.toString(16).padStart(2, '0')).join('');
  const hashed = await sha256hex(raw);
  google.accounts.id.initialize({
    client_id: GOOGLE_CLIENT_ID, nonce: hashed, ux_mode: 'popup', itp_support: true, use_fedcm_for_button: true,
    callback: async (resp) => {
      try { onMulai && onMulai(); const { error } = await client.auth.signInWithIdToken({ provider: 'google', token: resp.credential, nonce: raw }); if (error) throw error; onOk && onOk(); }
      catch (e) { onGagal && onGagal(e); }
    },
  });
  el.innerHTML = '';
  google.accounts.id.renderButton(el, { type: 'standard', theme: 'filled_blue', size: 'large', text: 'signin_with', shape: 'pill', locale: 'id', width: Math.min(300, Math.max(200, el.clientWidth || 260)) });
}

// ---------- statistik ringkas: dijumlahkan di perangkat, dikirim berkelompok ----------
const ANTRE = 'aes-stat-antre';
function catat(ev, bab = 0, lv = 0) {
  try {
    const q = JSON.parse(localStorage.getItem(ANTRE) || '{}'); const k = ev + '|' + bab + '|' + lv;
    q[k] = Math.min((q[k] || 0) + 1, 20); localStorage.setItem(ANTRE, JSON.stringify(q));
  } catch {}
}
// Hemat Disk IO: kirim tiap ±5 menit; kalau server gagal, jeda naik 2x sampai 30 menit supaya server sempat pulih.
let mengirim = false, statGagal = 0, statLagi = 0, statT = 0;
async function flush() {
  if (mengirim || !navigator.onLine || Date.now() < statLagi) return;
  let q; try { q = JSON.parse(localStorage.getItem(ANTRE) || '{}'); } catch { q = {}; }
  const isi = Object.entries(q).slice(0, 60).map(([k, n]) => { const [ev, bab, lv] = k.split('|'); return { ev, bab: +bab, lv: +lv, n }; });
  if (!isi.length) return;
  mengirim = true; statT = Date.now();
  try { await rpc('aes_catat', { p: isi }); const sisa = { ...q }; isi.forEach((e) => delete sisa[e.ev + '|' + e.bab + '|' + e.lv]); localStorage.setItem(ANTRE, JSON.stringify(sisa)); statGagal = 0; } catch { statGagal++; statLagi = Date.now() + Math.min(60000 * 2 ** statGagal, 18e5); }
  mengirim = false;
}
setInterval(flush, 270000 + Math.random() * 60000);
document.addEventListener('visibilitychange', () => { if (document.hidden && Date.now() - statT > 120000) flush(); });

// ---------- profil & simpan cloud ----------
const ringkasProgres = (data) => { let b = 1, l = 0; const bs = (data && data.bs) || {}; Object.keys(bs).forEach((k) => { const u = (bs[k] && bs[k].unlocked) || 1; if (u > 1 && (+k > b || (+k === b && u - 1 > l))) { b = +k; l = u - 1; } }); return { bab_max: b, lv_max: l, skor: Object.values(bs).reduce((a, x) => a + ((x && x.unlocked) || 1) - 1, 0) }; };
// Hemat Disk IO: paling sering 2 menit sekali, lewati kalau isinya sama, langsung kirim saat game ditutup/diminimalkan.
let simpanT = null, simpanS = null, terakhirKirim = '';
function simpanCloudNanti(S) { if (!user) return; simpanS = S; if (!simpanT) simpanT = setTimeout(() => { simpanT = null; simpanCloud(simpanS); }, 120000); }
function simpanSekarang() { if (simpanT) { clearTimeout(simpanT); simpanT = null; simpanCloud(simpanS); } }
document.addEventListener('visibilitychange', () => { if (document.hidden) simpanSekarang(); });
addEventListener('pagehide', simpanSekarang);
async function simpanCloud(S) {
  if (!client || !user || !S) return false;
  const data = { ...S, trial: false }; const r = ringkasProgres(data);
  const js = JSON.stringify(data); if (js === terakhirKirim) return true;
  const { error } = await client.from('aes_profil').upsert({ user_id: user.id, kode: S.kode || null, nama: (S.nama || '').slice(0, 40) || null, data, bab_max: r.bab_max, lv_max: r.lv_max, updated_at: new Date().toISOString() });
  if (error) { console.warn('simpan cloud', error.message); return false; }
  terakhirKirim = js; return true;
}
async function ambilCloud() {
  if (!client || !user) return null;
  const { data, error } = await client.from('aes_profil').select('data, kode, updated_at').eq('user_id', user.id).maybeSingle();
  if (error) { console.warn(error.message); return null; }
  return data;
}

// gabungkan dua progres tanpa kehilangan apa pun: ambil yang tertinggi per bab dan per level
function gabung(lok, cl) {
  if (!cl) return lok; if (!lok) return cl;
  const o = { ...cl, ...lok };
  const bs = {}; const keys = new Set([...Object.keys(lok.bs || {}), ...Object.keys(cl.bs || {})]);
  keys.forEach((k) => { const a = (lok.bs || {})[k] || { stars: {}, unlocked: 1 }, b = (cl.bs || {})[k] || { stars: {}, unlocked: 1 }; const st = { ...(b.stars || {}) }; Object.entries(a.stars || {}).forEach(([i, v]) => { st[i] = Math.max(v || 0, st[i] || 0); }); bs[k] = { stars: st, unlocked: Math.max(a.unlocked || 1, b.unlocked || 1) }; });
  o.bs = bs; o.coins = Math.max(lok.coins || 0, cl.coins || 0); o.pack = !!(lok.pack || cl.pack);
  o.intro = !!(lok.intro || cl.intro); o.tut = !!(lok.tut || cl.tut);
  if (!lok.namaOk && cl.namaOk) { o.nama = cl.nama; o.namaOk = true; }
  o.kode = cl.kode || lok.kode; o.lencana = { ...(cl.lencana || {}), ...(lok.lencana || {}) };
  ['kilatN', 'elusN', 'refN'].forEach((k) => { o[k] = Math.max(lok[k] || 0, cl[k] || 0); });
  o.rel = o.rel || {}; Object.keys({ ...(cl.rel || {}), ...(lok.rel || {}) }).forEach((k) => { o.rel[k] = Math.max((lok.rel || {})[k] || 0, (cl.rel || {})[k] || 0); });
  { const a = lok.meja, b = cl.meja; if (a || b) { const m = { ...(b || {}), ...(a || {}) }; m.tp = [...new Set([...((a && a.tp) || []), ...((b && b.tp) || []), 1])]; m.punya = { ...((b && b.punya) || {}), ...((a && a.punya) || {}) }; const ad = a && a.l && Object.values(a.l).some((x) => x && Object.keys(x).length); m.l = ad ? a.l : ((b && b.l) || {}); m.t = m.tp.includes(m.t) ? m.t : 1; o.meja = m; } }
  o.trial = false; return o;
}
const SAWERIA_KLAIM = 'https://yuxjcfjozfixzeosrohj.supabase.co/functions/v1/aes-klaim';
window.AES = {
  get user() { return user; },
  get client() { return client; },
  siap: () => muatLib(),
  get admin() { return !!(user && (user.email || '').toLowerCase() === ADMIN_EMAIL); },
  adaSesi: () => { try { return !!localStorage.getItem(SESI_KEY); } catch { return false; } },
  init: async () => { if (AES.adaSesi()) { try { await muatLib(); } catch {} } return user; },
  onAuth: (f) => dengar.push(f),
  tombolGoogle,
  keluar: async () => { if (client) await client.auth.signOut(); },
  hapusAkun: async () => { if (!client || !user) return; const { error } = await client.rpc('aes_hapus_akun'); if (error) throw error; await client.auth.signOut(); },
  simpanCloud, simpanCloudNanti, ambilCloud, ringkasProgres,
  catat, flush,
  cek: (kode) => rpc('aes_cek', { p_kode: kode }),
  redeem: (kode, pemain) => rpc('aes_redeem', { p_kode: kode, p_pemain: pemain }),
  klaim: (row) => kirim('aes_klaim', row),
  bug: (row) => kirim('aes_bug', row),
  refSah: (ref, saya) => client && user ? client.rpc('aes_ref_sah', { p_ref: ref, p_kode_saya: saya }).then((r) => r.data) : Promise.resolve('perlu_login'),
  refHitung: (kode) => rpc('aes_ref_hitung', { p_kode: kode }),
  rilis: () => ambil('aes_rilis?select=bab,judul,rilis_at,awal_jam&order=bab'),
  info: () => ambil('aes_info?select=pengumuman,pengumuman_aktif,kopi_target,kopi_hadiah&id=eq.1').then((r) => r[0] || null),
  ambilBab: (bab, kode) => rpc('aes_ambil_bab', { p_bab: bab, p_kode: kode }),
  kunciBab: (bab, ver) => rpc('aes_kunci_bab', { p_bab: bab, p_ver: ver }),
  gabung,
  klaimSendiri: async (row) => { const r = await fetch(SAWERIA_KLAIM, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(row), signal: AbortSignal.timeout(15000) }); return r.json(); },
  ulasan: () => ambil('aes_ulasan?select=id,nama,rating,isi,pentraktir,updated_at,balasan&tampil=eq.true&order=updated_at.desc&limit=200'),
  ulas: (kode, nama, rating, isi) => rpc('aes_ulas', { p_kode: kode, p_nama: nama, p_rating: rating, p_isi: isi }),
  laporUlasan: (id, kode) => rpc('aes_lapor_ulasan', { p_id: id, p_kode: kode }),
  papan: (urut, minggu) => ambil('aes_papan?select=nama,bintang,lencana,lembur,minggu&order=' + (urut || 'bintang') + '.desc&limit=50' + (minggu ? '&minggu=eq.' + encodeURIComponent(minggu) + '&lembur=gt.0' : '')),
  kopi: () => rpc('aes_kopi', {}),
  hadiahBuat: (kode) => rpc('aes_hadiah_buat', { p_kode: kode }),
  kirimPapan: (row) => client && user ? client.rpc('aes_papan_kirim', row).then((r) => r.data) : Promise.resolve('perlu_login'),
};
})();
