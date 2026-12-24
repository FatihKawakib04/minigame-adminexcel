// Body markup of the original game page (the engine in public/game/game.js binds to these ids).
export const GAME_MARKUP = `<div id="putarHP" role="alert"><i>📱</i>Putar HP ke posisi tegak ya<small>Admin Excel Simulator paling nyaman dimainkan tegak di HP. Di tablet boleh mendatar.</small></div>
<section id="sSplash" class="splash" aria-label="Layar pembuka">
  <div class="sp-card">
    <div class="sp-fx"><span class="nb" id="spNb">A1</span><i>fx</i><span id="spFx"></span></div>
    <table class="sp-grid"><tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th></tr><tbody id="spBody"></tbody></table>
  </div>
  <div class="sp-load"><div class="sp-bar"><i id="spBar"></i></div><div id="spMsg">Membuka Lembur.xlsx…</div></div>
  <div class="sp-tap">Ketuk untuk lewati</div>
  <div class="sp-cr">Dikelola oleh @kwakibk</div>
</section>
<section id="sOpen" class="op hide" aria-live="polite"></section>

<section id="sTitle" class="home k1">
 <nav class="hrail" aria-label="Menu utama">
  <div class="hlogo"><span class="hx">X</span><b>Admin Excel<br>Simulator</b></div>
  <button class="on" aria-current="page"><i>🏠</i><span>Beranda</span></button>
  <button data-h="map"><i>📂</i><span>Level</span></button>
  <button data-a="koleksi"><i>🗂️</i><span>Koleksi</span></button>
  <button data-h="kamus"><i>📖</i><span>Kamus</span></button>
  <button data-pilihtema><i>🎨</i><span>Tema</span></button>
  <button data-sup><i>☕</i><span>Dukung</span></button>
  <button data-a="gameLain"><i>🎮</i><span>Game Lain</span></button>
  <button data-klik="#bAkun" class="hakun"><i>👤</i><span>Akun</span></button>
 </nav>
 <div class="hmain">
  <header class="hhead"><div><b id="hSapa">Selamat datang</b><small id="hSub">PT Mencari Cinta Sejati</small></div><span class="coin" style="flex:none"><i></i><b id="hCoin">10</b></span></header>
  <div class="hbody">
   <div class="hb hb-lanjut">
    <div id="hNewsRow" class="hide"><button id="bNews" class="hnews"><b id="hNewsT"></b><small id="hNewsS"></small><span class="chev">›</span></button></div>
    <h2 class="hsec">Lanjutkan</h2>
    <div class="hhero"><div class="hrow"><span class="hx">X</span><div class="ht"><b id="hFile">Cerita_Pembuka.xlsx</b><small id="hNext"></small><div class="hbar"><i id="hBar"></i></div></div></div>
     <button id="bStart" class="hgo"><span>▶</span> <b id="hStartT">Mulai main</b></button></div>
   </div>
   <div class="hb hb-akhir">
    <h2 class="hsec">Terakhir dibuka</h2>
    <div class="hlist">
     <button data-a="meja" class="hfile"><span class="hi" style="--c:#f3e8dc">🪴</span><span class="ht"><b>Meja_Kerjaku.xlsx</b><small id="hMeja"></small></span><span class="chev">›</span></button>
     <button data-a="catatan" class="hfile"><span class="hi" style="--c:#f6efd9">📓</span><span class="ht"><b>Catatan_Bayu.xlsx</b><small id="hCat"></small></span><span class="chev">›</span></button>
     <button data-a="lencana" class="hfile"><span class="hi" style="--c:#fbf3d0">🏅</span><span class="ht"><b>Lencana_dan_Peringkat.xlsx</b><small id="hLenc">Julukan lucu, bagikan ke teman</small></span><span class="chev">›</span></button>
     <button id="bUlas" class="hfile"><span class="hi" style="--c:#e6eefb">⭐</span><span class="ht"><b>Ulasan_Pemain.xlsx</b><small>Baca dan tulis ulasan</small></span><span class="chev">›</span></button>
     <button data-pen class="hfile"><span class="hi" style="--c:#fde4e8">☕</span><span class="ht"><b>Para_Pentraktir.xlsx</b><small>Daftar orang baik</small></span><span class="chev">›</span></button>
    </div>
   </div>
   <div class="hb hb-hari">
    <h2 class="hsec">Hari ini</h2>
    <div class="htiles">
     <button id="bMisi" data-a="misi" class="htile"><i>✅</i><span><b>Misi harian</b><small id="hMisiS">3 misi baru</small></span></button>
     <button id="bKombo" data-a="komboAlbum" class="htile"><i>🃏</i><span><b>Kartu Kombo</b><small id="hKomS">Koleksi rumus gabungan</small></span></button> <button id="bKenang" data-a="kenangAlbum" class="htile"><i>📸</i><span><b>Kenangan</b><small id="hKenS">Momen romansa</small></span></button>
<button id="bLembur" data-a="lemburDlg" class="htile"><i>🌙</i><span><b>Lembur</b><small id="hLemS">Tugas acak</small></span></button>
     <button id="bOyen" class="htile hoyt"><span class="hoy" id="hOyen"></span></button>
     <button id="bAjak" class="htile"><i>👥</i><span><b>Ajak teman</b><small id="hAjakS">Dapat hadiah kosmetik</small></span></button>
    </div>
   </div>
   <div class="hb hb-lain">
    <h2 class="hsec">Lainnya</h2>
    <div class="hlist hsm">
     <button id="bMap" class="hfile"><span class="hi">📂</span><span class="ht"><b>Pilih level</b><small id="hStar"></small></span><span class="chev">›</span></button>
     <button data-pilihtema class="hfile"><span class="hi">🎨</span><span class="ht"><b>Tema &amp; kostum Oyen</b><small id="hTema"></small></span><span class="chev">›</span></button>
     <button id="bAkun" class="hfile"><span class="hi">👤</span><span class="ht"><b id="hAkunT">Simpan progres (akun Google)</b><small id="hAkunS">Pindah HP tanpa kehilangan progres</small></span><span class="chev">›</span></button>
     <div id="hInstRow"><button id="bInstall" class="hfile"><span class="hi">📲</span><span class="ht"><b>Pasang di HP / komputer</b><small id="hInst">Buka seperti aplikasi, bisa offline</small></span><span class="chev">›</span></button></div>
     <button data-a="pintasan" class="hfile pconly"><span class="hi">⌨️</span><span class="ht"><b>Pintasan keyboard</b><small>Main seperti di Excel komputer</small></span><span class="chev">›</span></button>
     <button id="bKamus" class="hfile"><span class="hi">📖</span><span class="ht"><b>Kamus Excel</b><small>Penjelasan rumus, gratis</small></span><span class="chev">›</span></button>
     <button id="bReplay" class="hfile"><span class="hi">🎬</span><span class="ht"><b>Cerita pembuka</b><small>Putar ulang</small></span><span class="chev">›</span></button>
     <button data-a="gameLain" class="hfile"><span class="hi" style="--c:#e3f1e8">🎮</span><span class="ht"><b>Game_Lain.xlsx</b><small>6 game gratis (FREEkitiw) lain dari developer</small></span><span class="chev">›</span></button>
     <button data-sup class="hfile"><span class="hi">☕</span><span class="ht"><b>☕ Traktir Kopi</b><small>Dapat Paket Pentraktir</small></span><span class="chev">›</span></button>
     <div class="htog"><button class="modeb">Mode gelap</button><button class="snd">Suara: nyala</button></div>
     <div id="hAdminRow" class="hide"><button id="bAdmin" class="hfile"><span class="hi">🛠️</span><span class="ht"><b>Dasbor Admin</b><small>Rilis bab, kode redeem, statistik</small></span><span class="chev">›</span></button></div>
    </div>
    <div class="hfoot"><a class="credit" href="https://www.threads.com/@kwakibk" target="_blank" rel="noopener"><span>Dikelola oleh <b>@kwakibk</b></span></a><span>Progres tersimpan di perangkat ini · <a href="#" id="bBug">Lapor bug</a> · <a href="privasi.html">Privasi</a> · <a href="ketentuan.html">Ketentuan</a></span><span><a href="https://kawakib.ai.id/" target="_blank" rel="noopener">kawakib.ai.id</a></span></div>
   </div>
  </div>
 </div>
</section>

<section id="sMap" class="map hide">
  <div class="top"><button class="ghost" id="mBack">Kembali</button><button class="ghost" data-pilihtema>Tema</button><button class="ghost modeb">Mode</button><button class="ghost snd">Suara</button><span class="coin"><i></i><b id="mCoin">3</b> koin</span></div>
  <div class="btabs" id="mTabs"></div>
  <h1 id="mH1">Bab 1 · Dasar-dasar Excel</h1>
  <div style="color:var(--mute)" id="mSub"></div>
  <div class="rank" id="mRank"></div>
  <table><thead><tr><th>No</th><th>Tugas</th><th>Belajar</th><th>Bintang</th></tr></thead><tbody id="mRows"></tbody></table>
</section>

<section id="sKamus" class="kam hide">
  <div class="top"><button class="ghost" id="kBack">Kembali</button></div>
  <h1>Kamus Excel</h1>
  <div style="color:var(--mute)">Penjelasan singkat dengan contoh mudah. Ubah rumus contohnya dan lihat hasilnya langsung.</div>
  <div id="kList"></div>
</section>

<section id="sPen" class="pen-s hide">
  <div class="bar"><button id="penBack" aria-label="Kembali">‹</button><b>Pentraktir.xlsx</b><button data-sup>☕ Traktir Kopi</button></div>
  <div class="fx"><div class="nb" id="penBox">B1</div><span class="fxl">fx</span><div id="penFx"></div></div>
  <div class="pen-note" id="penNote"></div>
  <div class="sheet" id="penGrid"></div>
  <div class="tabs"><span>Para Pentraktir</span></div>
</section>

<section id="sPapan" class="pen-s hide">
  <div class="bar"><button id="papBack" aria-label="Kembali">‹</button><b>Papan_Peringkat.xlsx</b><span></span></div>
  <div class="fx"><div class="nb">A1</div><span class="fxl">fx</span><div>=RANK(BINTANG)</div></div>
  <div class="pen-note" id="papNote"></div>
  <div class="sheet" id="papGrid"></div>
  <div class="tabs" id="papTab"><span class="on" data-u="bintang">Bintang</span><span data-u="lencana">Lencana</span><span data-u="lembur">Lembur minggu ini</span></div>
</section>
<section id="sUlas" class="pen-s hide">
  <div class="bar"><button id="ulBack" aria-label="Kembali">‹</button><b>Ulasan.xlsx</b><span></span></div>
  <div class="fx"><div class="nb">B1</div><span class="fxl">fx</span><div id="ulFx">=AVERAGE(RATING)</div></div>
  <div class="pen-note" id="ulNote"></div>
  <div class="sheet" id="ulGrid"></div>
  <div class="tabs"><span class="on">Ulasan Pemain</span></div>
</section>

<section id="sMeja" class="pen-s hide">
  <div class="bar"><button id="mjBack" aria-label="Kembali">‹</button><b>Meja_Kerjaku.xlsx</b><span class="coin"><i></i><b id="mjCoin">0</b></span></div>
  <div class="fx"><div class="nb">A1</div><span class="fxl">fx</span><div id="mjFx">=MEJA(KERJAKU)</div></div>
  <div class="mjW">
    <div id="mjStage" role="img" aria-label="Meja kerjamu"></div>
    <div id="mjTool" class="hide"></div>
    <div id="mjInfo">Geser barang untuk memindahkan. Ketuk barang untuk memutar atau menyimpannya ke laci.</div>
    <div class="mjTabs" role="tablist"><button class="ghost on" data-mjtab="laci">Barangku</button><button class="ghost" data-mjtab="toko">Toko</button><button class="ghost" data-mjtab="meja">Ganti meja</button><button class="ghost" data-a="mjBagi">Bagikan</button></div>
    <div id="mjPanel"></div>
  </div>
</section>

<section id="sPlay" class="play hide">
  <div class="bar"><button id="pBack" aria-label="Kembali ke daftar level">‹</button><b id="pTitle">Level</b><button id="pIntip" class="hide" aria-pressed="false">Lihat tabel</button><button id="pChat" aria-pressed="true">Chat<span id="pBadge" class="badge hide"></span></button><span id="pHeart" class="hearts">♥♥♥</span><span id="pTimer" class="timer hide">2:00</span><span class="coin"><i></i><b id="pCoin">3</b></span></div>
  <div class="body">
    <div class="chat" id="chat" aria-live="polite"></div>
    <div class="tapnote">Ketuk layar untuk mempercepat</div>
    <div class="work">
      <div class="task"><span id="tText">…</span><button id="pKam" class="kam-b">Kamus</button><button id="bHint">Bantuan</button></div>
      <div class="rib" id="rib"><div class="rtabs" role="tablist"><span class="rfile">File</span><button data-rt="home">Beranda</button><button data-rt="ins">Sisipkan</button><button data-rt="data">Data</button><button data-rt="rumus">Rumus</button><button data-rt="view">Tampilan</button><button class="rundo" data-ra="undo" aria-label="Urungkan" title="Urungkan (Ctrl+Z)">↶</button></div><div class="rbody" id="rbody"></div></div>
      <div id="coach" class="hide"><div class="av" style="background:#0e7490">S</div><div><b>Mbak Sari</b><div id="coachT"></div><button id="coachGo" class="hide">Mulai Level 1</button></div></div>
      <div class="fx" style="position:relative"><div id="fxTip" class="fxtip hide" aria-live="polite"></div><div class="nb" id="nBox">A1</div><span class="fxl">fx</span><input id="fIn" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Isi sel atau rumus"><button id="fOk" aria-label="Simpan isi sel">✓</button></div>
      <div class="sheet" id="sheet"></div>
      <div id="chartBox" class="hide"></div>
      <div id="hasil" class="hide" role="status"></div>
      <div class="chips" id="chips"></div>
      <div class="tabs" id="tabs"><span>Sheet1</span></div>
      <div class="kbd">Keyboard: panah = pindah sel · ketik langsung untuk mengisi · Enter/Tab simpan · Delete hapus · F4 kunci $ · Esc batal · Ctrl+Z urungkan</div>
    </div>
  </div>
</section>

<section id="sRap" class="rap hide">
  <div class="card">
    <div style="color:var(--mute)" id="rSub">Rapor Excel · Bab 1</div>
    <h1 id="rTitle">Staff Magang</h1>
    <div class="big" id="rStars">★★★</div>
    <div id="rCoba"></div>
    <div id="rCardWrap"><img id="rCard" alt="Kartu Rapor"><p id="rCardNote"></p></div>
    <table id="rRows"></table>
    <p id="rText" style="font-size:15px"></p>
    <div class="btns"><button class="bg" id="rCopy">Salin teks</button><a class="wa" id="rWa" href="#" target="_blank" rel="noopener">Kirim ke WhatsApp</a><button class="ghost" id="rMap">Daftar level</button></div>
    <div class="sup"><b id="rBadge" class="hide">Karyawan Teladan · Pentraktir</b><p id="rSupP">Game ini dibuat satu orang. Kalau mau menemani prosesnya, boleh traktir kopi ☕. Kalau tidak, cukup terus main dan ceritakan ke teman.</p><div class="btns" style="justify-content:center"><button class="bg" data-sup>☕ Traktir Kopi Developer</button><button class="ghost" data-pen>Para Pentraktir</button></div></div>
    <p style="margin:14px 0 0"><a class="credit" href="https://www.threads.com/@kwakibk" target="_blank" rel="noopener"><svg role="img" aria-hidden="true" width="18" height="18" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M18.263 11.097c-.03-3.486-1.92-5.586-5.111-5.586-2.13 0-3.922.963-4.863 2.499l2.062 1.438c.535-.843 1.272-1.543 2.628-1.543 1.528 0 2.318.85 2.544 2.431a15 15 0 0 0-2.236-.173c-4.125 0-6.068 1.867-6.068 4.336s1.943 3.99 4.804 3.99c3.139 0 5.013-2.115 5.781-4.735.798.361 1.348 1.204 1.348 2.47 0 3.387-3.907 5.232-7.22 5.232-4.885 0-8.077-3.207-8.077-8.424 0-6.392 4.223-10.487 9.9-10.487 3.808 0 5.69 1.671 6.97 3.914l2.108-1.475C21.44 2.078 18.331 0 13.663 0 6.227 0 1.168 5.277 1.168 12.934c0 7 4.953 11.066 10.856 11.066 4.878 0 9.809-2.846 9.809-7.716 0-2.545-1.46-4.231-3.569-5.187m-6.33 4.855c-1.077 0-2.026-.512-2.026-1.453 0-1.483 1.822-1.934 3.606-1.934.678 0 1.34.045 1.927.173-.422 1.927-1.671 3.215-3.508 3.214Z"/></svg><span>Dikelola oleh @kwakibk</span></a></p>
    <p class="note" style="color:var(--mute);font-size:13px;margin-top:8px" id="rNext"></p><p id="rKredit" style="font-size:13px;color:var(--mute);margin:6px 0 0"></p><button class="bg hide" id="rBab2">Lanjut ke Bab 2 ›</button>
  </div>
</section>

<div id="ov" class="ov hide"><div class="dlg" id="dlg"></div></div>
<div id="toast" class="toast hide" role="status" aria-live="polite" title="Ketuk untuk menutup"></div>
<div id="notif" aria-live="polite"></div>
<div id="petals"></div>
<div id="oyen" class="oy hide" data-k="none" title="Oyen" role="img" aria-label="Oyen, kucing pendamping"><svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
<path d="M58 62C74 60 75 40 64 35" stroke="#e8892f" stroke-width="7" fill="none" stroke-linecap="round"/>
<ellipse cx="40" cy="61" rx="20" ry="14" fill="#f4a347"/>
<g class="fur" stroke="#e8892f" stroke-width="3" stroke-linecap="round"><path d="M22 52l-5-4M58 52l5-4M30 47l-2-6M50 47l2-6"/></g>
<path d="M22 27L25 8L37 20Z" fill="#f4a347"/><path d="M58 27L55 8L43 20Z" fill="#f4a347"/><path d="M25 22L26 13L32 19Z" fill="#f7a8b8"/><path d="M55 22L54 13L48 19Z" fill="#f7a8b8"/>
<circle cx="40" cy="33" r="17" fill="#f4a347"/>
<path d="M34 18l2 6M40 16v7M46 18l-2 6" stroke="#d9782a" stroke-width="2.5" stroke-linecap="round"/>
<g class="eo"><circle cx="33" cy="33" r="3.4" fill="#2b1d14"/><circle cx="47" cy="33" r="3.4" fill="#2b1d14"/><circle cx="34" cy="32" r="1.1" fill="#fff"/><circle cx="48" cy="32" r="1.1" fill="#fff"/></g>
<g class="ec" stroke="#2b1d14" stroke-width="2.2" fill="none" stroke-linecap="round"><path d="M30 34q3-4 6 0M44 34q3-4 6 0"/></g>
<g class="es" stroke="#2b1d14" stroke-width="2.2" stroke-linecap="round"><path d="M30 34h6M44 34h6"/></g>
<path d="M38 39h4l-2 2.4z" fill="#e06b8b"/><path d="M40 41q-2 3-5 1.5M40 41q2 3 5 1.5" stroke="#2b1d14" stroke-width="1.4" fill="none" stroke-linecap="round"/>
<path d="M24 40h-8M24 43l-7 2M56 40h8M56 43l7 2" stroke="#2b1d14" stroke-width="1" opacity=".5"/>
<g class="paws"><ellipse cx="33" cy="34" rx="6.5" ry="5" fill="#f7b96a"/><ellipse cx="47" cy="34" rx="6.5" ry="5" fill="#f7b96a"/></g>
<g class="c-dasi"><path d="M36.5 48h7l-1.5 3 3 11-5.5 4.5-5.5-4.5 3-11z" fill="#c62828"/></g>
<g class="c-peci"><path d="M26 20q14-7 28 0v-7q-14-6-28 0z" fill="#1b1b1b"/></g>
<g class="c-jas"><path d="M19 37q0-27 21-27t21 27q-5-15-21-15T19 37z" fill="#f5c518"/><path d="M21 62q2-12 19-12t19 12" fill="#f5c518"/></g>
<g class="c-hantu"><path d="M15 74q0-60 25-60t25 60l-6-5-6 5-6-5-7 5-6-5-6 5-6-5z" fill="#fff" stroke="#cfcfcf"/><ellipse cx="33" cy="34" rx="3.5" ry="5" fill="#222"/><ellipse cx="47" cy="34" rx="3.5" ry="5" fill="#222"/></g>
<g class="c-bos"><path d="M36.5 48h7l-1.5 3 3 11-5.5 4.5-5.5-4.5 3-11z" fill="#d4a017"/><rect x="26" y="29" width="12" height="8" rx="3" fill="#111"/><rect x="42" y="29" width="12" height="8" rx="3" fill="#111"/><path d="M38 32h4" stroke="#111" stroke-width="2"/><path d="M28 31l4-1" stroke="#fff" stroke-width="1.2" opacity=".6"/></g>
<g class="c-barista"><path d="M27 52q13 6 26 0v18q-13 5-26 0z" fill="#7c4a2d"/><path d="M33 56h14" stroke="#f3e6cf" stroke-width="2"/><rect x="58" y="54" width="9" height="10" rx="2" fill="#fff" stroke="#7c4a2d" stroke-width="1.5"/><path d="M67 57q4 1 0 5" stroke="#7c4a2d" stroke-width="1.5" fill="none"/><path d="M61 51q1-3 0-5M64 51q1-3 0-5" stroke="#bbb" stroke-width="1.2"/></g>
<g class="c-kaca"><rect x="26" y="29" width="12" height="8" rx="3" fill="#111"/><rect x="42" y="29" width="12" height="8" rx="3" fill="#111"/><path d="M38 32h4" stroke="#111" stroke-width="2"/></g>
<g class="zz" fill="#5b6b62" font-family="Inter,sans-serif" font-weight="800"><text x="58" y="16" font-size="10">z</text><text x="65" y="9" font-size="8">z</text></g>
</svg></div>
<div id="tip" class="hide">Tabel terasa sempit? Tekan <b>Tutup chat</b>. Pesan baru tetap muncul sebagai notifikasi di atas layar.</div>
<div id="stamp" class="hide"></div><div id="flash"></div>
`;
