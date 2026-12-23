// Admin Excel Simulator — lapisan online (window.AES) untuk REST API kita.
// Game vanilla di public/game/index.html tidak berubah: ia memanggil window.AES,
// dan file ini memetakan setiap fungsi ke endpoint /api (JWT access 15 menit +
// refresh rotation httpOnly cookie `aes_rt`). Dibundle dengan esbuild menjadi public/game/online.js.
(() => {
  const ANTRE = 'aes-stat-antre';
  let access: string | null = null; // access token di memori (15 menit); refresh di httpOnly cookie
  let user: any = null;
  const listeners: Array<(u: any, prev: any) => void> = [];
  let lastSent = '';
  let mengirim = false, statGagal = 0, statLagi = 0, statT = 0;

  const bearer = (): Record<string, string> => (access ? { Authorization: `Bearer ${access}` } : {});

  // fetch dengan refresh sekali kalau access token kedaluwarsa (401)
  async function api(path: string, opts: RequestInit & { retry?: boolean } = {}) {
    // Prefix all relative API paths with /api so calls never hit root 404s.
    const url = path.startsWith('/api/') || path === '/api' ? path : '/api' + (path.startsWith('/') ? path : '/' + path);
    const send = () =>
      fetch(url, {
        ...opts,
        credentials: 'include',
        headers: { 'Content-Type': 'application/json', ...bearer(), ...(opts.headers || {}) },
      } as RequestInit);
    let r = await send();
    if (r.status === 401 && opts.retry !== false) {
      const rt = await fetch('/api/auth/refresh', { method: 'POST', credentials: 'include' });
      if (rt.ok) {
        access = (await rt.json()).accessToken;
        r = await send();
      }
    }
    return r;
  }

  // request JSON ter-autentikasi (dipakai panel admin); throw berisi message
  async function req(path: string, opts: RequestInit = {}) {
    const res = await api(path, opts);
    const j = await res.json().catch(() => null);
    if (!res.ok) { const e = new Error((j && (j.message || j.error)) || ('HTTP ' + res.status)) as Error & { status: number; body: unknown }; e.status = res.status; e.body = j; throw e; }
    return j;
  }

  const notify = (prev = user) => listeners.forEach((f) => f(user, prev));

  // ---------- sesi ----------
  async function init() {
    if (access) {
      const r = await fetch('/api/auth/me', { headers: bearer(), credentials: 'include' });
      if (r.ok) {
        const j = await r.json();
        if (j.user) { user = j.user; notify(); return user; }
      }
    }
    const rt = await fetch('/api/auth/refresh', { method: 'POST', credentials: 'include' });
    if (rt.ok) {
      access = (await rt.json()).accessToken;
      const m = await fetch('/api/auth/me', { headers: bearer(), credentials: 'include' });
      if (m.ok) {
        const j = await m.json();
        if (j.user) { user = j.user; notify(); return user; }
      }
    }
    access = null; user = null; notify();
    return null;
  }

  const siap = () => init();

  const adaSesi = () => !!user;

  const admin = () => !!(user && user.admin);

  function onAuth(f: (u: any, prev: any) => void) { listeners.push(f); }

  // ---------- Google OAuth (GIS -> /api/auth/google) ----------
  function muatGIS() {
    if ((window as any).google?.accounts?.id) return Promise.resolve();
    return new Promise<void>((ok, gagal) => {
      const s = document.createElement('script');
      s.src = 'https://accounts.google.com/gsi/client';
      s.async = true;
      s.onload = () => ok();
      s.onerror = () => gagal(new Error('Tidak bisa memuat Google. Cek internet.'));
      document.head.appendChild(s);
    });
  }

  async function sha256hex(t: string) {
    const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t));
    return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
  }

  async function tombolGoogle(el: HTMLElement, { onMulai, onOk, onGagal }: any = {}) {
    const cfg = await (await fetch('/api/auth/config')).json();
    await muatGIS();
    const raw = [...crypto.getRandomValues(new Uint8Array(16))].map((x) => x.toString(16).padStart(2, '0')).join('');
    const hashed = await sha256hex(raw);
    (window as any).google.accounts.id.initialize({
      client_id: cfg.googleClientId,
      nonce: hashed,
      ux_mode: 'popup',
      callback: async (resp: any) => {
        try {
          onMulai?.();
          const r = await fetch('/api/auth/google', {
            method: 'POST',
            credentials: 'include',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ credential: resp.credential }),
          });
          if (!r.ok) throw new Error('Login gagal (' + r.status + ')');
          const j = await r.json();
          access = j.accessToken;
          user = j.user;
          notify();
          onOk?.();
        } catch (e) { onGagal?.(e); }
      },
    });
    el.innerHTML = '';
    (window as any).google.accounts.id.renderButton(el, {
      type: 'standard', theme: 'filled_blue', size: 'large', text: 'signin_with', shape: 'pill', locale: 'id',
      width: Math.min(300, Math.max(200, el.clientWidth || 260)),
    });
  }

  async function keluar() {
    try { await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' }); } catch {}
    access = null;
    const prev = user;
    user = null;
    notify(prev);
  }

  async function hapusAkun() {
    const r = await fetch('/api/account', { method: 'DELETE', credentials: 'include', headers: bearer() });
    if (!r.ok) { const j = await r.json().catch(() => ({})); throw new Error(j.message || 'Gagal menghapus akun'); }
    await keluar();
  }

  // ---------- profil cloud ----------
  const ringkasProgres = (data: any) => {
    let b = 1, l = 0;
    const bs = (data && data.bs) || {};
    Object.keys(bs).forEach((k) => { const u = (bs[k] && bs[k].unlocked) || 1; if (u > 1 && (+k > b || (+k === b && u - 1 > l))) { b = +k; l = u - 1; } });
    return { bab_max: b, lv_max: l, skor: Object.values(bs).reduce((a: any, x: any) => a + ((x && x.unlocked) || 1) - 1, 0) };
  };

  async function simpanCloud(S: any) {
    if (!user || !S) return false;
    const data = { ...S, trial: false };
    const r = ringkasProgres(data);
    const js = JSON.stringify(data);
    if (js === lastSent) return true;
    const res = await api('/profile', { method: 'PUT', body: JSON.stringify({ data, nama: (S.nama || '').slice(0, 40) || null, kode: S.kode || null, bab_max: r.bab_max, lv_max: r.lv_max, skor: r.skor }) });
    if (!res.ok) { console.warn('simpan cloud', res.status); return false; }
    lastSent = js;
    return true;
  }

  function simpanCloudNanti(S: any) {
    if (!user) return;
    simpanS = S;
    if (!simpanT) simpanT = setTimeout(() => { simpanT = null; simpanCloud(simpanS); }, 120000);
  }
  let simpanT: any = null, simpanS: any = null;
  function simpanSekarang() { if (simpanT) { clearTimeout(simpanT); simpanT = null; simpanCloud(simpanS); } }
  document.addEventListener('visibilitychange', () => { if (document.hidden) simpanSekarang(); });
  addEventListener('pagehide', simpanSekarang);

  async function ambilCloud() {
    if (!user) return null;
    const res = await api('/profile');
    if (!res.ok) return null;
    const j = await res.json();
    const p = j.profil ?? j;
    return p?.data ? { data: p.data, kode: p.kode, updated_at: p.updated_at } : null;
  }

  // gabungkan dua progres tanpa kehilangan apa pun: ambil yang tertinggi per bab dan per level
  function gabung(lok: any, cl: any) {
    if (!cl) return lok; if (!lok) return cl;
    const o = { ...cl, ...lok };
    const bs: any = {}; const keys = new Set([...Object.keys(lok.bs || {}), ...Object.keys(cl.bs || {})]);
    keys.forEach((k) => { const a = (lok.bs || {})[k] || { stars: {}, unlocked: 1 }, b = (cl.bs || {})[k] || { stars: {}, unlocked: 1 }; const st = { ...(b.stars || {}) }; Object.entries(a.stars || {}).forEach(([i, v]) => { st[i] = Math.max((v as number) || 0, st[i] || 0); }); bs[k] = { stars: st, unlocked: Math.max(a.unlocked || 1, b.unlocked || 1) }; });
    o.bs = bs; o.coins = Math.max(lok.coins || 0, cl.coins || 0); o.pack = !!(lok.pack || cl.pack);
    o.intro = !!(lok.intro || cl.intro); o.tut = !!(lok.tut || cl.tut);
    if (!lok.namaOk && cl.namaOk) { o.nama = cl.nama; o.namaOk = true; }
    o.kode = cl.kode || lok.kode; o.lencana = { ...(cl.lencana || {}), ...(lok.lencana || {}) };
    ['kilatN', 'elusN', 'refN'].forEach((k) => { o[k] = Math.max(lok[k] || 0, cl[k] || 0); });
    o.rel = o.rel || {}; Object.keys({ ...(cl.rel || {}), ...(lok.rel || {}) }).forEach((k) => { o.rel[k] = Math.max((lok.rel || {})[k] || 0, (cl.rel || {})[k] || 0); });
    { const a = lok.meja, b = cl.meja; if (a || b) { const m = { ...(b || {}), ...(a || {}) }; m.tp = [...new Set([...((a && a.tp) || []), ...((b && b.tp) || []), 1])]; m.punya = { ...((b && b.punya) || {}), ...((a && a.punya) || {}) }; const ad = a && a.l && Object.values(a.l).some((x: any) => x && Object.keys(x).length); m.l = ad ? a.l : ((b && b.l) || {}); m.t = m.tp.includes(m.t) ? m.t : 1; o.meja = m; } }
    o.trial = false; return o;
  }

  // ---------- statistik ringkas ----------
  function catat(ev: string, bab = 0, lv = 0) {
    try {
      const q = JSON.parse(localStorage.getItem(ANTRE) || '{}'); const k = ev + '|' + bab + '|' + lv;
      q[k] = Math.min((q[k] || 0) + 1, 20); localStorage.setItem(ANTRE, JSON.stringify(q));
    } catch {}
  }

  async function flush() {
    if (mengirim || !navigator.onLine || Date.now() < statLagi) return;
    let q: Record<string, number>;
    try { q = JSON.parse(localStorage.getItem(ANTRE) || '{}'); } catch { q = {}; }
    const isi = Object.entries(q).slice(0, 60).map(([k, n]) => { const [ev, bab, lv] = k.split('|'); return { ev, bab: +bab, lv: +lv, n }; });
    if (!isi.length) return;
    mengirim = true; statT = Date.now();
    try {
      const res = await api('/stat', { method: 'POST', body: JSON.stringify({ p: isi }) });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const sisa = { ...q }; isi.forEach((e) => delete sisa[e.ev + '|' + e.bab + '|' + e.lv]); localStorage.setItem(ANTRE, JSON.stringify(sisa));
      statGagal = 0;
    } catch { statGagal++; statLagi = Date.now() + Math.min(60000 * 2 ** statGagal, 18e5); }
    mengirim = false;
  }
  setInterval(flush, 270000 + Math.random() * 60000);
  document.addEventListener('visibilitychange', () => { if (document.hidden && Date.now() - statT > 120000) flush(); });

  // ---------- redeem / hadiah / bug / klaim ----------
  function mapRedeemMsg(msg: string) {
    const m = /tidak ditemukan|valid|tidak aktif/i.test(msg) ? 'tidak_ada' : /kedaluwarsa/i.test(msg) ? 'kedaluwarsa' : /habis|kuota/i.test(msg) ? 'habis' : /pernah|sebelum/i.test(msg) ? 'sudah' : 'kode_pemain';
    return m;
  }

  async function cek(kode: string) {
    const res = await fetch('/api/redeem/cek', { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ kode }) });
    return res.json().catch(() => ({ valid: false }));
  }

  async function redeem(kode: string, _pemain?: string) {
    try {
      const res = await api('/redeem', { method: 'POST', body: JSON.stringify({ kode }) });
      if (res.ok) return 'ok';
      const j = await res.json().catch(() => ({}));
      return mapRedeemMsg(j.message || '');
    } catch { return 'kode_pemain'; }
  }

  async function klaimSendiri(row: { kode: string; nama?: string; jumlah?: number }) {
    const res = await api('/klaim', { method: 'POST', body: JSON.stringify(row) });
    return res.json().catch(() => ({ ok: false, alasan: 'tidak_cocok' }));
  }

  async function bug(row: { pesan: string; kode?: string; posisi?: string; perangkat?: string }) {
    const res = await api('/bug', { method: 'POST', body: JSON.stringify(row) });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return res.json();
  }

  // ---------- referral ----------
  async function refSah(ref: string, saya: string) {
    if (!user) return 'perlu_login';
    if (ref === saya) return 'diri_sendiri';
    const res = await api('/ref/sah', { method: 'POST', body: JSON.stringify({ ref, kode_saya: saya }) });
    if (!res.ok) return 'tidak_valid';
    const j = await res.json();
    if (j.hasil === 'sah') return 'ok';
    return j.hasil === 'diri_sendiri' ? 'diri_sendiri' : j.hasil === 'sudah' ? 'sudah' : 'tidak_valid';
  }

  async function refHitung(kode: string) {
    const res = await api('/ref/' + encodeURIComponent(kode));
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const j = await res.json();
    return j.jumlah;
  }

  // ---------- rilis / info / bab ----------
  async function rilis() {
    const res = await fetch('/api/rilis', { credentials: 'include' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return (await res.json()) || [];
  }

  async function info() {
    const res = await fetch('/api/info', { credentials: 'include' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return (await res.json()) || null;
  }

  async function ambilBab(bab: number, kode?: string | null) {
    const res = await api('/bab/' + bab + (kode ? '?kode=' + encodeURIComponent(kode) : ''));
    if (!res.ok) return null;
    const j = await res.json();
    if (j.terkunci) return null;
    return j.konten ?? null;
  }

  async function kunciBab(bab: number, ver?: number) {
    const res = await api('/bab/' + bab);
    if (!res.ok) return null;
    const j = await res.json();
    if (j.terkunci) return null;
    return j.konten?.kunci ?? null;
  }

  // ---------- sosial ----------
  async function ulasan() {
    const res = await fetch('/api/ulasan', { credentials: 'include' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return (await res.json()) || [];
  }

  function mapUlasMsg(msg: string) {
    if (/2 menit|tunggu/i.test(msg)) return 'tunggu';
    if (/ditinjau|moderasi|admin/i.test(msg)) return 'ditinjau';
    if (/pendek|kurang/i.test(msg)) return 'isi_kurang';
    return 'gagal';
  }

  async function ulas(kode: string, nama: string, rating: number, isi: string) {
    const res = await api('/ulasan', { method: 'POST', body: JSON.stringify({ kode, nama, rating, isi }) });
    if (res.ok) return 'ok';
    const j = await res.json().catch(() => ({}));
    return mapUlasMsg(j.message || '');
  }

  async function laporUlasan(id: number, kode: string) {
    const res = await api('/ulasan/' + id + '/lapor', { method: 'POST', body: JSON.stringify({ kode }) });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return res.json();
  }

  async function papan(urut?: string, minggu?: string) {
    const q = new URLSearchParams();
    if (urut) q.set('urut', urut);
    if (minggu) q.set('minggu', minggu);
    const res = await fetch('/api/papan?' + q.toString(), { credentials: 'include' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return (await res.json()) || [];
  }

  async function kopi() {
    const res = await fetch('/api/kopi', { credentials: 'include' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return (await res.json()) || null;
  }

  async function hadiahBuat(kode: string) {
    const res = await api('/hadiah', { method: 'POST', body: JSON.stringify({ kode }) });
    if (res.ok) { const j = await res.json(); if (j.ok && j.kode) return 'HADIAH-' + j.kode; }
    return 'belum_traktir';
  }

  async function kirimPapan(row: { p_nama: string; p_bintang: number; p_lencana: number; p_lembur: number; p_minggu: string }) {
    const res = await api('/papan', { method: 'POST', body: JSON.stringify({ nama: row.p_nama, bintang: row.p_bintang, lencana: row.p_lencana, lembur: row.p_lembur, minggu: row.p_minggu }) });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return res.json();
  }

  // ---------- jembatan untuk pemanggilan langsung sb('aes_traktir…')/sb('rpc/aes_cek…') di game ----------
  const origFetch = window.fetch.bind(window);
  window.fetch = (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
    if (url && url.includes('/rest/v1/aes_traktir')) return origFetch('/api/traktir' + url.slice(url.indexOf('aes_traktir') + 'aes_traktir'.length), init);
    if (url && url.includes('/rest/v1/rpc/aes_cek')) {
      let kode = '';
      try { kode = JSON.parse(String(init?.body || '')).p_kode || ''; } catch {}
      return origFetch('/api/klaim/cek/' + encodeURIComponent(kode), { ...init, method: 'GET', body: undefined }).then(async (r) => {
        if (!r.ok) return r;
        const j = await r.json();
        return new Response(JSON.stringify(j.jumlah), { status: 200, headers: { 'Content-Type': 'application/json' } });
      });
    }
    return origFetch(input, init);
  };

  (window as any).AES = {
    get user() { return user; },
    get client() { return null; },
    siap,
    get admin() { return admin(); },
    adaSesi,
    init,
    onAuth,
    tombolGoogle,
    keluar,
    hapusAkun,
    simpanCloud,
    simpanCloudNanti,
    ambilCloud,
    ringkasProgres,
    catat,
    flush,
    req,
    cek,
    redeem,
    klaim: klaimSendiri,
    klaimSendiri,
    bug,
    refSah,
    refHitung,
    rilis,
    info,
    ambilBab,
    kunciBab,
    gabung,
    ulasan,
    ulas,
    laporUlasan,
    papan,
    kopi,
    hadiahBuat,
    kirimPapan,
  };
})();
