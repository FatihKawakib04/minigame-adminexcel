<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<script>
/* Penjaga pemuatan: kalau skrip utama gagal jalan, tampilkan jalan keluar dan kirim laporan otomatis. */
(function(){var errs=[],shown=false;
window.addEventListener('error',function(e){errs.push((e.message||'error')+' @'+(e.lineno||0)+':'+(e.colno||0));if(!window.__aesBoot)setTimeout(tampil,300)});
function lapor(){try{var k='aesBootLapor',t=new Date().toISOString().slice(0,10);if(localStorage.getItem(k)===t)return;localStorage.setItem(k,t)}catch(x){}
 try{var x=new XMLHttpRequest();x.open('POST','https://dtuejftlbsirvhtchhjp.supabase.co/rest/v1/aes_bug');x.setRequestHeader('apikey','sb_publishable_4E-Sw8hgdZyrj9W7B4VOKA_iIPA8Vw1');x.setRequestHeader('Content-Type','application/json');x.setRequestHeader('Prefer','return=minimal');
 x.send(JSON.stringify({pesan:('[OTOMATIS] Game gagal dimuat. '+(errs.join(' | ')||'Tidak ada pesan error (kemungkinan koneksi lambat).')).slice(0,900),kode:'AUTO',posisi:'Layar pembuka',perangkat:navigator.userAgent.slice(0,200)}))}catch(x){}}
function tampil(){if(window.__aesBoot||shown)return;var sp=document.getElementById('sSplash');if(!sp)return;shown=true;lapor();
 var d=document.createElement('div');d.className='sp-gagal';d.innerHTML='<b>Game belum terbuka sempurna.</b><br>Biasanya karena koneksi lambat atau browser bawaan aplikasi (Threads, Instagram, dll).<br><button type="button" id="spUlang">Muat ulang</button><br><small>Kalau tetap begini, buka <u>adminexcel.pages.dev</u> lewat Safari atau Chrome.</small>'+(errs.length?'<br><small style="opacity:.7">Kode: '+errs[0].replace(/</g,'&lt;').slice(0,120)+'</small>':'');
 sp.appendChild(d);document.getElementById('spUlang').onclick=function(e){e.stopPropagation();location.href=location.pathname+'?r='+Date.now()}}
window.addEventListener('load',function(){setTimeout(tampil,7000)});
})();
</script>
<style>.sp-gagal{position:absolute;left:16px;right:16px;bottom:18%;background:#fff;color:#14201a;border-radius:10px;padding:14px;text-align:center;font-size:14px;line-height:1.5;box-shadow:0 10px 30px #0004;z-index:5}.sp-gagal button{margin:10px 0 6px;background:#107c41;color:#fff;border:0;border-radius:6px;padding:10px 22px;font-size:15px;font-weight:700}</style>
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#107c41">
<meta name="description" content="Karyawan yang sudah meninggal masih absen tiap hari. Belajar Excel sambil memecahkan misteri kantor berhantu. Gratis, main di HP.">
<link rel="artifact-thumbnail" href="assets/og-image.png">
<link rel="icon" type="image/png" href="assets/icon-192.png">
<link rel="apple-touch-icon" href="assets/icon-180.png">
<link rel="manifest" href="manifest.json">
<meta property="og:type" content="website">
<meta property="og:title" content="Admin Excel Simulator">
<meta property="og:description" content="Karyawan yang sudah meninggal masih absen tiap hari. Belajar Excel sambil memecahkan misteri kantor berhantu. Gratis di HP.">
<meta property="og:image" content="https://adminexcel.pages.dev/assets/og-image.png">
<meta property="og:url" content="https://adminexcel.pages.dev/">
<meta name="twitter:card" content="summary_large_image">
<meta name="apple-mobile-web-app-capable" content="yes">
<title>Admin Excel Simulator</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&family=Special+Elite&display=swap" rel="stylesheet">
<style>
/* VOICE: kantor Indonesia, lucu di siang hari, mencekam di malam hari
   IDEA: game berjalan di dalam lembar kerja Excel + chat kantor
   PICTURE: grid spreadsheet itu sendiri; judul ditulis di dalam sel
   COLOUR and TYPE: hijau Excel #107c41, putih, aksen merah; Inter + Special Elite untuk teror
   LAYOUT: HP: chat atas, sheet bawah; desktop: chat kiri, sheet kanan */
:root{color-scheme:light dark;--bg:light-dark(#f3f6f4,#0f1713);--ink:light-dark(#14201a,#e6efe9);--mute:light-dark(#5b6b62,#9db0a5);--card:light-dark(#fff,#16221c);--line:light-dark(#d5ddd8,#2a3a32);--hd:light-dark(#eef2ef,#1c2a23);--g:#107c41;--gd:#0b5a2f;--red:#d81b45;--yel:light-dark(#fff6c7,#3a3410)}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 Inter,system-ui,sans-serif;overflow-x:clip}
button{font:inherit;cursor:pointer;border:0;border-radius:10px;min-height:44px;padding:0 16px}
button:focus-visible,a:focus-visible,input:focus-visible{outline:3px solid #f59e0b;outline-offset:2px}
.hide{display:none!important}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
#sMeja .mjW{flex:1;overflow:auto;padding:10px 10px 24px;display:flex;flex-direction:column;align-items:center;gap:10px}
#mjStage{position:relative;width:min(100%,560px);aspect-ratio:1;border-radius:14px;overflow:hidden;background:#efe4d4 center/cover no-repeat;touch-action:none;user-select:none;-webkit-user-select:none;box-shadow:0 0 0 1px var(--line)}
.mjIt{position:absolute;touch-action:none;cursor:grab}
.mjIt img{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;-webkit-user-drag:none}
.mjIt.flip img{transform:scaleX(-1)}
.mjIt.sel img{filter:drop-shadow(0 0 2px #fff) drop-shadow(0 0 3px #1d6f42)}
.mjIt.drag{cursor:grabbing}
.mjSh{position:absolute;border-radius:50%;pointer-events:none;background:radial-gradient(closest-side,rgba(45,28,10,.42),rgba(45,28,10,.18) 60%,rgba(45,28,10,0))}
#mjTool,#mjInfo,.mjTabs,#mjPanel{width:min(100%,560px)}
#mjTool{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
#mjTool b{flex:1 1 100%;font-size:14px}
#mjTool button,.mjTabs button{min-height:44px;flex:1}
#mjInfo{font-size:13px;color:var(--mute);text-align:center}
.mjTabs{display:flex;gap:6px}
.mjTabs button.on{background:var(--g);color:#fff}
@media (min-width:900px){#sMeja .mjW{display:grid;grid-template-columns:minmax(0,min(560px,calc(100dvh - 130px))) minmax(300px,420px);justify-content:center;align-items:start;align-content:start;grid-auto-rows:min-content;column-gap:20px;row-gap:10px}#mjStage{grid-row:1/span 6;width:100%}#mjTool{grid-column:2}#mjInfo,.mjTabs,#mjPanel{grid-column:2}#mjTool,#mjInfo,.mjTabs,#mjPanel{width:100%}}
.mjTabs button{font-size:14px;padding:0 4px}
.mjGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:8px}
.mjC{border:1px solid var(--line);border-radius:12px;padding:8px 6px;text-align:center;background:var(--card);display:flex;flex-direction:column;gap:4px;align-items:center}
.mjC img{width:64px;height:64px;object-fit:contain}
.mjC.t img{width:100%;height:auto;aspect-ratio:1;border-radius:8px;object-fit:cover}
.mjC b{font-size:13px;line-height:1.2}
.mjC small{font-size:12px;color:var(--mute)}
.mjC button{width:100%;min-height:40px;font-size:13px}
.op .pn{width:min(460px,100%);max-height:62vh;overflow:auto;display:flex;flex-direction:column;gap:12px;text-align:left}
.op .pnh{color:#7c8a85;font-size:13px;margin:0}
.op .pnsys{font:15px/1.5 'Special Elite',monospace;color:#9fb0aa;text-align:center}
.op .pnm{background:#16201d;border-radius:0 12px 12px 12px;padding:10px 12px;font-size:16px;line-height:1.45;display:flex;flex-direction:column;gap:2px}
.op .pnm b{font-size:13px}
.op .pnsel{align-self:center;font:clamp(20px,5.5vw,28px)/1.3 'Special Elite',monospace;color:#ff4d6d;border:2px solid #8f1230;padding:10px 14px;border-radius:6px;background:#1a0a0e}
.op .pncard{width:min(460px,100%);display:flex;flex-direction:column;gap:10px;text-align:left}
.op .pncard small{font-weight:800;letter-spacing:.12em;color:#107c41}
.op .pncard h2{margin:0;font-size:clamp(26px,7vw,34px);line-height:1.15}
.op .pncard p{margin:0;font-size:16px;line-height:1.55}
.op .pncard .pnrl{font-weight:700;color:#5b6b62}
.op .pnbt{display:flex;flex-direction:column;gap:8px;margin-top:6px}
.op .pnbt button{min-height:48px;width:100%;margin:0}
.op.day .pnbt .next{background:#107c41;color:#fff}
.pt2{display:none}@media (max-width:520px){.pt1{display:none}.pt2{display:inline}}
.ulform{margin:10px;padding:12px;border-radius:12px;background:light-dark(#fff8d6,#3a3418);box-shadow:inset 0 0 0 1px light-dark(#e8d27a,#6b5d22);display:flex;flex-direction:column;gap:8px;max-width:640px}.ulfh{display:flex;justify-content:space-between;align-items:baseline;gap:8px}.ulfh small{color:var(--mute);font-size:13px}.ulform textarea{width:100%;box-sizing:border-box;font:inherit;font-size:16px;padding:10px;border-radius:8px;border:1px solid var(--line);background:var(--card);color:var(--ink);resize:vertical}.ulform .ulst button{font-size:30px;min-width:44px;min-height:44px}
.catrow{display:flex;gap:10px;align-items:center;margin-top:10px;padding:10px 12px;border-radius:12px;background:light-dark(#fff8d6,#3a3418)}.catrow>div{flex:1;display:flex;flex-direction:column;gap:2px}.catrow small{font-size:13px;color:var(--mute)}.catrow button{min-height:44px}.catl{display:flex;flex-direction:column;gap:8px;max-height:56vh;overflow:auto}.cat{padding:10px 12px;border-radius:10px;background:light-dark(#fffdf4,#262217);box-shadow:inset 3px 0 0 #d4a017}.cat small{font:13px 'Special Elite',monospace;color:var(--mute)}.cat p{margin:4px 0 0;font-size:15px;line-height:1.5}.cat.lock{opacity:.6;box-shadow:inset 3px 0 0 var(--line)}
html{-webkit-text-size-adjust:100%;touch-action:manipulation}
body{-webkit-tap-highlight-color:transparent;-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}
input,textarea,select,[contenteditable]{-webkit-user-select:text;user-select:text;-webkit-touch-callout:default}
@media (pointer:coarse){input,textarea,select{font-size:max(16px,1em)}}
img{-webkit-user-drag:none}
.btabs{overflow-x:auto;scrollbar-width:none;padding-bottom:2px}.btabs::-webkit-scrollbar{display:none}
@media (pointer:fine){.btabs{scrollbar-width:thin;padding-bottom:6px}.btabs::-webkit-scrollbar{display:block;height:6px}.btabs::-webkit-scrollbar-thumb{background:var(--line);border-radius:3px}}.btabs button{flex:0 0 auto;white-space:nowrap}
</style>
</head>
<body>
<style>
.splash{position:fixed;inset:0;z-index:20;background:#107c41;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;padding:16px;cursor:pointer;transition:opacity .5s}
.splash.out{opacity:0;pointer-events:none}
.sp-card{background:#fff;color:#14201a;border-radius:6px;box-shadow:0 24px 60px #0006;overflow:hidden;width:min(560px,100%)}
.sp-fx{display:flex;align-items:center;gap:8px;padding:6px 8px;border-bottom:1px solid #d5ddd8;font-size:15px;min-height:42px}
.sp-fx .nb{width:44px;text-align:center;border:1px solid #d5ddd8;border-radius:4px;padding:4px 0;font-weight:600;font-size:13px;background:#eef2ef}
.sp-fx i{font:italic 700 14px Georgia,serif;color:#5b6b62}
#spFx{flex:1;white-space:nowrap;overflow:hidden}
#spFx::after{content:'';display:inline-block;width:2px;height:1em;background:#107c41;vertical-align:-2px;animation:blink .8s infinite}
@keyframes blink{50%{opacity:0}}
.sp-grid{border-collapse:collapse;width:100%;table-layout:fixed}
.sp-grid th{background:#eef2ef;color:#5b6b62;font:600 11px Inter;border:1px solid #d5ddd8;height:20px}
.sp-grid th:first-child{width:28px}
.sp-grid td{border:1px solid #d5ddd8;height:clamp(40px,11vw,62px);text-align:center;font:800 clamp(22px,7vw,40px)/1 Inter;opacity:0;animation:cin .25s forwards}
.sp-grid td.cur{box-shadow:inset 0 0 0 3px #107c41}
.sp-grid td.fill{background:#e1f2e8;color:#0b5a2f}
.sp-grid td.small{font:600 clamp(11px,3vw,14px)/1.2 Inter;color:#5b6b62}
@keyframes cin{to{opacity:1}}
.sp-load{width:min(560px,100%);color:#fff;font-size:14px}
.sp-bar{height:6px;background:#ffffff33;border-radius:3px;overflow:hidden;margin-bottom:8px}
.sp-bar i{display:block;height:100%;width:0;background:#fff;transition:width .5s}
.sp-cr{color:#fff;font-size:13px;font-weight:600;opacity:.9}
.credit{display:inline-flex;align-items:center;gap:8px;color:var(--ink);font-weight:700;text-decoration:none;min-height:40px}
.credit:hover span{text-decoration:underline}
.sp-tap{color:#fff;opacity:.8;font-size:13px}
.op{position:fixed;inset:0;z-index:15;background:#000;color:#e6efe9;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px 16px;text-align:center;gap:18px}
.op .skip{position:absolute;top:12px;right:12px;background:#ffffff1a;color:#fff;min-height:38px}
.op .tw{font:clamp(22px,6vw,34px)/1.35 'Special Elite',monospace;max-width:24ch}
.op .next{background:#fff;color:#14201a;font-weight:800;margin-top:8px}
.op .sheet2{width:min(520px,100%);background:#0d1112;border:1px solid #1f2a2a;border-radius:6px;overflow:hidden;text-align:left}
.op .sheet2 .ttl{padding:6px 10px;background:#111819;font-size:13px;color:#7c8a85}
.op table{width:100%;border-collapse:collapse;font-size:15px}
.op td,.op th{border:1px solid #1f2a2a;padding:8px;height:40px}
.op th{background:#111819;color:#7c8a85;font-size:11px;width:26px}
.op td.cur{box-shadow:inset 0 0 0 3px #8f1230}
.op .ghostt{font-family:'Special Elite',monospace;color:#d81b45;font-size:17px}
.op.day{background:#f3f6f4;color:#14201a}
.op.day .skip{background:#0000000f;color:#14201a}
.op .wa{color:#14201a;width:min(420px,100%);background:#fff;border-radius:16px;box-shadow:0 10px 30px #0002;text-align:left;overflow:hidden}
.op .wa .hd{background:#107c41;color:#fff;padding:10px 14px;font-weight:700}
.op .wa .bd{padding:12px;display:flex;flex-direction:column;gap:8px;background:#eef2ef}
.op .wa .bb{background:#fff;padding:8px 12px;border-radius:4px 14px 14px 14px;font-size:15px;animation:pop .3s}
.op .namebox{width:min(420px,100%);background:#fff;border-radius:6px;box-shadow:0 10px 30px #0002;overflow:hidden;text-align:left}
.op .namebox table td{border:1px solid #d5ddd8;color:#14201a}
.op .namebox th{background:#eef2ef;border:1px solid #d5ddd8;color:#5b6b62}
.op .namebox input{width:100%;border:0;font:16px Inter;padding:6px;outline:3px solid #107c41;outline-offset:2px}
.jkrow{display:flex;gap:6px}.jkb{flex:1;padding:6px 0}.jkb.on{background:var(--g);color:#fff;border-color:var(--g)}.jknote{font-size:13px;margin:8px 0 0;color:var(--mute);line-height:1.45}
.kcard{border:2px solid var(--kw,#2563eb);border-radius:10px;padding:10px 12px;background:var(--card);display:flex;flex-direction:column;gap:4px;text-align:left}.kcard small{color:var(--kw,#2563eb);font-weight:800;letter-spacing:.04em;text-transform:uppercase;font-size:11px}.kcard code{font-size:13px;overflow-wrap:anywhere;background:var(--bg);padding:4px 6px;border-radius:4px}.kcard span{font-size:13px;color:var(--mute)}.kcard.kunci{border-style:dashed;border-color:var(--line);opacity:.7}.kcard.kunci small{color:var(--mute)}.kalbum{display:grid;gap:8px;max-height:55vh;overflow:auto}.kbaru{margin:8px 0;animation:pop .35s}
#putarHP{display:none}
@media (orientation:landscape) and (max-height:500px) and (pointer:coarse){#putarHP{display:flex;position:fixed;inset:0;z-index:9999;background:#107c41;color:#fff;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:20px;font:600 18px/1.5 Inter,system-ui,sans-serif}#putarHP i{font-size:54px;font-style:normal;display:block;margin-bottom:8px;animation:putar 1.6s ease-in-out infinite}#putarHP small{font-weight:400;opacity:.85;font-size:14px}}
@keyframes putar{0%,30%{transform:rotate(90deg)}60%,100%{transform:rotate(0)}}
.ksin{margin:6px 0 8px;padding:8px 10px;border-radius:8px;background:#fffbe6;border:1px solid #e8dc9e;color:#1f2937}.ksin code{display:block;font:13px/1.45 ui-monospace,Consolas,monospace;white-space:normal;word-break:break-word;color:#0f5132;font-weight:700}.ksin ul{margin:6px 0 0;padding-left:18px;font-size:13px}.ksin li{margin:2px 0}
body.dark .ksin{background:#2a2a1f;border-color:#6b5f2a;color:#eee}body.dark .ksin code{color:#86efac}
.klat{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:10px}.klat .mute{font-size:12.5px;color:var(--mute)}.kok{font-size:11px;font-weight:700;color:#107c41;background:#dcfce7;border-radius:10px;padding:1px 6px;margin-left:4px}
.fxtip{position:absolute;left:8px;right:8px;top:100%;z-index:30;margin-top:2px;background:#fffbe6;color:#1f2937;border:1px solid #d6c784;border-radius:6px;padding:5px 8px;box-shadow:0 4px 14px #0002;font-size:12.5px;line-height:1.4;pointer-events:none}
.fxtip code{font:12.5px/1.4 ui-monospace,Consolas,monospace;white-space:normal;word-break:break-word}.fxtip code b{background:#107c41;color:#fff;border-radius:3px;padding:0 3px;font-weight:700}
.fxtip small{display:block;margin-top:2px;color:#4b5563;font-size:12px}
body.dark .fxtip{background:#2a2a1f;color:#eee;border-color:#6b5f2a}body.dark .fxtip small{color:#c9c9c9}
.ulcred{display:block;margin-top:6px;font-size:12px;opacity:.75}.ulcred a{color:inherit}
.ulbls{margin-top:6px;padding:6px 8px;border-left:3px solid #107c41;background:rgba(16,124,65,.08);border-radius:4px;font-size:13px;line-height:1.4}.ulbls b{display:block;font-size:11.5px;color:#107c41;margin-bottom:2px}
.jalur-opt{display:block;width:100%;height:auto;min-height:0;text-align:left;margin:0 0 8px;padding:12px 14px;border-radius:12px;border:1.5px solid var(--line);background:var(--card);color:var(--ink);font:inherit;cursor:pointer}
.jalur-opt b{display:block;font-size:16px;margin-bottom:3px}.jalur-opt span{display:block;font-size:13.5px;line-height:1.45;opacity:.85}
.jalur-opt:active{border-color:var(--g)}
.tes-o{display:grid;gap:8px;margin:8px 0}.tes-o button{height:auto;min-height:44px;text-align:left;padding:8px 12px;white-space:normal}.tes-o button:disabled{opacity:1}
.tes-o .tes-ok{box-shadow:inset 0 0 0 2px #16a34a;background:#dcfce7;color:#14532d}.tes-o .tes-no{box-shadow:inset 0 0 0 2px #dc2626;background:#fee2e2;color:#7f1d1d}
.tes-f p{margin:6px 0}.tes-d{font-size:13.5px;opacity:.85}
.kenang{display:block;flex:none;height:auto;min-height:0;margin:8px auto;width:min(260px,80%);padding:0;border:0;background:var(--card);border-radius:12px;overflow:hidden;box-shadow:0 2px 12px #0003;animation:pop .35s;cursor:zoom-in;font:inherit;color:inherit;text-align:left}
.kenang img{display:block;width:100%;aspect-ratio:1;object-fit:cover}
.kenang span{display:block;padding:6px 10px 8px;font-size:12px;opacity:.8}
.kgal{display:grid;grid-template-columns:1fr 1fr;gap:8px;max-height:55vh;overflow:auto}
.kgal>*{height:auto;min-height:0;padding:0;border:0;background:var(--card);border-radius:10px;overflow:hidden;text-align:left;font:inherit;color:inherit;box-shadow:0 1px 4px #0002}
.kgal img{display:block;width:100%;aspect-ratio:1;object-fit:cover}
.kgal .lk{aspect-ratio:1;display:grid;place-items:center;background:#1e293b;color:#cbd5e1;font-size:26px}
.kgal small{display:block;padding:5px 8px 7px;font-size:11px;line-height:1.3}
.kview img{display:block;width:100%;border-radius:10px}.kbaru p{margin:0 0 4px;font-weight:800;color:var(--g)}
</style>
<div id="putarHP" role="alert"><i>📱</i>Putar HP ke posisi tegak ya<small>Admin Excel Simulator paling nyaman dimainkan tegak di HP. Di tablet boleh mendatar.</small></div>
<section id="sSplash" class="splash" aria-label="Layar pembuka">
  <div class="sp-card">
    <div class="sp-fx"><span class="nb" id="spNb">A1</span><i>fx</i><span id="spFx"></span></div>
    <table class="sp-grid"><tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th></tr><tbody id="spBody"></tbody></table>
  </div>
  <div class="sp-load"><div class="sp-bar"><i id="spBar"></i></div><div id="spMsg">Membuka Lembur.xlsx…</div></div>
  <div class="sp-tap">Ketuk untuk lewati</div>
  <div class="sp-cr">Dibuat oleh @ahmddzul</div>
</section>
<section id="sOpen" class="op hide" aria-live="polite"></section>

<style>
.title{min-height:100dvh;display:flex;flex-direction:column;justify-content:center;align-items:center;padding:24px 16px;gap:22px;background:var(--g);color:#fff;text-align:center}
.logo{border-collapse:collapse;background:#fff;color:#14201a;box-shadow:0 18px 40px #0005}
.logo th{background:#eef2ef;font:600 12px Inter;color:#5b6b62;border:1px solid #cfd8d2;height:22px;width:clamp(40px,12vw,72px)}
.logo td{border:1px solid #cfd8d2;height:clamp(52px,14vw,86px);font:800 clamp(30px,9vw,56px)/1 Inter;text-align:center}
.logo td.cur{outline:3px solid var(--g);outline-offset:-3px}
.logo .rn{width:28px}
.title h2{margin:0;font-size:20px;font-weight:600}
.title p{margin:0;max-width:34ch;opacity:.9}
.btns{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
.bw{background:#fff;color:var(--gd);font-weight:800}
.bo{background:transparent;color:#fff;box-shadow:inset 0 0 0 2px #fff9}
.note{font-size:13px;opacity:.75}
</style>
<style>
.home{height:100dvh;display:flex;flex-direction:column;background:var(--card)}
.xl-top{display:flex;align-items:center;gap:10px;padding:8px 12px;background:var(--g);color:#fff}
.xl-top b{font-size:15px}.xl-top span{font-size:13px;opacity:.85;flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.xl-rib{display:flex;gap:2px;overflow-x:auto;background:var(--g);padding:0 8px}
.xl-rib button{flex:none;background:transparent;color:#ffffffcc;min-height:36px;border-radius:6px 6px 0 0;padding:0 14px;font-size:14px}
.xl-rib button.on{background:var(--card);color:var(--g);font-weight:700}
#hFx{flex:1;font-size:15px;padding:9px 10px;border:1px solid var(--line);border-radius:6px;background:var(--bg);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-variant-numeric:tabular-nums}
.home .sheet{flex:1;overflow:auto}
.hg{border-collapse:collapse;width:100%;min-width:340px}
.hg th{background:var(--hd);color:var(--mute);font:600 12px Inter;border:1px solid var(--line);height:24px;position:sticky;top:0;z-index:1}
.hg th.rh{width:34px;position:static}
.hg td{border:1px solid var(--line);padding:0 10px;height:46px;font-size:15px;color:var(--ink)}
.hg td.d{color:var(--mute);font-size:14px}
.hg .logo-c{height:auto;padding:18px 12px 6px;position:relative}
.hg .logo-s{display:block;font:800 clamp(16px,4.6vw,26px)/1.2 Inter;letter-spacing:.32em;color:var(--ink);margin-top:4px}
.hg .logo-c b{display:block;font:800 clamp(34px,10.4vw,72px)/1 Inter;letter-spacing:.06em;color:var(--g)}
.hg .logo-c{box-shadow:inset 0 0 0 3px var(--g)}
.hg .logo-c::after{content:'';position:absolute;right:-4px;bottom:-4px;width:8px;height:8px;background:var(--g);border:2px solid var(--card)}
.hg .sub{font-weight:600;color:var(--mute);height:36px}
.hg td.mn{padding:5px 6px}
.hg td.mn button{width:100%;min-height:54px;display:flex;align-items:center;gap:10px;text-align:left;background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:10px;box-shadow:0 3px 0 var(--line);padding:6px 12px;transition:transform .08s}
.hg td.mn button:active{transform:translateY(2px);box-shadow:0 1px 0 var(--line)}
.hg td.mn button:hover,.hg td.mn button:focus-visible{border-color:var(--g);outline:none}
.hg .bt{flex:1;display:flex;flex-direction:column;line-height:1.25}
.hg .bt b{font-size:16px}.hg .bt small{font-size:13px;color:var(--mute);font-weight:500}
.hg .chev{font-size:26px;color:var(--g);font-weight:700;line-height:1}
.hg td.sm button{justify-content:center;font-weight:700;min-height:46px}
.hg tr.go td.mn button{background:var(--g);color:#fff;border-color:var(--gd);box-shadow:0 4px 0 var(--gd);min-height:70px;animation:gopulse 2s infinite}
.hg tr.go .bt b{font-size:20px}.hg tr.go .bt small,.hg tr.go .chev{color:#ffffffd9}
.hg .play{width:36px;height:36px;border-radius:50%;background:#fff;color:var(--g);display:grid;place-items:center;font-size:15px;flex:none}
@keyframes gopulse{0%,100%{box-shadow:0 4px 0 var(--gd),0 0 0 0 var(--g)}50%{box-shadow:0 4px 0 var(--gd),0 0 0 6px transparent}}
.home .tabs span{cursor:pointer;border-bottom-color:transparent;background:transparent}
.home .tabs span.on{background:var(--card);border-bottom-color:var(--g)}
</style>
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
    <div class="hfoot"><a class="credit" href="https://www.threads.com/@ahmddzul" target="_blank" rel="noopener"><svg role="img" aria-hidden="true" width="18" height="18" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M18.263 11.097c-.03-3.486-1.92-5.586-5.111-5.586-2.13 0-3.922.963-4.863 2.499l2.062 1.438c.535-.843 1.272-1.543 2.628-1.543 1.528 0 2.318.85 2.544 2.431a15 15 0 0 0-2.236-.173c-4.125 0-6.068 1.867-6.068 4.336s1.943 3.99 4.804 3.99c3.139 0 5.013-2.115 5.781-4.735.798.361 1.348 1.204 1.348 2.47 0 3.387-3.907 5.232-7.22 5.232-4.885 0-8.077-3.207-8.077-8.424 0-6.392 4.223-10.487 9.9-10.487 3.808 0 5.69 1.671 6.97 3.914l2.108-1.475C21.44 2.078 18.331 0 13.663 0 6.227 0 1.168 5.277 1.168 12.934c0 7 4.953 11.066 10.856 11.066 4.878 0 9.809-2.846 9.809-7.716 0-2.545-1.46-4.231-3.569-5.187m-6.33 4.855c-1.077 0-2.026-.512-2.026-1.453 0-1.483 1.822-1.934 3.606-1.934.678 0 1.34.045 1.927.173-.422 1.927-1.671 3.215-3.508 3.214Z"/></svg><span>Dibuat oleh @ahmddzul</span></a><span>Progres tersimpan di perangkat ini · <a href="#" id="bBug">Lapor bug</a> · <a href="privasi.html">Privasi</a> · <a href="ketentuan.html">Ketentuan</a></span></div>
   </div>
  </div>
 </div>
</section>

<style>
.map{max-width:640px;margin:0 auto;padding:20px 16px 40px}
.btabs{display:flex;gap:6px;margin-top:12px}.btabs button{background:var(--hd);color:var(--ink);box-shadow:inset 0 0 0 1px var(--line);font-weight:700}.btabs button.on{background:var(--g);color:#fff}.btabs button[data-lock]{opacity:.55}
.map h1{font-size:32px;line-height:1.05;margin:8px 0 4px}
.map table{width:100%;border-collapse:collapse;background:var(--card);margin-top:16px}
.map th,.map td{border:1px solid var(--line);padding:10px 8px;text-align:left}
.map th{background:var(--hd);font-size:13px;color:var(--mute)}
.map tr.lv{cursor:pointer}.map tr.lv:hover td{background:var(--yel)}
.map tr.lock td{color:var(--mute)}
.st{color:light-dark(#9a6700,#f2c14e);white-space:nowrap;letter-spacing:1px}
.top{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}
.ghost{background:transparent;color:var(--ink);box-shadow:inset 0 0 0 1px var(--line)}
.coin{display:inline-flex;align-items:center;gap:6px;font-weight:600;white-space:nowrap}
.coin i{width:16px;height:16px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#ffe58a,#d4a017);box-shadow:inset 0 0 0 2px #b8860b}
.glg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:10px}
.glc{display:flex;flex-direction:column;align-items:stretch;gap:0;padding:0;background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:10px;overflow:hidden;box-shadow:none;font-weight:400;text-align:left;min-height:0;position:relative}
.glc:hover,.glc:focus-visible{border-color:var(--g);outline:2px solid var(--g);outline-offset:-1px}
.glc img,.gld img{display:block;width:100%;height:auto;aspect-ratio:640/336;object-fit:cover;background:var(--hd)}
.glc .glt{padding:7px 9px 9px;display:flex;flex-direction:column;gap:2px;min-width:0}
.glc .glt b{font-size:13px;line-height:1.25}
.glc .glt small{font-size:11.5px;color:var(--mute);line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.glbaru{position:absolute;top:6px;left:6px;background:#f59e0b;color:#14201a;font-size:11px;font-weight:800;border-radius:6px;padding:1px 7px}
.glsub{margin:0;color:var(--mute);font-size:14px}
.gld img{border-radius:10px;border:1px solid var(--line)}
.gld .glg2{display:inline-block;margin:10px 0 2px;font-size:12px;font-weight:700;color:var(--g);text-transform:uppercase;letter-spacing:.4px}
.gld h3{margin:0 0 6px}.gld p{margin:0;font-size:15px;line-height:1.5}
@media (max-width:360px){.glg{grid-template-columns:1fr}}
</style>
<section id="sMap" class="map hide">
  <div class="top"><button class="ghost" id="mBack">Kembali</button><button class="ghost" data-pilihtema>Tema</button><button class="ghost modeb">Mode</button><button class="ghost snd">Suara</button><span class="coin"><i></i><b id="mCoin">3</b> koin</span></div>
  <div class="btabs" id="mTabs"></div>
  <h1 id="mH1">Bab 1 · Dasar-dasar Excel</h1>
  <div style="color:var(--mute)" id="mSub"></div>
  <div class="rank" id="mRank"></div>
  <table><thead><tr><th>No</th><th>Tugas</th><th>Belajar</th><th>Bintang</th></tr></thead><tbody id="mRows"></tbody></table>
</section>

<style>
.play{height:100dvh;display:flex;flex-direction:column;background:var(--bg)}
.bar{display:flex;align-items:center;gap:8px;padding:6px 10px;background:var(--g);color:#fff}
.bar b{flex:1;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bar button{background:#ffffff22;color:#fff;min-height:38px;padding:0 12px}
.badge{display:inline-block;margin-left:6px;background:#f59e0b;color:#14201a;border-radius:10px;padding:0 7px;font-size:12px;font-weight:800}
.body.nochat .chat{display:none}
.hearts{color:#ffc2cc;letter-spacing:1px;font-size:17px;white-space:nowrap}
#coach{display:flex;gap:10px;align-items:flex-start;padding:10px 12px;background:#fff3b0;color:#3b2f00;border-bottom:2px solid #e0b400;font-size:15px;line-height:1.45}
#coach button{margin-top:8px;background:#107c41;color:#fff;font-weight:800}
.pulse{outline:3px solid #f59e0b!important;outline-offset:-3px;animation:pl 1s infinite}
@keyframes pl{50%{outline-color:transparent}}
#hasil{flex:0 0 auto;background:#0f3d24;color:#fff;border-top:3px solid #22c55e;padding:8px 10px calc(8px + env(safe-area-inset-bottom));font-size:14px;line-height:1.45;animation:hsIn .25s ease-out;max-height:42vh;overflow-y:auto}#hasil .hr{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px}#hasil .hs{flex:1 1 100%;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#hasil .hl{margin-left:auto}body.momen .toast{bottom:auto;top:calc(70px + env(safe-area-inset-top))}#hasil .hd{display:none;margin-top:6px;padding-top:6px;border-top:1px solid #ffffff26}#hasil.buka .hd{display:block}#hasil .hx{flex:0 0 auto;width:auto;margin:0;background:none;border:1px solid #86efac66;border-radius:10px;outline:0;color:#86efac;font:inherit;font-size:14px;font-weight:700;padding:0 12px;min-height:44px;cursor:pointer;white-space:nowrap}#sPlay.momen #chips{display:none}#hasil .hl{display:block;flex:0 0 auto;padding:0 14px;min-height:44px;border:0;border-radius:10px;background:#22c55e;color:#052e16;font:inherit;font-weight:800;cursor:pointer}#hasil .hl:focus-visible{outline:3px solid #fff;outline-offset:2px}#hasil .ht{text-align:center}
#hasil b{color:#86efac}#hasil code{font-family:ui-monospace,Consolas,monospace;font-size:13px;background:#ffffff1a;padding:1px 5px;border-radius:5px;word-break:break-all}#hasil .ht{display:block;margin-top:4px;font-size:12px;opacity:.75}
@keyframes hsIn{from{opacity:0;transform:translateY(10px)}}
#sheet td.hasilk{background:#dcfce7!important;box-shadow:inset 0 0 0 2px #16a34a;animation:hsK .9s ease-in-out 2}@keyframes hsK{50%{background:#bbf7d0}}
#sPlay.story #pIntip:not(.hide){display:inline-flex;align-items:center}#pIntip{display:none}
#sPlay.story.intip .work{display:flex}#sPlay.story.intip .chat,#sPlay.story.intip .tapnote{display:none}
.chat .pelajari{align-self:stretch;background:var(--card);border:1px solid var(--line);border-left:4px solid var(--g);border-radius:12px;padding:10px 12px;font-size:14px;line-height:1.5}.chat .pelajari b{color:var(--g)}
.bukti{display:block;margin:6px 0;font-weight:700;color:var(--g)}.kecil{font-size:13px;color:var(--mute);margin:6px 0}.cobak{max-width:520px;margin-left:auto!important;margin-right:auto!important;background:var(--card);border:1px solid var(--line);border-left:4px solid #d4a017;border-radius:12px;padding:12px;margin:0 0 10px;text-align:left}.cobak>b{display:block;margin-bottom:4px}.cobak p{margin:0 0 8px;font-size:14px}
#oyen{touch-action:none;-webkit-user-select:none;user-select:none}#oyen.seret{transition:none;transform:scale(1.12);filter:drop-shadow(0 10px 14px #0005);z-index:12}
#oyX{position:fixed;left:50%;bottom:calc(28px + env(safe-area-inset-bottom));transform:translate(-50%,30px) scale(.8);opacity:0;pointer-events:none;z-index:11;width:72px;height:72px;border-radius:50%;background:#1f2937e6;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;transition:.18s;box-shadow:0 6px 18px #0005}
#oyX span{font-size:24px;line-height:1}#oyX small{font-size:10px;margin-top:2px}#oyX.on{opacity:1;transform:translate(-50%,0) scale(1)}#oyX.kena{background:#dc2626;transform:translate(-50%,0) scale(1.18)}
#oyTab{display:none;position:fixed;right:0;z-index:6;width:30px;height:44px;border:0;border-radius:12px 0 0 12px;background:#ea580c;color:#fff;font-size:18px;padding:0 0 0 4px;box-shadow:0 3px 10px #0003;cursor:pointer;opacity:.85}#oyTab.on{display:block}#oyTab.kiri{right:auto;left:0;border-radius:0 12px 12px 0;padding:0 4px 0 0}#oyTab:hover{opacity:1}
.oybub.panjang{-webkit-line-clamp:4;max-width:min(230px,calc(100vw - 110px))}
#sheet tr.frz th,#sheet tr.frz td{position:sticky;top:26px;z-index:2;box-shadow:0 2px 0 var(--g)}#sheet tr.frz td{background:var(--hd2,var(--card))}#sheet tr.frz th.rh{z-index:3}#sheet td.spill{box-shadow:inset 0 0 0 1px #3b82f655;color:var(--ink)}.fld{display:block;margin:6px 0;font-size:14px;font-weight:600}.fld input{display:block;width:100%;margin-top:4px;padding:10px;border:1px solid var(--line);border-radius:8px;font:inherit;background:var(--card);color:var(--ink)}
.pkg{background:var(--hd);border-radius:12px;padding:10px 12px;margin:10px 0 4px}.pkgt{display:block;margin-bottom:6px}.pkgg{display:grid;grid-template-columns:1fr 1fr;gap:6px}.pkgg span{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:8px;font-size:13px;line-height:1.3;display:flex;gap:6px;align-items:flex-start}.pkgg i{font-style:normal;font-size:18px;line-height:1;flex:0 0 22px;text-align:center}.pkg small{display:block;margin-top:6px;color:var(--mute);font-size:12.5px}.supgo{display:flex!important;justify-content:center;align-items:center;min-height:50px;font-size:16px;margin:8px 0;text-decoration:none}
#stamp{position:fixed;inset:0;display:grid;place-items:center;pointer-events:none;z-index:8}
#stamp .s{background:var(--card);border:4px solid var(--g);color:var(--g);border-radius:18px;padding:18px 30px;text-align:center;transform:rotate(-5deg);animation:stmp .45s cubic-bezier(.2,1.6,.4,1);box-shadow:0 20px 50px #0006;font-weight:700}
#stamp b{display:block;font:800 46px/1 Inter;letter-spacing:2px}
#stamp .ss{font-size:32px;color:#d4a017;letter-spacing:4px;min-height:44px}
@keyframes stmp{from{transform:scale(2.4) rotate(-5deg);opacity:0}}
.cf{position:fixed;top:-12px;width:9px;height:14px;z-index:8;pointer-events:none;animation:fall 1.9s ease-in forwards}
@keyframes fall{to{transform:translateY(105vh) rotate(720deg)}}
#flash{position:fixed;inset:0;z-index:30;pointer-events:none;display:grid;place-items:center}
#flash.bad{background:#d81b4540;animation:fo .45s forwards}
#flash.scare{background:#000;color:#d81b45;font:clamp(44px,13vw,110px) 'Special Elite',monospace;animation:sc 1.1s forwards}
@keyframes fo{to{opacity:0}}
@keyframes sc{0%{opacity:1}12%{opacity:.15}22%{opacity:1}85%{opacity:1}100%{opacity:0}}
.mis-k{font-size:13px;color:var(--mute);font-weight:600}
.goals{list-style:none;padding:0;margin:12px 0;display:grid;gap:8px}
.goals li{background:var(--hd);padding:10px 12px;border-radius:10px;font-size:15px}
.goals b{display:inline-block;min-width:58px;color:var(--g)}
.rank{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:14px;margin-top:14px}
.rank .meter{height:10px;background:var(--hd);border-radius:6px;overflow:hidden;margin-top:8px}
.rank .meter i{display:block;height:100%;background:var(--g);transition:width .6s}
.timer{font-weight:800;font-variant-numeric:tabular-nums;background:#0004;padding:4px 10px;border-radius:8px}
.body{flex:1;display:flex;flex-direction:column;overflow:hidden}
.chat{height:31dvh;overflow-y:auto;padding:10px 12px;background:var(--card);border-bottom:1px solid var(--line);display:flex;flex-direction:column;gap:8px}
.m{display:flex;gap:8px;align-items:flex-start;max-width:92%;animation:pop .25s}
.av{flex:none;width:30px;height:30px;border-radius:50%;color:#fff;font:800 13px/30px Inter;text-align:center}
.bub{position:relative;background:var(--wain);color:var(--ink);padding:6px 9px 5px;border-radius:0 9px 9px 9px;font-size:15px;box-shadow:0 1px .5px #0b141a21;max-width:100%}
.bub::before{content:'';position:absolute;top:0;left:-7px;border-top:8px solid var(--wain);border-left:8px solid transparent}
.bub .wt{float:right;font-size:11px;color:var(--mute);margin:6px 0 -3px 10px;white-space:nowrap}.m.me .wt{color:light-dark(#667781,#8696a0)}.m.me .wt b{color:#53bdeb;font-weight:400;letter-spacing:-3px;margin-left:3px}
.bub small{display:block;font-size:12.5px;font-weight:700;color:var(--nm,var(--mute))}
:root{--wain:light-dark(#fff,#202c33);--waout:light-dark(#d9fdd3,#005c4b)}
.m.sys{align-self:center;max-width:92%;font-size:12.5px;color:light-dark(#54656f,#8696a0);text-align:center;background:light-dark(#fff5c4,#182229);border-radius:8px;padding:5px 10px;box-shadow:0 1px .5px #0b141a21}
.m.me{align-self:flex-end}.m.me .bub{background:var(--waout);color:var(--ink);border-radius:9px 0 9px 9px}.m.me .bub::before{left:auto;right:-7px;border-top-color:var(--waout);border-left:0;border-right:8px solid transparent}

.choice{display:flex;gap:8px;flex-wrap:wrap;align-self:flex-end}
.choice button{background:var(--card);color:var(--g);box-shadow:inset 0 0 0 2px var(--g);font-weight:600}
.typing{align-self:flex-start;background:var(--wain);border-radius:0 9px 9px 9px;padding:8px 12px;font-size:12px;color:var(--mute);box-shadow:0 1px .5px #0b141a21}.typing i{display:inline-block;width:6px;height:6px;border-radius:50%;background:#8696a0;margin-right:3px;animation:tdot 1s infinite}.typing i:nth-child(2){animation-delay:.15s}.typing i:nth-child(3){animation-delay:.3s}@keyframes tdot{50%{transform:translateY(-3px);opacity:.5}}
.wahd{position:sticky;top:-10px;z-index:2;margin:-10px -12px 2px;padding:7px 12px;display:flex;align-items:center;gap:9px;background:light-dark(#f0f2f5,#202c33);border-bottom:1px solid var(--line)}#sPlay.story .wahd{margin:-16px -14px 4px;top:-16px}
.wahd .gav{width:34px;height:34px;border-radius:50%;background:#107c41;color:#fff;font:800 14px/34px Inter;text-align:center;flex:none}.wahd b{display:block;font-size:15px;color:var(--ink)}.wahd small{display:block;font-size:12px;color:var(--mute);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.wahd small.ty{color:#1daa61}
@keyframes pop{from{opacity:0;transform:translateY(6px)}}
.work{flex:1;display:flex;flex-direction:column;overflow:hidden}
.task{display:flex;gap:8px;align-items:center;padding:8px 10px;background:var(--yel);border-bottom:1px solid var(--line);font-size:14px}
.task span{flex:1}
.task .kam-b{background:var(--card);color:var(--g);box-shadow:inset 0 0 0 2px var(--g)}
.task button{background:var(--g);color:#fff;font-weight:600;min-height:40px;white-space:nowrap}
.fx{display:flex;gap:6px;align-items:center;padding:6px 8px;border-bottom:1px solid var(--line);background:var(--card)}
.nb{width:52px;text-align:center;font:600 14px Inter;border:1px solid var(--line);border-radius:6px;padding:9px 0;background:var(--hd)}
.fxl{font:italic 700 15px Georgia,serif;color:var(--mute)}
#fIn{flex:1;font:16px Inter;padding:9px 10px;border:1px solid var(--line);border-radius:6px;background:var(--bg);color:var(--ink)}
#fIn[readonly]{color:var(--mute)}
#fOk{background:var(--g);color:#fff;font-weight:800;padding:0 14px}
.sheet{flex:1;overflow:auto;background:var(--card)}
.grid{border-collapse:collapse;font-size:15px}
.grid th{background:var(--hd);color:var(--mute);font:600 12px Inter;border:1px solid var(--line);position:sticky;top:0;z-index:1;height:26px}
.grid th.rh{position:sticky;left:0;width:34px;z-index:1}
.grid th.on{background:var(--g);color:#fff}
.grid td{border:1px solid var(--line);height:42px;min-width:96px;max-width:160px;padding:0 8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer;font-variant-numeric:tabular-nums}
.grid td.hd{font-weight:800;background:light-dark(#e7f3ec,#163024)}
.grid td.tgt{background:var(--yel);box-shadow:inset 0 0 0 2px #e0b400}
.grid td.ref{box-shadow:inset 0 0 0 2px #2563eb;background:light-dark(#e6efff,#13233f)}
.grid td.colsel{background:light-dark(#e6efff,#13233f)}
.grid td.sel{box-shadow:inset 0 0 0 3px var(--g)}
.grid td.ok{color:var(--g);font-weight:700}
#sheet td.salah{box-shadow:inset 0 0 0 2px #d13438;background:#fde7e9;animation:salahK .5s 3}
#sheet td.benar{background:#e3f4e8}
@keyframes salahK{50%{box-shadow:inset 0 0 0 3px #d13438;background:#f9c9cd}}
.grid td.err{color:var(--red)}
.grid b.red{color:var(--red);font-size:18px}
.chips{display:flex;gap:6px;overflow-x:auto;padding:8px;background:var(--hd);border-top:1px solid var(--line)}
.chips button{flex:none;background:var(--card);color:var(--ink);box-shadow:inset 0 0 0 1px var(--line);font-weight:600;padding:0 13px}
.chips button.k{color:var(--g)}.chips button[data-c="⌫"]{position:sticky;right:0;z-index:1;box-shadow:inset 0 0 0 1px var(--line),-10px 0 8px -4px var(--hd)}
.tabs{display:flex;gap:2px;padding:0 8px;background:var(--hd);font-size:13px}
.tabs span{padding:8px 14px;background:var(--card);border-bottom:3px solid var(--g);font-weight:600}
.tabs span.spook{border-color:var(--red);color:var(--red);font-family:'Special Elite',monospace;cursor:pointer;animation:fl 1.6s infinite}
.fh{position:absolute;right:-5px;bottom:-5px;width:12px;height:12px;background:var(--g);border:2px solid var(--card);z-index:3;cursor:crosshair;touch-action:none}
.fh::before{content:'';position:absolute;inset:-14px}
.grid td{position:relative}
@media(max-width:480px){.grid td{min-width:70px;padding:0 6px;font-size:14px}}
.grid td.frng{box-shadow:inset 0 0 0 2px var(--g);background:light-dark(#e1f2e8,#163024)}

.fhdemo{position:relative;width:150px;height:118px;margin:6px auto 4px}
.fd-col{display:flex;flex-direction:column;border:1px solid var(--line);background:var(--card)}
.fd-c{height:28px;line-height:28px;padding:0 8px;font:13px ui-monospace,monospace;border-bottom:1px solid var(--line);color:transparent}
.fd-s{color:var(--ink);outline:2px solid var(--g);outline-offset:-2px}
.fd-1{animation:fdv 3s infinite}.fd-2{animation:fdv2 3s infinite}.fd-3{animation:fdv3 3s infinite}
.fd-h{position:absolute;left:144px;top:24px;width:10px;height:10px;background:var(--g);border:2px solid var(--card);animation:fdm 3s infinite}
.fd-p{position:absolute;left:146px;top:26px;width:22px;height:22px;border-radius:50%;background:#f59e0b88;animation:fdm 3s infinite}
@keyframes fdm{0%,15%{transform:translateY(0)}55%,80%{transform:translateY(84px)}100%{transform:translateY(0)}}
@keyframes fdv{0%,25%{color:transparent;background:none}35%,90%{color:var(--ink);background:#10b98122}}
@keyframes fdv2{0%,37%{color:transparent;background:none}47%,90%{color:var(--ink);background:#10b98122}}
@keyframes fdv3{0%,50%{color:transparent;background:none}58%,90%{color:var(--ink);background:#10b98122}}
@media (prefers-reduced-motion:reduce){.fd-h,.fd-p,.fd-c{animation:none!important;color:var(--ink)!important}}
#dragHint{position:fixed;z-index:7;pointer-events:none;width:28px;height:28px}
#dragHint i{position:absolute;inset:0;border-radius:50%;background:#f59e0b;box-shadow:0 0 0 6px #f59e0b55;animation:dh 1.4s ease-in-out infinite}
#dragHint span{position:absolute;left:34px;top:2px;white-space:nowrap;background:#14201a;color:#fff;font-size:13px;padding:4px 8px;border-radius:8px}
@keyframes dh{0%{transform:translateY(0);opacity:1}80%{transform:translateY(var(--dist));opacity:1}100%{transform:translateY(var(--dist));opacity:0}}
tr.fhid{display:none}.grid th.fon{color:#2563eb}
.optl{align-self:center;font-size:13px;color:var(--mute);padding:0 4px;flex:none}
.grid td.cfhit{background:light-dark(#fde2e4,#4a1820)!important;color:light-dark(#b4232c,#ffb3bd);font-weight:700}
.ddi{float:right;color:var(--mute);font-style:normal;margin-left:6px}
#chartBox{padding:8px 12px;background:var(--card);border-top:1px solid var(--line);color:var(--ink)}#chartBox svg{width:100%;max-width:420px;height:auto;display:block}
.cam{text-decoration:underline 2px #d4a017;text-underline-offset:3px}
.cam::after{content:'★';color:#d4a017;font-size:11px;margin-left:3px;vertical-align:top}
.bosstag{background:var(--red);color:#fff;padding:1px 8px;border-radius:6px;font-weight:800;letter-spacing:1px}
.askc{align-self:stretch;background:var(--card);border:2px dashed #d4a017;border-radius:14px;padding:12px 14px;margin:6px 0}
.askc p{margin:4px 0 0;font-size:15px}
.shake{animation:sh .35s}
.chat{background-image:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%22220%22%20height%3D%22220%22%20viewBox%3D%220%200%20220%20220%22%20fill%3D%22none%22%20stroke%3D%22rgba%2816%2C124%2C65%2C0.14%29%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%20%3Cg%20transform%3D%22translate%2814%2018%29%22%3E%3Cpath%20d%3D%22M0%208h26v18a8%208%200%200%201-8%208h-10a8%208%200%200%201-8-8z%22/%3E%3Cpath%20d%3D%22M26%2012h4a5%205%200%200%201%200%2010h-4%22/%3E%3Cpath%20d%3D%22M8%200c-2%203%202%204%200%207M16%200c-2%203%202%204%200%207%22/%3E%3C/g%3E%20%3Cg%20transform%3D%22translate%28120%2012%29%20rotate%2830%29%22%3E%3Cpath%20d%3D%22M0%200h8v40l-4%208-4-8z%22/%3E%3Cpath%20d%3D%22M0%208h8%22/%3E%3C/g%3E%20%3Cg%20transform%3D%22translate%28160%2070%29%22%3E%3Crect%20width%3D%2238%22%20height%3D%2230%22%20rx%3D%222%22/%3E%3Cpath%20d%3D%22M0%2010h38M0%2020h38M13%200v30M26%200v30%22/%3E%3C/g%3E%20%3Cg%20transform%3D%22translate%2870%2070%29%22%3E%3Cpath%20d%3D%22M4%2010l4-10%206%208h8l6-8%204%2010c3%204%204%209%203%2013-2%208-10%2012-19%2012S5%2031%203%2023c-1-4%200-9%201-13z%22/%3E%3Ccircle%20cx%3D%2212%22%20cy%3D%2218%22%20r%3D%221.5%22/%3E%3Ccircle%20cx%3D%2224%22%20cy%3D%2218%22%20r%3D%221.5%22/%3E%3Cpath%20d%3D%22M16%2024l2%202%202-2M-4%2020h8M32%2020h8%22/%3E%3C/g%3E%20%3Cg%20transform%3D%22translate%2818%20120%29%22%3E%3Crect%20width%3D%2230%22%20height%3D%2240%22%20rx%3D%224%22/%3E%3Crect%20x%3D%225%22%20y%3D%225%22%20width%3D%2220%22%20height%3D%229%22%20rx%3D%221%22/%3E%3Cpath%20d%3D%22M7%2021h2M15%2021h2M23%2021h0M7%2028h2M15%2028h2M23%2028h0M7%2035h2M15%2035h2%22/%3E%3C/g%3E%20%3Cg%20transform%3D%22translate%28120%20140%29%22%3E%3Cpath%20d%3D%22M6%200v28a7%207%200%200%200%2014%200V6a4%204%200%200%200-8%200v20%22/%3E%3C/g%3E%20%3Cg%20transform%3D%22translate%28175%20150%29%22%3E%3Cpath%20d%3D%22M10%200l3%207%207%201-5%205%201%207-6-3-6%203%201-7-5-5%207-1z%22/%3E%3C/g%3E%20%3Cg%20transform%3D%22translate%2860%20180%29%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2220%22%20fill%3D%22rgba%2816%2C124%2C65%2C0.14%29%22%20stroke%3D%22none%22%3E%3Ctext%3E%3DSUM%28%20%29%3C/text%3E%3C/g%3E%20%3Cg%20transform%3D%22translate%28180%2020%29%22%3E%3Cpath%20d%3D%22M10%2018S0%2012%200%206a5%205%200%200%201%2010-2%205%205%200%200%201%2010%202c0%206-10%2012-10%2012z%22/%3E%3C/g%3E%20%3C/svg%3E");background-size:220px 220px}
:root[data-theme=dark] .chat,:root[data-theme=dark] body[data-tema=malam] .chat,.night .chat{background-image:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%22220%22%20height%3D%22220%22%20viewBox%3D%220%200%20220%20220%22%20fill%3D%22none%22%20stroke%3D%22rgba%28255%2C255%2C255%2C0.06%29%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%20%3Cg%20transform%3D%22translate%2814%2018%29%22%3E%3Cpath%20d%3D%22M0%208h26v18a8%208%200%200%201-8%208h-10a8%208%200%200%201-8-8z%22/%3E%3Cpath%20d%3D%22M26%2012h4a5%205%200%200%201%200%2010h-4%22/%3E%3Cpath%20d%3D%22M8%200c-2%203%202%204%200%207M16%200c-2%203%202%204%200%207%22/%3E%3C/g%3E%20%3Cg%20transform%3D%22translate%28120%2012%29%20rotate%2830%29%22%3E%3Cpath%20d%3D%22M0%200h8v40l-4%208-4-8z%22/%3E%3Cpath%20d%3D%22M0%208h8%22/%3E%3C/g%3E%20%3Cg%20transform%3D%22translate%28160%2070%29%22%3E%3Crect%20width%3D%2238%22%20height%3D%2230%22%20rx%3D%222%22/%3E%3Cpath%20d%3D%22M0%2010h38M0%2020h38M13%200v30M26%200v30%22/%3E%3C/g%3E%20%3Cg%20transform%3D%22translate%2870%2070%29%22%3E%3Cpath%20d%3D%22M4%2010l4-10%206%208h8l6-8%204%2010c3%204%204%209%203%2013-2%208-10%2012-19%2012S5%2031%203%2023c-1-4%200-9%201-13z%22/%3E%3Ccircle%20cx%3D%2212%22%20cy%3D%2218%22%20r%3D%221.5%22/%3E%3Ccircle%20cx%3D%2224%22%20cy%3D%2218%22%20r%3D%221.5%22/%3E%3Cpath%20d%3D%22M16%2024l2%202%202-2M-4%2020h8M32%2020h8%22/%3E%3C/g%3E%20%3Cg%20transform%3D%22translate%2818%20120%29%22%3E%3Crect%20width%3D%2230%22%20height%3D%2240%22%20rx%3D%224%22/%3E%3Crect%20x%3D%225%22%20y%3D%225%22%20width%3D%2220%22%20height%3D%229%22%20rx%3D%221%22/%3E%3Cpath%20d%3D%22M7%2021h2M15%2021h2M23%2021h0M7%2028h2M15%2028h2M23%2028h0M7%2035h2M15%2035h2%22/%3E%3C/g%3E%20%3Cg%20transform%3D%22translate%28120%20140%29%22%3E%3Cpath%20d%3D%22M6%200v28a7%207%200%200%200%2014%200V6a4%204%200%200%200-8%200v20%22/%3E%3C/g%3E%20%3Cg%20transform%3D%22translate%28175%20150%29%22%3E%3Cpath%20d%3D%22M10%200l3%207%207%201-5%205%201%207-6-3-6%203%201-7-5-5%207-1z%22/%3E%3C/g%3E%20%3Cg%20transform%3D%22translate%2860%20180%29%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2220%22%20fill%3D%22rgba%28255%2C255%2C255%2C0.06%29%22%20stroke%3D%22none%22%3E%3Ctext%3E%3DSUM%28%20%29%3C/text%3E%3C/g%3E%20%3Cg%20transform%3D%22translate%28180%2020%29%22%3E%3Cpath%20d%3D%22M10%2018S0%2012%200%206a5%205%200%200%201%2010-2%205%205%200%200%201%2010%202c0%206-10%2012-10%2012z%22/%3E%3C/g%3E%20%3C/svg%3E")}
body[data-tema=sakura] .chat{background-image:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%22220%22%20height%3D%22220%22%20viewBox%3D%220%200%20220%20220%22%20fill%3D%22none%22%20stroke%3D%22rgba%28194%2C86%2C155%2C0.12%29%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%20%3Cg%20transform%3D%22translate%2814%2018%29%22%3E%3Cpath%20d%3D%22M0%208h26v18a8%208%200%200%201-8%208h-10a8%208%200%200%201-8-8z%22/%3E%3Cpath%20d%3D%22M26%2012h4a5%205%200%200%201%200%2010h-4%22/%3E%3Cpath%20d%3D%22M8%200c-2%203%202%204%200%207M16%200c-2%203%202%204%200%207%22/%3E%3C/g%3E%20%3Cg%20transform%3D%22translate%28120%2012%29%20rotate%2830%29%22%3E%3Cpath%20d%3D%22M0%200h8v40l-4%208-4-8z%22/%3E%3Cpath%20d%3D%22M0%208h8%22/%3E%3C/g%3E%20%3Cg%20transform%3D%22translate%28160%2070%29%22%3E%3Crect%20width%3D%2238%22%20height%3D%2230%22%20rx%3D%222%22/%3E%3Cpath%20d%3D%22M0%2010h38M0%2020h38M13%200v30M26%200v30%22/%3E%3C/g%3E%20%3Cg%20transform%3D%22translate%2870%2070%29%22%3E%3Cpath%20d%3D%22M4%2010l4-10%206%208h8l6-8%204%2010c3%204%204%209%203%2013-2%208-10%2012-19%2012S5%2031%203%2023c-1-4%200-9%201-13z%22/%3E%3Ccircle%20cx%3D%2212%22%20cy%3D%2218%22%20r%3D%221.5%22/%3E%3Ccircle%20cx%3D%2224%22%20cy%3D%2218%22%20r%3D%221.5%22/%3E%3Cpath%20d%3D%22M16%2024l2%202%202-2M-4%2020h8M32%2020h8%22/%3E%3C/g%3E%20%3Cg%20transform%3D%22translate%2818%20120%29%22%3E%3Crect%20width%3D%2230%22%20height%3D%2240%22%20rx%3D%224%22/%3E%3Crect%20x%3D%225%22%20y%3D%225%22%20width%3D%2220%22%20height%3D%229%22%20rx%3D%221%22/%3E%3Cpath%20d%3D%22M7%2021h2M15%2021h2M23%2021h0M7%2028h2M15%2028h2M23%2028h0M7%2035h2M15%2035h2%22/%3E%3C/g%3E%20%3Cg%20transform%3D%22translate%28120%20140%29%22%3E%3Cpath%20d%3D%22M6%200v28a7%207%200%200%200%2014%200V6a4%204%200%200%200-8%200v20%22/%3E%3C/g%3E%20%3Cg%20transform%3D%22translate%28175%20150%29%22%3E%3Cpath%20d%3D%22M10%200l3%207%207%201-5%205%201%207-6-3-6%203%201-7-5-5%207-1z%22/%3E%3C/g%3E%20%3Cg%20transform%3D%22translate%2860%20180%29%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2220%22%20fill%3D%22rgba%28194%2C86%2C155%2C0.12%29%22%20stroke%3D%22none%22%3E%3Ctext%3E%3DSUM%28%20%29%3C/text%3E%3C/g%3E%20%3Cg%20transform%3D%22translate%28180%2020%29%22%3E%3Cpath%20d%3D%22M10%2018S0%2012%200%206a5%205%200%200%201%2010-2%205%205%200%200%201%2010%202c0%206-10%2012-10%2012z%22/%3E%3C/g%3E%20%3C/svg%3E")}
body[data-tema=batik] .chat{background-image:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%22220%22%20height%3D%22220%22%20viewBox%3D%220%200%20220%20220%22%20fill%3D%22none%22%20stroke%3D%22rgba%28139%2C90%2C43%2C0.12%29%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%20%3Cg%20transform%3D%22translate%2814%2018%29%22%3E%3Cpath%20d%3D%22M0%208h26v18a8%208%200%200%201-8%208h-10a8%208%200%200%201-8-8z%22/%3E%3Cpath%20d%3D%22M26%2012h4a5%205%200%200%201%200%2010h-4%22/%3E%3Cpath%20d%3D%22M8%200c-2%203%202%204%200%207M16%200c-2%203%202%204%200%207%22/%3E%3C/g%3E%20%3Cg%20transform%3D%22translate%28120%2012%29%20rotate%2830%29%22%3E%3Cpath%20d%3D%22M0%200h8v40l-4%208-4-8z%22/%3E%3Cpath%20d%3D%22M0%208h8%22/%3E%3C/g%3E%20%3Cg%20transform%3D%22translate%28160%2070%29%22%3E%3Crect%20width%3D%2238%22%20height%3D%2230%22%20rx%3D%222%22/%3E%3Cpath%20d%3D%22M0%2010h38M0%2020h38M13%200v30M26%200v30%22/%3E%3C/g%3E%20%3Cg%20transform%3D%22translate%2870%2070%29%22%3E%3Cpath%20d%3D%22M4%2010l4-10%206%208h8l6-8%204%2010c3%204%204%209%203%2013-2%208-10%2012-19%2012S5%2031%203%2023c-1-4%200-9%201-13z%22/%3E%3Ccircle%20cx%3D%2212%22%20cy%3D%2218%22%20r%3D%221.5%22/%3E%3Ccircle%20cx%3D%2224%22%20cy%3D%2218%22%20r%3D%221.5%22/%3E%3Cpath%20d%3D%22M16%2024l2%202%202-2M-4%2020h8M32%2020h8%22/%3E%3C/g%3E%20%3Cg%20transform%3D%22translate%2818%20120%29%22%3E%3Crect%20width%3D%2230%22%20height%3D%2240%22%20rx%3D%224%22/%3E%3Crect%20x%3D%225%22%20y%3D%225%22%20width%3D%2220%22%20height%3D%229%22%20rx%3D%221%22/%3E%3Cpath%20d%3D%22M7%2021h2M15%2021h2M23%2021h0M7%2028h2M15%2028h2M23%2028h0M7%2035h2M15%2035h2%22/%3E%3C/g%3E%20%3Cg%20transform%3D%22translate%28120%20140%29%22%3E%3Cpath%20d%3D%22M6%200v28a7%207%200%200%200%2014%200V6a4%204%200%200%200-8%200v20%22/%3E%3C/g%3E%20%3Cg%20transform%3D%22translate%28175%20150%29%22%3E%3Cpath%20d%3D%22M10%200l3%207%207%201-5%205%201%207-6-3-6%203%201-7-5-5%207-1z%22/%3E%3C/g%3E%20%3Cg%20transform%3D%22translate%2860%20180%29%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2220%22%20fill%3D%22rgba%28139%2C90%2C43%2C0.12%29%22%20stroke%3D%22none%22%3E%3Ctext%3E%3DSUM%28%20%29%3C/text%3E%3C/g%3E%20%3Cg%20transform%3D%22translate%28180%2020%29%22%3E%3Cpath%20d%3D%22M10%2018S0%2012%200%206a5%205%200%200%201%2010-2%205%205%200%200%201%2010%202c0%206-10%2012-10%2012z%22/%3E%3C/g%3E%20%3C/svg%3E")}
.tapnote{display:none;text-align:center;font-size:13px;color:var(--mute);padding:8px;background:var(--card);border-top:1px solid var(--line)}
#sPlay.story .work{display:none}
.rib{background:var(--card);border-bottom:1px solid var(--line);position:relative;z-index:6;user-select:none}
.rtabs{display:flex;align-items:stretch;gap:2px;padding:0 6px;background:var(--g);color:#fff;overflow-x:auto;scrollbar-width:none}.rtabs::-webkit-scrollbar{display:none}.rtabs .rundo{position:sticky;right:0;background:var(--g)}.rtabs button{flex:0 0 auto}
.rtabs .rfile{padding:7px 10px;font-size:13px;font-weight:700;opacity:.9}
.rtabs button{background:none;color:#fff;border:0;border-radius:0;min-height:34px;padding:0 12px;font-size:13px;font-weight:600;box-shadow:none}
.rtabs button.on{background:var(--card);color:var(--g);border-radius:6px 6px 0 0}
.rtabs button.pul{animation:rpul 1.2s infinite}
.rtabs .rundo{margin-left:auto;font-size:18px;padding:0 12px}
@keyframes rpul{50%{background:#ffffff55}}
.rbody{display:flex;gap:4px;padding:6px 8px;overflow-x:auto;background:var(--card)}
.rg{display:flex;flex-direction:column;align-items:center;gap:2px;padding:0 6px;border-right:1px solid var(--line)}
.rg:last-child{border-right:0}
.rg .rbs{display:flex;gap:2px}.rg,.rb{flex:0 0 auto}
.rg small{font-size:10px;color:var(--mute);white-space:nowrap}
.rb{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-width:58px;min-height:52px;padding:4px 6px;background:none;color:var(--ink);border:0;border-radius:6px;box-shadow:none;font-size:11px;font-weight:600;line-height:1.15;text-align:center}
.rb:hover{background:var(--hd)}
.rb svg{width:22px;height:22px;flex:none}
.rb.off{opacity:.45}
.rb.hl{background:var(--yel);box-shadow:inset 0 0 0 2px var(--g);animation:rpul2 1.2s infinite}
@keyframes rpul2{50%{box-shadow:inset 0 0 0 2px var(--g),0 0 0 3px #f59e0b66}}
@media(max-width:699px){.rbody{display:none;position:absolute;left:0;right:0;top:100%;box-shadow:0 8px 18px #0003;border-bottom:1px solid var(--line)}.rib.open .rbody{display:flex}.rtabs button.on{background:none;color:#fff}.rib.open .rtabs button.on{background:var(--card);color:var(--g)}}
.chips .optl b{color:var(--g)}
#sPlay.story .body{flex-direction:column}
#sPlay.story .chat{flex:1;height:auto;width:100%;max-width:720px;margin:0 auto;border:0;padding:16px 14px;gap:12px}
#sPlay.story .bub{font-size:17px;line-height:1.5}
#sPlay.story .tapnote{display:block}
#sPlay.story #pChat{display:none}
.next-chat{align-self:center;background:var(--g);color:#fff;font-weight:800;font-size:17px;min-height:52px;padding:0 22px;margin:10px 0;box-shadow:0 4px 0 var(--gd)}
#notif{position:fixed;top:58px;left:8px;right:8px;z-index:9;display:flex;flex-direction:column;gap:6px;max-width:480px;margin:0 auto;pointer-events:none}
.nt{pointer-events:auto;display:flex;gap:10px;align-items:flex-start;background:var(--card);color:var(--ink);border:1px solid var(--line);border-left:4px solid var(--g);border-radius:12px;padding:10px 8px 10px 12px;box-shadow:0 8px 24px #0003;cursor:pointer;animation:ntin .3s}
.nt-b{flex:1;font-size:14px;line-height:1.4}.nt-b b{display:block;font-size:13px}
.nt-x{background:transparent;color:var(--mute);min-height:32px;padding:0 8px;font-size:20px}
@keyframes ntin{from{transform:translateY(-16px);opacity:0}}
#tip{cursor:pointer;position:fixed;top:56px;right:10px;z-index:9;max-width:260px;background:#14201a;color:#fff;padding:12px 14px;border-radius:12px;font-size:14px;box-shadow:0 8px 24px #0004}
#tip::before{content:'';position:absolute;top:-7px;right:120px;border:7px solid transparent;border-top:0;border-bottom-color:#14201a}
@keyframes sh{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
@media(min-width:900px){.body{flex-direction:row}.chat{height:auto;width:380px;border-bottom:0;border-right:1px solid var(--line)}.grid td{min-width:130px;height:46px;font-size:16px}.chips button{min-height:40px}.oy{bottom:70px;right:18px;width:104px;height:104px}.oybub{bottom:78px!important;right:128px!important;font-size:14px;max-width:300px}}
@media(min-width:600px) and (max-width:899px){.chat{height:30dvh}.grid td{min-width:110px;height:46px}}
@media(min-width:900px){.home .sheet{display:flex;justify-content:center}.hg{max-width:760px}.hg td.mn button{min-height:58px}}
.kbd{display:none;font-size:12px;color:var(--mute);padding:4px 10px;background:var(--hd);border-top:1px solid var(--line)}
@media(pointer:fine) and (min-width:700px){.kbd{display:block}}
/* malam */
.night.night{color-scheme:dark;--bg:#07090a;--card:#0d1112;--ink:#d9e2de;--mute:#7c8a85;--line:#1f2a2a;--hd:#111819;--yel:#2a1010;--g:#8f1230}
.night .grid td.hd{background:#1a0d10}
.night .chat{background:#0a0d0e}
.night .sheet{animation:fl 7s infinite}
@keyframes fl{0%,92%,100%{opacity:1}93%{opacity:.35}95%{opacity:.9}96%{opacity:.2}}
.ghost-t{font-family:'Special Elite',monospace;color:var(--red)!important;font-size:17px}
</style>
<style>
.kam{max-width:720px;margin:0 auto;padding:20px 16px 48px}
.kam h1{font-size:32px;line-height:1.05;margin:8px 0 4px}
.kd{background:var(--card);border:1px solid var(--line);border-radius:12px;margin:10px 0;overflow:hidden}
.kd summary{padding:14px 16px;font-weight:700;cursor:pointer;display:flex;justify-content:space-between;gap:8px}
.kd summary em{font-style:normal;font-weight:600;font-size:12px;color:var(--mute);white-space:nowrap}
.kb{padding:0 16px 16px;font-size:15px}
.kb ol{padding-left:20px;margin:6px 0}
.mini{border-collapse:collapse;margin:10px 0;font-size:14px}
.mini th{background:var(--hd);color:var(--mute);font-size:11px;border:1px solid var(--line);padding:2px 8px}
.mini td{border:1px solid var(--line);padding:6px 10px;min-width:70px}
.fx2{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:6px}
.fx2 input{flex:1;min-width:180px;font:16px Inter;padding:9px 10px;border:1px solid var(--line);border-radius:6px;background:var(--bg);color:var(--ink)}
.res{font-weight:800;color:var(--g);white-space:nowrap}
.kb code{font-weight:700;color:var(--g)}
</style>
<section id="sKamus" class="kam hide">
  <div class="top"><button class="ghost" id="kBack">Kembali</button></div>
  <h1>Kamus Excel</h1>
  <div style="color:var(--mute)">Penjelasan singkat dengan contoh mudah. Ubah rumus contohnya dan lihat hasilnya langsung.</div>
  <div id="kList"></div>
</section>

<style>
.pen-s{min-height:100dvh;display:flex;flex-direction:column;background:var(--card)}
.pen-s .bar b{font-weight:800}
.pen-s .fx{background:var(--card)}
#penFx{flex:1;font-size:15px;padding:9px 10px;border:1px solid var(--line);border-radius:6px;background:var(--bg);min-height:42px;overflow-wrap:anywhere}
.pen td{max-width:none;white-space:normal;min-width:70px;vertical-align:top;padding:8px}
.pen td:nth-child(4){min-width:200px}
.pen tr[data-i]{cursor:pointer}
.pen-note{padding:8px 12px;font-size:13px;color:var(--mute)}
.kode{display:flex;flex-wrap:wrap;gap:8px;align-items:center;background:var(--yel);border:2px dashed #e0b400;border-radius:12px;padding:12px;margin:10px 0}
.kode span{width:100%;font-size:13px;color:var(--mute)}
.kode b{font:800 22px/1 Inter;letter-spacing:1px;flex:1;white-space:nowrap}
.steps{padding-left:20px;margin:6px 0;font-size:15px}
.btnlink{flex:1;display:inline-flex;align-items:center;justify-content:center;min-height:44px;border-radius:10px;font-weight:700;text-decoration:none}
.themes{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.th{display:flex;flex-direction:column;align-items:flex-start;gap:6px;padding:10px;min-height:84px;background:var(--hd);color:var(--ink);text-align:left;font-weight:700;box-shadow:inset 0 0 0 1px var(--line)}
.th.on{box-shadow:inset 0 0 0 3px var(--g)}
.th small{font-weight:600;color:var(--mute);font-size:12px}
.th i{width:100%;height:16px;border-radius:4px}
.th-std i{background:linear-gradient(90deg,#107c41 50%,#f3f6f4 50%)}
.th-malam i{background:linear-gradient(90deg,#5b21b6 50%,#0d0b14 50%)}
.th-sakura i{background:linear-gradient(90deg,#d4567f 50%,#ffe4ec 50%)}
.th-retro i{background:linear-gradient(90deg,#000080 33%,#c0c0c0 33% 66%,#008080 66%)}
.th-batik i{background:repeating-linear-gradient(45deg,#8b5a2b 0 6px,#f3e6cf 6px 12px)}
body[data-tema=sakura]{--g:light-dark(#d4567f,#e06a92);--gd:light-dark(#a83e60,#b84a70);--bg:light-dark(#fff5f8,#1a0f14);--card:light-dark(#fff,#24151c);--hd:light-dark(#ffe4ec,#311d27);--line:light-dark(#f5cdd9,#4a2c3a);--ink:light-dark(#40222d,#f8e4ec);--mute:light-dark(#8c6672,#c79aac);--yel:light-dark(#fff1d6,#3a2230)}
body[data-tema=sakura] .bub{border-radius:18px}
body[data-tema=retro]{--g:light-dark(#000080,#3b5bdb);--gd:light-dark(#000050,#000080);--bg:light-dark(#008080,#002b2b);--card:light-dark(#c0c0c0,#2b2b2b);--hd:light-dark(#d4d0c8,#3a3a3a);--line:light-dark(#808080,#5a5a5a);--ink:light-dark(#000,#f0f0f0);--mute:light-dark(#303030,#b8b8b8);--yel:light-dark(#ffffe1,#33331a);font-family:Tahoma,Verdana,sans-serif}
body[data-tema=retro] button,body[data-tema=retro] .bub,body[data-tema=retro] .nt,body[data-tema=retro] .dlg{border-radius:0!important;box-shadow:inset -2px -2px light-dark(#404040,#000),inset 2px 2px light-dark(#fff,#6a6a6a)!important}
body[data-tema=retro] .bar,body[data-tema=retro] .xl-top,body[data-tema=retro] .xl-rib{background:linear-gradient(90deg,#000080,#1084d0)}
body[data-tema=retro] .sheet,body[data-tema=retro] .grid td,body[data-tema=retro] #fIn,body[data-tema=retro] #hFx,body[data-tema=retro] #penFx{background-color:light-dark(#fff,#1e1e1e)}
body[data-tema=retro] .grid td.hd{background:light-dark(#d4d0c8,#3a3a3a)}
body[data-tema=batik] .grid td.hd,body[data-tema=batik] .hg .logo-c{background-image:radial-gradient(circle at 25% 25%,#d4a01733 3px,transparent 4px),radial-gradient(circle at 75% 75%,#8b5a2b33 3px,transparent 4px);background-size:16px 16px}
body[data-tema=malam] .chat{animation:dimm 9s infinite}
@keyframes dimm{0%,88%,100%{filter:none}90%{filter:brightness(.55)}93%{filter:brightness(.9)}95%{filter:brightness(.5)}}
body[data-tema=malam] #sPlay::after{content:'';position:fixed;top:25%;left:-40%;width:140px;height:260px;background:radial-gradient(ellipse at center,#000a,transparent 70%);animation:shade 16s linear infinite;pointer-events:none;z-index:4}
@keyframes shade{0%,70%{left:-40%}85%{left:110%}100%{left:110%}}
#petals{position:fixed;inset:0;pointer-events:none;z-index:4;overflow:hidden}
#petals i{position:absolute;top:-20px;width:12px;height:10px;background:#f9a8c9;border-radius:100% 0 100% 0;opacity:.85;animation:fallp linear infinite}
@keyframes fallp{to{transform:translate(-60px,110vh) rotate(540deg)}}
.oy{position:fixed;right:10px;bottom:92px;width:68px;height:68px;z-index:6;cursor:pointer;filter:drop-shadow(0 4px 6px #0003);transition:transform .2s}
.oy svg{width:100%;height:100%}
.oy .ec,.oy .es,.oy .paws,.oy .zz{display:none}
.oy .eo{animation:blink 4s infinite}@keyframes blink{0%,94%,100%{transform:scaleY(1)}96%{transform:scaleY(.1)}}
.oy .eo{transform-origin:40px 32px}
.oy.happy{animation:jump .5s 3}.oy.happy .eo{display:none}.oy.happy .ec{display:inline}
@keyframes jump{50%{transform:translateY(-14px)}}
.oy.sad .paws{display:inline}.oy.sad{animation:none}
.oy.sleep .eo{display:none}.oy.sleep .es,.oy.sleep .zz{display:inline}
.oy.scared{animation:shiver .15s infinite}.oy.scared .fur{display:inline}
@keyframes shiver{50%{transform:translateX(2px)}}
.oy .fur{display:none}
.oy .c-dasi,.oy .c-peci,.oy .c-jas,.oy .c-hantu,.oy .c-bos,.oy .c-kaca,.oy .c-barista{display:none}
.oy[data-k=barista] .c-barista,.oy[data-k=bos] .c-bos,.oy[data-k=dasi] .c-dasi,.oy[data-k=peci] .c-peci,.oy[data-k=jas] .c-jas,.oy[data-k=hantu] .c-hantu{display:inline}
#sPlay.story~.oy,.oy.hide,body:not(.inplay) .oy,body:not(.inplay) .oybub{display:none}
.oybub{position:fixed;right:84px;bottom:100px;z-index:7;max-width:min(240px,calc(100vw - 110px));background:color-mix(in srgb,var(--card) 92%,transparent);color:var(--ink);border:1.5px solid #ea580c;border-radius:12px 12px 2px 12px;padding:5px 9px;font-size:12.5px;line-height:1.3;box-shadow:0 4px 12px #0002;animation:oyb .2s ease-out;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;cursor:pointer}
@keyframes oyb{from{opacity:0;transform:translateY(6px) scale(.95)}}
.hoy{display:flex;align-items:center;gap:10px;width:100%;text-align:left}.hoy svg{width:54px;height:54px;flex:none}
.trail{position:fixed;width:8px;height:8px;margin:-4px 0 0 -4px;background:#f5c518;clip-path:polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%);pointer-events:none;z-index:30;animation:tr .6s forwards}
@keyframes tr{to{opacity:0;transform:translateY(12px) scale(.4)}}
.grid td.pop{animation:popc .3s}
@keyframes popc{50%{transform:scale(1.12);box-shadow:0 0 0 3px var(--g)}}
#rCardWrap{margin:16px 0}#rCardWrap img{width:100%;border-radius:12px;box-shadow:0 8px 24px #0002}
#rCardWrap p{font-size:13px;color:var(--mute);margin:6px 0 0}
body[data-tema=batik]{--g:light-dark(#8b5a2b,#c08a3e);--gd:light-dark(#6e4520,#8b5a2b);--bg:light-dark(#fbf5ea,#19120a);--card:light-dark(#fffdf8,#231a10);--hd:light-dark(#f3e6cf,#2f2316);--line:light-dark(#e2d0ae,#4a3a26);--ink:light-dark(#2e2216,#f3e6cf);--mute:light-dark(#7a6650,#bfa888);--yel:light-dark(#fff0c2,#3a2c12)}
body[data-tema=batik] .bar{background:repeating-linear-gradient(45deg,#8b5a2b 0 10px,#9a6634 10px 20px)}
body[data-tema=malam]{--g:#6d28d9;--gd:#4c1d95;--bg:light-dark(#f4f0fb,#0d0b14);--card:light-dark(#fff,#151221);--hd:light-dark(#ece5f8,#1d1830);--line:light-dark(#d9cdf0,#2c2545);--ink:light-dark(#241a3a,#e7e2f5);--mute:light-dark(#6f6390,#9b92b8);--yel:light-dark(#efe6ff,#2a2140)}
#mTabs .soon{opacity:.75;font-style:italic}
.kode.big b{font-size:24px;letter-spacing:1px}
.warnk{margin:6px 0;padding:8px 10px;border-radius:8px;background:#fde68a;color:#422006;font-size:14px}
.op .ophint{color:#fbbf24;font-size:15px;font-weight:700;margin:8px 0 0;min-height:22px;text-align:center}
.sheet2 td.tapme{outline:3px solid #fbbf24;animation:tapm 1s infinite;cursor:pointer}
@keyframes tapm{50%{outline-color:transparent}}
.ulst.big button{font-size:34px;min-height:46px;padding:0 4px}.ulasc{border:2px solid #f59e0b}
.supback{position:fixed;left:10px;right:10px;bottom:12px;z-index:40;max-width:520px;margin:0 auto;background:var(--card);color:var(--ink);border:2px solid var(--g);border-radius:14px;padding:12px;box-shadow:0 12px 30px #0004;display:flex;flex-direction:column;gap:4px;font-size:14px}
.fl{display:flex;flex-direction:column;gap:4px;font-size:14px;margin:6px 0}.fl input{font:inherit;padding:10px;border:1px solid var(--line);border-radius:10px;background:var(--card);color:var(--ink)}
details.rd{margin-top:8px}details.rd summary{cursor:pointer;color:var(--g);font-weight:600;font-size:14px}
body.perak .grid td.sel{outline:3px solid #b8c4cc;box-shadow:0 0 0 1px #fff,0 0 10px #c0ccd4}

.lgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px;max-height:58vh;overflow:auto;padding:2px}
.lc{display:flex;flex-direction:column;align-items:center;gap:2px;min-height:120px;padding:10px 6px;background:var(--hd);color:var(--ink);border-radius:12px;text-align:center;box-shadow:inset 0 0 0 1px var(--line)}
.lc:disabled{opacity:.45;filter:grayscale(1);cursor:default}.lc.on{box-shadow:inset 0 0 0 2px var(--g)}
.lc .lci{font-size:34px;line-height:1.2;width:64px;height:64px;object-fit:contain}.lc:disabled img.lci{opacity:.5}.lc b{font-size:13px}.lc small{font-size:11px;color:var(--mute);font-weight:400}
.pen tr.mine td{background:var(--yel);font-weight:700}
.ulas td{vertical-align:top}.ulas td:nth-child(3){min-width:118px;white-space:nowrap}.ulas .ulin td{background:var(--yel)}.ulas select{font:inherit;font-size:12px;margin-left:4px;border:1px solid var(--line);border-radius:6px;background:var(--card);color:var(--ink)}
.ulas textarea{width:100%;min-width:180px;font:inherit;font-size:14px;border:1px solid var(--line);border-radius:6px;padding:6px;background:var(--card);color:var(--ink)}
.ulas #ulKirim{min-height:34px;margin-top:4px}.ulst button{background:none;color:#cbd5e1;font-size:22px;min-height:34px;padding:0 2px;box-shadow:none}.ulst button.on{color:#f59e0b}
.ullap{background:none;color:var(--mute);min-height:28px;padding:0 6px;font-size:13px;box-shadow:none;margin-left:4px}.ptag{font-size:13px}
#admFrame{position:fixed;inset:0;z-index:60;background:var(--bg);display:flex;flex-direction:column}#admFrame iframe{flex:1;border:0;width:100%}
.admbar{display:flex;align-items:center;gap:12px;background:#0b5a2f;color:#fff;padding:6px 10px}.admbar button{background:#fff;color:#0b5a2f;min-height:36px}

.intro{position:fixed;inset:0;z-index:30;background:radial-gradient(circle at 50% 30%,#123524,#06110b 70%);color:#e9f5ee;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:24px;text-align:center;animation:inf .4s ease-out}
.intro.out{opacity:0;transition:opacity .3s}@keyframes inf{from{opacity:0}}
.in-body{max-width:440px;animation:inu .45s ease-out}@keyframes inu{from{opacity:0;transform:translateY(10px)}}
.intro h2{font-size:clamp(22px,6vw,30px);line-height:1.25;margin:16px 0 8px}.intro h2 em{font-style:normal;color:#5fd38d}.intro p{font-size:17px;line-height:1.5;color:#b9cfc2;margin:0}
.in-cell{display:inline-grid;grid-template-columns:auto auto auto;border:1px solid #2c5a41;font-size:14px;background:#0c1f15}.in-cell span{padding:8px 10px;border-right:1px solid #2c5a41}.in-cell .in-ya{color:#fca5a5;outline:2px solid #d81b45;animation:inb 1.2s infinite}@keyframes inb{50%{outline-color:transparent}}
.in-chips{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}.in-chips span{font-family:ui-monospace,monospace;background:#0c1f15;border:1px solid #2c5a41;border-radius:8px;padding:6px 10px;color:#5fd38d}
.in-dots{display:flex;gap:6px}.in-dots i{width:8px;height:8px;border-radius:50%;background:#2c5a41}.in-dots i.on{background:#5fd38d}
.in-next{background:#107c41;color:#fff;font-weight:800;font-size:17px;min-width:200px}.in-skip{position:absolute;top:12px;right:12px;background:#ffffff1a;color:#e9f5ee;min-height:38px}
#bStart.pulsehome,#chips .pulsehome{animation:phm 1s infinite}@keyframes phm{50%{box-shadow:0 0 0 6px #f59e0b88}}
.misi{display:flex;flex-direction:column;gap:8px}.mi{display:flex;gap:10px;align-items:center;background:var(--hd);border-radius:10px;padding:10px}.mi>div{flex:1}.mi b{font-size:14px}.mi small{font-size:12px;color:var(--mute)}.mi.kl{opacity:.6}.mi span{font-size:20px;color:var(--g);font-weight:800}
.bar2{height:7px;background:var(--line);border-radius:99px;overflow:hidden;margin:5px 0 2px}.bar2 i{display:block;height:100%;background:var(--g)}
.kopi{background:var(--yel);border-radius:10px;padding:8px 10px;margin:8px 0;font-size:14px}.kopi small{font-size:12px}
#bMisi.siap{animation:phm 1.2s infinite}
#sRap .card.gold{border:4px solid #d4a017;box-shadow:0 0 0 6px #d4a01733,0 10px 30px #0002}
</style>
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

<style>
.rap{max-width:560px;margin:0 auto;padding:28px 16px 48px;text-align:center}
.rap .card{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:22px 18px;box-shadow:0 10px 30px #0001}
.rap h1{font-size:clamp(32px,8vw,48px);line-height:1.05;margin:6px 0;color:var(--g)}
.rap .big{font-size:40px;color:light-dark(#9a6700,#f2c14e);letter-spacing:3px}
.rap table{width:100%;border-collapse:collapse;margin:16px 0;text-align:left}
.rap td{border-bottom:1px solid var(--line);padding:8px 4px}
.rap .btns a,.rap .btns button{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 16px;border-radius:10px;font-weight:700;text-decoration:none}
.bg{background:var(--g);color:#fff}
.sup{margin-top:18px;padding:16px;border-radius:12px;background:var(--hd)}
.sup p{margin:6px 0 10px;font-size:15px}
#rBadge{display:inline-block;background:#d4a017;color:#14201a;padding:4px 12px;border-radius:20px;font-size:13px}
.wa{background:#1fa855;color:#fff}
</style>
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
    <p style="margin:14px 0 0"><a class="credit" href="https://www.threads.com/@ahmddzul" target="_blank" rel="noopener"><svg role="img" aria-hidden="true" width="18" height="18" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M18.263 11.097c-.03-3.486-1.92-5.586-5.111-5.586-2.13 0-3.922.963-4.863 2.499l2.062 1.438c.535-.843 1.272-1.543 2.628-1.543 1.528 0 2.318.85 2.544 2.431a15 15 0 0 0-2.236-.173c-4.125 0-6.068 1.867-6.068 4.336s1.943 3.99 4.804 3.99c3.139 0 5.013-2.115 5.781-4.735.798.361 1.348 1.204 1.348 2.47 0 3.387-3.907 5.232-7.22 5.232-4.885 0-8.077-3.207-8.077-8.424 0-6.392 4.223-10.487 9.9-10.487 3.808 0 5.69 1.671 6.97 3.914l2.108-1.475C21.44 2.078 18.331 0 13.663 0 6.227 0 1.168 5.277 1.168 12.934c0 7 4.953 11.066 10.856 11.066 4.878 0 9.809-2.846 9.809-7.716 0-2.545-1.46-4.231-3.569-5.187m-6.33 4.855c-1.077 0-2.026-.512-2.026-1.453 0-1.483 1.822-1.934 3.606-1.934.678 0 1.34.045 1.927.173-.422 1.927-1.671 3.215-3.508 3.214Z"/></svg><span>Dibuat oleh @ahmddzul</span></a></p>
    <p class="note" style="color:var(--mute);font-size:13px;margin-top:8px" id="rNext"></p><p id="rKredit" style="font-size:13px;color:var(--mute);margin:6px 0 0"></p><button class="bg hide" id="rBab2">Lanjut ke Bab 2 ›</button>
  </div>
</section>

<style>
.ov{position:fixed;inset:0;background:#000a;display:flex;align-items:flex-end;justify-content:center;z-index:9;padding:12px}
.dlg{background:var(--card);color:var(--ink);width:min(460px,100%);border-radius:18px;padding:20px;max-height:85dvh;overflow:auto}
.dlg h3{margin:0 0 8px;font-size:20px}
.dlg .hint{background:var(--yel);padding:10px 12px;border-radius:10px;margin:8px 0;font-size:15px}
.dlg .hint code{font-weight:700;color:var(--g)}
.dlg .row{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}.dlg .row>button,.dlg .row>a{flex:1 1 auto;min-width:min(100%,92px);padding-left:12px;padding-right:12px;white-space:normal;line-height:1.25}.dlg .row.kos{display:grid;grid-template-columns:repeat(auto-fill,minmax(118px,1fr))}
.dlg .row button{flex:1}
.adbox{height:180px;border-radius:12px;background:repeating-linear-gradient(45deg,var(--hd),var(--hd) 12px,var(--card) 12px,var(--card) 24px);display:grid;place-items:center;text-align:center;color:var(--mute);font-size:14px;margin:10px 0}
.adbox b{display:block;font-size:42px;color:var(--ink)}
.toast{position:fixed;left:50%;bottom:calc(64px + env(safe-area-inset-bottom));transform:translateX(-50%);background:#14201aee;color:#fff;padding:10px 16px;border-radius:12px;font-size:14px;line-height:1.4;z-index:10;width:max-content;max-width:min(92vw,460px);box-shadow:0 6px 20px #0004;cursor:pointer}
@media(min-width:600px){.ov{align-items:center}}

.home.k1{flex-direction:row;background:var(--bg)}
.hrail{width:68px;flex:0 0 auto;background:var(--gd);display:flex;flex-direction:column;padding:8px 0 calc(8px + env(safe-area-inset-bottom));gap:2px;overflow-y:auto}
.hrail button{background:none;color:#e6f4ec;border-radius:0;display:flex;flex-direction:column;align-items:center;gap:2px;padding:9px 2px;min-height:58px;font-size:11px;font-weight:600;line-height:1.15;box-shadow:none}
.hrail button i{font-style:normal;font-size:20px;line-height:1}
.hrail button.on{background:var(--g);box-shadow:inset 3px 0 0 #fff;color:#fff}
.hrail .hakun{margin-top:auto}
.hlogo{display:flex;flex-direction:column;align-items:center;gap:4px;color:#fff;padding:4px 2px 10px;font-size:9.5px;text-align:center;line-height:1.15}
.hlogo b{font-weight:800}
.hx{width:34px;height:34px;border-radius:7px;background:#107c41;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-weight:900;flex:0 0 auto;box-shadow:inset 0 0 0 2px #ffffff33}
.hmain{flex:1;min-width:0;display:flex;flex-direction:column;height:100%}
.hhead{display:flex;align-items:center;gap:10px;padding:12px 14px 10px;background:var(--card);border-bottom:1px solid var(--line)}
.hhead>div{flex:1;min-width:0;display:flex;flex-direction:column}
.hhead b{font-size:17px;line-height:1.25;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.hhead small{color:var(--mute);font-size:12.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.hbody{flex:1;overflow-y:auto;padding:4px 14px calc(18px + env(safe-area-inset-bottom));display:flex;flex-direction:column}
.hb{display:flex;flex-direction:column;gap:8px;min-width:0}
.hsec{font-size:12px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:var(--mute);margin:12px 0 0}
.hhero{border:2px solid var(--g);border-radius:12px;padding:12px;background:light-dark(#f2faf5,#13281d);display:flex;flex-direction:column;gap:10px}
.hrow{display:flex;gap:10px;align-items:center;min-width:0}
.ht{flex:1;min-width:0;display:flex;flex-direction:column;text-align:left}
.ht b{font-size:14px;font-weight:700;overflow-wrap:anywhere}
.ht small{color:var(--mute);font-size:12.5px;line-height:1.35}
.hbar{height:6px;border-radius:6px;background:var(--line);overflow:hidden;margin-top:6px}.hbar i{display:block;height:100%;width:0;background:var(--g);transition:width .4s}
.hgo{width:100%;min-height:48px;border-radius:10px;font-size:16px;display:flex;align-items:center;justify-content:center;gap:6px}
.hlist{display:flex;flex-direction:column;background:var(--card);border:1px solid var(--line);border-radius:12px;overflow:hidden}
.hfile{display:flex;align-items:center;gap:10px;width:100%;background:none;color:var(--ink);border-radius:0;padding:9px 12px;min-height:56px;border-bottom:1px solid var(--line);box-shadow:none;font-weight:400}
.hlist>:last-child,.hlist>:last-child .hfile{border-bottom:0}
.hfile:hover,.htile:hover{background:var(--hd)}
.hi{width:34px;height:34px;border-radius:8px;background:var(--c,var(--hd));display:inline-flex;align-items:center;justify-content:center;font-size:17px;flex:0 0 auto}
.hsm .hfile{min-height:50px}.hsm .hi{width:30px;height:30px;font-size:15px}
.hfile .chev{color:var(--mute);font-size:18px}
.htiles{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.htile{display:flex;align-items:center;gap:8px;background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:12px;padding:10px;min-height:60px;text-align:left;box-shadow:none;font-weight:400;position:relative}
.htile>i{font-style:normal;font-size:20px;flex:0 0 auto}
.htile>span{display:flex;flex-direction:column;min-width:0}
.htile b{font-size:14px;font-weight:700}.htile small{color:var(--mute);font-size:12px;line-height:1.3}
.htile.siap::after{content:'';position:absolute;top:8px;right:8px;width:10px;height:10px;border-radius:50%;background:var(--red);box-shadow:0 0 0 2px var(--card)}
#sTitle .hoyt .hoy{display:flex;flex-direction:row;width:auto;text-align:left;align-items:center;gap:8px;min-width:0}#sTitle .hoyt .hoy svg{width:30px;height:30px;flex:0 0 auto}.hoyt .bt{display:flex;flex-direction:column;min-width:0}
.hnews{width:100%;display:flex;flex-direction:column;align-items:flex-start;gap:2px;background:var(--yel);color:var(--ink);border-radius:12px;padding:10px 32px 10px 12px;text-align:left;position:relative;box-shadow:inset 0 0 0 1px light-dark(#e8d27a,#6b5d22);margin-top:10px}
.hnews .chev{position:absolute;right:12px;top:50%;transform:translateY(-50%)}.hnews small{color:var(--mute)}
.htog{display:flex;gap:8px;padding:10px 12px}.htog button{flex:1;min-height:42px;background:var(--hd);color:var(--ink);box-shadow:inset 0 0 0 1px var(--line);font-weight:600}
.hfoot{display:flex;flex-direction:column;align-items:center;gap:6px;padding:16px 0 4px;color:var(--mute);font-size:12.5px;text-align:center}.hfoot a{color:inherit}
.hrail button:focus-visible,.hfile:focus-visible,.htile:focus-visible{outline:2px solid var(--g);outline-offset:-2px}
@media (min-width:760px){
 .hrail{width:220px;padding:14px 0}
 .hrail button{flex-direction:row;justify-content:flex-start;gap:12px;padding:11px 20px;min-height:46px;font-size:14px}
 .hrail button i{font-size:18px}
 .hlogo{flex-direction:row;font-size:13.5px;text-align:left;padding:4px 18px 16px;gap:10px}
 .hhead{padding:16px 28px 14px}.hhead b{font-size:20px}
 .hbody{padding:6px 28px 28px}
 .hbody>.hb{max-width:680px}
}
@media (min-width:1100px){
 .hbody{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);grid-template-areas:"lanjut hari" "akhir lain";gap:0 28px;align-content:start;align-items:start}
 .hbody>.hb{max-width:none}
 .hb-lanjut{grid-area:lanjut}.hb-akhir{grid-area:akhir}.hb-hari{grid-area:hari}.hb-lain{grid-area:lain}
}
.hb-hari{order:1}.hb-akhir{order:2}.hb-lain{order:3}
#sTitle .hgo{background:var(--g);color:#fff;box-shadow:0 4px 12px #107c4140}#sTitle .hgo:hover{filter:brightness(1.07)}
#sTitle .hrail button{border:0}
.kbt{border-collapse:collapse;width:100%;font-size:14px}.kbt td{padding:7px 8px;border-bottom:1px solid var(--line);vertical-align:top}.kbt td:first-child{white-space:nowrap}kbd{font:600 12.5px ui-monospace,monospace;background:var(--hd);border:1px solid var(--line);border-bottom-width:2px;border-radius:5px;padding:1px 6px}
.pconly{display:none}@media (pointer:fine){.pconly{display:block}.hfile.pconly{display:flex}}
#sheet>table{margin:0 14px 16px 0}
#sheet td.fhsrc{touch-action:none;overflow:visible;position:relative;z-index:4}
.fh{width:14px;height:14px;right:-7px;bottom:-7px}
.fh::before{inset:-16px}
@media (pointer:coarse){.fh{width:18px;height:18px;right:-9px;bottom:-9px;border-width:3px;box-shadow:0 0 0 2px var(--g)}}
#dragHint.kiri span{left:auto;right:34px}
</style>
<div id="ov" class="ov hide"><div class="dlg" id="dlg"></div></div>
<div id="toast" class="toast hide" role="status" aria-live="polite" title="Ketuk untuk menutup" onclick="this.classList.add('hide')"></div>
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

<script>
(function(){ // dibungkus fungsi (bukan blok biasa): Safari iOS 16 ke bawah gagal membaca const dari fungsi di dalam blok global
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const wait=ms=>new Promise(r=>setTimeout(r,ms));
// ---------- petunjuk susunan rumus (seperti tooltip Excel) ----------
// a: daftar bagian; [..] = boleh dikosongkan; '...' = boleh diulang. p: bagian mulai berulang berpasangan. d: penjelasan per bagian.
const SINTAKS={
 SUM:{a:['angka1','[angka2]','...'],d:['Rentang yang dijumlah, misalnya A2:A10.','Rentang atau angka tambahan (boleh dikosongkan).']},
 AVERAGE:{a:['angka1','[angka2]','...'],d:['Rentang yang dirata-rata.','Rentang tambahan (boleh dikosongkan).']},
 COUNT:{a:['nilai1','[nilai2]','...'],d:['Rentang yang dihitung sel angkanya.']},
 COUNTA:{a:['nilai1','[nilai2]','...'],d:['Rentang yang dihitung sel terisinya.']},
 COUNTBLANK:{a:['rentang'],d:['Rentang yang dihitung sel kosongnya.']},
 MAX:{a:['angka1','[angka2]','...'],d:['Rentang yang dicari nilai terbesarnya.']},
 MIN:{a:['angka1','[angka2]','...'],d:['Rentang yang dicari nilai terkecilnya.']},
 IF:{a:['uji_logika','nilai_jika_benar','[nilai_jika_salah]'],d:['Syarat yang dicek, misalnya B2>=70.','Hasil kalau syaratnya benar.','Hasil kalau syaratnya salah.']},
 IFS:{a:['uji1','nilai1','[uji2','nilai2]','...'],p:0,d:['Syarat pertama.','Hasil kalau syarat pertama benar.','Syarat berikutnya.','Hasil syarat berikutnya.']},
 IFERROR:{a:['nilai','nilai_jika_error'],d:['Rumus yang mungkin error.','Yang ditampilkan kalau rumusnya error.']},
 IFNA:{a:['nilai','nilai_jika_na'],d:['Rumus yang mungkin #N/A.','Yang ditampilkan kalau hasilnya #N/A.']},
 AND:{a:['logika1','[logika2]','...'],d:['Syarat pertama. Hasil TRUE kalau SEMUA syarat benar.','Syarat berikutnya.']},
 OR:{a:['logika1','[logika2]','...'],d:['Syarat pertama. Hasil TRUE kalau SALAH SATU syarat benar.','Syarat berikutnya.']},
 NOT:{a:['logika'],d:['Syarat yang dibalik hasilnya.']},
 SWITCH:{a:['ekspresi','nilai1','hasil1','[nilai2','hasil2]','...'],p:1,d:['Sel atau nilai yang dicocokkan.','Nilai pertama yang dicari.','Hasil kalau cocok dengan nilai pertama.','Nilai berikutnya.','Hasil berikutnya.']},
 COUNTIF:{a:['rentang','syarat'],d:['Rentang yang DICEK, misalnya B2:B9. Rentang dulu, baru syarat.','Syaratnya, misalnya "Elektronik" atau ">100".']},
 SUMIF:{a:['rentang_syarat','syarat','[rentang_jumlah]'],d:['Rentang yang DICEK syaratnya, misalnya B2:B9.','Syaratnya, misalnya "Elektronik".','Rentang yang DIJUMLAH, misalnya C2:C9.']},
 AVERAGEIF:{a:['rentang_syarat','syarat','[rentang_rata]'],d:['Rentang yang dicek syaratnya.','Syaratnya.','Rentang yang dirata-rata.']},
 COUNTIFS:{a:['rentang_syarat1','syarat1','[rentang_syarat2','syarat2]','...'],p:0,d:['Rentang yang dicek untuk syarat pertama.','Syarat pertama.','Rentang untuk syarat berikutnya.','Syarat berikutnya.']},
 SUMIFS:{a:['rentang_jumlah','rentang_syarat1','syarat1','[rentang_syarat2','syarat2]','...'],p:1,d:['Rentang yang DIJUMLAH. Di SUMIFS ini ditulis PALING DEPAN.','Rentang yang dicek untuk syarat pertama.','Syarat pertama.','Rentang untuk syarat berikutnya.','Syarat berikutnya.']},
 AVERAGEIFS:{a:['rentang_rata','rentang_syarat1','syarat1','[rentang_syarat2','syarat2]','...'],p:1,d:['Rentang yang dirata-rata, ditulis paling depan.','Rentang yang dicek untuk syarat pertama.','Syarat pertama.','Rentang syarat berikutnya.','Syarat berikutnya.']},
 MAXIFS:{a:['rentang_maks','rentang_syarat1','syarat1','[rentang_syarat2','syarat2]','...'],p:1,d:['Rentang yang dicari nilai terbesarnya.','Rentang yang dicek syaratnya.','Syaratnya.','Rentang syarat berikutnya.','Syarat berikutnya.']},
 MINIFS:{a:['rentang_min','rentang_syarat1','syarat1','[rentang_syarat2','syarat2]','...'],p:1,d:['Rentang yang dicari nilai terkecilnya.','Rentang yang dicek syaratnya.','Syaratnya.','Rentang syarat berikutnya.','Syarat berikutnya.']},
 VLOOKUP:{a:['nilai_dicari','tabel','no_kolom','[cocok_persis]'],d:['Yang dicari, misalnya A2.','Tabel tempat mencari. Kolom pertamanya harus berisi yang dicari.','Kolom ke berapa yang diambil (1 = kolom pertama tabel).','Tulis FALSE supaya harus sama persis.']},
 HLOOKUP:{a:['nilai_dicari','tabel','no_baris','[cocok_persis]'],d:['Yang dicari.','Tabel tempat mencari. Baris pertamanya berisi yang dicari.','Baris ke berapa yang diambil.','Tulis FALSE supaya harus sama persis.']},
 XLOOKUP:{a:['nilai_dicari','kolom_dicari','kolom_hasil','[jika_tidak_ada]'],d:['Yang dicari.','Kolom tempat mencari.','Kolom yang diambil hasilnya.','Yang ditampilkan kalau tidak ketemu.']},
 INDEX:{a:['tabel','no_baris','[no_kolom]'],d:['Tabel atau kolom sumber.','Baris ke berapa.','Kolom ke berapa.']},
 MATCH:{a:['nilai_dicari','rentang','[jenis]'],d:['Yang dicari.','Rentang satu kolom/baris tempat mencari.','Tulis 0 supaya harus sama persis.']},
 XMATCH:{a:['nilai_dicari','rentang','[jenis]'],d:['Yang dicari.','Rentang tempat mencari.','0 = sama persis.']},
 LEFT:{a:['teks','[jumlah_huruf]'],d:['Teks atau sel sumber.','Berapa huruf dari kiri.']},
 RIGHT:{a:['teks','[jumlah_huruf]'],d:['Teks atau sel sumber.','Berapa huruf dari kanan.']},
 MID:{a:['teks','mulai','jumlah_huruf'],d:['Teks atau sel sumber.','Mulai dari huruf ke berapa.','Berapa huruf yang diambil.']},
 LEN:{a:['teks'],d:['Teks yang dihitung jumlah hurufnya.']},
 TRIM:{a:['teks'],d:['Teks yang dibuang spasi berlebihnya.']},
 UPPER:{a:['teks'],d:['Teks yang dijadikan huruf besar.']},
 LOWER:{a:['teks'],d:['Teks yang dijadikan huruf kecil.']},
 PROPER:{a:['teks'],d:['Teks yang huruf depan tiap katanya dibesarkan.']},
 FIND:{a:['teks_dicari','di_dalam_teks','[mulai]'],d:['Teks yang dicari (huruf besar-kecil dibedakan).','Teks tempat mencari.','Mulai dari huruf ke berapa.']},
 SEARCH:{a:['teks_dicari','di_dalam_teks','[mulai]'],d:['Teks yang dicari.','Teks tempat mencari.','Mulai dari huruf ke berapa.']},
 SUBSTITUTE:{a:['teks','teks_lama','teks_baru','[ke_berapa]'],d:['Teks sumber.','Bagian yang diganti.','Penggantinya.','Ganti kemunculan ke berapa saja.']},
 TEXT:{a:['nilai','format'],d:['Angka atau tanggal.','Format tampilan, misalnya "dd/mm/yyyy".']},
 TEXTJOIN:{a:['pemisah','abaikan_kosong','teks1','[teks2]','...'],d:['Pemisah antar teks, misalnya ", ".','TRUE supaya sel kosong dilewati.','Rentang atau teks yang digabung.','Teks tambahan.']},
 CONCAT:{a:['teks1','[teks2]','...'],d:['Teks atau rentang yang digabung.']},
 VALUE:{a:['teks'],d:['Teks berisi angka yang diubah jadi angka.']},
 ROUND:{a:['angka','jumlah_desimal'],d:['Angka yang dibulatkan.','Berapa angka di belakang koma (0 = bulat).']},
 ROUNDUP:{a:['angka','jumlah_desimal'],d:['Angka yang dibulatkan ke atas.','Berapa angka di belakang koma.']},
 ROUNDDOWN:{a:['angka','jumlah_desimal'],d:['Angka yang dibulatkan ke bawah.','Berapa angka di belakang koma.']},
 INT:{a:['angka'],d:['Angka yang dibuang desimalnya.']},
 ABS:{a:['angka'],d:['Angka yang dibuang tanda minusnya.']},
 MOD:{a:['angka','pembagi'],d:['Angka yang dibagi.','Pembaginya. Hasilnya sisa bagi.']},
 LARGE:{a:['rentang','k'],d:['Rentang angka.','Terbesar ke berapa (1 = terbesar).']},
 SMALL:{a:['rentang','k'],d:['Rentang angka.','Terkecil ke berapa (1 = terkecil).']},
 RANK:{a:['angka','rentang','[urutan]'],d:['Angka yang dicari peringkatnya.','Rentang pembanding.','0 = terbesar peringkat 1.']},
 SUMPRODUCT:{a:['rentang1','[rentang2]','...'],d:['Rentang pertama.','Rentang yang dikalikan dengan rentang pertama, lalu semuanya dijumlah.']},
 TODAY:{a:[],d:[]},NOW:{a:[],d:[]},
 DATE:{a:['tahun','bulan','hari'],d:['Tahun, misalnya 2027.','Bulan 1–12.','Tanggal 1–31.']},
 YEAR:{a:['tanggal'],d:['Tanggal yang diambil tahunnya.']},MONTH:{a:['tanggal'],d:['Tanggal yang diambil bulannya.']},DAY:{a:['tanggal'],d:['Tanggal yang diambil harinya.']},
 EDATE:{a:['tanggal_awal','jumlah_bulan'],d:['Tanggal awal.','Tambah berapa bulan.']},
 EOMONTH:{a:['tanggal_awal','jumlah_bulan'],d:['Tanggal awal.','0 = akhir bulan itu, 1 = akhir bulan depan.']},
 WEEKDAY:{a:['tanggal','[jenis]'],d:['Tanggal.','Tulis 2 supaya Senin = 1.']},
 DATEDIF:{a:['tanggal_awal','tanggal_akhir','satuan'],d:['Tanggal yang lebih awal.','Tanggal yang lebih akhir.','"d" hari, "m" bulan, "y" tahun.']},
 NETWORKDAYS:{a:['tanggal_awal','tanggal_akhir','[libur]'],d:['Tanggal awal.','Tanggal akhir.','Rentang tanggal libur.']},
 WORKDAY:{a:['tanggal_awal','jumlah_hari','[libur]'],d:['Tanggal awal.','Tambah berapa hari kerja.','Rentang tanggal libur.']},
 ISNUMBER:{a:['nilai'],d:['Nilai yang dicek apakah angka.']},ISBLANK:{a:['nilai'],d:['Sel yang dicek apakah kosong.']},
 UNIQUE:{a:['rentang'],d:['Rentang yang diambil nilai uniknya.']},
 SORT:{a:['rentang','[no_kolom]','[urutan]'],d:['Rentang yang diurutkan.','Urutkan berdasarkan kolom ke berapa.','1 = kecil ke besar, -1 = besar ke kecil.']},
 FILTER:{a:['rentang','syarat','[jika_kosong]'],d:['Rentang yang disaring.','Syaratnya, misalnya B2:B9="Gudang".','Yang ditampilkan kalau tidak ada hasil.']},
 MEDIAN:{a:['angka1','[angka2]','...'],d:['Rentang yang dicari nilai tengahnya.']},
 MODE:{a:['angka1','[angka2]','...'],d:['Rentang yang dicari nilai paling sering muncul.']},
 'MODE.SNGL':{a:['angka1','[angka2]','...'],d:['Rentang yang dicari nilai paling sering muncul.']},
 SUBTOTAL:{a:['no_fungsi','rentang1','[rentang2]','...'],d:['Jenis hitungan: 9 = SUM, 1 = AVERAGE, 3 = COUNTA (tambah 100 untuk mengabaikan baris tersembunyi).','Rentang yang dihitung.','Rentang tambahan.']},
 REPT:{a:['teks','jumlah_ulang'],d:['Teks yang diulang, misalnya "■".','Berapa kali diulang.']},
 CHOOSE:{a:['no_pilihan','nilai1','[nilai2]','...'],d:['Pilihan ke berapa (1, 2, 3, …).','Hasil untuk pilihan 1.','Hasil untuk pilihan berikutnya.']},
 PMT:{a:['bunga','jumlah_periode','pinjaman','[nilai_akhir]','[jenis]'],d:['Bunga per periode. Bunga 12% setahun dicicil bulanan = 12%/12.','Berapa kali cicilan.','Pokok pinjaman.','Sisa di akhir (biasanya 0).','0 = bayar akhir periode.']},
 FV:{a:['bunga','jumlah_periode','setoran','[nilai_awal]','[jenis]'],d:['Bunga per periode.','Berapa periode.','Setoran per periode (ditulis minus).','Uang awal.','0 = akhir periode.']},
 PV:{a:['bunga','jumlah_periode','cicilan','[nilai_akhir]','[jenis]'],d:['Bunga per periode.','Berapa periode.','Cicilan per periode.','Sisa di akhir.','0 = akhir periode.']},
 NPV:{a:['bunga','arus_kas1','[arus_kas2]','...'],d:['Tingkat bunga diskonto per periode.','Arus kas periode 1, biasanya rentang.','Arus kas berikutnya.']},
 IRR:{a:['arus_kas','[tebakan]'],d:['Rentang arus kas, dimulai dari modal awal (minus).','Tebakan awal (boleh dikosongkan).']},
 STDEV:{a:['angka1','[angka2]','...'],d:['Rentang yang dihitung sebaran datanya.']},
 'STDEV.S':{a:['angka1','[angka2]','...'],d:['Rentang yang dihitung sebaran datanya.']},
 PERCENTILE:{a:['rentang','k'],d:['Rentang angka.','Persentil dalam desimal, misalnya 0,9 untuk 90%.']},
 'PERCENTILE.INC':{a:['rentang','k'],d:['Rentang angka.','Persentil dalam desimal, misalnya 0,9 untuk 90%.']},
 FORECAST:{a:['x','y_diketahui','x_diketahui'],d:['Nilai x yang mau diramal, misalnya bulan ke-13.','Rentang hasil yang sudah ada.','Rentang x yang sudah ada.']},
 'FORECAST.LINEAR':{a:['x','y_diketahui','x_diketahui'],d:['Nilai x yang mau diramal.','Rentang hasil yang sudah ada.','Rentang x yang sudah ada.']},
 INDIRECT:{a:['alamat_teks'],d:['Alamat sel dalam bentuk teks, misalnya "B"&A2.']},
 OFFSET:{a:['acuan','geser_baris','geser_kolom','[tinggi]','[lebar]'],d:['Sel titik awal.','Geser berapa baris (minus = ke atas).','Geser berapa kolom (minus = ke kiri).','Tinggi rentang hasil.','Lebar rentang hasil.']},
 SEQUENCE:{a:['jumlah_baris','[jumlah_kolom]','[mulai]','[langkah]'],d:['Berapa baris.','Berapa kolom.','Angka awal.','Naik berapa tiap langkah.']},
 SORTBY:{a:['rentang','urut_berdasarkan1','[urutan1]','...'],d:['Rentang yang diurutkan.','Kolom acuan pengurutan.','1 = kecil ke besar, -1 = besar ke kecil.']},
 TAKE:{a:['rentang','jumlah_baris','[jumlah_kolom]'],d:['Rentang sumber.','Ambil berapa baris (minus = dari bawah).','Ambil berapa kolom.']},
 DROP:{a:['rentang','jumlah_baris','[jumlah_kolom]'],d:['Rentang sumber.','Buang berapa baris.','Buang berapa kolom.']},
 TEXTSPLIT:{a:['teks','pemisah_kolom','[pemisah_baris]'],d:['Teks yang dipecah.','Pemisah ke samping, misalnya ",".','Pemisah ke bawah.']},
 TEXTBEFORE:{a:['teks','pemisah','[ke_berapa]'],d:['Teks sumber.','Ambil bagian sebelum pemisah ini, misalnya "@".','Pemisah ke berapa.']},
 TEXTAFTER:{a:['teks','pemisah','[ke_berapa]'],d:['Teks sumber.','Ambil bagian sesudah pemisah ini.','Pemisah ke berapa.']},
 VSTACK:{a:['rentang1','[rentang2]','...'],d:['Rentang pertama.','Rentang yang ditumpuk di bawahnya.']},
 HSTACK:{a:['rentang1','[rentang2]','...'],d:['Rentang pertama.','Rentang yang dijajarkan di sebelahnya.']},
 LET:{a:['nama1','nilai1','[nama2','nilai2]','hitungan'],d:['Nama sementara, misalnya total.','Nilai untuk nama itu.','Nama berikutnya.','Nilainya.','Rumus akhir yang memakai nama-nama tadi.']},
 LAMBDA:{a:['parameter1','[parameter2]','hitungan'],d:['Nama masukan, misalnya x.','Masukan berikutnya.','Rumus yang memakai masukan tadi.']},
 BYROW:{a:['rentang','LAMBDA(baris, hitungan)'],d:['Rentang yang diproses per baris.','Rumus untuk setiap baris.']},
 BYCOL:{a:['rentang','LAMBDA(kolom, hitungan)'],d:['Rentang yang diproses per kolom.','Rumus untuk setiap kolom.']},
 MAP:{a:['rentang','LAMBDA(nilai, hitungan)'],d:['Rentang yang diproses tiap selnya.','Rumus untuk setiap sel.']},
 GROUPBY:{a:['kolom_kelompok','kolom_nilai','fungsi'],d:['Kolom yang dikelompokkan, misalnya nama cabang.','Kolom angka yang diringkas.','Cara meringkas, misalnya SUM.']},
 XOR:{a:['logika1','[logika2]','...'],d:['Syarat. Hasil TRUE kalau jumlah syarat yang benar ganjil.']},
 CONCATENATE:{a:['teks1','[teks2]','...'],d:['Teks yang digabung.']},
 ISTEXT:{a:['nilai'],d:['Nilai yang dicek apakah teks.']},ISERROR:{a:['nilai'],d:['Nilai yang dicek apakah error.']},
 COUNTUNIQUE:{a:['rentang'],d:['Rentang yang dihitung nilai uniknya.']},
};
function fxPosisi(s){let st=[],str=false,br=0,m;for(let i=0;i<s.length;i++){const c=s[i];if(c==='"'){str=!str;continue}if(str)continue;
 if(c==='{'){br++;continue}if(c==='}'){br=Math.max(0,br-1);continue}
 if(c==='('){m=s.slice(0,i).match(/([A-Za-z][A-Za-z0-9.]*)$/);st.push({f:m?m[1].toUpperCase():'',k:0,br});continue}
 if(c===')'){st.pop();continue}
 if((c===','||c===';')&&st.length&&br===st[st.length-1].br)st[st.length-1].k++}
 for(let j=st.length-1;j>=0;j--)if(SINTAKS[st[j].f])return st[j];return null}
function fxTip(){const el=$('#fxTip');if(!el)return;const v=fIn.value||'';const pos=(document.activeElement===fIn?fIn.selectionStart:caret);
 const p=(won||!L||!v.startsWith('=')||!L.edit||!L.edit.includes(sel))?null:fxPosisi(v.slice(0,pos==null?v.length:pos));
 if(!p){el.classList.add('hide');return}const S2=SINTAKS[p.f],a=S2.a;let k=p.k;
 if(a[a.length-1]==='...'&&k>=a.length-1){const pr=S2.p;if(pr!=null){const awal=pr+2;k=awal+((k-awal)%2)}else k=a.length-2}
 else if(k>=a.length)k=a.length-1;
 el.innerHTML=`<code>${p.f}(${a.map((x,i)=>i===k?`<b>${esc(x)}</b>`:esc(x)).join(', ')})</code>${S2.d&&S2.d[Math.min(k,S2.d.length-1)]?`<small>${esc(S2.d[Math.min(k,S2.d.length-1)])}</small>`:''}`;el.classList.remove('hide')}

const KEY='lembur_bab1_v2';
let S={unlocked:1,coins:10,stars:{},choice:'',sound:true,tut:false};
try{const v=JSON.parse(localStorage.getItem(KEY));if(v)S=Object.assign(S,v)}catch(e){}
if(!S.bs){S.bs={1:{stars:S.stars||{},unlocked:S.unlocked||1}}}if(!S.bs[2])S.bs[2]={stars:{},unlocked:1};if(!S.bs[3])S.bs[3]={stars:{},unlocked:1};
const ST=b=>{const k=b||bab;return S.bs[k]||(S.bs[k]={stars:{},unlocked:1})};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}if(window.AES)AES.simpanCloudNanti(S)};

const P={darto:['Pak Darto','#b45309','D'],sari:['Mbak Sari','#0e7490','S'],r:['Rangga (IT)','#be185d','R'],oyen:['Oyen si kucing','#ea580c','O'],w:['Pak Wiryo (Gudang)','#7c3aed','W']};
const OOPS=['Hasilnya belum benar. Coba cek lagi.'];

const DAYS=['Senin','Selasa','Rabu','Kamis','Jumat','Sabtu','Minggu'],MONTHS=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
const STOK={A1:'Barang',B1:'Awal',C1:'Masuk',D1:'Keluar',E1:'Sisa',A2:'Kertas A4',B2:40,C2:10,D2:25,A3:'Tinta',B3:15,C3:5,D3:12,A4:'Lakban',B4:24,C4:0,D4:6,A5:'Kardus',B5:50,C5:20,D5:30};
const C=(o,w,r,rel)=>({choice:o,who:w,reply:r,rel});
const LV1=[
// ===== HARI 1 =====
{t:'Isi data stok',skill:'Isi sel',goal:'Hari pertama kerja. Buat kesan pertama yang baik di depan bos.',par:60,cols:'AB',rows:6,edit:['B4','B6'],kamus:['sel'],
 data:{A1:'Barang',B1:'Jumlah',A2:'Kertas A4',B2:40,A3:'Tinta printer',B3:15,A4:'Lakban',A5:'Pulpen',B5:120,A6:'Kardus'},
 ans:{B4:[24],B6:[50]},task:'Isi B4 dengan 24 (lakban) dan B6 dengan 50 (kardus).',chips:['1','2','3','4','5','6','7','8','9','0'],
 intro:[['sys','Senin, pukul 08.00. Hari pertamamu sebagai admin di PT Mencari Cinta Sejati.'],['sari','Selamat datang! Aku Sari, rekan satu mejamu. Iya, nama PT-nya memang begitu. Katanya pemiliknya sampai sekarang belum ketemu jodoh.'],['darto','Selamat pagi, {nama}. Saya Pak Darto, atasanmu. Saya tidak galak, saya cuma tegas. Sama seperti Excel.'],
  C(['Siap, Pak! Saya siap bekerja.','Pagi, Pak! Kopi untuk karyawan baru di mana ya?'],'darto',['Bagus. Semangat seperti itu yang saya suka.','Kopi ada di pantry. Bayar sendiri.'],[{darto:1},{sari:1}]),
  ['darto','Tugas pertama: data stok gudang ada yang kosong. Lakban jumlahnya 24, kardus 50. Tolong isi.'],['sari','Ketuk sel kuning lalu isi angkanya. Pindah ke sel lain otomatis tersimpan, sama seperti Excel beneran.']],
 hints:['Sel kuning adalah tempat jawaban. Ketuk sel B4 dulu.','Tekan 2 lalu 4, kemudian ketuk sel B6. Isi 50.','Jawabannya: B4 diisi <code>24</code>, B6 diisi <code>50</code>.'],
 win:[['darto','Bagus. Kamu lebih cepat dari admin sebelumnya.'],['sari','Admin sebelumnya resign karena ditanya "sudah belum?" 47 kali sehari sama Pak Darto.'],['darto','Saya dengar itu, Sari.']]},

{t:'Ulah Oyen',skill:'Ubah & hapus isi',goal:'Oyen merusak data. Bereskan sebelum Pak Darto marah.',par:60,cols:'AB',rows:6,edit:['B3','B5'],kamus:['edit'],
 data:{A1:'Barang',B1:'Jumlah',A2:'Kertas A4',B2:40,A3:'Tinta printer',B3:15555555,A4:'Lakban',B4:24,A5:'Stapler',B5:'meongmeong',A6:'Kardus',B6:50},
 ans:{B3:[15],B5:['']},task:'Ubah B3 menjadi 15, lalu kosongkan isi B5.',chips:['Hapus isi','1','2','3','4','5','6','7','8','9','0'],
 intro:[['sys','Oyen, kucing kantor, baru saja tidur di atas keyboard-mu.'],['oyen','Meong.'],['darto','Kenapa stok tinta jadi 15 JUTA?! Kita ini kantor, bukan pabrik tinta!'],
  C(['Akan saya rapikan, Pak.','Pak, kayaknya Oyen lebih jago Excel dari saya.'],'sari',['Sip. Oyen memang suka cari perhatian.','Hahaha. Jangan bilang begitu, nanti Oyen minta gaji.'],[{darto:1},{sari:1}]),
  ['sari','Stok tinta yang benar 15. Terus tulisan "meongmeong" di B5 hapus saja. Caranya: pilih sel, tekan "Hapus isi".']],
 hints:['Ketuk B3, tekan <code>Hapus isi</code>, lalu tekan 1 dan 5.','Ketuk B5, tekan <code>Hapus isi</code>, lalu tekan ✓.','Jawabannya: B3 = <code>15</code>, B5 kosong.'],
 win:[['darto','Bagus. Oyen, jatah ikan asinmu minggu ini dipotong.'],['oyen','Meong. (Oyen terlihat tersinggung.)'],['sari','Tenang, nanti aku kasih ikan asin diam-diam.']]},

{t:'Sisa stok',skill:'Rumus + dan −',goal:'Hitung sisa stok kertas di gudang.',par:60,cols:'ABCDE',rows:5,edit:['E2'],kamus:['rumus'],
 data:{...STOK},ans:{E2:[25,'-']},task:'Di E2, hitung sisa stok kertas: Awal + Masuk − Keluar.',chips:['=','+','-'],
 intro:[['darto','Hitung sisa stok kertas. Rumusnya: Sisa = Awal + Masuk − Keluar.'],
  C(['Baik, Pak. Tidak pakai kalkulator.','Pak, kalkulator HP saya sudah pensiun kok.'],'darto',['Bagus.','...Kerjakan saja.'],[{darto:1},{sari:1}]),
  ['sari','Rumus selalu diawali tanda =. Jadi di E2 tulis =B2+C2-D2. Ketuk sel-selnya saja, tidak perlu mengetik huruf.']],
 hints:['Rumus diawali <code>=</code>.','Tekan <code>=</code>, ketuk B2, tekan <code>+</code>, ketuk C2, tekan <code>-</code>, ketuk D2.','Jawabannya: <code>=B2+C2-D2</code>'],
 win:[['darto','Benar. Kertas keluar 25 rim seminggu? Kalian ini makan kertas?'],['sari','Itu buat cetak undangan nikahan anaknya Pak Direktur, Pak.'],['darto','Oh. Lanjutkan.']]},

{t:'Tarik ke bawah',skill:'Tarik-isi rumus',goal:'Masih ada 3 barang lagi. Jangan tulis rumus satu per satu!',par:60,cols:'ABCDE',rows:5,edit:[],startSel:'E2',drag:{src:'E2',to:5},kamus:['isi'],
 data:{...STOK,E2:'=B2+C2-D2'},ans:{E3:[8],E4:[18],E5:[40]},task:'Pilih E2, lalu tarik kotak kecil di pojok kanan bawahnya ke bawah sampai E5.',chips:[],
 intro:[['darto','Bagus, tapi masih ada tinta, lakban, dan kardus.'],['sari','Jangan tulis rumus tiga kali. Lihat kotak kecil di pojok kanan bawah sel E2? Itu namanya fill handle. Tarik ke bawah, rumusnya ikut tersalin.'],
  C(['Oke, aku coba tarik.','Tarik? Kayak tarik tambang 17-an?'],'sari',['Iya, pelan-pelan saja.','Mirip! Bedanya ini nggak bikin tangan lecet.'],[{},{sari:1}])],
 hints:['Ketuk sel E2 dulu.','Tekan dan tahan kotak kecil di pojok kanan bawah E2, lalu geser ke bawah sampai E5.','Di HP: tekan dan tahan kotaknya dulu sampai terasa "menempel", baru geser. Atau ketuk dua kali kotaknya untuk mengisi otomatis sampai baris terakhir.'],
 win:[['sari','Mantap! Excel otomatis mengganti B2 jadi B3, B4, B5 saat ditarik.'],['darto','Satu tarikan, tiga baris. Ini baru efisien.']]},

{t:'Total per barang',skill:'Rumus × + tarik',goal:'Pak Darto minta total harga tiap barang.',par:75,cols:'ABCD',rows:6,fmt:{B:'rp',D:'rp'},edit:['D2'],drag:{src:'D2',to:6},kamus:['rumus','isi'],
 data:{A1:'Barang',B1:'Harga',C1:'Jumlah',D1:'Total',A2:'Kertas A4',B2:50000,C2:4,A3:'Tinta printer',B3:90000,C3:2,A4:'Pulpen',B4:3000,C4:12,A5:'Map plastik',B5:5000,C5:10,A6:'Stapler',B6:35000,C6:1},
 ans:{D2:[200000,'*'],D3:[180000],D4:[36000],D5:[50000],D6:[35000]},task:'Tulis =B2*C2 di D2, lalu tarik ke bawah sampai D6.',chips:['=','*','+','-','/'],
 intro:[['darto','Hitung total harga tiap barang. Total = Harga × Jumlah.'],
  C(['Siap, Pak.','Total harga, total semangat, Pak!'],'darto',['Lanjutkan.','Semangatmu tidak dihitung di laporan.'],[{darto:1},{sari:1}]),
  ['sari','Tanda kali pakai bintang (*). Tulis di D2, simpan, lalu tarik kotak kecilnya ke bawah.']],
 hints:['Di D2: tekan <code>=</code>, ketuk B2, tekan <code>*</code>, ketuk C2, lalu ✓.','Setelah tersimpan, tarik kotak kecil di pojok D2 sampai D6.','Rumusnya: <code>=B2*C2</code>, lalu tarik ke bawah.'],
 win:[['darto','Pulpen 12 biji Rp36.000? Pulpen apa itu, pulpen emas?'],['sari','Pulpen yang tintanya bisa dihapus, Pak. Biar kalau salah tanda tangan bisa diulang.'],['darto','Hmm. Masuk akal.']]},

{t:'Daftar hadir rapat',skill:'Isi seri 1, 2, 3',goal:'Rapat bulanan butuh nomor urut peserta.',par:60,cols:'AB',rows:9,edit:[],startSel:'A2',drag:{src:'A2',to:9,num:true},kamus:['seri'],
 data:{A1:'No',B1:'Peserta',A2:1,B2:'Pak Darto',B3:'Sari',B4:'Andi',B5:'Citra',B6:'Dedi',B7:'Eka',B8:'Rangga',B9:'Oyen'},
 ans:{A3:[2],A4:[3],A5:[4],A6:[5],A7:[6],A8:[7],A9:[8]},task:'Tarik A2 ke bawah sampai A9, lalu pilih "Isi seri" supaya nomornya urut 1 sampai 8.',chips:[],
 intro:[['darto','Nanti siang rapat bulanan. Beri nomor urut di daftar hadir.'],
  C(['Siap, Pak.','Rapatnya ada snack, Pak?'],'darto',['Bagus.','Ada. Kerupuk. Satu orang satu.'],[{darto:1},{sari:1}]),
  ['sari','Tarik angka 1 ke bawah. Excel awalnya menyalin angka yang sama. Setelah itu pilih "Isi seri" supaya jadi 1, 2, 3, dan seterusnya.'],['sari','Iya, Oyen ikut rapat. Dia peserta tetap.']],
 hints:['Ketuk A2, lalu tarik kotak kecil di pojoknya sampai A9.','Setelah ditarik muncul pilihan <code>Salin sel</code> dan <code>Isi seri</code>.','Pilih <code>Isi seri</code>.'],
 win:[['darto','Rapi. Oyen nomor 8, posisi strategis dekat kerupuk.'],['oyen','Meong.']]},

{t:'Jadwal piket',skill:'Isi seri hari',goal:'Buat jadwal piket bersih-bersih kantor.',par:50,cols:'AB',rows:6,edit:[],startSel:'A2',drag:{src:'A2',to:6},kamus:['seri'],
 data:{A1:'Hari',B1:'Petugas piket',A2:'Senin',B2:'Andi',B3:'Citra',B4:'Sari',B5:'Kamu',B6:'Pak Darto'},
 ans:{A3:['Selasa'],A4:['Rabu'],A5:['Kamis'],A6:['Jumat']},task:'Tarik "Senin" di A2 ke bawah sampai A6. Excel akan mengisi nama hari otomatis.',chips:[],
 intro:[['sari','Kita bikin jadwal piket. Tulis "Senin", tarik ke bawah, Excel isi sendiri Selasa, Rabu, dan seterusnya.'],['sari','Pak Darto pasti dapat hari Jumat. Terus "lupa".'],
  C(['Hush, nanti beliau dengar.','Pak Darto kutaruh hari Senin aja biar nggak bisa kabur.'],'sari',['Hehe, iya iya.','Berani juga kamu. Aku suka.'],[{darto:1},{sari:1}])],
 hints:['Ketuk A2 yang berisi Senin.','Tarik kotak kecil di pojoknya sampai A6.','Excel mengenali nama hari, jadi otomatis berurutan.'],
 win:[['darto','Saya hari Jumat? Hmm. Jumat saya biasanya ada... rapat penting.'],['sari','Tuh kan.']]},

{t:'Total belanja',skill:'SUM',goal:'Laporan harus sampai ke direktur sebelum makan siang.',par:60,cols:'AB',rows:7,fmt:{B:'rp'},edit:['B7'],kamus:['sum'],
 data:{A1:'Barang',B1:'Total',A2:'Kertas A4',B2:200000,A3:'Tinta printer',B3:180000,A4:'Pulpen',B4:36000,A5:'Map plastik',B5:50000,A6:'Stapler',B6:35000,A7:'TOTAL'},
 ans:{B7:[501000,'SUM']},task:'Isi B7 dengan total semua belanja. Pakai SUM.',chips:['=','SUM(',':',')'],
 intro:[['darto','Saya perlu total semua belanja bulan ini untuk laporan ke direktur.'],
  C(['Siap, Pak.','Kalau cepat, boleh makan siang lebih awal, Pak?'],'darto',['Bagus.','Boleh. Lima menit lebih awal.'],[{darto:1},{sari:1}]),
  ['sari','Pakai SUM. B2:B6 artinya semua sel dari B2 sampai B6. Ketuk B2, tekan tanda : (titik dua), lalu ketuk B6. Di PC, bisa juga klik B2 lalu seret sampai B6.']],
 hints:['<code>SUM(</code> menjumlahkan semua angka di dalam kurung.','Tekan <code>=</code>, <code>SUM(</code>, ketuk B2, tekan <code>:</code>, ketuk B6, lalu <code>)</code>.','Jawabannya: <code>=SUM(B2:B6)</code>'],
 win:[['darto','Rp501.000. Sebagai hadiah, saya traktir... ucapan terima kasih.'],['sari','Itu artinya kita nggak ditraktir.']]},

{t:'Nilai tim gudang',skill:'AVERAGE',goal:'Ada yang aneh dengan nilai tim gudang.',par:60,cols:'AB',rows:7,edit:['B7'],kamus:['average'],
 data:{A1:'Nama',B1:'Nilai',A2:'Andi',B2:80,A3:'Bayu',B3:0,A4:'Citra',B4:90,A5:'Dedi',B5:75,A6:'Eka',B6:85,A7:'Rata-rata'},
 ans:{B7:[66,'AVERAGE']},task:'Isi B7 dengan rata-rata nilai tim gudang. Pakai AVERAGE.',chips:['=','AVERAGE(',':',')'],
 intro:[['sys','Senin sore.'],['darto','Hitung rata-rata nilai kinerja tim gudang bulan ini.'],['sari','AVERAGE untuk rata-rata. Caranya sama seperti SUM.']],
 hints:['<code>AVERAGE(</code> menghitung rata-rata.','Rentangnya B2 sampai B6.','Jawabannya: <code>=AVERAGE(B2:B6)</code>'],
 win:[['darto','Rata-ratanya turun gara-gara nilai 0. Itu Bayu lagi. Sudah tiga kali saya minta HRD menghapus namanya, tetap muncul.'],['sari','{nama}, Bayu itu staf gudang yang juga pegang administrasi stok. Dia meninggal karena kecelakaan di gudang 3 bulan lalu.'],['sari','Meja yang kamu pakai sekarang dulu mejanya. Dan sejak kecelakaan itu, namanya terus muncul lagi di file kantor, padahal sudah dihapus.'],['r','Halo, aku Rangga dari tim IT. Aku yang biasa disuruh menghapus nama Bayu dari sistem. Kalau kamu menemukan data aneh, kabari aku ya.'],
  C(['Siap, nanti aku kabari.','Kamu tahu sesuatu soal Bayu?'],'r',['Makasih, {nama}. Senang bisa kenalan.','Bayu sahabatku. Nanti aku ceritakan langsung, jangan lewat chat kantor.'],[{rangga:1},{rangga:1}]),
  ['sari','{mas:Wah. Rangga itu jarang menyapa orang. Selamat, kamu teman pertamanya selain printer.|mbak:Cieee. Rangga itu jarang menyapa orang. Biasanya dia cuma ngobrol sama printer.}']]},

{t:'BOSS: Audit mendadak',skill:'Ujian 1: rumus, tarik, SUM',boss:true,goal:'Auditor datang besok pagi. Laporan belanja tambahan minggu ini harus beres dalam 150 detik!',par:0,time:150,ask:true,cols:'ABCDE',rows:7,fmt:{B:'rp',D:'rp'},kamus:['rumus','isi','sum'],
 data:{A1:'Barang',B1:'Harga',C1:'Jumlah',D1:'Total',E1:'Dibeli oleh',A2:'Kopi Sevel',B2:1500,C2:40,E2:'Pak Darto',A3:'Gula 1 kg',B3:18000,C3:2,E3:'Sari',A4:'Lilin aromaterapi',B4:45000,C4:3,E4:'Bayu',A5:'Tisu',B5:12000,C5:5,E5:'Andi',A6:'Detergent Green Wash HNI',B6:15000,C6:2,E6:'Sari',A7:'TOTAL'},
 phases:[
  {task:'Tahap 1/2: di D2 kalikan kolom B dan C, lalu tarik sampai D6.',edit:['D2'],drag:{src:'D2',to:6},chips:['=','*'],ans:{D2:[60000,'*'],D3:[36000],D4:[135000],D5:[60000],D6:[30000]},done:['darto','Bagus, total per barang beres. Sekarang total semuanya!']},
  {task:'Tahap 2/2: isi D7 dengan total semua belanja (SUM).',edit:['D7'],chips:['=','SUM(',':',')'],ans:{D7:[321000,'SUM']}}],
 intro:[['sys','Selasa, pukul 16.00. Hari kedua.'],['darto','GAWAT. Auditor datang besok pagi. Laporan belanja tambahan minggu ini harus beres sekarang!'],
  C(['Tenang, Pak. Saya bereskan.','Pak, kalau ada audit, saya boleh pura-pura sakit perut?'],'darto',['Saya pegang kata-katamu.','TIDAK.'],[{darto:1},{sari:1}]),
  ['sari','Ini ujian pertamamu: rumus, tarik ke bawah, lalu SUM. Waktunya terbatas. Semangat!']],
 hints:['Tahap 1: <code>=B2*C2</code> di D2, lalu tarik sampai D6.','Tahap 2: <code>=SUM(D2:D6)</code> di D7.','Tips: ketuk dua kali kotak kecil di pojok sel untuk mengisi otomatis sampai baris terakhir.'],
 win:[['darto','Rp321.000, beres sebelum auditor datang. Tunggu... lilin aromaterapi, dibeli oleh BAYU? Itu tidak mungkin.'],['sari','Akun belanja kantor milik Bayu belum dinonaktifkan, Pak?'],['r','Sudah kunonaktifkan sejak 3 bulan lalu. Tapi log sistem mencatat akun itu masuk kemarin malam, pukul 23.13.'],['r','Pukul 23.13... itu jam yang sama dengan kecelakaannya.'],['darto','Rangga, cek lagi besok. Ngomong-ngomong, mesin kopi kantor rusak. Kalau ada yang mau traktir developer game ini... eh, maksud saya kantor ini, tombolnya di bawah.']]},

// ===== HARI 3 (Rabu) =====
{t:'Jam lembur terbalik',skill:'Detektif: MAX · MIN',goal:'Laporan jam lembur dari admin lama hasilnya terbalik. Perbaiki!',par:75,cols:'AB',rows:9,edit:['B8','B9'],kamus:['maxmin'],cameo:['A2','A4'],
 data:{A1:'Nama',B1:'Jam lembur',A2:'Andi',B2:10,A3:'Citra',B3:12,A4:'Dedi',B4:8,A5:'Eka',B5:14,A6:'Sari',B6:6,A8:'Tertinggi',B8:'=MIN(B2:B6)',A9:'Terendah',B9:'=MAX(B2:B6)'},
 ans:{B8:[14,'MAX'],B9:[6,'MIN']},task:'B8 (tertinggi) dan B9 (terendah) hasilnya terbalik. Perbaiki kedua rumusnya.',chips:['=','MAX(','MIN(',':',')','Hapus isi'],
 intro:[['sys','Rabu, pukul 09.00. Hari ketiga.'],['darto','HRD protes. Di laporan jam lembur, yang "tertinggi" 6 jam dan yang "terendah" 14 jam. Itu kebalik!'],['sari','Laporan itu template buatan admin lama. MAX mencari angka paling besar, MIN paling kecil. Sepertinya rumusnya tertukar.'],
  C(['Siap, aku periksa rumusnya.','Admin lama resign karena ini ya, Mbak?'],'sari',['Makasih, detektif.','Salah satu alasannya. Alasan lainnya Pak Darto.'],[{sari:1},{sari:1}]),
  ['sari','Ketuk B8 dan B9, lihat rumusnya di kotak fx.']],
 hints:['Ketuk B8: rumusnya pakai MIN, padahal tertinggi harusnya MAX.','Ganti B8 jadi <code>=MAX(B2:B6)</code> dan B9 jadi <code>=MIN(B2:B6)</code>.','Tekan <code>Hapus isi</code> dulu, lalu tulis rumus yang benar.'],
 win:[['darto','Tertinggi 14 jam, terendah 6 jam. Begini baru benar. Eka 14 jam? Eka, pulanglah. Kantor ini bukan rumahmu.'],['sari','Kata Eka, di kosnya nggak ada Wi-Fi, Pak.']]},

{t:'Misi rahasia',grup:'Kado Pak Darto 🤫',skill:'COUNT',goal:'Misi rahasia: patungan kado ulang tahun Pak Darto.',par:60,cols:'AB',rows:10,fmt:{B:'rp'},edit:['B10'],kamus:['count'],boss2:'sari',
 data:{A1:'Nama',B1:'Iuran',A2:'Andi',B2:20000,A3:'Citra',A4:'Dedi',B4:20000,A5:'Eka',B5:20000,A6:'Sari',A7:'Rangga',B7:20000,A8:'Bayu',B8:20000,A10:'Sudah bayar'},
 ans:{B10:[5,'COUNT']},task:'Hitung berapa orang yang sudah bayar iuran. Pakai COUNT di B10.',chips:['=','COUNT(',':',')'],
 intro:[['sari','Psst. Ini grup rahasia, Pak Darto nggak ada di sini. Besok Pak Darto ulang tahun! Kita patungan Rp20.000 per orang, transfer ke rekeningku.'],
  C(['Aku ikut patungan!','Aku patungan doa saja ya, belum gajian.'],'sari',['Asyik, makasih!','Sama! Kita tim belum gajian.'],[{sari:1},{sari:1}]),
  ['sari','Aku sudah catat semua transfer yang masuk. Tolong hitung berapa orang yang sudah bayar. COUNT menghitung sel berisi angka, sel kosong tidak dihitung.']],
 hints:['<code>COUNT(</code> menghitung sel berisi angka.','Rentangnya B2 sampai B8.','Jawabannya: <code>=COUNT(B2:B8)</code>'],
 win:[['sari','Lima orang sudah bayar. Makasih!'],['sari','Tunggu... baris Bayu itu aku catat dari mutasi rekeningku. Ada transfer Rp20.000 masuk tadi malam pukul 23.13, nama pengirimnya BAYU PRATAMA.'],['r','Rekening orang yang sudah meninggal biasanya dibekukan bank. Ini tidak masuk akal.'],['sari','Uangnya nanti aku kembalikan ke keluarganya. Aku merinding.']]},

{t:'Rekap iuran',grup:'Kado Pak Darto 🤫',skill:'Detektif: perbaiki SUM',goal:'Total iuran Sari salah. Temukan kesalahan rumusnya.',par:60,cols:'AB',rows:10,fmt:{B:'rp'},edit:['B10'],kamus:['sum'],boss2:'sari',
 data:{A1:'Nama',B1:'Iuran',A2:'Andi',B2:20000,A3:'Citra',A4:'Dedi',B4:20000,A5:'Eka',B5:20000,A6:'Sari',A7:'Rangga',B7:20000,A8:'Bayu',B8:20000,A10:'Total iuran',B10:'=SUM(B2:B6)'},
 ans:{B10:[100000,'SUM']},task:'Total di B10 seharusnya Rp100.000 (5 × Rp20.000). Perbaiki rumusnya.',chips:['=','SUM(',':',')','Hapus isi'],
 intro:[['sari','Lima orang bayar Rp20.000, harusnya totalnya Rp100.000. Kok di B10 cuma Rp60.000?'],['sari','Coba ketuk B10 dan lihat rumusnya di kotak fx. Pasti ada yang kurang.'],
  C(['Siap, aku periksa.','Jangan-jangan Oyen lagi pelakunya.'],'sari',['Makasih, detektif.','Oyen sedang tidur. Alibinya kuat.'],[{sari:1},{sari:1}])],
 hints:['Ketuk B10, lihat rumusnya: <code>=SUM(B2:B6)</code>.','Data iuran sampai baris 8, tapi rentangnya berhenti di B6.','Jawabannya: <code>=SUM(B2:B8)</code>'],
 win:[['sari','Rp100.000, pas! Ternyata rentangnya kurang dua baris.'],['sari','Kesalahan kecil begini sering banget terjadi di kantor. Untung kamu teliti.']]},

{t:'Daftar tamu pesta',grup:'Kado Pak Darto 🤫',skill:'COUNTA',goal:'Berapa orang yang sudah konfirmasi datang ke pesta kejutan?',par:60,cols:'AB',rows:11,edit:['B11'],kamus:['counta'],cameo:['A2','A4'],boss2:'sari',
 data:{A1:'Nama',B1:'Konfirmasi',A2:'Andi',B2:'Hadir',A3:'Citra',A4:'Dedi',B4:'Hadir',A5:'Eka',B5:'Tidak',A6:'Sari',B6:'Hadir',A7:'Rangga',B7:'Hadir',A8:'Oyen',B8:'Meong',A9:'Bayu',B9:'Hadir',A11:'Sudah konfirmasi'},
 ans:{B11:[7,'COUNTA']},task:'Hitung berapa sel yang sudah terisi di B2:B9 (apa pun isinya). Pakai COUNTA di B11.',chips:['=','COUNTA(','COUNT(',':',')'],
 intro:[['sari','Pesta kejutannya besok sore, setelah jam kantor. Aku perlu tahu berapa yang sudah konfirmasi di formulir.'],['sari','COUNT cuma menghitung angka. Isinya teks, jadi pakai COUNTA: menghitung semua sel yang tidak kosong.'],['r','Kamu datang ke pestanya besok?'],
  C(['Datang dong.','{mas:Datang, asal kamu nemenin aku di pojok gorengan.|mbak:Datang, kalau kamu juga datang.}'],'r',['Oke, sampai ketemu di sana.','{mas:Deal. Pojok gorengan itu wilayahku.|mbak:...Oke. Aku pasti datang.}'],[{rangga:1},{rangga:2}])],
 hints:['<code>COUNTA(</code> menghitung sel yang tidak kosong, termasuk teks.','Rentangnya B2 sampai B9.','Jawabannya: <code>=COUNTA(B2:B9)</code>'],
 win:[['sari','Tujuh konfirmasi. Termasuk Oyen yang jawab "Meong". Itu pasti ulah Dedi.'],['sari','Tapi... siapa yang mengisi "Hadir" atas nama Bayu? Formulirnya hanya bisa diisi dari komputer kantor.'],['r','Aku cek riwayatnya. Baris itu diisi dari komputer lama Bayu. Komputer itu sudah dimatikan dan dicabut kabelnya 3 bulan lalu.']]},

{t:'Kartu nama',skill:'Sort teks A–Z',goal:'Urutkan daftar nama untuk kartu nama pesta.',par:50,cols:'AB',rows:8,edit:[],sort:true,sortCol:'A',kamus:['sort'],cameo:['A3','A8'],
 data:{A1:'Nama',B1:'Divisi',A2:'Rangga',B2:'IT',A3:'Citra',B3:'Keuangan',A4:'Sari',B4:'Admin',A5:'Andi',B5:'Gudang',A6:'Oyen',B6:'Maskot',A7:'Eka',B7:'Admin',A8:'Dedi',B8:'Gudang'},
 sortMsg:'Belum urut abjad A–Z. Pilih kolom Nama (A), lalu buka Data › Urutkan A→Z.',task:'Urutkan daftar berdasarkan Nama (kolom A) dari A ke Z.',
 intro:[['r','Aku kebagian cetak kartu nama untuk pesta. Bisa bantu urutkan namanya? Urut abjad A sampai Z.'],
  C(['Siap, aku urutkan.','Namamu kutaruh paling atas ya, Rangga.'],'r',['Makasih.','Kalau urut abjad, aku memang lumayan atas kok. Hehe.'],[{},{rangga:1}]),
  ['sari','Untuk teks, "kecil ke besar" artinya A ke Z.']],
 hints:['Ketuk sel mana saja di kolom A (Nama).','Buka menu <code>Data › Urutkan A→Z</code>.','Untuk teks, kecil→besar artinya A ke Z.'],
 win:[['r','Rapi. Makasih, {nama}.'],['sari','{mas:Rangga bilang makasih sambil senyum. Langka. Biasanya dia cuma senyum ke server.|mbak:Rangga bilang makasih sambil senyum. Aku lihat lho.}']]},

{t:'Traktiran bos',skill:'Latihan: sort angka',goal:'Pak Darto mau traktir makan siang. Cari menu termurah.',par:50,cols:'AB',rows:7,edit:[],sort:true,sortCol:'B',fmt:{B:'rp'},kamus:['sort'],
 data:{A1:'Menu',B1:'Harga',A2:'Nasi Padang',B2:25000,A3:'Mie Ayam',B3:15000,A4:'Gado-gado',B4:18000,A5:'Nasi Goreng',B5:20000,A6:'Pecel Lele',B6:17000,A7:'Bakso',B7:16000},
 sortMsg:'Itu belum urut dari harga termurah. Pastikan kolom Harga (B) yang dipilih.',task:'Urutkan menu dari harga termurah: pilih kolom Harga (B), lalu buka Data › Urutkan A→Z.',
 intro:[['darto','Karena laporan audit beres, siang ini saya traktir makan siang tim. Urutkan menu dari yang paling murah.'],
  C(['Mie ayam juga enak kok, Pak.','Pak, nasi padang itu investasi, bukan pengeluaran.'],'darto',['Nah, pintar.','Investasi untuk perutmu saja.'],[{darto:1},{sari:1}])],
 hints:['Ketuk sel mana saja di kolom B (Harga).','Buka menu <code>Data › Urutkan A→Z</code>.','Yang paling atas nanti yang paling murah.'],
 win:[['darto','Mie Ayam Rp15.000. Semua makan mie ayam.'],['sari','Aku pengin nasi padang, Pak...'],['darto','Nasi padang khusus karyawan teladan. Kamu belum.']]},

{t:'Loker gudang',skill:'Filter',goal:'Rangga curiga ada yang aneh di data loker lantai 1.',par:60,cols:'ABCD',rows:8,edit:[],filter:{col:'C',val:'Gudang'},kamus:['filter'],
 data:{A1:'Loker',B1:'Nama',C1:'Divisi',D1:'Status',A2:7,B2:'Andi',C2:'Gudang',D2:'Aktif',A3:11,B3:'Citra',C3:'Keuangan',D3:'Aktif',A4:3,B4:'Dedi',C4:'Gudang',D4:'Aktif',A5:5,B5:'Eka',C5:'Admin',D5:'Aktif',A6:13,B6:'Bayu',C6:'Gudang',D6:'Dibuka tadi malam',A7:9,B7:'Sari',C7:'Admin',D7:'Aktif',A8:2,B8:'Rangga',C8:'IT',D8:'Aktif'},
 task:'Tampilkan hanya karyawan Gudang: pilih kolom Divisi (C), buka Data › Filter, pilih "Gudang".',
 intro:[['r','Satpam mengirim data loker lantai 1 yang dicatat sistem kunci elektronik. Bisa tampilkan cuma loker anak Gudang?'],['sari','Pakai Filter. Pilih kolomnya, tekan Filter, lalu pilih isi yang mau ditampilkan. Baris lain disembunyikan sementara, tidak dihapus.'],
  C(['Ayo kita cari bareng.','Kalau ada hantunya, kamu di depan ya.'],'r',['Oke, kita mulai dari data dulu.','{mas:Siap. Aku jadi tameng. Demi kamu, Bro... dan demi gajiku.|mbak:Siap. Aku jadi tameng. Demi kamu.}'],[{rangga:1},{rangga:1}])],
 hints:['Ketuk sel mana saja di kolom C (Divisi).','Buka menu <code>Data › Filter</code>.','Pilih <code>Gudang</code>.'],
 win:[['r','Loker 13 milik Bayu. Sistem kunci mencatat statusnya: "Dibuka tadi malam".'],['sari','Loker itu disegel sejak kecelakaan. Kunci cadangannya disimpan satpam, dan satpam bilang kuncinya tidak pernah keluar.'],['r','Malam ini aku cek CCTV dari ruang server. Jangan lembur sendirian ya, {nama}.']]},

{t:'Belanja kado',grup:'Kado Pak Darto 🤫',skill:'Kilat: SUM & sisa uang',goal:'Toko kado tutup sebentar lagi! Pastikan uang iuran cukup.',par:0,time:60,cols:'AB',rows:6,fmt:{B:'rp'},edit:['B4','B6'],kamus:['sum','rumus'],boss2:'sari',
 data:{A1:'Barang',B1:'Harga',A2:'Mug "Bos Terbaik"',B2:60000,A3:'Kue tart kecil',B3:40000,A4:'Total belanja',A5:'Uang iuran',B5:100000,A6:'Sisa uang'},
 ans:{B4:[100000,'SUM'],B6:[0,'-']},task:'Isi B4 dengan total belanja, lalu B6 dengan sisa uang. Waktumu 60 detik!',chips:['=','SUM(',':',')','-'],
 intro:[['sys','Rabu, pukul 16.59.'],['sari','{nama}, aku di toko kado. Tokonya tutup jam 5, tinggal 1 menit lagi! Uang iuran kita Rp100.000. Cukup nggak buat mug dan kue?'],
  C(['Hitung dulu, Mbak. Tunggu sebentar.','Beli jam tangan aja, cicil 12 bulan.'],'sari',['Cepat ya!','Jam tangan? Iuran kita cuma 100 ribu. Fokus!'],[{sari:1},{sari:1}])],
 hints:['B4: <code>=SUM(B2:B3)</code>.','B6: <code>=B5-B4</code>.','Kalau sisanya 0 atau lebih, uangnya cukup.'],
 win:[['sari','Pas, sisa Rp0! Mug dan kue terbeli.'],['sari','Uang transfer atas nama Bayu tidak aku pakai. Bagiannya aku tutup pakai uangku sendiri, nanti uang itu aku kembalikan ke keluarganya.']]},

{t:'Komisi sales',skill:'Sel tetap $',goal:'Hitung komisi 5% untuk tim sales.',par:90,cols:'ABCD',rows:6,fmt:{B:'rp',C:'rp',D:'pct'},edit:['C2'],drag:{src:'C2',to:6},kamus:['absolut','isi'],
 data:{A1:'Sales',B1:'Penjualan',C1:'Komisi',D1:'Persen komisi',D2:0.05,A2:'Fajar',B2:2000000,A3:'Gita',B3:1500000,A4:'Hendra',B4:3000000,A5:'Indah',B5:500000,A6:'Joko',B6:1000000},
 absHint:'Komisi baris bawah jadi 0 karena D2 ikut bergeser jadi D3, D4 saat ditarik. Kunci dengan $: tulis =B2*$D$2.',
 ans:{C2:[100000,'$D$2'],C3:[75000],C4:[150000],C5:[25000],C6:[50000]},task:'Komisi = Penjualan × persen di D2. Kunci D2 dengan $ (jadi $D$2), lalu tarik sampai C6.',chips:['=','*','F4 ($)'],
 intro:[['sys','Rabu, pukul 17.20.'],['darto','Admin keuangan sedang cuti. Tolong hitung komisi tim sales. Persennya ada di sel D2.'],
  C(['Siap, Pak.','Pak, admin dapat komisi juga?'],'darto',['Bagus.','Komisimu adalah pengalaman.'],[{darto:1},{sari:1}]),
  ['sari','Hati-hati: kalau ditarik, D2 ikut bergeser jadi D3, D4, dan seterusnya. Kunci dengan tanda $: $D$2. Tombol F4 ($) memasang kuncinya.']],
 hints:['Di C2: <code>=</code>, ketuk B2, <code>*</code>, ketuk D2, lalu tekan <code>F4 ($)</code> supaya jadi $D$2.','Simpan, lalu tarik sampai C6.','Rumusnya: <code>=B2*$D$2</code>'],
 win:[['darto','Komisi benar semua. Kamu cepat belajar.'],['sari','Pak Darto barusan memuji. Catat tanggalnya.'],['darto','Saya berangkat ke luar kota malam ini untuk rapat cabang. Besok sore sudah kembali. Kalau ada apa-apa, kabari lewat chat.']]},

{t:'BOSS FINAL: Lembur malam',skill:'Ujian akhir: semua materi',boss:true,goal:'Malam hari. Kamu sendirian di lantai 3, dan seseorang memakai kartu akses milik Bayu.',par:0,time:180,night:true,cols:'ABCD',rows:9,fmt:{D:'rp'},reveal:'B',revealEnd:7,kamus:['isi','sum','sort'],
 data:{A1:'No. Induk',B1:'Nama',C1:'Jam lembur',D1:'Upah',A2:1024,B2:'Omar',C2:3,A3:1003,B3:'Tono',C3:4,A4:1041,B4:'Gilang',C4:2,A5:1011,B5:'Oki',C5:5,A6:1030,B6:'Nadia',C6:1,A7:1018,B7:'Lina',C7:3,A8:'TOTAL'},
 phases:[
  {task:'Tahap 1/3: upah lembur = jam × Rp20.000. Hitung di D2, lalu tarik sampai D7.',edit:['D2'],drag:{src:'D2',to:7},chips:['=','*','20000'],ans:{D2:[60000,'*'],D3:[80000],D4:[40000],D5:[100000],D6:[20000],D7:[60000]},done:['darto','Bagus. Sekarang total upahnya untuk HRD.']},
  {task:'Tahap 2/3: isi D8 dengan total upah (SUM).',edit:['D8'],chips:['=','SUM(',':',')'],ans:{D8:[360000,'SUM']},done:['darto','Terakhir: urutkan No. Induk supaya satpam bisa mencocokkan dengan catatan kartu akses.']},
  {task:'Tahap 3/3: urutkan baris 2–7 berdasarkan No. Induk (kolom A), kecil ke besar.',edit:[],sort:true,sortCol:'A',sortEnd:7,sortMsg:'Itu belum urut No. Induk dari kecil ke besar. Pilih kolom A.'}],
 intro:[['sys','Rabu, pukul 21.47. Kamu lembur sendirian di lantai 3. Lampu berkedip.'],['darto','Saya sudah di jalan ke luar kota. Satpam lapor ada yang masuk gudang pakai kartu akses Bayu.'],['darto','Tolong siapkan data shift malam gudang: upah lembur untuk HRD, lalu urutkan No. Induk supaya satpam bisa mencocokkan siapa yang benar-benar masuk.'],['sari','Aku sudah di rumah. Kalau ada apa-apa, telepon aku. Kalau yang telepon hantunya, jangan diangkat.'],
  C(['Rangga, kamu masih di kantor?','{mas:Rangga, jangan pulang dulu. Kalau ada hantu, kita kabur bareng.|mbak:Rangga... temani aku lembur dong.}'],'r',['Aku di ruang server, satu lantai di bawahmu. Aku pantau CCTV.','{mas:Aku di ruang server, satu lantai di bawahmu. Kalau kamu teriak, aku lari duluan. Bercanda. Aku di sini.|mbak:Aku di ruang server, satu lantai di bawahmu. Aku tidak ke mana-mana.}'],[{rangga:1},{rangga:2}])],
 hints:['Tahap 1: <code>=C2*20000</code> lalu tarik sampai D7.','Tahap 2: <code>=SUM(D2:D7)</code> di D8.','Tahap 3: pilih kolom A, lalu <code>Data › Urutkan A→Z</code>.'],
 win:[['darto','Terima kasih, datanya sudah saya teruskan ke satpam dan HRD.'],['sys','Kamu memperhatikan kolom Nama. Huruf pertama tiap nama, dari atas ke bawah: T - O - L - O - N - G.'],['sys','Terbaca: TOLONG.']],
 ending:{cell:'B9',text:'aku Bayu. tolong aku.'},
 after:[['sys','Kamu tidak mengetik apa pun. Sel B9 terisi sendiri. Jam di layar: 23.13.'],['r','{nama}! File ini baru saja diubah dari komputer lama Bayu. Komputer yang kabelnya sudah dicabut 3 bulan lalu.'],['r','Jangan ke mana-mana. Aku naik sekarang.'],
  {ifRel:['rangga',4],line:['r','{mas:Dan setelah semua ini selesai, kita makan nasi padang. Aku traktir, kamu yang bayar parkir.|mbak:Dan... setelah semua ini selesai, mau makan nasi padang bareng? Aku yang traktir.}']},
  {ifRel:['sari',5],line:['sari','Aku baca grup. Besok pagi aku bawakan gorengan. Kamu butuh.']},
  {ifRel:['darto',5],line:['darto','Kamu bertahan sampai sini. Kamu karyawan yang baik, {nama}.']},
  ['sys','Sebuah sheet baru muncul di bawah: JANGAN_DIBUKA. Bersambung ke Bab 2.']]}

];
const SARI_JOKES=['Tenang, aku dulu juga sering salah. Sampai sekarang sih.','Pak Darto kalau kesal minum teh manis. Sekarang sudah gelas kedua.','Santai, Excel juga butuh waktu buat kenal kamu.','Oyen barusan lihat layarmu terus geleng-geleng.'];
const KARTU={D2:'K-001',E2:'Pak Darto',D3:'K-007',E3:'Andi',D4:'K-013',E4:'Bayu',D5:'K-021',E5:'Sari',D6:'K-030',E6:'Pak Wiryo',D7:'K-044',E7:'Rangga',D1:'Kode kartu',E1:'Pemilik'};
const LV2=[
// ===== KAMIS (hari ke-4) =====
{t:'Sheet terlarang',skill:'IF',goal:'Buka sheet JANGAN_DIBUKA: cocokkan catatan Bayu dengan angka di sistem.',par:90,cols:'ABCD',rows:7,edit:['D2'],drag:{src:'D2',to:7},kamus:['if','isi'],
 data:{A1:'Barang',B1:'Hitungan Bayu',C1:'Di sistem',D1:'Status',A2:'Kertas A4',B2:40,C2:40,A3:'Tinta',B3:15,C3:15,A4:'Laptop',B4:8,C4:12,A5:'Printer',B5:3,C5:5,A6:'Proyektor',B6:2,C6:4,A7:'Kardus',B7:50,C7:50},
 ans:{D2:['Cocok','IF'],D3:['Cocok'],D4:['Beda'],D5:['Beda'],D6:['Beda'],D7:['Cocok']},task:'Di D2: =IF(B2=C2,"Cocok","Beda"), lalu tarik sampai D7.',chips:['=','IF(','"Cocok"','"Beda"',',',')'],
 intro:[['sys','Kamis, pukul 07.30. Hari keempat.'],['r','Pagi, {nama}. Semalam kamu sampai rumah dengan selamat? Sheet JANGAN_DIBUKA masih ada. Aku sudah simpan salinannya di server.'],['r','Isinya catatan Bayu: jumlah stok yang ia hitung sendiri di gudang, dibandingkan dengan angka di sistem.'],
  C(['Ayo kita buka bersama.','{mas:Aku buka, kamu jaga pintu ya.|mbak:Aku buka, tapi kamu pegang tanganku.}'],'r',['Oke. Pelan-pelan.','{mas:Siap. Kalau ada yang datang, aku pura-pura membetulkan printer.|mbak:...Ini di kantor. Aku pegang mouse-nya saja.}'],[{rangga:1},{rangga:2}]),
  ['sari','Pakai IF: kalau hitungan Bayu sama dengan angka sistem, tulis "Cocok". Kalau tidak, "Beda". Bentuknya =IF(B2=C2,"Cocok","Beda").']],
 hints:['Bentuk IF: <code>IF(syarat, kalau benar, kalau salah)</code>.','Syaratnya <code>B2=C2</code>.','Rumusnya: <code>=IF(B2=C2,"Cocok","Beda")</code>, lalu tarik sampai D7.'],
 win:[['r','Tiga barang beda: laptop, printer, proyektor. Semuanya barang mahal.'],['sari','Di sistem tercatat 12 laptop, tapi Bayu cuma menghitung 8.'],['r','Artinya angka di sistem sengaja dibuat lebih besar, supaya barang yang diambil tidak ketahuan.']]},

{t:'Barang mahal',skill:'Latihan: IF angka',goal:'Kelompokkan barang: mahal atau biasa.',par:75,cols:'ABC',rows:7,fmt:{B:'rp'},edit:['C2'],drag:{src:'C2',to:7},kamus:['if','isi'],
 data:{A1:'Barang',B1:'Harga satuan',C1:'Kategori',A2:'Kertas A4',B2:50000,A3:'Tinta',B3:90000,A4:'Laptop',B4:8000000,A5:'Printer',B5:3000000,A6:'Proyektor',B6:5000000,A7:'Kardus',B7:5000},
 ans:{C2:['Biasa','IF'],C3:['Biasa'],C4:['Mahal'],C5:['Mahal'],C6:['Mahal'],C7:['Biasa']},task:'Di C2: kalau harga ≥ 1.000.000 tulis "Mahal", selain itu "Biasa". Tarik sampai C7.',chips:['=','IF(','>=','1000000','"Mahal"','"Biasa"',',',')'],
 intro:[['darto','Saya dengar dari Rangga. Saya pulang sore ini. Sebelum menuduh siapa pun, pastikan datanya rapi.'],
  C(['Siap, Pak. Data dulu, baru curiga.','Pak, Bapak tahu soal pestanya?!'],'darto',['Bagus. Itu cara kerja yang benar.','...Pesta apa? Saya tidak tahu apa-apa. Lanjutkan.'],[{darto:1},{sari:1}]),
  ['sari','Hampir ketahuan! Pokoknya IF juga bisa dengan angka, pakai tanda >= untuk "lebih dari atau sama dengan".']],
 hints:['Syaratnya <code>B2>=1000000</code>.','Rumusnya: <code>=IF(B2>=1000000,"Mahal","Biasa")</code>.','Simpan, lalu tarik sampai C7.'],
 win:[['sari','Yang hilang cuma barang mahal. Pelakunya paham barang.'],['r','Dan tahu cara mengubah angka di sistem. Ini bukan pencuri biasa.']]},

{t:'Hitung yang beda',skill:'COUNTIF',goal:'Berapa barang yang selisih di catatan Bayu bulan Juli?',par:60,cols:'AB',rows:12,edit:['B12'],kamus:['countif'],
 data:{A1:'Barang',B1:'Status Juli',A2:'Kertas A4',B2:'Cocok',A3:'Tinta',B3:'Cocok',A4:'Laptop',B4:'Beda',A5:'Printer',B5:'Beda',A6:'Proyektor',B6:'Beda',A7:'Kardus',B7:'Cocok',A8:'Kamera',B8:'Beda',A9:'Speaker',B9:'Cocok',A10:'Monitor',B10:'Beda',A11:'Lakban',B11:'Cocok',A12:'Jumlah beda'},
 ans:{B12:[5,'COUNTIF']},task:'Hitung berapa barang berstatus "Beda". Pakai COUNTIF di B12.',chips:['=','COUNTIF(',':',',','"Beda"',')'],
 intro:[['r','Ada sheet lain: catatan Bayu bulan Juli, lebih lengkap.'],['sari','Pakai COUNTIF: menghitung sel yang isinya sesuai syarat. Bentuknya =COUNTIF(rentang,"Beda").']],
 hints:['<code>COUNTIF(rentang, "yang dicari")</code>.','Rentangnya B2 sampai B11.','Rumusnya: <code>=COUNTIF(B2:B11,"Beda")</code>'],
 win:[['sari','Lima barang beda di bulan Juli. Semuanya barang elektronik.'],['darto','Juli... itu sebulan sebelum Bayu meninggal.']]},

{t:'Total kerugian',skill:'SUMIF',goal:'Berapa total nilai barang elektronik yang hilang?',par:75,cols:'ABC',rows:9,fmt:{C:'rp'},edit:['C9'],kamus:['sumif'],
 data:{A1:'Barang',B1:'Kategori',C1:'Nilai selisih',A2:'Laptop',B2:'Elektronik',C2:32000000,A3:'Kertas A4',B3:'ATK',C3:0,A4:'Printer',B4:'Elektronik',C4:6000000,A5:'Proyektor',B5:'Elektronik',C5:10000000,A6:'Tinta',B6:'ATK',C6:0,A7:'Kamera',B7:'Elektronik',C7:9000000,A8:'Monitor',B8:'Elektronik',C8:6000000,A9:'Total elektronik'},
 ans:{C9:[63000000,'SUMIF']},task:'Jumlahkan nilai selisih khusus kategori "Elektronik". Pakai SUMIF di C9.',chips:['=','SUMIF(',':',',','"Elektronik"',')'],
 intro:[['r','Bayu juga mencatat nilai rupiah barang yang selisih.'],['sari','SUMIF menjumlahkan angka yang syaratnya cocok: =SUMIF(rentang kategori,"Elektronik",rentang nilai).']],
 hints:['Bentuknya: <code>SUMIF(rentang syarat, "syarat", rentang yang dijumlah)</code>.','Rentang syarat B2:B8, rentang nilai C2:C8.','Rumusnya: <code>=SUMIF(B2:B8,"Elektronik",C2:C8)</code>'],
 win:[['sari','Rp63 JUTA?!'],['r','Kalau barangnya dijual, uangnya besar. Ini bukan iseng.'],['oyen','Meong. (Oyen menatap ke arah gudang, lama sekali.)']]},

{t:'Rumus Rangga',skill:'Detektif: COUNTIF',goal:'Rangga membuat rumus COUNTIF, tapi hasilnya 0. Perbaiki!',par:60,cols:'AB',rows:12,edit:['B12'],kamus:['countif'],boss2:'r',
 data:{A1:'Barang',B1:'Status Agustus',A2:'Laptop',B2:'Beda',A3:'Printer',B3:'Cocok',A4:'Proyektor',B4:'Beda',A5:'Kamera',B5:'Beda',A6:'Monitor',B6:'Cocok',A7:'Speaker',B7:'Beda',A8:'Kertas A4',B8:'Cocok',A9:'Tinta',B9:'Cocok',A10:'Kardus',B10:'Cocok',A11:'Lakban',B11:'Cocok',A12:'Jumlah beda',B12:'=COUNTIF(B2:B11,"Berbeda")'},
 ans:{B12:[4,'COUNTIF']},task:'Hasil B12 masih 0. Cari kesalahannya dan perbaiki.',chips:['=','COUNTIF(',':',',','"Beda"',')','Hapus isi'],
 intro:[['r','Aku sudah bikin rumus untuk bulan Agustus. Tapi hasilnya 0. Aneh.'],['sari','Rangga salah rumus? Langka. Foto dulu.'],
  C(['Sini, aku bantu cek.','Jago server, tapi kalah sama Excel ya?'],'r',['Makasih, {nama}.','...Iya. Tolong jangan bilang siapa-siapa.'],[{rangga:1},{rangga:1}]),
  ['sari','Ketuk B12, lihat rumusnya. Bandingkan kata yang dicari dengan isi tabel.']],
 hints:['Rumusnya mencari "Berbeda", padahal isi tabel "Beda".','COUNTIF hanya menghitung yang tulisannya persis sama.','Jawabannya: <code>=COUNTIF(B2:B11,"Beda")</code>'],
 win:[['r','Empat. Ternyata cuma salah kata. Makasih, {nama}.'],['sari','Pelajaran hari ini: Excel itu teliti. Lebih teliti dari Rangga.']]},

{t:'Pola merah',skill:'Warna otomatis',goal:'Warnai merah semua hari yang ada selisihnya. Cari polanya!',par:75,cols:'ABC',rows:9,edit:[],cf:{col:'C',op:'>',val:0,vals:[0,1,2]},kamus:['cf'],
 data:{A1:'Minggu ke',B1:'Hari',C1:'Selisih (unit)',A2:1,B2:'Senin',C2:0,A3:1,B3:'Selasa',C3:2,A4:1,B4:'Rabu',C4:0,A5:2,B5:'Senin',C5:0,A6:2,B6:'Selasa',C6:3,A7:2,B7:'Kamis',C7:0,A8:3,B8:'Selasa',C8:4,A9:3,B9:'Jumat',C9:0},
 task:'Pilih kolom C, buka Beranda › Format Bersyarat, lalu atur: lebih dari (>) 0.',
 intro:[['r','Ini catatan harian Bayu di bulan Agustus. Angkanya banyak, susah dilihat.'],['sari','Pakai warna otomatis (format bersyarat). Excel mewarnai sel sendiri kalau isinya memenuhi syarat.']],
 hints:['Ketuk sel di kolom C dulu.','Buka menu <code>Beranda › Format Bersyarat</code>.','Pilih <code>></code> lalu <code>0</code>.'],
 win:[['sari','Semua yang merah... hari Selasa!'],['r','Bayu meninggal juga hari Selasa, pukul 23.13.']]},

{t:'Persen hilang',skill:'Persen (%)',goal:'Berapa persen barang yang hilang dari tiap jenis?',par:90,cols:'ABCD',rows:6,fmt:{D:'pct'},edit:['D2'],drag:{src:'D2',to:6},kamus:['persen','isi'],
 data:{A1:'Barang',B1:'Di sistem',C1:'Hilang',D1:'Persen hilang',A2:'Laptop',B2:12,C2:4,A3:'Printer',B3:5,C3:2,A4:'Proyektor',B4:4,C4:2,A5:'Kamera',B5:6,C5:3,A6:'Monitor',B6:10,C6:2},
 ans:{D2:[4/12,'/'],D3:[2/5],D4:[2/4],D5:[3/6],D6:[2/10]},task:'Persen hilang = Hilang ÷ Di sistem. Di D2 tulis =C2/B2, lalu tarik sampai D6.',chips:['=','/'],
 intro:[['darto','Saya baru mendarat. Untuk laporan ke direksi, saya perlu persentase barang yang hilang.'],['sari','Persen = bagian dibagi total. Kolom D sudah diatur tampil dalam %, jadi cukup =C2/B2.']],
 hints:['Bagian dibagi total: <code>=C2/B2</code>.','Simpan, lalu tarik sampai D6.','Kolom D otomatis tampil dalam persen.'],
 win:[['darto','Separuh proyektor dan kamera hilang. Ini serius. Kita bahas setelah pesta.'],['sari','Pak Darto bilang "setelah pesta". Berarti dia tahu ada pesta.']]},

{t:'Pesta kejutan',skill:'Latihan: COUNTIF',goal:'Selingan: pesta ulang tahun Pak Darto!',par:60,cols:'AB',rows:11,edit:['B11'],kamus:['countif'],cameo:['A3','A5'],boss2:'sari',
 data:{A1:'Tamu',B1:'Bawaan',A2:'Andi',B2:'Gorengan',A3:'Citra',B3:'Susu EGM',A4:'Dedi',B4:'Gorengan',A5:'Eka',B5:'Gorengan',A6:'Sari',B6:'Kue tart',A7:'Rangga',B7:'Gorengan',A8:'Pak Wiryo',B8:'Martabak',A9:'Oyen',B9:'(ikan asin)',A11:'Bawa gorengan'},
 ans:{B11:[4,'COUNTIF']},task:'Hitung berapa tamu yang membawa "Gorengan". Pakai COUNTIF di B11.',chips:['=','COUNTIF(',':',',','"Gorengan"',')'],
 intro:[['sys','Kamis, pukul 17.00. Ruang rapat sudah dihias balon.'],['darto','Kenapa lampunya mati... KEJUTAN? Untuk saya?'],['darto','Ada Madu Fitago juga? Biasanya kalian cuma kasih saya kerjaan.'],['r','Kerjaannya tetap ada kok, Pak.'],['darto','Mug "Bos Terbaik"... Terima kasih. Saya... terharu. Tahun lalu Bayu yang menyiapkan pesta saya.'],['w','Selamat ulang tahun, Pak Darto! Saya Wiryo, kepala gudang. Saya bawa martabak, kepala gudang harus beda. Hehe.'],['sari','{nama}, hitung dong berapa orang yang bawa gorengan. Kayaknya kebanyakan.'],
  C(['Siap, Mbak.','Rangga, gorenganmu yang paling enak.'],'r',['Hehe, makasih.','...Itu beli di depan kantor. Tapi makasih.'],[{},{rangga:1}])],
 hints:['<code>=COUNTIF(B2:B9,"Gorengan")</code>.','Rentangnya B2 sampai B9.','Yang dicari: <code>"Gorengan"</code>.'],
 win:[['sari','Empat orang bawa gorengan. Koordinasi kita luar biasa.'],['w','Hahaha. Kantor ini memang kantor gorengan. Oh ya, kalian lembur terus belakangan ini. Jangan terlalu malam, ya.'],['darto','Terima kasih semuanya. Bayu pasti senang melihat ini.']]},

// ===== JUMAT (hari ke-5) =====
{t:'Uang pesta',skill:'Kilat: SUMIF',goal:'Bagian keuangan minta total biaya makanan pesta dalam 60 detik.',par:0,time:60,cols:'ABC',rows:7,fmt:{C:'rp'},edit:['C7'],kamus:['sumif'],
 data:{A1:'Barang',B1:'Jenis',C1:'Harga',A2:'Martabak',B2:'Makanan',C2:60000,A3:'Balon',B3:'Dekorasi',C3:25000,A4:'Gorengan',B4:'Makanan',C4:40000,A5:'Lilin angka',B5:'Dekorasi',C5:10000,A6:'Hania Matcha',B6:'Minuman',C6:30000,A7:'Total makanan'},
 ans:{C7:[100000,'SUMIF']},task:'Jumlahkan harga khusus jenis "Makanan" di C7. Cepat!',chips:['=','SUMIF(',':',',','"Makanan"',')'],
 intro:[['sys','Jumat, pukul 08.00. Hari kelima.'],['darto','Keuangan minta total biaya makanan pesta sebelum rapat jam 8 lewat 1 menit. Kantor yang mengganti uangnya.'],
  C(['Siap, 1 menit cukup.','Pak, gorengan sisa kemarin boleh dibawa pulang?'],'darto',['Saya hitung waktunya.','Boleh. Tapi kerjakan dulu.'],[{darto:1},{sari:1}])],
 hints:['<code>=SUMIF(B2:B6,"Makanan",C2:C6)</code>.','Rentang syarat B2:B6, rentang harga C2:C6.','Hasilnya martabak + gorengan.'],
 win:[['darto','Rp100.000. Pas sebelum rapat. Bagus.']]},

{t:'BOSS: Rekaman CCTV',skill:'Ujian 1: IF, warna, COUNTIF',boss:true,goal:'Rangga mendapat log kamera gudang. Temukan polanya dalam 180 detik!',par:0,time:180,ask:true,cols:'ABCD',rows:10,kamus:['if','cf','countif'],
 data:{A1:'Malam',B1:'Jam',C1:'Kamera gudang',D1:'Status',A2:'Selasa minggu 1',B2:'23:00',C2:'Mati',A3:'Rabu minggu 1',B3:'23:00',C3:'Aktif',A4:'Selasa minggu 2',B4:'23:00',C4:'Mati',A5:'Kamis minggu 2',B5:'23:00',C5:'Aktif',A6:'Selasa minggu 3',B6:'23:00',C6:'Mati',A7:'Jumat minggu 3',B7:'23:00',C7:'Aktif',A8:'Selasa minggu 4',B8:'23:00',C8:'Mati',A10:'Jumlah curiga'},
 phases:[
  {task:'Tahap 1/3: di D2 tulis "Curiga" kalau status di C2 "Mati", selain itu "Aman". Tarik sampai D8.',edit:['D2'],drag:{src:'D2',to:8},chips:['=','IF(','"Mati"','"Curiga"','"Aman"',',',')'],ans:{D2:['Curiga','IF'],D3:['Aman'],D4:['Curiga'],D5:['Aman'],D6:['Curiga'],D7:['Aman'],D8:['Curiga']},done:['r','Bagus. Sekarang warnai yang curiga supaya kelihatan.']},
  {task:'Tahap 2/3: pilih kolom D, Format Bersyarat: sama dengan (=) "Curiga".',edit:[],cf:{col:'D',op:'=',val:'Curiga',vals:['Curiga','Aman']},done:['r','Terakhir, hitung jumlahnya.']},
  {task:'Tahap 3/3: hitung jumlah "Curiga" di D10 pakai COUNTIF.',edit:['D10'],chips:['=','COUNTIF(',':',',','"Curiga"',')'],ans:{D10:[4,'COUNTIF']}}],
 intro:[['r','Aku dapat log kamera gudang dari sistem keamanan. Bulan Agustus.'],['r','Tandai malam saat kamera mati, warnai, lalu hitung. Satpam menunggu.'],
  C(['Ayo, kita selesaikan.','Kalau aku berhasil, traktir es kopi ya.'],'r',['Ayo.','Deal. Dua es kopi.'],[{rangga:1},{rangga:1}])],
 hints:['Tahap 1: <code>=IF(C2="Mati","Curiga","Aman")</code>, tarik sampai D8.','Tahap 2: kolom D, Beranda › Format Bersyarat, <code>=</code> lalu <code>Curiga</code>.','Tahap 3: <code>=COUNTIF(D2:D8,"Curiga")</code>.'],
 win:[['r','Kamera gudang mati setiap Selasa pukul 23.00. Empat kali. Yang terakhir, malam Bayu meninggal.'],['darto','Kamera itu hanya bisa dimatikan dari panel di ruang keamanan, pakai kartu akses.'],['sari','Berarti kita cari: kartu siapa yang masuk malam-malam itu.'],['darto','Mesin kopi kantor masih rusak. Kalau ada yang mau traktir developer game ini... tombolnya di bawah. Saya serius.']]},

{t:'Kartu siapa?',skill:'VLOOKUP',goal:'Cari pemilik kartu yang masuk gudang pada malam Bayu meninggal.',par:90,cols:'ABCDE',rows:7,edit:['B2'],kamus:['vlookup'],
 data:{A1:'Kartu masuk 23.05',B1:'Pemilik',A2:'K-001',...KARTU},
 ans:{B2:['Pak Darto','VLOOKUP']},task:'Di B2: =VLOOKUP(A2,D2:E7,2,FALSE) untuk mencari pemilik kartu K-001.',chips:['=','VLOOKUP(',':',',','2','FALSE',')'],
 intro:[['r','Ini catatan pintu gudang malam Bayu meninggal. Pukul 23.05, satu kartu masuk: K-001.'],['sari','VLOOKUP mencari kode di kolom pertama tabel, lalu mengambil isi kolom lain di baris yang sama.'],['sari','=VLOOKUP(yang dicari, tabel, kolom ke berapa, FALSE). FALSE artinya harus sama persis.']],
 hints:['Yang dicari A2, tabelnya D2:E7.','Pemilik ada di kolom ke-2 tabel.','Rumusnya: <code>=VLOOKUP(A2,D2:E7,2,FALSE)</code>'],
 win:[['sari','Pak... Darto?'],['darto','Malam itu saya di rumah sakit menemani istri saya operasi. Surat dari rumah sakitnya ada di HRD.'],['r','Kalau begitu, ada orang lain yang memakai kartu Pak Darto.']]},

{t:'Kartu dipakai siapa',skill:'Latihan: VLOOKUP + $',goal:'Cari pemilik semua kartu yang masuk tiap Selasa malam.',par:90,cols:'ABCDE',rows:7,edit:['B2'],drag:{src:'B2',to:6},kamus:['vlookup','absolut'],
 data:{A1:'Kartu (Selasa malam)',B1:'Pemilik',A2:'K-001',A3:'K-030',A4:'K-001',A5:'K-007',A6:'K-001',...KARTU},
 absHint:'Hasil baris bawah salah karena tabel D2:E7 ikut bergeser saat ditarik. Kunci tabelnya: $D$2:$E$7.',
 ans:{B2:['Pak Darto','$D$2'],B3:['Pak Wiryo'],B4:['Pak Darto'],B5:['Andi'],B6:['Pak Darto']},task:'Di B2 cari pemilik kartu A2 dari tabel D2:E7. Kunci tabelnya supaya bisa ditarik sampai B6.',chips:['=','VLOOKUP(',':',',','2','FALSE',')','F4 ($)'],
 intro:[['r','Sekarang semua kartu yang masuk di empat Selasa malam itu.'],['sari','Ingat pelajaran sel tetap: tabelnya harus dikunci $D$2:$E$7, supaya tidak bergeser saat ditarik.']],
 hints:['Rumus B2: <code>=VLOOKUP(A2,$D$2:$E$7,2,FALSE)</code>.','Pakai tombol <code>F4 ($)</code> setelah mengetuk D2 dan E7.','Simpan, lalu tarik sampai B6.'],
 win:[['darto','Kartu saya dipakai tiga kali. Tiga malam itu saya punya alibi semua.'],['w','Kartu saya juga ada, ya? Saya kepala gudang, wajar kalau saya cek gudang malam-malam.'],['r','Aku cek sistem: kartu Pak Darto pernah hilang bulan Juni, lalu dicetak ulang. Kartu lamanya tidak pernah dinonaktifkan.']]},

{t:'Kartu tak dikenal',skill:'IFERROR',goal:'Ada kartu yang tidak terdaftar. Rapikan hasil #N/A.',par:90,cols:'ABCDE',rows:7,edit:['B2'],drag:{src:'B2',to:5},kamus:['iferror'],
 data:{A1:'Kartu (keluar gudang)',B1:'Pemilik',A2:'K-007',A3:'K-099',A4:'K-044',A5:'K-099',...KARTU},
 ans:{B2:['Andi','IFERROR'],B3:['Tidak dikenal'],B4:['Rangga'],B5:['Tidak dikenal']},task:'Di B2: =IFERROR(VLOOKUP(A2,$D$2:$E$7,2,FALSE),"Tidak dikenal"), lalu tarik sampai B5.',chips:['=','IFERROR(','VLOOKUP(',':',',','2','FALSE','"Tidak dikenal"',')','F4 ($)'],
 intro:[['r','Catatan pintu keluar gudang minggu lalu. Ada kode kartu yang kalau dicari hasilnya #N/A.'],['sari','#N/A artinya "tidak ditemukan". Bungkus dengan IFERROR supaya tampil "Tidak dikenal".'],
  C(['K-044 itu kamu, Rangga?','Rangga, kamu ngapain di gudang malam-malam?!'],'r',['Iya. Aku ganti kabel kamera minggu lalu. Ada tiket kerjanya.','Ganti kabel kamera! Ada tiket kerjanya. Sumpah.'],[{rangga:1},{rangga:1}])],
 hints:['IFERROR(rumus, "kalau error").','Rumusnya: <code>=IFERROR(VLOOKUP(A2,$D$2:$E$7,2,FALSE),"Tidak dikenal")</code>.','Simpan, lalu tarik sampai B5.'],
 win:[['sari','K-099 tidak terdaftar di daftar karyawan. Kartu siapa itu?'],['r','Akan kucari di daftar kartu cadangan.']]},

{t:'Laporan HRD',skill:'Detektif: VLOOKUP tanpa FALSE',goal:'Laporan HRD menuduh Rangga. Ada yang salah di rumusnya!',par:90,cols:'ABCDE',rows:7,edit:['B2'],drag:{src:'B2',to:4},kamus:['vlookup','iferror'],boss2:'sari',
 data:{A1:'Kartu (Rabu malam)',B1:'Pemilik',A2:'K-099',A3:'K-007',A4:'K-013',...KARTU,B2:'=VLOOKUP(A2,$D$2:$E$7,2)',B3:'=VLOOKUP(A3,$D$2:$E$7,2)',B4:'=VLOOKUP(A4,$D$2:$E$7,2)'},
 ans:{B2:['Tidak dikenal','IFERROR'],B3:['Andi'],B4:['Bayu']},task:'Perbaiki B2 (tambahkan FALSE dan IFERROR), lalu tarik sampai B4.',chips:['=','IFERROR(','VLOOKUP(',':',',','2','FALSE','"Tidak dikenal"',')','F4 ($)','Hapus isi'],
 intro:[['sari','Gawat. Laporan HRD bilang Rangga masuk gudang Rabu malam. Satu kantor sudah bergosip.'],['r','Aku tidak ke gudang Rabu malam! Aku di ruang server sampai menemani {nama} lembur.'],['sari','Coba cek rumusnya. VLOOKUP tanpa FALSE tidak mencari yang persis sama, tapi yang paling mendekati.']],
 hints:['Kode K-099 tidak ada di tabel. Tanpa FALSE, VLOOKUP mengambil baris terakhir: Rangga.','Tambahkan FALSE dan IFERROR: <code>=IFERROR(VLOOKUP(A2,$D$2:$E$7,2,FALSE),"Tidak dikenal")</code>.','Simpan, lalu tarik sampai B4.'],
 win:[['sari','Bukan Rangga! Kartunya K-099, tidak terdaftar.'],['sari','Tapi kartu Bayu, K-013, memang tercatat dipakai Rabu malam. Yang itu... aku tidak bisa menjelaskan.'],['r','Terima kasih, {nama}. Kamu menyelamatkan nama baikku.'],['sari','Cieee. Penyelamat.']]},

{t:'Dua syarat',skill:'AND / OR',goal:'Cari malam saat kamera mati DAN kartu K-099 dipakai.',par:90,cols:'ABCD',rows:7,edit:['D2'],drag:{src:'D2',to:7},kamus:['andor'],
 data:{A1:'Malam',B1:'Kamera',C1:'K-099 dipakai',D1:'Mencurigakan?',A2:'Selasa mg 1',B2:'Mati',C2:'Ya',A3:'Rabu mg 1',B3:'Aktif',C3:'Tidak',A4:'Selasa mg 2',B4:'Mati',C4:'Ya',A5:'Kamis mg 2',B5:'Aktif',C5:'Ya',A6:'Selasa mg 3',B6:'Mati',C6:'Ya',A7:'Selasa mg 4',B7:'Mati',C7:'Ya'},
 ans:{D2:[true,'AND'],D3:[false],D4:[true],D5:[false],D6:[true],D7:[true]},task:'Di D2: =AND(B2="Mati",C2="Ya"), lalu tarik sampai D7.',chips:['=','AND(','"Mati"','"Ya"',',',')'],
 intro:[['r','Kartu K-099 juga dipakai malam-malam lain. Kita cari yang dua syaratnya terpenuhi: kamera mati DAN K-099 dipakai.'],['sari','AND menghasilkan TRUE kalau semua syarat benar. OR menghasilkan TRUE kalau salah satu saja benar.']],
 hints:['Bentuknya: <code>AND(syarat1, syarat2)</code>.','Rumusnya: <code>=AND(B2="Mati",C2="Ya")</code>.','Simpan, lalu tarik sampai D7.'],
 win:[['r','Setiap kali kamera mati, K-099 dipakai. Pelakunya orang yang sama.'],['sari','Kamis minggu 2 K-099 juga dipakai, tapi kameranya aktif. Mungkin itu saat dia menyiapkan sesuatu.']]},

{t:'Papan investigasi',skill:'Dropdown',goal:'Buat kolom status dengan dropdown untuk daftar orang yang punya akses gudang.',par:90,cols:'ABC',rows:5,edit:[],dd:{col:'C',r1:2,r2:5,items:['Aman','Selidiki','Curiga'],set:{C2:'Aman',C5:'Selidiki'}},kamus:['dropdown'],
 data:{A1:'Nama',B1:'Keterangan',C1:'Status',A2:'Pak Darto',B2:'Di rumah sakit (ada surat)',A3:'Andi',B3:'Masuk shift pagi',A4:'Rangga',B4:'Ganti kabel (ada tiket)',A5:'Pak Wiryo',B5:'Belum ada keterangan'},
 task:'Pilih kolom C, buat dropdown berisi Aman, Selidiki, Curiga. Lalu isi: Pak Darto = Aman, Pak Wiryo = Selidiki.',
 intro:[['darto','Kita buat papan investigasi. Siapa saja yang punya akses gudang malam hari, dan statusnya.'],['sari','Pakai dropdown supaya isinya seragam, tidak ada yang menulis "aman", "Aman bgt", atau "aman kok".'],
  C(['Siap, Pak.','Pak, status Bapak "Aman" ya. Saya percaya.'],'darto',['Bagus.','...Terima kasih. Sungguh.'],[{darto:1},{darto:2}])],
 hints:['Ketuk sel di kolom C, lalu buka menu <code>Data › Validasi Data</code>.','Pilih ketiga isian: Aman, Selidiki, Curiga, lalu Pasang.','Ketuk C2 pilih Aman, ketuk C5 pilih Selidiki.'],
 win:[['darto','Pak Wiryo belum memberi keterangan. Saya akan tanya baik-baik hari Senin.'],['r','Jangan dulu, Pak. Kalau dia terlibat, dia bisa menghapus bukti.']]},

{t:'Tingkat risiko',skill:'IF bertingkat',goal:'Beri tingkat risiko untuk setiap bulan.',par:120,cols:'ABC',rows:9,fmt:{B:'rp'},edit:['C2'],drag:{src:'C2',to:9},kamus:['ifbertingkat'],
 data:{A1:'Bulan',B1:'Nilai selisih',C1:'Risiko',A2:'Mei',B2:0,A3:'Juni',B3:12000000,A4:'Juli',B4:63000000,A5:'Agustus',B5:45000000,A6:'September',B6:0,A7:'Oktober',B7:0,A8:'November',B8:0,A9:'Desember',B9:8000000},
 ans:{C2:['Rendah','IF'],C3:['Sedang'],C4:['Tinggi'],C5:['Tinggi'],C6:['Rendah'],C7:['Rendah'],C8:['Rendah'],C9:['Sedang']},task:'Di C2: ≥ 20 juta "Tinggi", lebih dari 0 "Sedang", selain itu "Rendah". Tarik sampai C9.',chips:['=','IF(','>=','>','20000000','0','"Tinggi"','"Sedang"','"Rendah"',',',')'],
 intro:[['darto','Direksi minta ringkasan risiko per bulan.'],['sari','IF bertingkat: IF di dalam IF. =IF(B2>=20000000,"Tinggi",IF(B2>0,"Sedang","Rendah")).']],
 hints:['Cek yang paling tinggi dulu: <code>B2>=20000000</code>.','Rumusnya: <code>=IF(B2>=20000000,"Tinggi",IF(B2>0,"Sedang","Rendah"))</code>.','Simpan, lalu tarik sampai C9.'],
 win:[['r','Kecurangan mulai Juni, bulan kartu Pak Darto hilang.'],['sari','Lalu berhenti setelah Bayu meninggal. Dan... mulai lagi bulan ini.'],['sari','Pelakunya mulai lagi tepat setelah kamu masuk kerja, {nama}. Mungkin dia kira admin baru tidak akan sadar.']]},

{t:'Pulang lewat jam 11',skill:'Latihan: IF + COUNTIF',goal:'Siapa saja yang masih di kantor lewat pukul 23.00 pada malam Bayu meninggal?',par:120,cols:'ABC',rows:9,kamus:['if','countif'],
 data:{A1:'Nama',B1:'Jam keluar',C1:'Lewat 23.00?',A2:'Andi',B2:'23:20',A3:'Citra',B3:'17:00',A4:'Dedi',B4:'18:30',A5:'Pak Wiryo',B5:'23:40',A6:'Sari',B6:'17:10',A7:'Eka',B7:'21:00',A9:'Jumlah'},
 phases:[
  {task:'Tahap 1/2: di C2 tulis "Ya" kalau jam di B2 lewat dari 23:00, selain itu "Tidak". Tarik sampai C7.',edit:['C2'],drag:{src:'C2',to:7},chips:['=','IF(','>','"23:00"','"Ya"','"Tidak"',',',')'],ans:{C2:['Ya','IF'],C3:['Tidak'],C4:['Tidak'],C5:['Ya'],C6:['Tidak'],C7:['Tidak']},done:['sari','Sekarang hitung jumlahnya.']},
  {task:'Tahap 2/2: hitung jumlah "Ya" di C9 pakai COUNTIF.',edit:['C9'],chips:['=','COUNTIF(',':',',','"Ya"',')'],ans:{C9:[2,'COUNTIF']}}],
 intro:[['r','Aku dapat salinan buku tamu satpam, malam Bayu meninggal.'],['sari','Jam ditulis sebagai teks, tapi tetap bisa dibandingkan: "23:20" lebih besar dari "23:00".']],
 hints:['Tahap 1: <code>=IF(B2>"23:00","Ya","Tidak")</code>, tarik sampai C7.','Tahap 2: <code>=COUNTIF(C2:C7,"Ya")</code>.','Hasilnya 2.'],
 win:[['sari','Malam itu cuma dua orang yang pulang lewat pukul 23.00: Andi dan Pak Wiryo.'],['r','Andi bilang dia menunggu hujan reda di pos satpam. Satpam membenarkan.'],['sari','Pak Wiryo?'],['r','Belum ada yang tahu.']]},

{t:'Kartu cadangan',skill:'Kilat: VLOOKUP',goal:'Satpam mau pulang! Cari data kartu K-099 dalam 60 detik.',par:0,time:60,cols:'AB',rows:7,edit:['B7'],kamus:['vlookup'],
 data:{A1:'Kode',B1:'Keterangan',A2:'K-090',B2:'Cadangan, di ruang satpam',A3:'K-095',B3:'Cadangan, di ruang HRD',A4:'K-099',B4:'Cadangan, dipinjam sejak Juni (nama peminjam dihapus)',A5:'K-101',B5:'Kartu tamu',A7:'K-099'},
 ans:{B7:['Cadangan, dipinjam sejak Juni (nama peminjam dihapus)','VLOOKUP']},task:'Di B7 cari pemilik kartu A7 dari tabel A2:B5. Cepat, satpam mau pulang!',chips:['=','VLOOKUP(',':',',','2','FALSE',')'],
 intro:[['sys','Jumat, pukul 17.55.'],['r','Satpam mengirim daftar kartu cadangan. Dia pulang 1 menit lagi, cepat cari K-099!']],
 hints:['Yang dicari A7, tabelnya A2:B5.','Keterangan ada di kolom ke-2.','Rumusnya: <code>=VLOOKUP(A7,A2:B5,2,FALSE)</code>'],
 win:[['r','K-099 kartu cadangan, dipinjam sejak Juni. Nama peminjamnya dihapus dari sistem.'],['darto','Data peminjaman kartu hanya bisa dihapus oleh kepala bagian.'],['sari','Kepala bagian di kantor ini cuma dua: Pak Darto dan... kepala gudang.']]},

{t:'BOSS FINAL: JANGAN_DIBUKA',skill:'Ujian akhir Bab 2',boss:true,goal:'Sheet terakhir Bayu terbuka sendiri. Selesaikan dalam 180 detik.',par:0,time:180,night:true,cols:'ABCD',rows:13,fmt:{D:'rp'},kamus:['sumif','countif','cf'],
 data:{A1:'Malam',B1:'Kartu',C1:'Barang keluar',D1:'Nilai',A2:'Selasa mg 1',B2:'K-099',C2:'Laptop ×2',D2:16000000,A3:'Selasa mg 1',B3:'K-007',C3:'Kardus ×5',D3:25000,A4:'Selasa mg 2',B4:'K-099',C4:'Proyektor ×2',D4:10000000,A5:'Selasa mg 3',B5:'K-099',C5:'Kamera ×3',D5:9000000,A6:'Selasa mg 3',B6:'K-030',C6:'Lakban ×6',D6:60000,A7:'Selasa mg 4',B7:'K-099',C7:'Laptop ×2',D7:16000000,A9:'Total K-099',A10:'Berapa kali'},
 phases:[
  {task:'Tahap 1/3: total nilai barang yang keluar dengan kartu K-099. Di D9 pakai SUMIF.',edit:['D9'],chips:['=','SUMIF(',':',',','"K-099"',')'],ans:{D9:[51000000,'SUMIF']},done:['r','Rp51 juta. Lanjut.']},
  {task:'Tahap 2/3: berapa kali K-099 dipakai? Di D10 pakai COUNTIF.',edit:['D10'],chips:['=','COUNTIF(',':',',','"K-099"',')'],ans:{D10:[4,'COUNTIF']},done:['r','Terakhir, tandai yang nilainya besar.']},
  {task:'Tahap 3/3: pilih kolom D, Format Bersyarat: lebih dari (>) 1000000.',edit:[],cf:{col:'D',op:'>',val:1000000,vals:[1000000,0]}}],
 intro:[['sys','Jumat, pukul 22.50. Kantor sepi. Kamu dan Rangga masih di lantai 3.'],['sys','Layar berkedip. Sheet JANGAN_DIBUKA terbuka sendiri, berisi tabel yang tadi pagi belum ada.'],['r','Ini... catatan terakhir Bayu. Barang yang keluar gudang setiap Selasa malam, lengkap dengan kode kartunya.'],
  C(['Kita selesaikan bersama.','{mas:Rangga, kalau aku teriak, kamu jangan ikut teriak ya.|mbak:Rangga, kalau aku takut, boleh pegang lenganmu?}'],'r',['Aku di sini.','{mas:Tidak janji. Aku juga takut, sebenarnya.|mbak:Boleh. Aku juga takut, sebenarnya.}'],[{rangga:1},{rangga:2}])],
 hints:['Tahap 1: <code>=SUMIF(B2:B7,"K-099",D2:D7)</code>.','Tahap 2: <code>=COUNTIF(B2:B7,"K-099")</code>.','Tahap 3: kolom D, Beranda › Format Bersyarat, <code>></code> lalu <code>1000000</code>.'],
 win:[['sys','Empat kali. Rp51.000.000. Semuanya memakai kartu K-099.'],['sys','Di bawah tabel ada satu baris kecil yang diketik Bayu: "Panel kamera dibuka W. Tanya besok."'],['r','"Tanya besok"... Besoknya tidak pernah datang untuk Bayu.']],
 ending:{cell:'A12',text:'peminjam K-099: W'},
 after:[['sys','Sel A12 terisi sendiri, huruf demi huruf. Berhenti di huruf W.'],['sys','Lalu sel A13 terisi pelan: "terima kasih sudah percaya." Lampu berhenti berkedip.'],['r','W...'],['sari','(pesan masuk) Kalian masih di kantor? Satpam bilang di grup, ada yang naik ke lantai 3. Hati-hati.'],
  {ifRel:['rangga',8],line:['r','{nama}, apa pun yang terjadi setelah ini, aku senang kita mengerjakannya bersama.']},
  ['w','Malam, Dik. Kok masih di kantor? Sudah malam. Gudang itu berbahaya kalau gelap.'],['sys','Bersambung ke Bab 3.']]}
];
const KAMUS_B2=[
{id:'sumif',n:'SUMIF: menjumlahkan dengan syarat',bab:'Bab 2',what:'Menjumlahkan angka hanya di baris yang syaratnya cocok.',how:['Bentuknya: =SUMIF(rentang syarat, "syarat", rentang yang dijumlah).','Contoh: jumlahkan nilai yang kategorinya "Buah".'],data:{A1:'Jenis',B1:'Harga',A2:'Buah',B2:5000,A3:'Sayur',B3:3000,A4:'Buah',B4:7000},f:'=SUMIF(A2:A4,"Buah",B2:B4)'},
{id:'cf',n:'Format Bersyarat (warna otomatis)',bab:'Bab 2',what:'Excel mewarnai sel sendiri kalau isinya memenuhi syarat. Pola data jadi mudah dilihat.',how:['Pilih kolom yang mau diwarnai.','Buka menu Beranda, tekan Format Bersyarat, pilih syaratnya (lebih dari, kurang dari, sama dengan) dan nilainya.','Sel yang cocok langsung berwarna.']},
{id:'vlookup',n:'VLOOKUP: mencari di tabel',bab:'Bab 2',what:'Mencari kode di kolom pertama tabel, lalu mengambil isi kolom lain di baris yang sama.',how:['Bentuknya: =VLOOKUP(yang dicari, tabel, kolom ke-, FALSE).','FALSE artinya harus sama persis. Tanpa FALSE, VLOOKUP bisa menebak yang paling mendekati dan hasilnya salah.'],data:{A1:'Kode',B1:'Nama',A2:'K-01',B2:'Sari',A3:'K-02',B3:'Rangga'},f:'=VLOOKUP("K-02",A2:B3,2,FALSE)'},
{id:'iferror',n:'IFERROR: kalau error, tampilkan ini',bab:'Bab 2',what:'Mengganti hasil error (misalnya #N/A) dengan teks yang lebih ramah.',how:['Bentuknya: =IFERROR(rumus, "kalau error").','Sering dipakai bersama VLOOKUP.'],data:{A1:'Kode',B1:'Nama',A2:'K-01',B2:'Sari'},f:'=IFERROR(VLOOKUP("K-09",A2:B2,2,FALSE),"Tidak dikenal")'},
{id:'andor',n:'AND dan OR: beberapa syarat',bab:'Bab 2',what:'AND bernilai TRUE kalau semua syarat benar. OR bernilai TRUE kalau salah satu saja benar.',how:['=AND(A2>5,B2="Ya")','=OR(A2>5,B2="Ya")','Bisa dimasukkan ke IF: =IF(AND(...),"Curiga","Aman").'],data:{A1:'Angka',B1:'Status',A2:8,B2:'Ya'},f:'=AND(A2>5,B2="Ya")'},
{id:'dropdown',n:'Dropdown (validasi data)',bab:'Bab 2',what:'Membatasi isi sel hanya dari pilihan yang tersedia, supaya data seragam.',how:['Pilih kolom, buka menu Data, tekan Validasi Data.','Pilih isian yang boleh dipakai, lalu Pasang.','Ketuk sel untuk memilih isinya.']},
{id:'ifbertingkat',n:'IF bertingkat',bab:'Bab 2',what:'IF di dalam IF untuk lebih dari dua kemungkinan hasil.',how:['Cek syarat paling tinggi dulu.','=IF(A2>=80,"Tinggi",IF(A2>0,"Sedang","Rendah"))'],data:{A1:'Nilai',A2:50},f:'=IF(A2>=80,"Tinggi",IF(A2>0,"Sedang","Rendah"))'}
];

const VEND={D1:'Penjual',E1:'Pemilik rekening',D2:'Cv Sumber Rejeki',E2:'W. Santoso',D3:'PT Elektronik Jaya',E3:'Hendra Wijaya',D4:'Toko Maju Jaya',E4:'Rina Lestari'};
const LV3=[
// ===== SENIN (hari ke-8) =====
{t:'Kode barang',skill:'Gabung teks &',goal:'Susun kode barang kantor untuk dicocokkan dengan iklan di internet.',par:75,cols:'ABC',rows:6,edit:['C2'],drag:{src:'C2',to:6},kamus:['gabung','isi'],
 data:{A1:'Kategori',B1:'Nomor',C1:'Kode barang',A2:'LAP',B2:41,A3:'LAP',B3:42,A4:'PRJ',B4:12,A5:'LAP',B5:44,A6:'CAM',B6:7},
 ans:{C2:['LAP-41','&'],C3:['LAP-42'],C4:['PRJ-12'],C5:['LAP-44'],C6:['CAM-7']},task:'Di C2: =A2&"-"&B2 (kategori, tanda strip, nomor), lalu tarik sampai C6.',chips:['=','&','"-"'],
 intro:[['sys','Senin, pukul 07.30. Minggu kedua.'],['sari','Pagi! Aku taruh Madu Habbat HNI di pantry. Oyen, itu bukan untukmu.'],['darto','Sebelum saya bicara dengan direksi, kita butuh bukti yang rapi. Bukan dugaan.'],['r','Akhir pekan aku mencari di internet. Ada iklan laptop bekas yang nomor serinya mirip punya kantor.'],
  C(['Kamu kerja akhir pekan juga?','Rangga, kamu nggak punya kehidupan di luar kantor ya?'],'r',['{mas:Penasaran. Dan aku ingin ini cepat selesai. Kasihan kamu lembur terus, Bro.|mbak:Penasaran. Dan... aku ingin ini cepat selesai, demi kamu juga.}','{mas:Ada. Tapi akhir pekan ini aku memilih kasus Bayu. Lagian partner debug-ku cuma kamu, Bro.|mbak:Ada. Tapi akhir pekan ini aku memilih kasus Bayu. Dan sedikit memikirkanmu.}'],[{rangga:1},{rangga:2}]),
  ['sari','Pertama, susun kode barang kantor. Gabungkan kategori dan nomor pakai &: =A2&"-"&B2.']],
 hints:['Tanda & menyambung teks.','Rumusnya: <code>=A2&"-"&B2</code>.','Simpan, lalu tarik sampai C6.'],
 win:[['r','Rapi. LAP-41, LAP-42, LAP-44... sekarang tinggal dicocokkan dengan iklan.'],['oyen','Meong. (Oyen duduk di atas keyboard Rangga. Lagi.)']]},

{t:'Iklan laptop',skill:'LEFT',goal:'Ambil kategori dari nomor seri di iklan internet.',par:75,cols:'AB',rows:6,edit:['B2'],drag:{src:'B2',to:6},kamus:['teks','isi'],
 data:{A1:'Nomor seri di iklan',B1:'Kategori',A2:'LAP-41-JKT',A3:'PRJ-12-JKT',A4:'LAP-44-BDG',A5:'CAM-07-JKT',A6:'LAP-45-JKT'},
 ans:{B2:['LAP','LEFT'],B3:['PRJ'],B4:['LAP'],B5:['CAM'],B6:['LAP']},task:'Di B2: =LEFT(A2,3) untuk mengambil 3 huruf pertama, lalu tarik sampai B6.',chips:['=','LEFT(',',','3',')'],
 intro:[['r','Ini nomor seri dari lima iklan yang kutemukan. Formatnya: kategori, nomor, kota.'],['sari','LEFT mengambil huruf dari kiri. =LEFT(A2,3) artinya ambil 3 huruf pertama.']],
 hints:['Bentuknya: <code>LEFT(teks, berapa huruf)</code>.','Rumusnya: <code>=LEFT(A2,3)</code>.','Simpan, lalu tarik sampai B6.'],
 win:[['sari','Tiga laptop, satu proyektor, satu kamera. Sama persis dengan jenis barang yang hilang.']]},

{t:'Nomor seri',skill:'MID',goal:'Ambil nomor barang dari tengah nomor seri.',par:75,cols:'AB',rows:6,edit:['B2'],drag:{src:'B2',to:6},kamus:['teks','isi'],
 data:{A1:'Nomor seri di iklan',B1:'Nomor',A2:'LAP-41-JKT',A3:'PRJ-12-JKT',A4:'LAP-44-BDG',A5:'CAM-07-JKT',A6:'LAP-45-JKT'},
 ans:{B2:['41','MID'],B3:['12'],B4:['44'],B5:['07'],B6:['45']},task:'Di B2: =MID(A2,5,2) (mulai huruf ke-5, ambil 2), lalu tarik sampai B6.',chips:['=','MID(',',','5','2',')'],
 intro:[['sari','Nomornya ada di tengah. Pakai MID: =MID(teks, mulai dari huruf ke berapa, berapa huruf).'],['sari','"LAP-41-JKT": L-A-P-strip itu 4 huruf, jadi nomornya mulai di huruf ke-5.']],
 hints:['Hitung posisinya: L(1) A(2) P(3) -(4) 4(5).','Rumusnya: <code>=MID(A2,5,2)</code>.','Simpan, lalu tarik sampai B6.'],
 win:[['r','41, 44, 45... itu nomor laptop yang hilang dari gudang kita. Ditambah proyektor 12 dan kamera 07.'],['darto','Jadi barang kita dijual lagi di internet. Siapa penjualnya?']]},

{t:'Nama penjual',skill:'TRIM + PROPER',goal:'Rapikan nama penjual yang ditulis berantakan.',par:75,cols:'AB',rows:5,edit:['B2'],drag:{src:'B2',to:5},kamus:['teks','isi'],
 data:{A1:'Nama penjual (asli)',B1:'Nama rapi',A2:'  cv SUMBER   rejeki',A3:'CV sumber rejeki ',A4:'toko maju  JAYA',A5:'cv sumber rejeki'},
 ans:{B2:['Cv Sumber Rejeki','PROPER'],B3:['Cv Sumber Rejeki'],B4:['Toko Maju Jaya'],B5:['Cv Sumber Rejeki']},task:'Di B2: =PROPER(TRIM(A2)), lalu tarik sampai B5.',chips:['=','PROPER(','TRIM(',')'],
 intro:[['r','Nama penjualnya ditulis berantakan di tiap iklan. Spasi ke mana-mana, huruf besar kecil campur.'],['sari','TRIM membuang spasi berlebih. PROPER membuat huruf depan tiap kata kapital. Gabungkan: =PROPER(TRIM(A2)).']],
 hints:['TRIM dulu, baru PROPER: <code>PROPER(TRIM(A2))</code>.','Kurungnya ada dua, tutup dua-duanya.','Simpan, lalu tarik sampai B5.'],
 win:[['sari','Tiga dari empat iklan dijual oleh penjual yang sama: Cv Sumber Rejeki.'],['darto','Sumber Rejeki... nama itu saya pernah dengar.']]},

{t:'Rumus kepanjangan',skill:'Detektif: LEFT',goal:'Kategori hasil LEFT kelebihan satu karakter. Perbaiki!',par:60,cols:'AB',rows:6,edit:['B2'],drag:{src:'B2',to:6},kamus:['teks'],boss2:'sari',
 data:{A1:'Nomor seri',B1:'Kategori',A2:'MON-03-JKT',A3:'LAP-41-JKT',A4:'SPK-09-BDG',A5:'LAP-44-BDG',A6:'PRJ-12-JKT',B2:'=LEFT(A2,4)',B3:'=LEFT(A3,4)',B4:'=LEFT(A4,4)',B5:'=LEFT(A5,4)',B6:'=LEFT(A6,4)'},
 ans:{B2:['MON','LEFT'],B3:['LAP'],B4:['SPK'],B5:['LAP'],B6:['PRJ']},task:'Hasil kolom B ikut membawa tanda "-". Perbaiki B2, lalu tarik sampai B6.',chips:['=','LEFT(',',','3',')','Hapus isi'],
 intro:[['sari','Aku coba sendiri, tapi hasilnya "MON-", "LAP-". Ada strip-nya. Kenapa ya?'],
  C(['Sini aku lihat, Mbak.','Mbak Sari minta tolong? Ini hari bersejarah.'],'sari',['Makasih!','Jangan bilang Pak Darto.'],[{sari:1},{sari:1}])],
 hints:['Ketuk B2, rumusnya <code>LEFT(A2,4)</code>.','Kategori hanya 3 huruf, jadi angkanya 3.','Perbaiki jadi <code>=LEFT(A2,3)</code>, lalu tarik sampai B6.'],
 win:[['sari','Nah, bersih. Ternyata cuma kelebihan satu huruf.']]},

{t:'Siapa penjualnya',skill:'XLOOKUP',goal:'Cek apakah Cv Sumber Rejeki ada di daftar pemasok kantor.',par:90,cols:'ABCDE',rows:5,edit:['B2'],kamus:['xlookup'],
 data:{A1:'Dicari',B1:'Status di kantor',A2:'Cv Sumber Rejeki',D1:'Nama pemasok',E1:'Status',D2:'PT Elektronik Jaya',E2:'Pemasok resmi sejak 2019',D3:'Cv Sumber Rejeki',E3:'Pemasok sejak Juni',D4:'Toko Maju Jaya',E4:'Bukan pemasok',D5:'PT Kertas Abadi',E5:'Pemasok resmi sejak 2020'},
 ans:{B2:['Pemasok sejak Juni','XLOOKUP']},task:'Di B2: =XLOOKUP(A2,D2:D5,E2:E5,"Tidak terdaftar").',chips:['=','XLOOKUP(',':',',','"Tidak terdaftar"',')'],
 intro:[['darto','Saya ingat sekarang. Cek daftar pemasok kantor.'],['sari','XLOOKUP itu versi baru VLOOKUP: =XLOOKUP(yang dicari, kolom pencarian, kolom hasil, "kalau tidak ketemu"). Tidak perlu menghitung kolom ke berapa.']],
 hints:['Yang dicari A2, kolom pencarian D2:D5, kolom hasil E2:E5.','Bagian terakhir untuk kalau tidak ketemu: <code>"Tidak terdaftar"</code>.','Rumusnya: <code>=XLOOKUP(A2,D2:D5,E2:E5,"Tidak terdaftar")</code>'],
 win:[['darto','Pemasok sejak Juni. Bulan yang sama saat kecurangan dimulai.'],['r','Jadi barang dicuri dari gudang, dijual di internet, dan perusahaan yang sama juga menjual barang ke kantor kita.'],['sari','Mencuri dari kita, lalu menjual lagi ke kita. Itu jahat sekaligus kreatif.']]},

{t:'Berapa hari',skill:'Selisih tanggal',goal:'Berapa hari sejak barang hilang sampai iklannya muncul?',par:90,cols:'ABCD',rows:5,fmt:{B:'date',C:'date'},edit:['D2'],drag:{src:'D2',to:5},kamus:['tanggal','isi'],
 data:{A1:'Barang',B1:'Hilang',C1:'Iklan muncul',D1:'Selisih (hari)',A2:'Laptop 41',B2:46238,C2:46240,A3:'Proyektor 12',B3:46245,C3:46248,A4:'Kamera 07',B4:46252,C4:46254,A5:'Laptop 45',B5:46259,C5:46261},
 ans:{D2:[2,'-'],D3:[3],D4:[2],D5:[2]},task:'Selisih hari = tanggal iklan − tanggal hilang. Di D2: =C2-B2, lalu tarik sampai D5.',chips:['=','-'],
 intro:[['r','Aku cocokkan tanggal barang hilang dengan tanggal iklannya muncul di internet.'],['sari','Di Excel, tanggal sebenarnya angka. Jadi selisih hari tinggal dikurangkan: =C2-B2.']],
 hints:['Tanggal yang lebih baru dikurangi yang lebih lama.','Rumusnya: <code>=C2-B2</code>.','Simpan, lalu tarik sampai D5.'],
 win:[['r','Selalu 2 atau 3 hari setelah hilang. Barangnya langsung dijual, rapi dan terencana.'],['darto','Laptop 45 hilang tanggal 25 Agustus. Malam Bayu meninggal.']]},

{t:'Harga beli kantor',skill:'Latihan: XLOOKUP + $',goal:'Berapa kantor membayar untuk barang yang ternyata miliknya sendiri?',par:90,cols:'ABCDE',rows:5,fmt:{B:'rp',E:'rp'},edit:['B2'],drag:{src:'B2',to:4},kamus:['xlookup','absolut'],
 data:{A1:'Dibeli kantor',B1:'Harga',A2:'LAP-41',A3:'PRJ-12',A4:'LAP-44',D1:'Kode',E1:'Harga dari Cv Sumber Rejeki',D2:'LAP-41',E2:8500000,D3:'LAP-44',E3:8200000,D4:'PRJ-12',E4:5000000,D5:'CAM-07',E5:3000000},
 absHint:'Hasil bawah salah karena kolomnya ikut bergeser saat ditarik. Kunci dengan $: $D$2:$D$5 dan $E$2:$E$5.',
 ans:{B2:[8500000,'$D$2'],B3:[5000000],B4:[8200000]},task:'Di B2 cari harga A2 dari tabel D2:E5. Kunci kolomnya supaya bisa ditarik sampai B4.',chips:['=','XLOOKUP(',':',',','"-"',')','F4 ($)'],
 intro:[['darto','Saya minta Sari mengambil faktur pembelian dari Cv Sumber Rejeki bulan September.'],['sari','Ternyata kantor membeli laptop dan proyektor dari mereka. Dengan kode yang sama dengan barang yang hilang.']],
 hints:['Rumus B2: <code>=XLOOKUP(A2,$D$2:$D$5,$E$2:$E$5,"-")</code>.','Ketuk D2, tekan <code>:</code>, ketuk D5, lalu tekan <code>F4 ($)</code>. Lakukan juga untuk E2:E5.','Simpan, lalu tarik sampai B4.'],
 win:[['sari','Kantor membayar Rp21,7 juta untuk barang yang sebenarnya milik kantor sendiri.'],['darto','Ini sudah bukan pencurian biasa. Ini penipuan.']]},

{t:'Total ke Sumber Rejeki',skill:'SUMIFS',goal:'Total pembayaran ke Cv Sumber Rejeki khusus bulan Agustus.',par:90,cols:'ABC',rows:8,fmt:{C:'rp'},edit:['C8'],kamus:['sumifs'],
 data:{A1:'Pemasok',B1:'Bulan',C1:'Dibayar',A2:'Cv Sumber Rejeki',B2:'Juni',C2:12000000,A3:'PT Elektronik Jaya',B3:'Juni',C3:8000000,A4:'Cv Sumber Rejeki',B4:'Agustus',C4:16000000,A5:'Cv Sumber Rejeki',B5:'Agustus',C5:10000000,A6:'PT Elektronik Jaya',B6:'Agustus',C6:5000000,A7:'Cv Sumber Rejeki',B7:'Desember',C7:8000000,A8:'Total CV, Agustus'},
 ans:{C8:[26000000,'SUMIFS']},task:'Di C8: =SUMIFS(C2:C7,A2:A7,"Cv Sumber Rejeki",B2:B7,"Agustus").',chips:['=','SUMIFS(',':',',','"Cv Sumber Rejeki"','"Agustus"',')'],
 intro:[['darto','Direksi pasti bertanya: berapa uang yang kita bayarkan ke Cv Sumber Rejeki di bulan terparah, Agustus?'],['sari','SUMIFS seperti SUMIF, tapi syaratnya bisa lebih dari satu: =SUMIFS(yang dijumlah, kolom syarat 1, syarat 1, kolom syarat 2, syarat 2).']],
 hints:['Yang dijumlah C2:C7.','Syarat 1: A2:A7 = "Cv Sumber Rejeki". Syarat 2: B2:B7 = "Agustus".','Rumusnya: <code>=SUMIFS(C2:C7,A2:A7,"Cv Sumber Rejeki",B2:B7,"Agustus")</code>'],
 win:[['darto','Rp26 juta dalam satu bulan.'],['r','Pertanyaannya sekarang: siapa pemilik Cv Sumber Rejeki?']]},

{t:'BOSS: Pemilik rekening',skill:'Ujian 1 Bab 3',boss:true,goal:'Rangga dapat data rekening penjual dari marketplace. Selesaikan dalam 180 detik!',par:0,time:180,ask:true,cols:'ABCDE',rows:8,kamus:['teks','xlookup'],
 data:{A1:'Nomor seri',B1:'Nomor',A2:'LAP-41-JKT',A3:'LAP-44-BDG',A4:'LAP-45-JKT',A5:'CAM-07-JKT',...VEND,A7:'Pemilik rekening CV',A8:'Inisial'},
 phases:[
  {task:'Tahap 1/3: di B2 ambil 2 angka nomor barang dari tengah A2, lalu tarik sampai B5.',edit:['B2'],drag:{src:'B2',to:5},chips:['=','MID(',',','5','2',')'],ans:{B2:['41','MID'],B3:['44'],B4:['45'],B5:['07']},done:['r','Nomor cocok semua. Sekarang pemilik rekeningnya.']},
  {task:'Tahap 2/3: di B7 cari pemilik rekening "Cv Sumber Rejeki" dari tabel D2:E4.',edit:['B7'],chips:['=','XLOOKUP(',':',',','"Cv Sumber Rejeki"',')'],ans:{B7:['W. Santoso','XLOOKUP']},done:['sari','W. Santoso... Ambil huruf depannya.']},
  {task:'Tahap 3/3: di B8 ambil huruf pertama dari nama di B7.',edit:['B8'],chips:['=','LEFT(',',','1',')'],ans:{B8:['W','LEFT']}}],
 intro:[['sys','Senin, pukul 16.30.'],['r','Pihak marketplace mau memberi data rekening penjual setelah aku lapor ada barang curian. Tapi aksesnya cuma 3 menit.'],
  C(['Ayo, cepat!','Tiga menit? Kayak masak mi instan.'],'r',['Ayo!','...Tolong fokus. Tapi iya, mirip.'],[{rangga:1},{rangga:1}])],
 hints:['Tahap 1: <code>=MID(A2,5,2)</code>, tarik sampai B5.','Tahap 2: <code>=XLOOKUP("Cv Sumber Rejeki",D2:D4,E2:E4)</code>.','Tahap 3: <code>=LEFT(B7,1)</code>.'],
 win:[['sys','W.'],['darto','W. Santoso. Nama lengkap Pak Wiryo adalah... Wiryo Santoso.'],['sari','Inisial di sheet Bayu waktu itu juga W.'],['darto','Saya akan lapor ke direksi besok pagi. Dengan data, bukan perasaan.'],['darto','Ngomong-ngomong, mesin kopi masih rusak. Developer game ini juga masih menerima traktiran. Tombolnya di bawah.']]},

// ===== SELASA (hari ke-9) =====
{t:'Angka kembar',skill:'Hapus duplikat',goal:'Temukan cara angka di sistem dibuat lebih besar.',par:75,cols:'ABC',rows:9,edit:[],dup:{r1:2,r2:9,expect:3},kamus:['duplikat'],
 data:{A1:'Tanggal input',B1:'Barang',C1:'Jumlah masuk',A2:'01 Jun',B2:'Laptop',C2:4,A3:'01 Jun',B3:'Laptop',C3:4,A4:'08 Jun',B4:'Proyektor',C4:2,A5:'15 Jun',B5:'Laptop',C5:2,A6:'15 Jun',B6:'Laptop',C6:2,A7:'22 Jun',B7:'Kamera',C7:3,A8:'22 Jun',B8:'Kamera',C8:3,A9:'29 Jun',B9:'Monitor',C9:2},
 task:'Ada baris yang diinput dua kali. Buka menu Data › Hapus Duplikat.',
 intro:[['sys','Selasa, pukul 08.00.'],['darto','Rapat dengan direksi ditunda ke Kamis. Direktur Operasional sedang di luar kota.'],['r','Sambil menunggu, ayo cari tahu cara angka stok di sistem dibuat lebih besar dari aslinya.'],['sari','Coba lihat data barang masuk bulan Juni. Ada yang aneh: beberapa baris kembar.']],
 hints:['Baris kembar: isinya sama persis di semua kolom.','Tekan tombol <code>Data › Hapus Duplikat</code>.','Excel menyimpan satu baris asli dan menghapus kembarannya.'],
 win:[['sari','Tiga baris kembar! Barang masuk dicatat dua kali, jadi stok di sistem terlihat lebih banyak.'],['r','Jadi selisihnya bisa diambil tanpa ketahuan. Di atas kertas, stoknya tetap cukup.']]},

{t:'Tandai yang dobel',skill:'Latihan: IF + COUNTIF + $',goal:'Tandai transaksi yang dobel tanpa menghapusnya, untuk bukti.',par:120,cols:'AB',rows:8,edit:['B2'],drag:{src:'B2',to:8},kamus:['if','countif','absolut'],
 data:{A1:'Kode transaksi',B1:'Status',A2:'TRX-01',A3:'TRX-02',A4:'TRX-02',A5:'TRX-03',A6:'TRX-04',A7:'TRX-04',A8:'TRX-05'},
 absHint:'Baris bawah salah karena rentang COUNTIF ikut bergeser. Kunci dengan $: $A$2:$A$8.',
 ans:{B2:['Aman','$A$2'],B3:['Dobel'],B4:['Dobel'],B5:['Aman'],B6:['Dobel'],B7:['Dobel'],B8:['Aman']},task:'Di B2 tulis "Dobel" kalau kode A2 muncul lebih dari sekali di A2:A8, selain itu "Aman". Tarik sampai B8.',chips:['=','IF(','COUNTIF(',':',',','>','1','"Dobel"','"Aman"',')','F4 ($)'],
 intro:[['darto','Jangan dihapus dulu. Untuk bukti, saya perlu yang dobel ditandai.'],['sari','Hitung berapa kali kode muncul. Kalau lebih dari sekali, berarti dobel. Gabungkan IF dan COUNTIF, dan jangan lupa kunci rentangnya.']],
 hints:['COUNTIF menghitung berapa kali kode A2 muncul di seluruh kolom.','Rentangnya harus dikunci: <code>$A$2:$A$8</code>.','Rumusnya: <code>=IF(COUNTIF($A$2:$A$8,A2)>1,"Dobel","Aman")</code>'],
 win:[['darto','Semua transaksi dobel diinput dari akun lama saya. Akun yang seharusnya sudah mati sejak Juni.'],['r','Akun itu aktif lagi setiap Selasa malam. Aku akan cari dari komputer mana.']]},

{t:'Ringkasan untuk direksi',skill:'Pivot sederhana',goal:'Ringkas kerugian per bulan dalam satu tabel kecil.',par:90,cols:'ABCDEF',rows:13,fmt:{C:'rp',F:'rp'},edit:[],pivot:{rows:'A',val:'C',agg:'SUM',out:'E',out2:'F'},kamus:['pivot'],
 data:{A1:'Bulan',B1:'Barang',C1:'Nilai selisih',A2:'Juni',B2:'Laptop',C2:8000000,A3:'Juni',B3:'Proyektor',C3:4000000,A4:'Juli',B4:'Laptop',C4:32000000,A5:'Juli',B5:'Printer',C5:6000000,A6:'Juli',B6:'Proyektor',C6:10000000,A7:'Juli',B7:'Kamera',C7:9000000,A8:'Juli',B8:'Monitor',C8:6000000,A9:'Agustus',B9:'Laptop',C9:16000000,A10:'Agustus',B10:'Proyektor',C10:10000000,A11:'Agustus',B11:'Kamera',C11:9000000,A12:'Agustus',B12:'Laptop',C12:16000000,A13:'Desember',B13:'Laptop',C13:8000000},
 task:'Buka Sisipkan › PivotTable, kelompokkan berdasarkan Bulan, angka dari Nilai selisih, dan pilih Jumlahkan.',
 intro:[['darto','Direksi tidak mau membaca dua belas baris. Mereka mau satu tabel kecil: total kerugian per bulan.'],['sari','Itu gunanya pivot: mengelompokkan dan menjumlahkan otomatis, tanpa rumus.']],
 hints:['Tekan <code>Sisipkan › PivotTable</code>.','Kelompokkan: <code>Bulan</code>. Angka: <code>Nilai selisih</code>.','Pilih <code>Jumlahkan</code>, lalu Buat.'],
 win:[['darto','Juni 12 juta, Juli 63 juta, Agustus 51 juta, Desember 8 juta. Jelas.'],['sari','Total Rp134 juta. Pantas Bayu tidak bisa diam.']]},

{t:'Grafik kerugian',skill:'Grafik',goal:'Buat grafik supaya direksi langsung paham polanya.',par:60,cols:'AB',rows:9,fmt:{B:'rp'},edit:[],chart:{x:'A',y:'B',r1:2,r2:9,type:'line'},kamus:['grafik'],
 data:{A1:'Bulan',B1:'Kerugian',A2:'Mei',B2:0,A3:'Juni',B3:12000000,A4:'Juli',B4:63000000,A5:'Agustus',B5:51000000,A6:'September',B6:0,A7:'Oktober',B7:0,A8:'November',B8:0,A9:'Desember',B9:8000000},
 task:'Buka Sisipkan › Bagan dan pilih jenis yang paling tepat untuk melihat naik-turun dari bulan ke bulan.',
 intro:[['darto','Satu gambar lebih kuat dari seribu angka. Buatkan grafiknya.'],['sari','Untuk naik-turun dari waktu ke waktu, grafik garis paling pas. Grafik kolom untuk membandingkan, lingkaran untuk bagian dari keseluruhan.']],
 hints:['Buka menu <code>Sisipkan › Bagan</code>.','Datanya per bulan, jadi yang dilihat adalah tren.','Pilih <code>Garis</code>.'],
 win:[['r','Lihat. Naik tajam Juni sampai Agustus, lalu nol tiga bulan setelah Bayu meninggal, dan naik lagi minggu lalu.'],['sari','Seperti pelakunya menunggu suasana tenang dulu.']]},

{t:'Harga yang meleset',skill:'Detektif: XLOOKUP',goal:'Harga laptop di laporan salah. Cari kesalahan rumusnya.',par:75,cols:'ABCDE',rows:5,fmt:{B:'rp',E:'rp'},edit:['B2'],kamus:['xlookup'],boss2:'sari',
 data:{A1:'Kode',B1:'Harga',A2:'LAP-44',D1:'Kode',E1:'Harga',D2:'PRJ-12',E2:5000000,D3:'LAP-41',E3:8500000,D4:'LAP-44',E4:8200000,D5:'CAM-07',E5:3000000,B2:'=XLOOKUP(A2,D2:D5,E3:E6,"-")'},
 ans:{B2:[8200000,'XLOOKUP']},task:'Harga LAP-44 seharusnya Rp8.200.000, tapi muncul Rp3.000.000. Perbaiki rumus di B2.',chips:['=','XLOOKUP(',':',',','"-"',')','Hapus isi'],
 intro:[['sari','Laporan untuk direksi bilang harga LAP-44 cuma Rp3 juta. Padahal di faktur Rp8,2 juta.'],['sari','Coba ketuk B2. Perhatikan: kolom pencarian dan kolom hasil harus dimulai di baris yang sama.']],
 hints:['Kolom pencarian D2:D5, tapi kolom hasilnya E3:E6. Bergeser satu baris.','Kolom hasil seharusnya <code>E2:E5</code>.','Rumusnya: <code>=XLOOKUP(A2,D2:D5,E2:E5,"-")</code>'],
 win:[['sari','Rp8,2 juta. Hampir saja laporan kita salah di depan direksi.'],['darto','Satu sel salah bisa membuat seluruh laporan diragukan. Terima kasih.']]},

{t:'Kode kilat',skill:'Kilat: LEFT',goal:'Satpam butuh kategori barang di truk yang mau keluar. 60 detik!',par:0,time:60,cols:'AB',rows:7,edit:['B2'],drag:{src:'B2',to:7},kamus:['teks'],
 data:{A1:'Nomor seri di truk',B1:'Kategori',A2:'KRT-01-JKT',A3:'LAP-46-JKT',A4:'KRT-02-JKT',A5:'LAP-47-JKT',A6:'TNT-05-JKT',A7:'LAP-48-JKT'},
 ans:{B2:['KRT','LEFT'],B3:['LAP'],B4:['KRT'],B5:['LAP'],B6:['TNT'],B7:['LAP']},task:'Di B2 ambil 3 huruf kategori dari A2, lalu tarik sampai B7. Cepat!',chips:['=','LEFT(',',','3',')'],
 intro:[['sys','Selasa, pukul 16.55.'],['r','Satpam menahan truk pengiriman yang mau keluar gudang. Katanya isinya kertas dan tinta. Cek kategorinya, cepat!']],
 hints:['<code>=LEFT(A2,3)</code>.','Simpan, lalu tarik sampai B7.','Lihat berapa yang kategorinya LAP.'],
 win:[['r','Tiga laptop disembunyikan di antara kardus kertas. Satpam menahan truknya.'],['darto','Surat jalan truk itu ditandatangani... Pak Wiryo.']]},

{t:'Iklan per penjual',skill:'Latihan: pivot hitung',goal:'Berapa iklan barang kantor dari setiap penjual?',par:75,cols:'ABCDE',rows:7,edit:[],pivot:{rows:'A',val:'B',agg:'COUNT',out:'D',out2:'E'},kamus:['pivot'],
 data:{A1:'Penjual',B1:'Barang',A2:'Cv Sumber Rejeki',B2:'Laptop 41',A3:'Toko Maju Jaya',B3:'Speaker',A4:'Cv Sumber Rejeki',B4:'Laptop 44',A5:'Cv Sumber Rejeki',B5:'Kamera 07',A6:'PT Gadget Murah',B6:'Monitor',A7:'Cv Sumber Rejeki',B7:'Laptop 45'},
 task:'Buat PivotTable: kelompokkan berdasarkan Penjual, angka dari Barang, pilih Hitung banyaknya.',
 intro:[['r','Aku menemukan beberapa penjual lain. Bisa jadi bukan cuma satu pelaku.'],['sari','Pivot juga bisa menghitung banyaknya, bukan cuma menjumlahkan.']],
 hints:['Kelompokkan: <code>Penjual</code>.','Angka dari: <code>Barang</code>.','Pilih <code>Hitung banyaknya</code>.'],
 win:[['r','Cv Sumber Rejeki 4 iklan. Yang lain masing-masing cuma 1, dan barangnya beda dari daftar kita.'],['sari','Berarti pelakunya fokus di satu jalur.']]},

// ===== RABU (hari ke-10) =====
{t:'Daftar hadir direksi',skill:'Latihan: PROPER + &',goal:'Rapikan nama peserta rapat direksi hari Kamis.',par:90,cols:'ABC',rows:5,edit:['C2'],drag:{src:'C2',to:5},kamus:['teks','gabung'],boss2:'sari',
 data:{A1:'Nama depan',B1:'Nama belakang',C1:'Nama lengkap',A2:'gunawan',B2:'HARTONO',A3:'darto',B3:'susilo',A4:'RATNA',B4:'dewi',A5:'wiryo',B5:'santoso'},
 ans:{C2:['Gunawan Hartono','PROPER'],C3:['Darto Susilo'],C4:['Ratna Dewi'],C5:['Wiryo Santoso']},task:'Di C2 gabungkan nama depan dan belakang dengan spasi, huruf depan kapital. Tarik sampai C5.',chips:['=','PROPER(',')','&','" "'],
 intro:[['sys','Rabu, pukul 09.00.'],['sari','Aku disuruh siapkan daftar hadir rapat direksi besok. Namanya diketik asal-asalan.'],
  C(['Siap, aku bantu.','Pak Wiryo diundang ke rapat yang membahas dirinya sendiri?'],'sari',['Makasih!','Iya. Pak Darto bilang biar dia bisa menjelaskan.'],[{sari:1},{sari:1}])],
 hints:['PROPER untuk tiap nama, lalu sambung dengan spasi.','Rumusnya: <code>=PROPER(A2)&" "&PROPER(B2)</code>.','Simpan, lalu tarik sampai C5.'],
 win:[['sari','Rapi. Gunawan Hartono itu Direktur Operasional. Yang meminta rapatnya ditunda.']]},

{t:'Absen hari ini',skill:'Kilat: XLOOKUP',goal:'Pak Wiryo tidak terlihat sejak pagi. Cek absensinya, 60 detik!',par:0,time:60,cols:'ABCDE',rows:6,edit:['B2'],kamus:['xlookup'],
 data:{A1:'Dicari',B1:'Status hari ini',A2:'Pak Wiryo',D1:'Nama',E1:'Status',D2:'Pak Darto',E2:'Hadir',D3:'Sari',E3:'Hadir',D4:'Rangga',E4:'Hadir',D5:'Pak Wiryo',E5:'Cuti mendadak (diajukan semalam)',D6:'Andi',E6:'Hadir'},
 ans:{B2:['Cuti mendadak (diajukan semalam)','XLOOKUP']},task:'Di B2 cari status A2 dari tabel D2:E6 (kalau tidak ketemu, tulis "-"). Cepat!',chips:['=','XLOOKUP(',':',',','"-"',')'],
 intro:[['r','Pak Wiryo tidak terlihat sejak pagi. HRD baru membuka sistem absensi 1 menit lagi, setelah itu terkunci untuk rekap.']],
 hints:['Yang dicari A2, pencarian D2:D6, hasil E2:E6.','<code>=XLOOKUP(A2,D2:D6,E2:E6,"-")</code>.','Cepat sebelum terkunci!'],
 win:[['darto','Cuti mendadak, diajukan semalam. Setelah truknya ditahan satpam.'],['sari','Kabur?'],['darto','Kita tidak menuduh. Kita siapkan laporan.']]},

{t:'BOSS FINAL: Laporan malam',skill:'Ujian akhir Bab 3',boss:true,goal:'Rabu malam. Siapkan laporan final untuk rapat direksi besok pagi.',par:0,time:180,night:true,cols:'ABCDEF',rows:10,fmt:{C:'rp',F:'rp'},kamus:['duplikat','pivot','grafik'],
 data:{A1:'Tanggal',B1:'Barang',C1:'Nilai selisih',A2:'01 Des',B2:'Laptop',C2:8000000,A3:'01 Des',B3:'Laptop',C3:8000000,A4:'01 Des',B4:'Kardus',C4:25000,A5:'01 Des',B5:'Kardus',C5:25000,A6:'01 Des',B6:'Lakban',C6:60000},
 phases:[
  {task:'Tahap 1/3: hapus baris kembar dari tabel.',edit:[],dup:{r1:2,r2:6,expect:2},done:['darto','Bersih. Sekarang ringkas per barang.']},
  {task:'Tahap 2/3: buat ringkasan per Barang, angka dari Nilai selisih, Jumlahkan.',edit:[],pivot:{rows:'B',val:'C',agg:'SUM',out:'E',out2:'F',end:6},done:['darto','Terakhir, grafik untuk membandingkan antar barang.']},
  {task:'Tahap 3/3: buat grafik dari ringkasan untuk membandingkan antar barang.',edit:[],chart:{x:'E',y:'F',r1:2,r2:4,type:'bar'}}],
 intro:[['sys','Rabu, pukul 20.10. Kamu, Rangga, dan Pak Darto masih di kantor.'],['darto','Data minggu ini juga ada baris kembar. Bersihkan, ringkas, dan buat grafiknya. Rapat jam 8 pagi.'],
  C(['Kita selesaikan malam ini.','Pak, kalau laporan ini beres, saya boleh minta nasi padang?'],'darto',['Bagus.','...Boleh. Saya yang traktir. Sekali ini saja.'],[{darto:1},{darto:2}])],
 hints:['Tahap 1: tekan <code>Data › Hapus Duplikat</code>.','Tahap 2: pivot, Barang, Nilai selisih, Jumlahkan.','Tahap 3: untuk membandingkan antar barang, pilih <code>Kolom</code>.'],
 win:[['darto','Laporan siap. Besok pagi kita bawa ke direksi.']],
 ending:{cell:'A9',text:'dia hanya disuruh.'},
 after:[['sys','Lampu kantor berkedip sekali. Sel A9 terisi sendiri: "dia hanya disuruh."'],['r','Disuruh... siapa?'],['darto','(telepon berdering) ...Baik, Pak.'],['darto','Itu Pak Gunawan, Direktur Operasional. Katanya: "Besok jangan bawa laporan apa pun ke rapat. Kita bicara berdua dulu."'],['r','Dari mana beliau tahu kita sedang menyiapkan laporan?'],['sari','(pesan masuk) Aku baru ingat. Cv Sumber Rejeki didaftarkan sebagai pemasok bulan Juni... atas persetujuan Direktur Operasional.'],
  {ifRel:['rangga',12],line:['r','{nama}, apa pun yang terjadi besok, aku di pihakmu.']},
  {ifRel:['darto',10],line:['darto','{nama}, laporan ini tetap saya bawa. Saya tidak akan diam seperti dulu.']},
  ['sys','Bersambung ke Bab 4.']]}
];
const KAMUS_B3=[
{id:'teks',n:'LEFT, RIGHT, MID: mengambil sebagian teks',bab:'Bab 3',what:'Mengambil beberapa huruf dari kiri, kanan, atau tengah teks.',how:['=LEFT(A2,3) mengambil 3 huruf pertama.','=RIGHT(A2,3) mengambil 3 huruf terakhir.','=MID(A2,5,2) mulai dari huruf ke-5, ambil 2 huruf.','TRIM membuang spasi berlebih, PROPER membuat huruf depan kapital.'],data:{A1:'Kode',A2:'LAP-41-JKT'},f:'=MID(A2,5,2)'},
{id:'xlookup',n:'XLOOKUP: pencarian versi baru',bab:'Bab 3',what:'Mencari di satu kolom dan mengambil hasil dari kolom lain. Tidak perlu menghitung kolom ke berapa, dan bisa diberi pesan kalau tidak ketemu.',how:['=XLOOKUP(yang dicari, kolom pencarian, kolom hasil, "kalau tidak ketemu")','Kolom pencarian dan kolom hasil harus sama panjang dan dimulai di baris yang sama.'],data:{A1:'Kode',B1:'Nama',A2:'K-01',B2:'Sari',A3:'K-02',B3:'Rangga'},f:'=XLOOKUP("K-02",A2:A3,B2:B3,"Tidak ada")'},
{id:'tanggal',n:'Tanggal dan selisih hari',bab:'Bab 3',what:'Di Excel, tanggal sebenarnya angka. Jadi selisih hari cukup dengan pengurangan.',how:['=C2-B2 memberi jumlah hari di antara dua tanggal.','Tanggal yang lebih baru dikurangi yang lebih lama.']},
{id:'sumifs',n:'SUMIFS: menjumlahkan dengan banyak syarat',bab:'Bab 3',what:'Seperti SUMIF, tapi syaratnya bisa lebih dari satu.',how:['=SUMIFS(yang dijumlah, kolom syarat 1, syarat 1, kolom syarat 2, syarat 2)','Urutannya berbeda dengan SUMIF: kolom yang dijumlah ditulis paling depan.'],data:{A1:'Jenis',B1:'Bulan',C1:'Nilai',A2:'Buah',B2:'Jan',C2:5,A3:'Buah',B3:'Feb',C3:7,A4:'Sayur',B4:'Jan',C4:3},f:'=SUMIFS(C2:C4,A2:A4,"Buah",B2:B4,"Jan")'},
{id:'duplikat',n:'Hapus duplikat',bab:'Bab 3',what:'Menghapus baris yang isinya sama persis, dan menyisakan satu baris asli.',how:['Pilih tabelnya, buka menu Data, tekan Hapus Duplikat.','Kalau perlu bukti, tandai dulu dengan =IF(COUNTIF($A$2:$A$9,A2)>1,"Dobel","Aman").']},
{id:'pivot',n:'Pivot: ringkasan otomatis',bab:'Bab 3',what:'Mengelompokkan data lalu menjumlahkan atau menghitung banyaknya, tanpa menulis rumus.',how:['Buka menu Sisipkan, tekan PivotTable.','Pilih kolom untuk dikelompokkan (misalnya Bulan).','Pilih kolom angka (misalnya Nilai).','Pilih Jumlahkan atau Hitung banyaknya.']},
{id:'grafik',n:'Grafik',bab:'Bab 3',what:'Mengubah angka jadi gambar supaya polanya cepat terlihat.',how:['Buka menu Sisipkan, lalu pilih jenis di bagian Bagan.','Garis: naik-turun dari waktu ke waktu.','Kolom: membandingkan beberapa hal.','Lingkaran: bagian dari keseluruhan.']}
];

const BAB=[{n:1,t:'Dasar-dasar Excel',sub:'Tiga hari pertama di kantor.',lv:LV1},{n:2,t:'JANGAN_DIBUKA',sub:'Kamis dan Jumat: membuka catatan terakhir Bayu.',lv:LV2},{n:3,t:'Sang Kepala Gudang',sub:'Senin sampai Rabu: mengikuti jejak barang yang hilang.',lv:LV3}];
let bab=1,LV=LV1;
function setBab(n){bab=n;LV=BAB[n-1].lv}
const KAMUS_BARU=[
{id:'isi',n:'Tarik-isi (fill handle)',bab:'Bab 1',what:'Kotak kecil di pojok kanan bawah sel. Ditarik ke bawah untuk menyalin isi atau rumus ke banyak sel sekaligus.',how:['Pilih sel yang sudah berisi rumus.','Tekan dan tahan kotak kecil di pojok kanan bawahnya.','Geser ke bawah sampai baris terakhir, lalu lepaskan.','Rumus menyesuaikan barisnya sendiri: B2 jadi B3, B4, dan seterusnya. Kalau ada yang tidak boleh ikut bergeser, kunci dengan $.','Jalan pintas: ketuk dua kali (klik dua kali) kotak kecilnya. Excel mengisi otomatis sampai baris terakhir data di kolom sebelahnya.']},
{id:'seri',n:'Isi seri: angka dan hari berurutan',bab:'Bab 1',what:'Excel bisa melanjutkan urutan: 1, 2, 3 atau Senin, Selasa, Rabu.',how:['Nama hari dan bulan langsung berurutan saat ditarik.','Angka awalnya tersalin sama. Pilih "Isi seri" agar jadi 1, 2, 3.']},
{id:'counta',n:'COUNTA: menghitung sel yang terisi',bab:'Bab 1',what:'Menghitung semua sel yang tidak kosong, termasuk teks. Bedanya dengan COUNT: COUNT hanya menghitung angka.',how:['Tulis =COUNTA(A2:A5).','Contoh di bawah: 3 sel terisi.'],data:{A1:'Konfirmasi',A2:'Hadir',A3:'Tidak',A5:'Hadir'},f:'=COUNTA(A2:A5)'},
{id:'filter',n:'Filter: menampilkan data tertentu',bab:'Bab 1',what:'Menyembunyikan sementara baris yang tidak sesuai pilihan. Datanya tidak terhapus.',how:['Pilih kolom yang mau disaring.','Buka menu Data, tekan Filter, lalu pilih isi yang mau ditampilkan.','Tekan Hapus Filter untuk menampilkan semua lagi.']},
{id:'persen',n:'Persen (%)',bab:'Bab 2',what:'Persen = bagian dibagi total. Tanda % juga langsung dihitung: 10% sama dengan 0,1.',how:['Persentase: =bagian/total, lalu tampilkan dalam %.','Potongan 10%: =A2*10%.'],data:{A1:'Harga',A2:200000},f:'=A2*10%'},
{id:'absolut',n:'Sel tetap dengan tanda $',bab:'Bab 1',what:'Tanda $ mengunci sel supaya tidak ikut bergeser saat rumus ditarik.',how:['$D$2 artinya kolom D dan baris 2 dikunci.','Di komputer, tekan F4 setelah memilih sel untuk memasang $.','Tanpa $, D2 akan bergeser jadi D3, D4, dan seterusnya.'],data:{A1:'Penjualan',B1:'Persen',A2:2000000,B2:0.05},f:'=A2*$B$2'},
{id:'gabung',n:'Gabung teks dengan &',bab:'Bab 3',what:'Tanda & menyambung isi beberapa sel menjadi satu teks.',how:['=A2&B2 menempel tanpa spasi.','=A2&" "&B2 memberi spasi di tengah.'],data:{A1:'Depan',B1:'Belakang',A2:'Sari',B2:'Rahma'},f:'=A2&" "&B2'}
];

const KAMUS_ALL=[
{id:'edit',n:'Mengubah dan menghapus isi sel',bab:'Bab 1',what:'Isi sel bisa diganti kapan saja.',how:['Pilih sel yang mau diubah.','Tekan Hapus isi (di komputer: tombol Delete), lalu isi yang baru.','Pindah ke sel lain atau tekan ✓ untuk menyimpan.']},
{id:'count',n:'COUNT: menghitung sel berisi angka',bab:'Bab 1',what:'Menghitung berapa sel yang berisi angka. Sel kosong dan teks tidak dihitung.',how:['Tulis =COUNT(A2:A5).','Contoh di bawah: ada 3 sel berisi angka.'],data:{A1:'Iuran',A2:20000,A4:20000,A5:20000},f:'=COUNT(A2:A5)'},
{id:'sel',n:'Sel dan alamat sel',bab:'Bab 1',what:'Sel adalah satu kotak di tabel. Alamatnya = huruf kolom + nomor baris.',how:['Kolom ditandai huruf (A, B, C) di bagian atas.','Baris ditandai angka (1, 2, 3) di sisi kiri.','B2 artinya kolom B, baris 2.'],data:{A1:'Buah',B1:'Harga',A2:'Apel',B2:5000,A3:'Jeruk',B3:3000},f:'=B2'},
{id:'rumus',n:'Rumus dasar: + − × ÷',bab:'Bab 1',what:'Rumus selalu diawali tanda =. Tambah pakai +, kurang pakai −, kali pakai *, bagi pakai /.',how:['Ketik = di sel jawaban.','Ketuk sel pertama, ketik tanda hitungnya, ketuk sel kedua.','Contoh: =A2*B2 artinya isi A2 dikali isi B2.'],data:{A1:'Harga',B1:'Jumlah',A2:5000,B2:3},f:'=A2*B2'},
{id:'salin',n:'Menyalin rumus ke bawah',bab:'Bab 1',what:'Satu rumus bisa dipakai untuk banyak baris. Excel otomatis menyesuaikan nomor barisnya.',how:['Tulis rumus di baris pertama, misalnya =A2*B2.','Saat disalin ke baris 3, rumusnya berubah sendiri menjadi =A3*B3.','Di game ini, penyalinan terjadi otomatis.'],data:{A1:'Harga',B1:'Jumlah',A2:5000,B2:3,A3:2000,B3:4},f:'=A3*B3'},
{id:'sum',n:'SUM: menjumlahkan',bab:'Bab 1',what:'Menjumlahkan semua angka dalam satu rentang.',how:['Rentang ditulis dengan titik dua: A2:A4 artinya A2 sampai A4.','Tulis =SUM(A2:A4).'],data:{A1:'Nilai',A2:10,A3:20,A4:30},f:'=SUM(A2:A4)'},
{id:'average',n:'AVERAGE: rata-rata',bab:'Bab 1',what:'Menghitung rata-rata: jumlah semua angka dibagi banyaknya angka.',how:['Tulis =AVERAGE(A2:A4).','(10 + 20 + 30) ÷ 3 = 20.'],data:{A1:'Nilai',A2:10,A3:20,A4:30},f:'=AVERAGE(A2:A4)'},
{id:'maxmin',n:'MAX dan MIN: terbesar dan terkecil',bab:'Bab 1',what:'MAX mencari angka paling besar. MIN mencari angka paling kecil.',how:['Tulis =MAX(A2:A4) untuk angka terbesar.','Ganti jadi =MIN(A2:A4) untuk angka terkecil.'],data:{A1:'Nilai',A2:10,A3:20,A4:30},f:'=MAX(A2:A4)'},
{id:'sort',n:'Sort: mengurutkan data',bab:'Bab 1',what:'Mengurutkan baris tabel berdasarkan satu kolom, dari kecil ke besar atau sebaliknya.',how:['Pilih kolom yang jadi patokan urutan.','Buka Data, tekan Urutkan A→Z (kecil ke besar) atau Urutkan Z→A (besar→kecil.','Satu baris ikut pindah utuh, datanya tidak tercampur.']},
{id:'if',n:'IF: kalau... maka...',bab:'Bab 2',what:'Memberi hasil berbeda tergantung syarat.',how:['Bentuknya: =IF(syarat, hasil kalau benar, hasil kalau salah).','Teks ditulis di dalam tanda kutip, misalnya "Lulus".'],data:{A1:'Nilai',A2:80},f:'=IF(A2>=70,"Lulus","Tidak")'},
{id:'countif',n:'COUNTIF: menghitung yang cocok',bab:'Bab 2',what:'Menghitung berapa sel yang isinya cocok dengan syarat.',how:['Bentuknya: =COUNTIF(rentang, "yang dicari").','Contoh: menghitung berapa kali Apel muncul.'],data:{A1:'Buah',A2:'Apel',A3:'Jeruk',A4:'Apel',A5:'Mangga'},f:'=COUNTIF(A2:A5,"Apel")'}
];
const KAMUS=(()=>{const a=[...KAMUS_ALL.filter(k=>!KAMUS_B2.some(b=>b.id===k.id))];const at=a.findIndex(k=>k.id==='sum');a.splice(at>0?at:a.length,0,...KAMUS_BARU.filter(k=>!['counta','filter','persen','absolut','gabung'].includes(k.id)));a.push(...KAMUS_BARU.filter(k=>['counta','filter','persen','absolut','gabung'].includes(k.id)));return a.filter(k=>k.id!=='salin'&&k.id!=='if'&&k.id!=='countif'&&k.id!=='persen').concat(a.filter(k=>k.id==='if'||k.id==='countif'||k.id==='persen'),KAMUS_B2,KAMUS_B3)})();

// ---------- mesin rumus ----------
let cells={},SPILL={},SPILLERR={},NAMES={};
const isNum=v=>typeof v==='number';
function normF(s,rumus){s=String(s).replace(/[\u201C\u201D\u201E\u201F\u2033\uFF02]/g,'"');if(!rumus&&s[0]!=='=')return s;let o='',q=false,br=0;for(const c of s){if(c==='"')q=!q;else if(!q&&c==='{')br++;else if(!q&&c==='}')br--;o+=(!q&&!br&&c===';')?',':c}return o}
function tok(s){s=normF(s,true);const t=[];let i=0;while(i<s.length){const c=s[i],rest=s.slice(i);let m;
 if(c===' '){i++;continue}
 if(c==='"'){const j=s.indexOf('"',i+1);if(j<0)throw'#ERROR!';t.push({k:'s',v:s.slice(i+1,j)});i=j+1;continue}
 if(m=rest.match(/^\d+(\.\d+)?%?/)){t.push({k:'n',v:m[0].endsWith('%')?parseFloat(m[0])/100:parseFloat(m[0])});i+=m[0].length;continue}
 if(m=rest.match(/^(TRUE|FALSE|BENAR|SALAH)(?![A-Za-z0-9(])/i)){t.push({k:'b',v:/^(TRUE|BENAR)$/i.test(m[0])});i+=m[0].length;continue}
 if(m=rest.match(/^[A-Za-z][A-Za-z0-9.]*(?=\s*\()/)){t.push({k:'f',v:m[0].toUpperCase()});i+=m[0].length;continue}
 if(m=rest.match(/^\$?([A-Za-z])\$?(\d+)(?![A-Za-z0-9_])/)){t.push({k:'r',v:m[1].toUpperCase()+m[2]});i+=m[0].length;continue}
 if((m=rest.match(/^[A-Za-z_][A-Za-z0-9_]*/))&&NAMES[m[0].toUpperCase()]){t.push({k:'nm',v:m[0].toUpperCase()});i+=m[0].length;continue}
 if(/^[A-Za-z_][A-Za-z0-9_]*/.test(rest))throw'#NAME?';
 if(m=rest.match(/^(<=|>=|<>|[-+*\/&=<>(),:{};])/)){t.push({k:'o',v:m[0]});i+=m[0].length;continue}
 throw'#ERROR!'}return t}
function expand(a,b){const c1=a.charCodeAt(0),c2=b.charCodeAt(0),r1=+a.slice(1),r2=+b.slice(1),o=[];
 for(let c=Math.min(c1,c2);c<=Math.max(c1,c2);c++)for(let r=Math.min(r1,r2);r<=Math.max(r1,r2);r++)o.push(String.fromCharCode(c)+r);return o}
function num(v){if(v===''||v==null)return 0;if(typeof v==='boolean')return v?1:0;if(isNum(v))return v;if(v.range)throw'#VALUE!';const n=Number(v);if(isNaN(n))throw'#VALUE!';return n}
const str=v=>typeof v==='boolean'?(v?'TRUE':'FALSE'):String(v);
function cmp(a,b,o){if(a==='')a=isNum(b)?0:'';if(b==='')b=isNum(a)?0:'';
 if(!(isNum(a)&&isNum(b))){a=str(a).toLowerCase();b=str(b).toLowerCase()}
 return o==='='?a===b:o==='<>'?a!==b:o==='<'?a<b:o==='>'?a>b:o==='<='?a<=b:a>=b}
function nums(args){const o=[];for(const a of args){if(a&&a.range)a.range.forEach(x=>isNum(x)&&o.push(x));else o.push(num(a))}return o}
function crit(cr){let op='=';if(typeof cr==='string'){const m=cr.match(/^(<=|>=|<>|<|>|=)(.*)$/);if(m){op=m[1];cr=m[2]}if(cr!==''&&!isNaN(Number(cr)))cr=Number(cr);else if((op==='='||op==='<>')&&/[*?]/.test(cr)){const re=new RegExp('^'+cr.replace(/[.+^${}()|[\]\\]/g,'\\$&').replace(/\*/g,'.*').replace(/\?/g,'.')+'$','i');return x=>x!==''&&(op==='='?re.test(str(x)):!re.test(str(x)))}}return x=>x!==''&&cmp(x,cr,op)}
function rowsOf(R){const nr=R.r2-R.r1+1,nc=R.c2-R.c1+1,o=[];for(let r=0;r<nr;r++){const w=[];for(let c=0;c<nc;c++)w.push(R.range[c*nr+r]);o.push(w)}return o}
function mkArr(rows){const nr=rows.length,nc=nr?rows[0].length:0,range=[];for(let c=0;c<nc;c++)for(let r=0;r<nr;r++)range.push(rows[r][c]);return{range,c1:0,c2:nc-1,r1:1,r2:nr}}
const urutX=(x,y)=>x===''&&y===''?0:x===''?1:y===''?-1:isNum(x)&&isNum(y)?x-y:isNum(x)?-1:isNum(y)?1:String(x).localeCompare(String(y),'id',{sensitivity:'base',numeric:true});
const truthy=c=>typeof c==='boolean'?c:num(c)!==0;
const dt=v=>new Date(Date.UTC(1899,11,30)+Math.floor(num(v))*864e5),ser=d=>Math.round((d-Date.UTC(1899,11,30))/864e5);
const SKALAR=new Set(['LEFT','RIGHT','MID','LEN','ABS','INT','ROUND','ROUNDUP','ROUNDDOWN','WEEKDAY','YEAR','MONTH','DAY','TRIM','UPPER','LOWER','PROPER','SUBSTITUTE','TEXT','MOD','FIND','SEARCH','EOMONTH']),KRIT=new Set(['COUNTIF','SUMIF','AVERAGEIF']);
function call(f,a){const n=()=>nums(a);
 switch(f){
 case'SUM':return n().reduce((x,y)=>x+y,0);
 case'AVERAGE':{const v=n();if(!v.length)throw'#DIV/0!';return v.reduce((x,y)=>x+y,0)/v.length}
 case'MAX':{const v=n();return v.length?Math.max(...v):0}
 case'MIN':{const v=n();return v.length?Math.min(...v):0}
 case'COUNT':return n().length;
 case'COUNTA':{let k=0;for(const x of a){if(x&&x.range)k+=x.range.filter(v=>v!=='').length;else k++}return k}
 case'COUNTIF':{if(a.length!==2||!a[0].range)throw'#ERROR!';return a[0].range.filter(crit(a[1])).length}
 case'SUMIF':case'AVERAGEIF':{if(a.length<2||!a[0].range)throw'#ERROR!';const sr=a[2]&&a[2].range?a[2].range:a[0].range,ok=crit(a[1]);const v=[];a[0].range.forEach((x,i)=>{if(ok(x)&&isNum(sr[i]))v.push(sr[i])});
  if(f==='SUMIF')return v.reduce((x,y)=>x+y,0);if(!v.length)throw'#DIV/0!';return v.reduce((x,y)=>x+y,0)/v.length}
 case'VLOOKUP':{if(a.length<3||!a[1].range)throw'#ERROR!';const R=a[1],nr=R.r2-R.r1+1,nc=R.c2-R.c1+1,col=num(a[2]);if(col<1||col>nc)throw'#REF!';
  const exact=a.length>3&&!truthy(a[3]),key=a[0],at=(r,c)=>R.range[c*nr+r];
  if(exact){for(let r=0;r<nr;r++)if(cmp(at(r,0),key,'='))return at(r,col-1);throw'#N/A'}
  let hit=-1;for(let r=0;r<nr;r++){const v=at(r,0);if(v==='')continue;if(cmp(v,key,'<='))hit=r;else break}if(hit<0)throw'#N/A';return at(hit,col-1)}
 case'NOT':return !truthy(a[0]);
 case'MAXIFS':case'MINIFS':{if(!a[0]||!a[0].range)throw'#ERROR!';const pairs=[];for(let k=1;k<a.length;k+=2){if(!a[k]||!a[k].range||k+1>=a.length)throw'#ERROR!';if(a[k].range.length!==a[0].range.length)throw'#VALUE!';pairs.push([a[k].range,crit(a[k+1])])}const v=[];a[0].range.forEach((x,i)=>{if(isNum(x)&&pairs.every(([r,ok])=>ok(r[i])))v.push(x)});return v.length?(f==='MAXIFS'?Math.max(...v):Math.min(...v)):0}
 case'RANK':case'RANK.EQ':{if(a.length<2||!a[1].range)throw'#ERROR!';const x=num(a[0]),v=a[1].range.filter(isNum),asc=a.length>2&&num(a[2])!==0;if(!v.includes(x))throw'#N/A';return 1+v.filter(y=>asc?y<x:y>x).length}
 case'LARGE':case'SMALL':{if(a.length<2)throw'#ERROR!';const v=nums([a[0]]).sort((x,y)=>f==='LARGE'?y-x:x-y),k=num(a[1]);if(k<1||k>v.length||k!==Math.floor(k))throw'#NUM!';return v[k-1]}
 case'MOD':{const x=num(a[0]),y=num(a[1]);if(y===0)throw'#DIV/0!';return x-y*Math.floor(x/y)}
 case'INT':return Math.floor(num(a[0]));
 case'ABS':return Math.abs(num(a[0]));
 case'FIND':case'SEARCH':{if(a.length<2)throw'#ERROR!';let w=str(a[1]),q=str(a[0]);const st=a.length>2?num(a[2]):1;if(st<1)throw'#VALUE!';if(f==='SEARCH'){w=w.toLowerCase();q=q.toLowerCase()}const i=w.indexOf(q,st-1);if(i<0)throw'#VALUE!';return i+1}
 case'TEXTJOIN':{if(a.length<3)throw'#ERROR!';const dl=str(a[0]),ig=truthy(a[1]),p=[];for(const x of a.slice(2)){const vs=x&&x.range?x.range:[x];vs.forEach(v=>{if(!(ig&&v===''))p.push(str(v))})}return p.join(dl)}
 case'CONCAT':{const p=[];for(const x of a){(x&&x.range?x.range:[x]).forEach(v=>p.push(str(v)))}return p.join('')}
 case'WEEKDAY':{const w=dt(a[0]).getUTCDay(),t=a.length>1?num(a[1]):1;if(t===2)return w===0?7:w;if(t===3)return w===0?6:w-1;return w+1}
 case'WORKDAY':{let x=Math.floor(num(a[0])),n=num(a[1]);const lib=new Set(a[2]&&a[2].range?a[2].range.filter(isNum):a[2]!=null?[num(a[2])]:[]),sg=n<0?-1:1;n=Math.abs(n);while(n>0){x+=sg;const w=dt(x).getUTCDay();if(w!==0&&w!==6&&!lib.has(x))n--}return x}
 case'HLOOKUP':{if(a.length<3||!a[1].range)throw'#ERROR!';const R=rowsOf(a[1]),row=num(a[2]);if(row<1||row>R.length)throw'#REF!';const top=R[0],exact=a.length>3&&!truthy(a[3]);if(exact){const c=top.findIndex(x=>cmp(x,a[0],'='));if(c<0)throw'#N/A';return R[row-1][c]}let hit=-1;for(let c=0;c<top.length;c++){if(top[c]==='')continue;if(cmp(top[c],a[0],'<='))hit=c;else break}if(hit<0)throw'#N/A';return R[row-1][hit]}
 case'COUNTBLANK':{if(!a[0]||!a[0].range)throw'#ERROR!';return a[0].range.filter(v=>v==='').length}
 case'UNIQUE':{if(!a[0]||!a[0].range)throw'#ERROR!';const seen=new Set(),o=[];for(const w of rowsOf(a[0])){if(w.every(v=>v===''))continue;const k=w.map(v=>str(v).toLowerCase()).join('\u0001');if(!seen.has(k)){seen.add(k);o.push(w)}}if(!o.length)throw'#CALC!';return mkArr(o)}
 case'FILTER':{if(a.length<2||!a[0]||!a[0].range)throw'#ERROR!';const R=rowsOf(a[0]),inc=a[1]&&a[1].range?a[1].range:[a[1]];if(inc.length!==R.length)throw'#VALUE!';const o=R.filter((w,i)=>{const c=inc[i];return typeof c==='boolean'?c:c!==''&&num(c)!==0});if(!o.length){if(a.length>2)return a[2];throw'#CALC!'}return mkArr(o)}
 case'SORT':{if(!a[0]||!a[0].range)throw'#ERROR!';const R=rowsOf(a[0]).filter(w=>!w.every(v=>v==='')),ci=(a.length>1&&a[1]!==''?num(a[1]):1)-1,dir=a.length>2&&num(a[2])===-1?-1:1;if(ci<0||ci>=(R[0]||[]).length)throw'#VALUE!';R.sort((x,y)=>urutX(x[ci],y[ci])*dir);return mkArr(R)}
 case'LEFT':return str(a[0]).slice(0,a.length>1?num(a[1]):1);
 case'RIGHT':{const t=str(a[0]),n=a.length>1?num(a[1]):1;return n?t.slice(-n):''}
 case'MID':{if(a.length<3)throw'#ERROR!';const st=num(a[1]);if(st<1)throw'#VALUE!';return str(a[0]).substr(st-1,num(a[2]))}
 case'LEN':return str(a[0]).length;
 case'TRIM':return str(a[0]).trim().replace(/ +/g,' ');
 case'UPPER':return str(a[0]).toUpperCase();
 case'LOWER':return str(a[0]).toLowerCase();
 case'PROPER':return str(a[0]).toLowerCase().replace(/(^|[^a-z])([a-z])/g,(m,p,c)=>p+c.toUpperCase());
 case'XLOOKUP':{if(a.length<3||!a[1].range||!a[2].range)throw'#ERROR!';const i=a[1].range.findIndex(x=>cmp(x,a[0],'='));if(i<0){if(a.length>3)return a[3];throw'#N/A'}const L1=a[1],R2=a[2],lnr=L1.r2-L1.r1+1,lnc=L1.c2-L1.c1+1,rnr=R2.r2-R2.r1+1,rnc=R2.c2-R2.c1+1;if(lnr===1&&lnc>1&&rnr>1&&rnc===lnc)return mkArr(rowsOf(R2).map(w=>[w[i]]));if(lnc===1&&lnr>1&&rnc>1&&rnr===lnr)return mkArr([rowsOf(R2)[i]]);if(i>=a[2].range.length)throw'#VALUE!';return a[2].range[i]}
 case'SUMIFS':case'COUNTIFS':{const pairs=[];let sr=null,k=0;if(f==='SUMIFS'){sr=a[0];k=1}if(sr&&!sr.range)throw'#ERROR!';for(;k<a.length;k+=2){if(!a[k]||!a[k].range||k+1>=a.length)throw'#ERROR!';pairs.push([a[k].range,crit(a[k+1])])}
  const n=pairs[0][0].length;let tot=0,cnt=0;for(let i=0;i<n;i++){if(pairs.every(([r,ok])=>ok(r[i]))){cnt++;if(sr&&isNum(sr.range[i]))tot+=sr.range[i]}}return f==='SUMIFS'?tot:cnt}

 case'INDEX':{const R=a[0];if(!R||!R.range)throw'#ERROR!';const nr=R.r2-R.r1+1,nc=R.c2-R.c1+1;let r=num(a[1]),c=a.length>2?num(a[2]):1;if(a.length<3&&nr===1){c=r;r=1}if(r===0&&c>=1&&c<=nc)return mkArr(rowsOf(R).map(w=>[w[c-1]]));if(c===0&&r>=1&&r<=nr)return mkArr([rowsOf(R)[r-1]]);if(r<1||r>nr||c<1||c>nc)throw'#REF!';return R.range[(c-1)*nr+(r-1)]}
 case'MATCH':{if(a.length<2||!a[1].range)throw'#ERROR!';const v=a[1].range,t=a.length>2?num(a[2]):1;if(t===0){const i=v.findIndex(x=>cmp(x,a[0],'='));if(i<0)throw'#N/A';return i+1}let hit=-1;for(let i=0;i<v.length;i++){if(v[i]==='')continue;if(cmp(v[i],a[0],t>0?'<=':'>='))hit=i;else break}if(hit<0)throw'#N/A';return hit+1}
 case'AVERAGEIFS':{if(!a[0]||!a[0].range)throw'#ERROR!';const pairs=[];for(let k=1;k<a.length;k+=2){if(!a[k]||!a[k].range||k+1>=a.length)throw'#ERROR!';pairs.push([a[k].range,crit(a[k+1])])}const v=[];a[0].range.forEach((x,i)=>{if(pairs.every(([r,ok])=>ok(r[i]))&&isNum(x))v.push(x)});if(!v.length)throw'#DIV/0!';return v.reduce((x,y)=>x+y,0)/v.length}
 case'SUBSTITUTE':{if(a.length<3)throw'#ERROR!';const o=str(a[1]);return o?str(a[0]).split(o).join(str(a[2])):str(a[0])}
 case'ROUND':case'ROUNDUP':case'ROUNDDOWN':{const d=a.length>1?num(a[1]):0,m=Math.pow(10,d),x=num(a[0])*m;const r=f==='ROUND'?Math.sign(x)*Math.round(Math.abs(x)+1e-9):f==='ROUNDUP'?Math.sign(x)*Math.ceil(Math.abs(x)-1e-9):Math.sign(x)*Math.floor(Math.abs(x)+1e-9);return r/m}
 case'SUMPRODUCT':{if(!a.length||a.some(x=>!x||!x.range))throw'#ERROR!';const n=a[0].range.length;if(a.some(x=>x.range.length!==n))throw'#VALUE!';let t=0;for(let i=0;i<n;i++)t+=a.reduce((p,x)=>p*(isNum(x.range[i])?x.range[i]:0),1);return t}
 case'DATE':return ser(new Date(Date.UTC(num(a[0]),num(a[1])-1,num(a[2]))));
 case'DAY':return dt(a[0]).getUTCDate();case'MONTH':return dt(a[0]).getUTCMonth()+1;case'YEAR':return dt(a[0]).getUTCFullYear();
 case'EOMONTH':{const d=dt(a[0]);return ser(new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+num(a[1])+1,0)))}
 case'NETWORKDAYS':{let s0=num(a[0]),s1=num(a[1]),sg=1;if(s1<s0){[s0,s1]=[s1,s0];sg=-1}const lib=new Set(a[2]&&a[2].range?a[2].range.filter(isNum):a[2]!=null?[num(a[2])]:[]);let k=0;for(let x=Math.floor(s0);x<=s1;x++){const w=dt(x).getUTCDay();if(w!==0&&w!==6&&!lib.has(x))k++}return k*sg}
 case'DATEDIF':{const d0=dt(a[0]),d1=dt(a[1]),u=str(a[2]).toUpperCase();if(d1<d0)throw'#NUM!';if(u==='D')return Math.round((d1-d0)/864e5);let m=(d1.getUTCFullYear()-d0.getUTCFullYear())*12+d1.getUTCMonth()-d0.getUTCMonth();if(d1.getUTCDate()<d0.getUTCDate())m--;if(u==='M')return m;if(u==='Y')return Math.floor(m/12);if(u==='YM')return m%12;if(u==='MD'){let x=d1.getUTCDate()-d0.getUTCDate();if(x<0)x+=new Date(Date.UTC(d1.getUTCFullYear(),d1.getUTCMonth(),0)).getUTCDate();return x}if(u==='YD'){let a0=Date.UTC(d1.getUTCFullYear(),d0.getUTCMonth(),d0.getUTCDate());if(a0>d1)a0=Date.UTC(d1.getUTCFullYear()-1,d0.getUTCMonth(),d0.getUTCDate());return Math.round((d1-a0)/864e5)}throw'#NUM!'}
 case'TEXT':{const v=a[0],fm=str(a[1]);if(/[dmy]/i.test(fm)&&isNum(v)){const d=dt(v),BL=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'],HR=['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
   return fm.replace(/dddd|dd|d|mmmm|mmm|mm|m|yyyy|yy/gi,t=>{t=t.toLowerCase();return t==='dddd'?HR[d.getUTCDay()]:t==='dd'?String(d.getUTCDate()).padStart(2,'0'):t==='d'?String(d.getUTCDate()):t==='mmmm'?BL[d.getUTCMonth()]:t==='mmm'?BL[d.getUTCMonth()].slice(0,3):t==='mm'?String(d.getUTCMonth()+1).padStart(2,'0'):t==='m'?String(d.getUTCMonth()+1):t==='yyyy'?String(d.getUTCFullYear()):String(d.getUTCFullYear()).slice(2)})}
  if(isNum(v)&&/0/.test(fm)){const dec=(fm.split('.')[1]||'').replace(/[^0]/g,'').length;const x=num(v).toFixed(dec);let [ip,fp]=x.split('.');if(fm.includes(','))ip=ip.replace(/\B(?=(\d{3})+(?!\d))/g,'.');return (fm.match(/^[^#0]*/)||[''])[0]+ip+(fp?','+fp:'')}return str(v)}
 }throw'#NAME?'}
function evalF(src,d,arr){if(d>30)throw'#REF!';const t=tok(src);let i=0;
 const is=v=>t[i]&&t[i].k==='o'&&t[i].v===v;
 const need=v=>{if(!is(v))throw'#ERROR!';i++};
 // 1) urai jadi pohon
 function E(){let a=C();if(t[i]&&t[i].k==='o'&&['=','<>','<','>','<=','>='].includes(t[i].v)){const o=t[i++].v;return{op:o,a,b:C()}}return a}
 function C(){let a=A();while(is('&')){i++;a={op:'&',a,b:A()}}return a}
 function A(){let a=M();while(is('+')||is('-')){const o=t[i++].v;a={op:o,a,b:M()}}return a}
 function M(){let a=U();while(is('*')||is('/')){const o=t[i++].v;a={op:o,a,b:U()}}return a}
 function U(){if(is('-')){i++;return{op:'neg',a:U()}}if(is('+')){i++;return U()}return Pr()}
 function Pr(){const k=t[i++];if(!k)throw'#ERROR!';
  if(k.k==='n'||k.k==='s'||k.k==='b')return{lit:k.v};
  if(k.k==='nm'){const[a,b]=NAMES[k.v];return b?{rng:[a,b]}:{ref:a}}
  if(k.k==='r'){if(is(':')){i++;const k2=t[i++];if(!k2||k2.k!=='r')throw'#ERROR!';return{rng:[k.v,k2.v]}}return{ref:k.v}}
  if(k.k==='f'){need('(');const g=[];if(!is(')')){g.push(E());while(is(',')){i++;g.push(E())}}need(')');return{fn:k.v,g}}
  if(k.k==='o'&&k.v==='('){const v=E();need(')');return v}
  if(k.k==='o'&&k.v==='{'){const rows=[[]];for(;;){let neg=false;if(is('-')){i++;neg=true}const x=t[i++];if(!x||!['n','s','b'].includes(x.k))throw'#ERROR!';rows[rows.length-1].push(neg?-x.v:x.v);if(is(',')){i++;continue}if(is(';')){i++;rows.push([]);continue}need('}');break}if(rows.some(r=>r.length!==rows[0].length))throw'#VALUE!';return{arr:rows}}
  throw'#ERROR!'}
 const tree=E();if(i<t.length)throw'#ERROR!';
 // 2) hitung (IF, IFERROR, AND, OR dihitung malas)
 function ev(n){if('lit'in n)return n.lit;if(n.arr)return mkArr(n.arr);if(n.ref)return val(n.ref,d);
  if(n.rng){const[a,b]=n.rng,c1=Math.min(a.charCodeAt(0),b.charCodeAt(0))-65,c2=Math.max(a.charCodeAt(0),b.charCodeAt(0))-65,r1=Math.min(+a.slice(1),+b.slice(1)),r2=Math.max(+a.slice(1),+b.slice(1));return{range:expand(a,b).map(x=>val(x,d)),c1,c2,r1,r2}}
  if(n.fn){const g=n.g;
   if(n.fn==='IF'){if(g.length<2)throw'#ERROR!';return truthy(ev(g[0]))?ev(g[1]):(g.length>2?ev(g[2]):false)}
   if(n.fn==='IFERROR'){if(g.length<2)throw'#ERROR!';try{return ev(g[0])}catch(e){return ev(g[1])}}
   if(n.fn==='AND'){if(!g.length)throw'#ERROR!';for(const x of g)if(!truthy(ev(x)))return false;return true}
   if(n.fn==='OR'){if(!g.length)throw'#ERROR!';for(const x of g)if(truthy(ev(x)))return true;return false}
   if(n.fn==='IFS'){if(g.length<2||g.length%2)throw'#ERROR!';for(let k=0;k<g.length;k+=2)if(truthy(ev(g[k])))return ev(g[k+1]);throw'#N/A'}
   if(n.fn==='SWITCH'){if(g.length<3)throw'#ERROR!';const x=ev(g[0]);let k=1;for(;k+1<g.length;k+=2)if(cmp(x,ev(g[k]),'='))return ev(g[k+1]);if(k<g.length)return ev(g[k]);throw'#N/A'}
   const av=g.map(ev);
   if(SKALAR.has(n.fn)&&av.some(x=>x&&x.range)){const sh=av.find(x=>x&&x.range),N=sh.range.length;if(av.some(x=>x&&x.range&&x.range.length!==N))throw'#VALUE!';return{...sh,range:sh.range.map((_,k)=>{try{return call(n.fn,av.map(x=>x&&x.range?x.range[k]:x))}catch(e){return{err:e}}}).map(v=>{if(v&&v.err)throw v.err;return v})}}
   if(KRIT.has(n.fn)&&av[1]&&av[1].range){const sh=av[1];return{...sh,range:sh.range.map(c=>call(n.fn,[av[0],c,...av.slice(2)]))}}
   if((n.fn==='LARGE'||n.fn==='SMALL')&&av[1]&&av[1].range){const sh=av[1];return{...sh,range:sh.range.map(k=>call(n.fn,[av[0],k]))}}
   return call(n.fn,av)}
  const o=n.op;const op1=(o,x,y)=>{if(['=','<>','<','>','<=','>='].includes(o))return cmp(x,y,o);if(o==='&')return str(x)+str(y);if(o==='+')return num(x)+num(y);if(o==='-')return num(x)-num(y);if(o==='*')return num(x)*num(y);if(o==='/'){if(num(y)===0)throw'#DIV/0!';return num(x)/num(y)}throw'#ERROR!'};
  if(o==='neg'){const x=ev(n.a);return x&&x.range?{...x,range:x.range.map(v=>-num(v))}:-num(x)}const x=ev(n.a),y=ev(n.b);
  if((x&&x.range)||(y&&y.range)){const sh=x&&x.range?x:y;if(x&&x.range&&y&&y.range&&x.range.length!==y.range.length)throw'#VALUE!';return{...sh,range:sh.range.map((_,i)=>op1(o,x&&x.range?x.range[i]:x,y&&y.range?y.range[i]:y))}}
  if(['=','<>','<','>','<=','>='].includes(o))return cmp(x,y,o);
  if(o==='&')return str(x)+str(y);if(o==='+')return num(x)+num(y);if(o==='-')return num(x)-num(y);if(o==='*')return num(x)*num(y);
  if(o==='/'){if(num(y)===0)throw'#DIV/0!';return num(x)/num(y)}throw'#ERROR!'}
 const r=ev(tree);if(r&&r.range){if(arr)return r;throw'#VALUE!'}return r}
function val(id,d=0){const r=cells[id];if(r==null||r===''){return id in SPILL?SPILL[id]:''}if(isNum(r))return r;
 if(r[0]==='='){if(SPILLERR[id])throw'#SPILL!';const x=evalF(r.slice(1),d+1,true);if(x&&x.range)return x.range.length?x.range[0]:'';return x}if(/^-?\d+(\.\d+)?$/.test(r))return Number(r);return r}
function hitungSpill(){SPILL={};SPILLERR={};for(let pass=0;pass<2;pass++){const baru={},err={};for(const id in cells){const f=cells[id];if(typeof f!=='string'||f[0]!=='='||!/UNIQUE|FILTER|SORT|\{|[A-Z]\$?\d+:\$?[A-Z]/i.test(f))continue;let x;try{x=evalF(f.slice(1),1,true)}catch(e){continue}if(!x||!x.range||x.range.length<2)continue;const R=rowsOf(x),c0=id.charCodeAt(0),r0=+id.slice(1);let blok=false;const tmp={};R.forEach((w,ri)=>w.forEach((v,ci)=>{const t=String.fromCharCode(c0+ci)+(r0+ri);if(t===id)return;if(cells[t]!=null&&cells[t]!=='')blok=true;tmp[t]=v}));if(blok)err[id]=1;else Object.assign(baru,tmp)}SPILL=baru;SPILLERR=err}}
function safe(id){try{return val(id)}catch(e){return{err:typeof e==='string'?e:'#ERROR!'}}}
function shift(f,dr){return f.split('"').map((p,i)=>i%2?p:p.replace(/(\$?)([A-Za-z])(\$?)(\d+)/g,(m,a,c,b,r)=>a+c.toUpperCase()+b+(b?r:(+r+dr)))).join('"')}
function refsIn(s){const o=new Set();if(!s||s[0]!=='=')return o;
 s.split('"').forEach((p,i)=>{if(i%2)return;for(const m of p.matchAll(/\$?([A-Za-z])\$?(\d+)(?::\$?([A-Za-z])\$?(\d+))?/g)){const a=m[1].toUpperCase()+m[2];if(m[3])expand(a,m[3].toUpperCase()+m[4]).forEach(x=>o.add(x));else o.add(a)}});return o}

// ---------- status permainan ----------
const TOUCH=matchMedia('(pointer:coarse)').matches;
const TUT={tut:true,t:'Orientasi',cols:'AB',rows:5,edit:[],chips:['7','3','=','+','SUM(',':',')'],
 data:{A1:'Buah',B1:'Jumlah',A2:'Apel',A3:'Jeruk',A4:'Apel + Jeruk',A5:'Total (SUM)'},
 intro:[['sari','Hai! Aku Sari. Sebelum mulai kerja, aku ajari dulu cara pakai Excel di game ini. Ikuti petunjuk di kotak kuning ya.']],
 steps:[
 {txt:'Setiap kotak di tabel disebut SEL. Nama sel = huruf kolom (di atas) + angka baris (di kiri). Ketuk sel B2 yang berkedip.',hi:'td[data-id=B2]',edit:['B2'],done:()=>sel==='B2'},
 {txt:TOUCH?'Mantap! Bingkai hijau artinya sel itu sedang dipilih. Sekarang tekan tombol 7, lalu tekan ✓ untuk menyimpan.':'Mantap! Bingkai hijau artinya sel itu sedang dipilih. Tekan tombol 7 (atau ketik 7 di keyboard), lalu tekan ✓ atau Enter.',hi:'[data-c="7"],#fOk',edit:['B2'],done:()=>val('B2')===7},
 {txt:'Sekarang ketuk sel B3, tekan 3, lalu ✓.',hi:'td[data-id=B3]',edit:['B3'],done:()=>val('B3')===3},
 {txt:'Waktunya RUMUS. Rumus selalu diawali tanda =. Ketuk B4, tekan =, ketuk B2, tekan +, ketuk B3, lalu ✓. Excel akan menghitung sendiri.',hi:'td[data-id=B4]',edit:['B4'],done:()=>String(cells.B4||'')[0]==='='&&val('B4')===10},
 {txt:TOUCH?'Terakhir: memilih banyak sel sekaligus (BLOK). Caranya: ketuk B5, tekan =, tekan SUM(, ketuk B2, tekan tombol : (titik dua), lalu ketuk B4. Hasilnya B2:B4, artinya B2 sampai B4. Cara cepat: tahan jari di B2 sebentar, lalu geser ke B4. Tutup dengan ) lalu ✓.':'Terakhir: memilih banyak sel sekaligus (BLOK). Di komputer: ketuk B5, tekan = dan SUM(, lalu klik-tahan B2 dan tarik mouse ke B4. Bisa juga: klik B2, ketik : (titik dua), lalu klik B4. Tutup dengan ) lalu ✓ atau Enter.',hi:'td[data-id=B5]',edit:['B5'],done:()=>/SUM\(/i.test(cells.B5||'')&&val('B5')===20},
 {txt:'Hebat, kamu sudah bisa dasar Excel! Ingat 4 hal: KAMUS berisi penjelasan rumus (gratis). BANTUAN memberi petunjuk (pakai koin). TUTUP CHAT membuat layar Excel lebih luas. Hati (♥) adalah kesabaran Pak Darto, berkurang setiap jawabanmu salah.',final:true}]};

var tutHapusTip=0;let popId='',popT=0,cfRule=null,cfTmp={},ddOn=false,ddTmp=new Set(),phaseI=0,filt=null,fillOpt=false,cameoSet=new Set(),CAMEO=[],PENCOUNT=0,touched=new Set(),editing=false,L,li,sel='',selCol='',caret=0,salah=null,hearts=3,hintN=0,won=false,sorted=false,token=0,tLeft=0,tInt=null,paused=false,t0=0,tutI=0,dragFrom='',dragTo='',noClick=false,lockOv=false;
const fIn=$('#fIn'),chat=$('#chat');
const HINT=5;
function show(id){['sTitle','sMap','sPlay','sRap','sKamus','sPen','sPapan','sUlas','sMeja'].forEach(s=>$('#'+s).classList.toggle('hide',s!==id));document.body.classList.toggle('inplay',id==='sPlay');try{oyApply()}catch(e){}if(id==='sTitle')renderTitle();document.body.classList.toggle('night',id==='sPlay'&&!!(L&&L.night))}
function coins(){$('#pCoin').textContent=S.coins;if($('#mjCoin'))$('#mjCoin').textContent=S.coins;$('#mCoin').textContent=S.coins;$('#hCoin').textContent=S.coins}
function toast(m){const t=$('#toast');t.textContent=m;t.classList.remove('hide');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.add('hide'),Math.min(9000,2200+m.length*60))}
const stars=n=>'★'.repeat(n)+'☆'.repeat(3-n);

// ---------- suara (dibuat langsung oleh browser, tanpa file) ----------
let AC;
function snd(k){if(!S.sound)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();
 const TH=packOn()?curTheme():'std',OK={sakura:[[1568,.12],[2093,.12],[2637,.3]],batik:[[523,.14],[587,.14],[698,.14],[784,.14],[880,.3]],retro:[[440,.08,'square'],[660,.08,'square'],[880,.16,'square']],malam:[[196,.2],[247,.2],[294,.4]]}[TH],TAP={retro:[[1200,.02,'square']],sakura:[[1800,.03]]}[TH];
 const q={tap:TAP||[[700,.04]],ok:OK||[[523,.09],[659,.09],[784,.2]],bad:[[150,.28,'sawtooth']],coin:[[988,.06],[1319,.14]],star:[[880,.1]],scare:[[55,1.3,'sawtooth'],[61,1.3,'square']]}[k];let t=AC.currentTime;
 for(const[f,d,ty]of q){const o=AC.createOscillator(),g=AC.createGain();o.type=ty||'sine';o.frequency.value=f;g.gain.setValueAtTime(k==='scare'?.2:.12,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d);if(k!=='scare')t+=d*.9}}catch(e){}}
function sndUI(){document.querySelectorAll('.snd').forEach(b=>b.textContent='Suara: '+(S.sound?'nyala':'mati'))}
document.addEventListener('click',e=>{if(e.target.closest('.snd')){S.sound=!S.sound;save();sndUI();snd('tap')}});

// ---------- jabatan ----------
const RANK=[[0,'Staff Magang'],[20,'Staff Admin'],[40,'Senior Admin'],[54,'Ahli Excel']];
const totStars=(b)=>BAB[(b||bab)-1].lv.map((_,i)=>i+1).reduce((s,i)=>s+(ST(b).stars[i]||0),0);
const babDone=b=>ST(b).unlocked>BAB[b-1].lv.length;
function rankOf(t){let r=RANK[0],n=null;for(let i=0;i<RANK.length;i++)if(t>=RANK[i][0]){r=RANK[i];n=RANK[i+1]||null}return[r,n]}
function renderMap(){coins();sndUI();const t=totStars(),[r,n]=rankOf(t);
 $('#mTabs').innerHTML=BAB.map(b=>{const lk=b.n>1&&!babDone(b.n-1);return`<button class="${b.n===bab?'on':''}" data-bab="${b.n}" ${lk?'data-lock="1" aria-label="Bab '+b.n+' terkunci"':''}>${lk?'🔒 ':''}Bab ${b.n}</button>`}).join('')+RILIS.filter(r=>r.bab>BAB.length).slice(0,1).map(r=>`<button class="soon" data-soon="${r.bab}">Bab ${r.bab} · ${r.rilis_at?'<span class="cd" data-cd="'+r.rilis_at+'">'+cdTeks(r.rilis_at)+'</span>':'segera'}</button>`).join('');
 $('#mH1').textContent=`Bab ${bab} · ${BAB[bab-1].t}`;$('#mSub').textContent=BAB[bab-1].sub;
 $('#mRank').innerHTML=`<div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap"><b>Jabatan: ${r[1]}</b><span class="st">★ ${t}/${LV.length*3}</span></div>
 <div class="meter"><i style="width:${n?Math.round((t-r[0])/(n[0]-r[0])*100):100}%"></i></div><div style="font-size:13px;color:var(--mute);margin-top:6px">${n?`Kumpulkan ${n[0]-t} bintang lagi untuk naik jadi ${n[1]}.`:`Jabatan tertinggi di Bab ${bab}!`}</div>`;
 $('#mRows').innerHTML=(bab===1?`<tr class="lv" data-i="-1"><td>0</td><td>Orientasi</td><td>Cara main</td><td class="st">${S.tut?'Selesai':'–'}</td></tr>`:'')+LV.map((l,i)=>{const lock=i+1>ST().unlocked;
 return `<tr class="${lock?'lock':'lv'}" data-i="${i}"><td>${i+1}</td><td>${lock?'Terkunci':esc(l.t)}</td><td>${esc(l.skill)}</td><td class="st">${ST().stars[i+1]?stars(ST().stars[i+1]):(S.lewat||{})[bab+'-'+(i+1)]?'Dilewati':'–'}</td></tr>`}).join('')}

// ---------- tampilan sheet ----------
const serDate=n=>{const d=new Date(Date.UTC(1899,11,30)+n*864e5);return String(d.getUTCDate()).padStart(2,'0')+'/'+String(d.getUTCMonth()+1).padStart(2,'0')+'/'+d.getUTCFullYear()};
function disp(id){if((!(id in cells)||cells[id]==='')&&!(id in SPILL))return'';const v=safe(id);if(v&&v.err)return`<span class="err">${v.err}</span>`;
 const f=L.fmt&&(id in L.fmt?L.fmt[id]:L.fmt[id.replace(/\d+$/,'')]);let s;if(isNum(v)){s=f==='date'?serDate(v):f==='waktu'?(m=>serDate(Math.floor(v))+' '+String(Math.floor(m/60)).padStart(2,'0')+'.'+String(m%60).padStart(2,'0'))(Math.round((v-Math.floor(v))*1440)):f==='rp'?'Rp '+v.toLocaleString('id-ID'):f==='pct'?(v*100).toLocaleString('id-ID',{maximumFractionDigits:2})+'%':v.toLocaleString('id-ID',{useGrouping:false,maximumFractionDigits:2})}else s=str(v);
 if(L.ghost===id)return`<span class="ghost-t">${esc(s)}</span>`;
 if(L.reveal===id[0]&&won&&+id.slice(1)>1&&+id.slice(1)<=(L.revealEnd||L.rows))return`<b class="red">${esc(s[0])}</b>${esc(s.slice(1))}`;
 if(cameoSet.has(id))return`<span class="cam" title="Pentraktir">${esc(s)}</span>`;return esc(s)}
function render(){try{setTimeout(fxTip,0)}catch(e){}hitungSpill();if(salah&&(won||String(cells[salah.id]||'')!==salah.raw))salah=null;const refs=refsIn(!won&&L.edit.includes(sel)?fIn.value:'');const cs=[...L.cols];
 let h='<table class="grid"><thead><tr><th class="rh"></th>'+cs.map(c=>`<th class="${selCol===c?'on':''}">${c}</th>`).join('')+'</tr></thead><tbody>';
 for(let r=1;r<=L.rows;r++){const hid=filt&&r>1&&r<=L.rows&&String(safe(filt.col+r))!==filt.val;h+=`<tr${hid?' class="fhid"':r===1&&frozen?' class="frz"':''}><th class="rh${filt&&r>1&&!hid?' fon':''}">${r}</th>`;for(const c of cs){const id=c+r,k=[];
  if(r===1)k.push('hd');if(id in SPILL&&!(cells[id]!=null&&cells[id]!==''))k.push('spill');if(L.edit.includes(id)&&!won)k.push('tgt');if(refs.has(id))k.push('ref');if(L.sort&&selCol===c&&r>1)k.push('colsel');if(sel===id)k.push('sel');if(won&&L.edit.includes(id))k.push('ok');if(salah){if(id===salah.id)k.push('salah');else if(salah.ok.includes(id))k.push('benar')}if(packOn()&&id===popId&&Date.now()-popT<300)k.push('pop');if(cfRule&&c===cfRule.col&&r>1){const v=safe(id);if(v!==''&&!(v&&v.err)&&(cfRule.op==='dup'?dupCount(c,v)>1:cmp(v,cfRule.val,cfRule.op)))k.push('cfhit')}
  const fh=L.drag&&!won&&sel===id&&id===L.drag.src&&cells[id]!=null&&cells[id]!==''&&!editing;
  if(fh)k.push('fhsrc');h+=`<td data-id="${id}" class="${k.join(' ')}">${disp(id)}${ddOn&&L.dd&&c===L.dd.col&&r>=L.dd.r1&&r<=L.dd.r2?'<i class="ddi">▾</i>':''}${fh?'<i class="fh" aria-label="Kotak tarik-isi"></i>':''}</td>`}h+='</tr>'}
 $('#sheet').innerHTML=h+'</tbody></table>';pulse();const sc=document.querySelector('#sheet td.sel');if(sc&&!fhDrag){const sh=$('#sheet'),b=sc.getBoundingClientRect(),o=sh.getBoundingClientRect();if(b.right>o.right)sh.scrollLeft+=b.right-o.right+8;else if(b.left<o.left+34)sh.scrollLeft-=o.left+34-b.left;const th=((sh.querySelector('thead')||{}).offsetHeight||30)+(frozen?((sh.querySelector('tr.frz')||{}).offsetHeight||0):0);if(b.top<o.top+th)sh.scrollTop-=o.top+th-b.top+2;else if(b.bottom>o.bottom-14)sh.scrollTop+=b.bottom-o.bottom+16}dragHintPos()}
function pulse(){document.querySelectorAll('.pulse').forEach(e=>e.classList.remove('pulse'));if(!L||!L.tut)return;const st=L.steps[tutI];if(st&&st.hi)document.querySelectorAll(st.hi).forEach(e=>e.classList.add('pulse'))}
function select(id){kbPt=null;kbF2=false;if(!TOUCH&&!S.kbTip&&L&&!L.tut&&!story){S.kbTip=1;save();setTimeout(()=>toast('Tips: di komputer, keyboard bekerja seperti Excel (panah, Enter, Tab, F2, Ctrl+C/V/D). Tekan F1 untuk daftar pintasan.'),900)}sel=id;selCol=id[0];$('#nBox').textContent=id;const ed=L.edit.includes(id)&&!won;
 editing=false;fIn.readOnly=!ed;fIn.value=cells[id]==null?'':String(cells[id]);caret=fIn.value.length;render();if(L.tut)tutCheck()}
function perluRentang(L){const t=[L.task||'',...(L.hints||[]),...((L.phases||[]).map(p=>p.task||''))].join(' ');return /\$?[A-Z]\$?\d+:\$?[A-Z]/.test(t)}
function chipsFor(){const c=$('#chips');
 
 
 
 
 ribUI();const f=featOf();let pre='';if(f&&!(f==='dd'&&ddOn)){const tip=`<span class="optl">${isNewLv()?'Buka menu <b>'+RPATH[f]+'</b> di pita atas.':'Cari menu yang tepat di pita atas (Beranda, Sisipkan, Data).'}${f==='sort'||f==='filter'||f==='cf'||f==='dd'||f==='tk'?' Ketuk kolomnya dulu.':''}</span>`;
 // Tentukan Nama/Bekukan yang juga butuh rumus: tombol rumus & keyboard tetap ada supaya sel tidak terasa "tidak bisa diketik"
 if((f==='nama'||f==='freeze')&&L.edit.length&&!L.dd)pre=`<span class="optl">Dulu: <b>${RPATH[f]}</b> ·</span>`;else{c.innerHTML=tip;return}}
 if(L.dd){c.innerHTML=ddOn?'<span class="optl">Ketuk sel bertanda ▾ untuk memilih isinya.</span>':'<button class="k" data-ddb="1">Buat dropdown</button>';return}
 
 
 const cps=[...(L.chips||[])];if(L.edit.length&&!cps.includes(':')&&perluRentang(L)){const i=cps.indexOf(')');cps.splice(i<0?cps.length:i,0,':')}c.innerHTML=pre+cps.map(x=>`<button data-c="${esc(x)}">${esc(x)}</button>`).join('')+(L.edit.length?'<button class="k" data-c="⌫" aria-label="Hapus satu karakter">⌫</button><button class="k" data-c="kb">Keyboard</button>':'')}

// ---------- pita menu ala Excel ----------
const IC={paste:'<rect x="6" y="4" width="12" height="16" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M9 4h6v3H9z" fill="currentColor"/><text x="12" y="17" font-size="7" text-anchor="middle" fill="var(--g)" font-weight="700">123</text>',
 sort2:'<path d="M5 5h8M5 10h6M5 15h4" stroke="currentColor" stroke-width="1.8"/><path d="M17 4v14m-3-3l3 3 3-3" stroke="var(--g)" stroke-width="1.8" fill="none"/><text x="10" y="21" font-size="6" fill="currentColor">1·2</text>',
 nama:'<rect x="3" y="7" width="18" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><text x="12" y="15" font-size="7" text-anchor="middle" fill="var(--g)" font-weight="700">abc</text>',
 frz:'<rect x="3" y="4" width="18" height="16" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3 9h18" stroke="var(--g)" stroke-width="2.4"/><path d="M8 13h8M8 16h8" stroke="currentColor" stroke-width="1.2"/>',
 frz0:'<rect x="3" y="4" width="18" height="16" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3 9h18" stroke="currentColor" stroke-width="1.2" stroke-dasharray="2 2"/>',
 undo:'<path d="M9 7H4V2M4 7a9 9 0 1 1 2 9" fill="none" stroke="currentColor" stroke-width="2"/>',
 cf:'<rect x="3" y="3" width="18" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="5" y="5" width="6" height="6" fill="#d81b45"/><rect x="13" y="13" width="6" height="6" fill="#f59e0b"/><path d="M3 12h18M12 3v18" stroke="currentColor" stroke-width="1.2"/>',
 cf0:'<rect x="3" y="3" width="18" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M6 6l12 12M18 6L6 18" stroke="#d81b45" stroke-width="2"/>',
 pv:'<rect x="3" y="3" width="18" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3 9h18M9 3v18" stroke="currentColor" stroke-width="1.6"/><path d="M13 13h5v5" fill="none" stroke="var(--g)" stroke-width="2"/>',
 bar:'<path d="M5 20V11M10 20V5M15 20V9M20 20V14" stroke="var(--g)" stroke-width="3"/>',
 line:'<path d="M3 18l5-6 4 3 4-8 5 5" fill="none" stroke="var(--g)" stroke-width="2.2"/>',
 pie:'<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 3v9h9a9 9 0 0 0-9-9z" fill="var(--g)"/>',
 asc:'<text x="2" y="10" font-size="9" font-weight="700" fill="currentColor">A</text><text x="2" y="21" font-size="9" font-weight="700" fill="currentColor">Z</text><path d="M17 4v16m-4-4l4 4 4-4" fill="none" stroke="var(--g)" stroke-width="2"/>',
 desc:'<text x="2" y="10" font-size="9" font-weight="700" fill="currentColor">Z</text><text x="2" y="21" font-size="9" font-weight="700" fill="currentColor">A</text><path d="M17 4v16m-4-4l4 4 4-4" fill="none" stroke="var(--g)" stroke-width="2"/>',
 flt:'<path d="M3 5h18l-7 8v6l-4 2v-8z" fill="none" stroke="var(--g)" stroke-width="2"/>',
 flt0:'<path d="M3 5h18l-7 8v6l-4 2v-8z" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M15 15l6 6m0-6l-6 6" stroke="#d81b45" stroke-width="2"/>',
 dup:'<rect x="3" y="4" width="13" height="5" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="3" y="12" width="13" height="5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="2 2"/><path d="M18 12l4 5m0-5l-4 5" stroke="#d81b45" stroke-width="2"/>',
 cg:'<circle cx="10" cy="10" r="6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M14.5 14.5L21 21" stroke="var(--g)" stroke-width="2.4"/>',
 tk:'<rect x="2" y="6" width="9" height="12" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="14" y="6" width="8" height="12" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M9 12h7m-2-2l2 2-2 2" stroke="var(--g)" stroke-width="2" fill="none"/>',
 dd:'<rect x="3" y="7" width="18" height="10" rx="1" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M15 11l2 2 2-2" fill="none" stroke="var(--g)" stroke-width="2"/><path d="M5 12h7" stroke="currentColor" stroke-width="1.6"/>'};
const RIB={home:[['Urungkan',[['undo','undo','Urungkan']]],['Papan Klip',[['tnil','paste','Tempel Nilai']]],['Gaya',[['cf1','cf','Format Bersyarat'],['cf0','cf0','Hapus Aturan']]],['Pengeditan',[['cg','cg','Cari & Ganti']]]],
 ins:[['Tabel',[['pv','pv','PivotTable']]],['Bagan',[['ch-bar','bar','Kolom'],['ch-line','line','Garis'],['ch-pie','pie','Pai']]]],
 data:[['Urutkan & Filter',[['sAsc','asc','Urutkan A→Z'],['sDesc','desc','Urutkan Z→A'],['sKus','sort2','Urutkan Kustom'],['flt1','flt','Filter'],['flt0','flt0','Hapus Filter']]],['Alat Data',[['tk','tk','Teks ke Kolom'],['dup','dup','Hapus Duplikat'],['dd','dd','Validasi Data']]]],
 rumus:[['Nama yang Ditentukan',[['nama','nama','Tentukan Nama']]]],
 view:[['Jendela',[['frz','frz','Bekukan Baris Atas'],['frz0','frz0','Lepas Bekuan']]]]};
const RNEED={tnil:'nilai',sKus:'sort2',nama:'nama',frz:'freeze',frz0:'freeze',cg:'cg',tk:'tk',cf1:'cf',cf0:'cf',pv:'pivot','ch-bar':'chart','ch-line':'chart','ch-pie':'chart',sAsc:'sort',sDesc:'sort',flt1:'filter',flt0:'filter',dup:'dup',dd:'dd'};
const RTAB={nilai:'home',sort2:'data',nama:'rumus',freeze:'view',cg:'home',tk:'data',cf:'home',pivot:'ins',chart:'ins',sort:'data',filter:'data',dup:'data',dd:'data'};
const RPATH={nilai:'Beranda › Tempel Nilai',sort2:'Data › Urutkan Kustom',nama:'Rumus › Tentukan Nama',freeze:'Tampilan › Bekukan Baris Atas',cg:'Beranda › Cari & Ganti',tk:'Data › Teks ke Kolom',cf:'Beranda › Format Bersyarat',pivot:'Sisipkan › PivotTable',chart:'Sisipkan › Bagan',sort:'Data › Urutkan',filter:'Data › Filter',dup:'Data › Hapus Duplikat',dd:'Data › Validasi Data'};
let ribTab='home',frozen=false,sortTmp={};
const featOf=()=>['cf','pivot','chart','sort','sort2','filter','dup','dd','cg','tk','nilai','nama','freeze'].find(k=>L&&L[k]&&!(k==='nama'&&NAMES[String(L.nama.n).toUpperCase()])&&!(k==='freeze'&&frozen&&(L.edit||[]).length));
const isNewLv=()=>li>=0&&LV[li]&&!LV[li].boss&&!/^(Latihan|Kilat|Detektif)/.test(LV[li].skill||'');
function ribUI(){const f=featOf(),hl=f&&isNewLv();setTimeout(()=>{const t=document.querySelector('.rtabs [data-rt].pul');if(t)t.scrollIntoView({inline:'center',block:'nearest'})},60);
 document.querySelectorAll('.rtabs [data-rt]').forEach(b=>{b.classList.toggle('on',b.dataset.rt===ribTab);b.classList.toggle('pul',!!hl&&RTAB[f]===b.dataset.rt&&ribTab!==b.dataset.rt)});
 $('#rbody').innerHTML=RIB[ribTab].map(([g,bs])=>`<div class="rg"><div class="rbs">${bs.map(([a,ic,t])=>{const nd=RNEED[a],ok=!nd||(L&&L[nd]);return`<button class="rb${ok?'':' off'}${hl&&nd===f?' hl':''}" data-ra="${a}" title="${t}"><svg viewBox="0 0 24 24" aria-hidden="true">${IC[ic]}</svg>${t}</button>`}).join('')}</div><small>${g}</small></div>`).join('')}
function chPick(t){chDraw(t);if(t===L.chart.type)setTimeout(okFinish,400);else add([L.boss2||'darto',L.chart.type==='line'?'Grafiknya sudah jadi, tapi untuk melihat naik-turun dari bulan ke bulan, grafik garis lebih jelas. Coba lagi.':L.chart.type==='bar'?'Untuk membandingkan antar barang, grafik kolom lebih jelas. Coba lagi.':'Untuk melihat bagian dari keseluruhan, pakai grafik lingkaran.'])}
function redoAct(){if(redoSt.length){undoSt.push(JSON.stringify(cells));cells=JSON.parse(redoSt.pop());render();select(sel);toast('Diulangi')}else toast('Belum ada yang bisa diulangi.')}
function undoAct(){if(undoSt.length){redoSt.push(JSON.stringify(cells));cells=JSON.parse(undoSt.pop());render();select(sel);toast('Diurungkan')}else toast('Belum ada yang bisa diurungkan.')}
$('#rib').onclick=e=>{const t=e.target.closest('[data-rt]'),b=e.target.closest('[data-ra]');
 if(t){const same=ribTab===t.dataset.rt;ribTab=t.dataset.rt;const rb=$('#rib');if(matchMedia('(max-width:699px)').matches)rb.classList.toggle('open',!(same&&rb.classList.contains('open')));ribUI();snd('tap');return}
 if(!b||won)return;snd('tap');const a=b.dataset.ra,nd=RNEED[a];
 if(a==='undo'){undoAct();return}
 if(nd&&L[nd])misiEv('ribbon');if(nd&&!L[nd]){toast('Menu ini tidak dipakai di level ini.');return}
 $('#rib').classList.remove('open');
 if(a==='cf1'){cfTmp={};cfDlg();return}if(a==='cf0'){cfRule=null;render();return}
 if(a==='pv'){pvTmp={};pvDlg();return}
 if(a.startsWith('ch-')){chPick(a.slice(3));return}
 if(a==='sAsc'||a==='sDesc'){if(!selCol){toast('Ketuk kolomnya dulu.');return}sortBy(selCol,a==='sAsc'?1:-1);return}
 if(a==='frz'){frozen=true;chipsFor();render();toast('Baris 1 dibekukan. Geser tabel ke bawah, judulnya tetap terlihat.');cekMenu();return}
 if(a==='frz0'){frozen=false;render();return}
 if(a==='tnil'){if(!selCol){toast('Ketuk kolomnya dulu.');return}pushUndo();let k=0;hitungSpill();for(let r=2;r<=L.rows;r++){const id=selCol+r,f=cells[id];if(typeof f==='string'&&f[0]==='='){const v=safe(id);if(v&&v.err){toast('Ada sel error di kolom '+selCol+'. Betulkan dulu.');return}cells[id]=v;k++}}render();toast(k?`${k} rumus di kolom ${selCol} jadi nilai biasa.`:`Kolom ${selCol} tidak berisi rumus.`);cekMenu();return}
 if(a==='sKus'){sortTmp={k1:L.cols[0],d1:1,k2:L.cols[1]||L.cols[0],d2:1};sortKusDlg();return}
 if(a==='nama'){rentangDlg();return}
 if(a==='flt1'){filterDlg();return}if(a==='flt0'){filt=null;render();return}
 if(a==='dup'){modal(`<h3>Hapus Duplikat</h3><p>Hapus baris yang isinya sama persis di seluruh kolom? Satu baris asli tetap disimpan.</p><div class="row"><button class="bg" data-a="dupok">Hapus</button><button class="ghost" data-a="close">Batal</button></div>`);return}
 if(a==='dd'){ddTmp=new Set();ddDlg();return}
 if(a==='cg'){cgDlg();return}if(a==='tk'){tkDlg();return}};
function cgDlg(){modal(`<h3>Cari & Ganti</h3><label class="fl">Cari apa<input id="cgA" maxlength="40" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"></label><label class="fl">Ganti dengan<input id="cgB" maxlength="40" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"></label><p style="margin:0;color:var(--mute);font-size:13px">Semua sel berisi teks yang dicari akan diganti. Huruf besar-kecil tidak dibedakan.</p><div class="row"><button class="bg" data-a="cgok">Ganti semua</button><button class="ghost" data-a="close">Batal</button></div>`);setTimeout(()=>{const e=$('#cgA');if(e)e.focus()},80)}
function cgDo(){const rapi=x=>String(x||'').replace(/\s+/g,' ').trim(),A=rapi($('#cgA').value),B=rapi($('#cgB').value);if(!A){toast('Isi kolom "Cari apa".');return}close();const awal=JSON.stringify(cells);pushUndo();let k=0;const re=new RegExp(A.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'gi');
 for(const c of L.cols)for(let r=2;r<=L.rows;r++){const id=c+r,v=cells[id];if(typeof v==='string'&&v[0]!=='='&&re.test(v)){re.lastIndex=0;cells[id]=v.replace(re,B);k++}re.lastIndex=0}
 const C=L.cg,ok=k>0&&Object.entries(C.cek).every(([id,v])=>String(cells[id])===v);if(ok){render();toast(k+' sel diganti.');okFinish();return}
 cells=JSON.parse(awal);undoSt.pop();render();
 if(!k)add([L.boss2||'sari',`Tidak ada sel yang berisi "${A}". Cek lagi ejaan di kolom "Cari apa", lalu coba lagi.`]);
 else add([L.boss2||'sari',(C.salah||'Hasilnya belum sesuai.')+` Tabel sudah aku kembalikan seperti semula (yang tadi kamu cari: "${A}", diganti dengan: "${B}"). Coba lagi.`])}
const PEMISAH={',':'Koma ( , )','-':'Strip ( - )',' ':'Spasi',';':'Titik koma ( ; )','/':'Garis miring ( / )','|':'Garis tegak ( | )'};
function tkDlg(){if(!selCol){toast('Ketuk kolom yang mau dipecah dulu.');return}modal(`<h3>Teks ke Kolom: kolom ${selCol}</h3><p style="margin:0 0 6px;color:var(--mute);font-size:14px">Isi kolom ini dipecah ke kolom di sebelah kanannya. Pilih tanda pemisahnya:</p><div class="row">${Object.entries(PEMISAH).map(([k,n])=>`<button class="ghost" data-a="tkok" data-p="${esc(k)}">${n}</button>`).join('')}</div><div class="row"><button class="ghost" data-a="close">Batal</button></div>`)}
function tkDo(p){close();const T=L.tk;if(selCol!==T.col){add([L.boss2||'sari','Yang perlu dipecah kolom '+T.col+'. Ketuk kolom itu dulu.']);return}pushUndo();const ci=L.cols.indexOf(T.col);
 for(let r=T.r1;r<=T.r2;r++){const v=cells[T.col+r];if(v==null||v==='')continue;const parts=String(v).split(p);parts.forEach((x,j)=>{const c=L.cols[ci+j];if(c)cells[c+r]=isNaN(Number(x))||x.trim()===''?x.trim():Number(x)})}
 render();if(p===T.pemisah)okFinish();else add([L.boss2||'sari','Hasilnya terpecah di tempat yang salah. Urungkan (↶), lalu lihat tanda apa yang memisahkan bagian-bagiannya.'])}
document.addEventListener('pointerdown',e=>{const rb=$('#rib');if(rb&&rb.classList.contains('open')&&!e.target.closest('#rib'))rb.classList.remove('open')});
function setKb(on){fIn.setAttribute('inputmode',on?'text':'none')}
function heartsUI(){const h=$('#pHeart');h.textContent='♥'.repeat(Math.max(0,hearts))+'♡'.repeat(3-Math.max(0,hearts));h.setAttribute('aria-label','Kesabaran bos: '+hearts+' dari 3')}

// ---------- chat ----------
// {nama}, {sapa}, dan {mas:...|mbak:...} menyesuaikan nama dan jalur cerita pemain
function tx(t){t=String(t).split('{nama}').join(S.nama||'Kamu').split('{sapa}').join(S.jk==='mas'?'Mas':S.jk==='mbak'?'Mbak':'Kak');return t.replace(/\{mas:([^|}]*)\|mbak:([^}]*)\}/g,(m,a,b)=>S.jk==='mas'?a:b)}
let sayRun=0,sayEnd=0;
async function say(list,tk){sayRun++;try{await say0(list,tk)}finally{sayRun--;sayEnd=Date.now()}}
async function say0(list,tk){for(const m of list){if(tk!==token)return;
  if(m.choice){const pick=await new Promise(res=>{const d=document.createElement('div');d.className='choice';d.innerHTML=m.choice.map((x,i)=>`<button data-i="${i}">${esc(tx(x))}</button>`).join('');
   d.onclick=e=>{const b=e.target.closest('button');if(!b)return;d.remove();res(+b.dataset.i)};chat.append(d);chatVis(true);chat.scrollTop=1e6});
   S.choice=pick;const rk=li+':'+m.choice[0];S.relDone=S.relDone||{};S.rel=S.rel||{};
   if(m.rel&&m.rel[pick]&&!S.relDone[rk]){S.relDone[rk]=1;for(const k in m.rel[pick])S.rel[k]=(S.rel[k]||0)+m.rel[pick][k]}
   save();add(['me',tx(m.choice[pick])]);await say([[m.who,m.reply[pick]]],tk);continue}
  if(m.ifRel){if(((S.rel||{})[m.ifRel[0]]||0)>=m.ifRel[1])await say([m.line],tk);continue}
  if(m.img){kenangChat(m.img,m.f);await waitTap(story?4000:1500);if(tk!==token)return;continue}
  let [who,txt]=m;txt=tx(txt);
  const ty=document.createElement('div');ty.className='typing';ty.innerHTML='<i></i><i></i><i></i>';waTy(who);chat.append(ty);chat.scrollTop=1e6;
  await waitTap(story?Math.min(1400,500+txt.length*8):Math.min(1100,350+txt.length*8));ty.remove();if(tk!==token)return;add([who,txt]);
  if(story)await waitTap(Math.min(7500,1000+txt.length*50));while($('#sPlay').classList.contains('intip')&&tk===token)await wait(200)}}
let story=false;
function waitTap(ms){return new Promise(r=>{const t=setTimeout(done,ms);function done(){clearTimeout(t);chat.removeEventListener('click',done);r()}chat.addEventListener('click',done)})}
function storyMode(on){story=on;$('#sPlay').classList.toggle('story',on);$('#sPlay').classList.remove('intip');{const ib=$('#pIntip');ib.classList.toggle('hide',!on||!L||!!L.tut||!!L.lembur);ib.textContent='Lihat tabel';ib.setAttribute('aria-pressed','false')}if(on){chatVis(true);$('#tip').classList.add('hide');$('#pChat').classList.remove('pulse')}}
function notifPush(who,txt){const box=$('#notif');const n=document.createElement('div');n.className='nt';
 const[nm,c,ini]=who==='sys'?['Info','#5b6b62','i']:who==='me'?[S.nama||'Kamu','#107c41','K']:P[who];
 n.innerHTML=`<div class="av" style="background:${c}">${ini}</div><div class="nt-b"><b>${esc(nm)}</b><span>${esc(txt)}</span></div><button class="nt-x" aria-label="Tutup notifikasi">×</button>`;
 n.onclick=e=>{if(e.target.closest('.nt-x')){n.remove();return}chatVis(true)};
 box.prepend(n);while(box.children.length>2)box.lastChild.remove();snd('tap')}
const jamWA=()=>{const d=new Date();return String(d.getHours()).padStart(2,'0')+'.'+String(d.getMinutes()).padStart(2,'0')};
let waAng='Pak Darto, Mbak Sari, Rangga, Oyen, Kamu';
function anggotaGrup(){const s=new Set(),scan=a=>(a||[]).forEach(m=>{if(Array.isArray(m))s.add(m[0]);else if(m&&m.who)s.add(m.who);if(m&&m.line)s.add(m.line[0])});if(L){scan(L.intro);scan(L.win);(L.phases||[]).forEach(p=>{scan(p.intro);scan(p.win)})}
 const nm=k=>P[k]?P[k][0].replace(/\s*\(.*\)$/,'').replace(' si kucing',''):'',basis=L&&L.grup?[]:['darto','sari','r','oyen'],urut=['darto','sari','r','oyen','w','ratna','gun'];
 const ks=[...new Set([...basis,...urut.filter(k=>s.has(k)),...[...s].filter(k=>P[k]&&!urut.includes(k))])].filter(k=>!(L&&L.grup&&k==='darto'));return ks.map(nm).filter(Boolean).concat('Kamu').join(', ')}
function chatHead(){waAng=anggotaGrup();const h=document.createElement('div');h.className='wahd';h.innerHTML=`<div class="gav">${L&&L.grup?'🤫':'🏢'}</div><div style="min-width:0"><b>${esc(L&&L.latihan?'Latihan Kamus 📘':L&&L.lembur?'Lembur Bareng 🌙':L&&L.grup?L.grup:'Kantor Lt. 3 (Admin)')}</b><small id="waSub">${esc(waAng)}</small></div>`;chat.prepend(h)}
function waTy(who){const e=$('#waSub');if(!e)return;if(who&&P[who]){e.textContent=P[who][0]+' sedang mengetik…';e.classList.add('ty')}else{e.textContent=waAng;e.classList.remove('ty')}}
function add([who,txt]){waTy();const d=document.createElement('div');
 if(who==='sys'){d.className='m sys';d.textContent=txt}
 else if(who==='me'){d.className='m me';d.innerHTML=`<div class="bub">${esc(txt)}<span class="wt">${jamWA()}<b>✓✓</b></span></div>`}
 else{d.className='m '+who;const[n,c,ini]=P[who];d.innerHTML=`<div class="av" style="background:${c}">${ini}</div><div class="bub" style="--nm:${c}"><small>${esc(n)}</small>${esc(txt)}<span class="wt">${jamWA()}</span></div>`}
 chat.append(d);chat.scrollTop=1e6;
 if($('.body').classList.contains('nochat')){unread++;const bd=$('#pBadge');bd.textContent=unread;bd.classList.remove('hide');notifPush(who,txt)}}
let unread=0;
function chatVis(on){$('.body').classList.toggle('nochat',!on);$('#pChat').setAttribute('aria-pressed',on);$('#pChat').firstChild.textContent=on?'Tutup chat':'Buka chat';if(on){unread=0;$('#pBadge').classList.add('hide');chat.scrollTop=1e6;$('#notif').innerHTML=''}if(!on&&!$('#tip').classList.contains('hide')){S.tipChat=true;save();$('#tip').classList.add('hide');$('#pChat').classList.remove('pulse')}}

// ---------- alur level ----------
function start(i){if(bab===1&&i===1&&S.baru&&!S.homeIntro){const keHome=()=>{S.homeIntro=true;save();show('sTitle');const b=$('#bStart');b.classList.add('pulsehome');setTimeout(()=>b.classList.remove('pulsehome'),9000);toast('Ini beranda kantormu. Tekan "Lanjut kerja" untuk Level 2.')};if(!S.namaOk&&(!S.nama||S.nama==='Kamu'))namaDlg(keHome);else keHome();return}if(bab===1&&i===1&&!S.namaOk&&(!S.nama||S.nama==='Kamu')){namaDlg(()=>start(i));return}if(i>=0&&S.intro&&!S.jk&&(S.namaOk||(S.nama&&S.nama!=='Kamu'))&&!(LV[i]&&LV[i].lembur)){namaDlg(()=>start(i),true);return}if(window.AES&&i>=0&&!(LV[i]&&LV[i].lembur))AES.catat('mulai',bab,i+1);li=i;L=i<0?TUT:Object.assign({},LV[i]);phaseI=0;filt=null;fillOpt=false;cfRule=null;frozen=false;NAMES={};if(L.names)for(const k in L.names)NAMES[k.toUpperCase()]=L.names[k];ddOn=false;if(L.phases)Object.assign(L,L.phases[0]);if(!L.edit)L.edit=[];token++;momenOn=false;try{oyApply();oyHintSekali()}catch(e){}{const h=document.getElementById("hasil");if(h)h.classList.add("hide");document.getElementById("sPlay").classList.remove("momen");document.body.classList.remove("momen")};const tk=token;undoSt=[];$('#chartBox').classList.add('hide');cells={...L.data};cameoSet=new Set();(L.cameo||[]).forEach((id,k)=>{if(CAMEO[k]){cells[id]=CAMEO[k];cameoSet.add(id)}});touched=new Set();hearts=3;hintN=0;won=false;sorted=false;L.ghost='';stopT();tutI=0;
 show('sPlay');{const pt=$('#pTitle'),full=i<0?'Orientasi':`${bab>1?'Bab '+bab+' · ':''}Level ${i+1} · ${L.t}`;pt.title=full;pt.innerHTML=i<0?'Orientasi':`<span class="pt1">${bab>1?'Bab '+bab+' · ':''}Level ${i+1} · </span><span class="pt2">${i+1}. </span>${esc(L.t)}`}$('#tText').textContent=L.task||'';hintBtn();coins();heartsUI();
 chat.innerHTML='';chatHead();chatVis(true);$('#tabs').innerHTML='<span>Sheet1</span>';ribTab='home';$('#rib').classList.remove('open');chipsFor();setKb(false);
 $('#coach').classList.toggle('hide',!L.tut);$('.task').classList.toggle('hide',!!L.tut);$('#pHeart').classList.toggle('hide',!!L.tut);
 $('#pTimer').classList.toggle('hide',!L.time);if(L.time){tLeft=L.time;tick()}
 if(L.tut){storyMode(false);L.edit=[];sel='';chatVis(false);tutShow();return}
 if(L.edit.length)select(L.edit[0]);else select(L.startSel||'A2');
 paused=true;storyMode(true);$('#notif').innerHTML='';
 say(L.intro,tk).then(()=>{if(tk===token){if(L.lembur)go();else missionDlg()}})}
function missionDlg(){modal(`<div class="mis-k">${L.boss?'<span class="bosstag">BOSS</span> ':''}Bab ${bab} · Level ${li+1} · ${esc(L.skill)}</div><h3>${esc(L.t)}</h3><p style="margin:0">${esc(L.goal)}</p>
 <ul class="goals">${(LV[li].phases||[{task:L.task}]).map(p=>`<li><b>Tugas</b> ${esc(p.task)}</li>`).join('')}<li><b>★★★</b> Jangan sampai salah (kesabaran ♥ bos tetap penuh) dan tanpa bantuan.</li><li><b>Kilat</b> ${L.time?'Selesai dengan sisa waktu minimal 20 detik':`Selesai dalam ${L.par} detik`}: bonus +5 koin.</li></ul>
 <div class="row"><button class="bg" data-a="go">Mulai kerja</button><button class="ghost" data-a="kamus">Lihat Kamus</button></div>${bisaLewati()?'<div class="row"><button class="ghost" data-a="lewati">⏭️ Lewati level ini (lulus Tes HRD)</button></div><p class="jknote" style="margin:4px 0 0">Cerita tetap berjalan dan jawabannya diisi otomatis. Tanpa bintang, hanya +1 koin. Bisa dimainkan lagi kapan saja.</p>':''}`,true)}
function go(){close();snd('tap');storyMode(false);if(S.pack&&li===0)setTimeout(()=>oyenSay('Meong! Terima kasih sudah mentraktir, '+(S.nama||'kamu')+'. Oyen siap menemani Bab '+bab+'.',4500),1200);oyen(L.night?'scared':'',0);if(L.night)setTimeout(()=>oyenSay(oyAcak('scared')),1500);const lvi=li;if(li>=0&&/^Detektif/.test(LV[li].skill||'')&&L.edit[0])setTimeout(()=>{if(li===lvi&&!won)oyenSay('Meong! Aku curiga ada yang aneh di sel '+L.edit[0]+'. Ketuk selnya, lalu lihat rumusnya di atas.',6000)},12000);t0=Date.now();if(L.time)startT();if(L.drag&&cells[L.drag.src])setTimeout(()=>{render();dragHint()},350);
 if(li===0&&!S.tipChat){$('#tip').classList.remove('hide');$('#pChat').classList.add('pulse')}}
function hintBtn(){const b=$('#bHint');b.textContent='Bantuan';b.dataset.next=''}
function startT(){tick();tInt=setInterval(()=>{if(paused||won)return;tLeft--;tick();if(tLeft<=10&&tLeft>0)snd('tap');if(tLeft<=0){stopT();timeUp()}},1000)}
function stopT(){clearInterval(tInt);tInt=null}
function tick(){$('#pTimer').textContent=Math.floor(tLeft/60)+':'+String(tLeft%60).padStart(2,'0')}

// ---------- tutorial ----------
function tutShow(){const st=L.steps[tutI];L.edit=st.edit||[];if(sel&&!won)fIn.readOnly=!L.edit.includes(sel);$('#coachT').textContent=st.txt;$('#coachGo').classList.toggle('hide',!st.final);chipsFor();render()}
function tutCheck(){const st=L.steps[tutI];if(st&&st.done&&st.done()){snd('ok');tutI++;toast('Bagus!');setTimeout(tutShow,0)}}

// ---------- isi sel & cek jawaban ----------
function commit(nextId){if(won)return;
 if(!L.edit.includes(sel)){if(nextId)select(nextId);else if(ddOn&&L.dd)checkDD('cek');else toast(arahan());return}
 pushUndo();const v=normF(fIn.value.trim());cells[sel]=v;editing=false;touched.add(sel);snd('tap');popId=sel;popT=Date.now();
 if(L.fill&&v[0]==='='){const r0=+sel.slice(1);for(let r=r0+1;r<=L.fill;r++)cells[sel[0]+r]=shift(v,r-r0)}
 render();
 if(L.tut){const before=tutI;tutCheck();if(nextId)select(nextId);else if(tutI===before){if(!tutHapusTip&&(cells[sel]||'')!==''){tutHapusTip=1;add(['sari',TOUCH?'Salah ketik? Tenang. Ketuk selnya lagi, lalu tekan ⌫ untuk hapus satu karakter.':'Salah ketik? Tenang. Pilih selnya lagi, lalu tekan Backspace atau ⌫ untuk hapus.']);const k=$('#chips [data-c="⌫"]');if(k){k.classList.add('pulsehome');setTimeout(()=>k.classList.remove('pulsehome'),5000)}}else toast('Belum pas. Ikuti petunjuk di kotak kuning ya.')}return}
 if(L.drag&&sel===L.drag.src&&v){render();dragHint();toast('Sekarang tarik kotak kecil di pojok sel ke bawah sampai baris '+L.drag.to+'.');return}
 const pending=L.edit.find(id=>!touched.has(id));
 if(pending){if(nextId)select(nextId);else{select(pending);toast('Lanjut isi sel kuning berikutnya: '+pending)}return}
 if(nextId)select(nextId);
 check()}
function diagnosa(id,e,raw){const x=safe(id),fr=raw.trim()[0]==='=',isN=v=>typeof v==='number'&&isFinite(v),ang=v=>isN(v)?String(+v.toFixed(4)).replace('.',','):'"'+v+'"';
 if(raw.trim()==='')return`Sel ${id} masih kosong. Ketuk ${id}, lalu isi jawabannya.`;
 const luar=raw.split('"').filter((_,i)=>i%2===0).join(' ');
 if(x&&x.err){const er=x.err;
  if(er==='#NAME?'){const fns=[...luar.toUpperCase().matchAll(/([A-Z][A-Z0-9.]*)\s*\(/g)].map(m=>m[1]).filter(f=>!SINTAKS[f]);
   if(fns.length)return`Excel tidak kenal nama rumus "${fns[0]}". Cek ejaannya, mungkin ada huruf yang kurang atau lebih.`;
   return'Ada kata di rumusmu yang tidak dikenal Excel. Kalau itu teks, apit dengan tanda kutip, contoh "Lunas".'}
  if(er==='#DIV/0!')return'Rumusmu membagi dengan nol atau dengan sel kosong. Cek sel pembaginya.';
  if(er==='#VALUE!')return'Ada teks yang ikut dihitung seperti angka. Cek sel yang kamu pakai, mungkin kolomnya salah.';
  if(er==='#REF!')return'Rumusmu menunjuk sel yang tidak ada. Cek lagi alamat selnya.';
  if(er==='#N/A')return'Yang dicari tidak ketemu. Cek nilai yang dicari dan tabel tempat mencarinya.';
  const kb=(raw.match(/\(/g)||[]).length,kt=(raw.match(/\)/g)||[]).length;
  if(kb!==kt)return`Kurungnya belum pas: kurung buka ( ada ${kb}, kurung tutup ) ada ${kt}.`;
  if((raw.match(/"/g)||[]).length%2)return'Ada tanda kutip " yang belum ditutup.';
  return'Rumusnya belum lengkap atau ada tanda yang salah tempat. Cek koma, titik dua, dan kurungnya.'}
 if(fr&&refsIn(raw).has(id))return`Rumusmu memakai sel ${id} sendiri. Sel tidak bisa menghitung dirinya sendiri.`;
 const v=x;
 if(isN(e)&&!fr&&raw.trim()!=='')return'Kamu mengetik hasilnya langsung, dan angkanya belum tepat. Coba pakai rumus supaya Excel yang menghitung.';
 if(isN(e)&&typeof v==='string'&&v!=='')return`Hasilmu berupa teks ${ang(v)}, padahal yang dicari angka. Mungkin ada tanda kutip yang tidak perlu.`;
 if(typeof e==='string'&&isN(v))return`Hasilmu angka ${ang(v)}, padahal yang dicari teks.`;
 if(typeof e==='string'&&typeof v==='string'){if(v.trim().toLowerCase()===e.trim().toLowerCase())return'Hampir! Bedanya cuma di huruf besar-kecil atau spasi.';}
 if(isN(e)&&isN(v)&&e!==0){if(Math.abs(v-e*100)<1e-6)return'Hasilmu 100 kali terlalu besar. Persen di Excel itu angka desimal: 50% sama dengan 0,5, jadi tidak perlu dikali 100.';
  if(Math.abs(v*100-e)<1e-6)return'Hasilmu 100 kali terlalu kecil. Cek lagi pembagi atau persennya.';
  if(Math.abs(v-e)<=Math.max(.01,Math.abs(e)*.002))return'Hampir! Bedanya sedikit sekali. Cek pembulatan, atau angka yang dipakai di rumus.';}
 if(fr)for(const m of luar.toUpperCase().matchAll(/\$?([A-Z])\$?(\d+):\$?([A-Z])\$?(\d+)/g)){const c=m[1],r1=+m[2],r2=+m[4];if(c!==m[3])continue;
  let akhir=0;for(let r=2;r<=L.rows;r++){const t=cells[c+r];if(t!=null&&t!==''&&!L.edit.includes(c+r))akhir=r}
  if(r1===1&&typeof cells[c+'1']==='string')return`Rentang ${c}${r1}:${c}${r2} ikut memasukkan judul kolom (${c}1). Mulai dari baris 2.`;
  if(r2<akhir&&r2>=r1&&!(id[0]===c&&+id.slice(1)>r2&&+id.slice(1)<=akhir))return`Rentang ${c}${r1}:${c}${r2} berhenti di baris ${r2}, padahal datanya sampai baris ${akhir}. Yakin semua sudah masuk?`}
 return`Hasil di ${id} sekarang ${ang(v)}, belum sesuai. Cek lagi sel atau rentang yang kamu pakai.`}
function genCheck(a){salah=null;for(const id in L.ans){const[e,fn]=L.ans[id],v=a.v(id);
  if(v!==e){const raw=a.raw(id);salah={id,raw,ok:Object.keys(L.ans).filter(k=>k!==id&&a.v(k)===L.ans[k][0]),why:diagnosa(id,e,raw)};}
  if(v!==e)return L.absHint&&L.drag&&id!==L.drag.src&&!String(cells[L.drag.src]||'').includes('$')?L.absHint:`Sel ${id} belum benar. Coba cek lagi.`;
  if(fn==='!'){if(a.raw(id).startsWith('='))return`Di ${id} ketik tebakanmu sebagai nilai biasa, bukan rumus. Ini latihan membaca rumus!`;continue}
  if(fn&&fn.length===1&&!a.raw(id).startsWith('='))return`Angka di ${id} sudah benar, tapi tulis sebagai rumus (diawali =), jangan ketik angkanya langsung.`;
  if(fn&&fn[0]==='$'&&!a.raw(id).toUpperCase().includes(fn))return`Hasil di ${id} benar, tapi kunci sel dengan $ (${fn}) supaya aman saat ditarik.`;
  if(fn&&fn.length>1&&fn[0]!=='$'&&!a.raw(id).toUpperCase().includes(fn+'(')&&!a.raw(id).toUpperCase().includes(fn+'S('))return`Angka di ${id} sudah benar, tapi pakai rumus ${fn} ya.`}return true}
function sort2Check(a){const[[k1,d1],[k2,d2]]=L.sort2.k,end=L.sortEnd||L.rows;for(let r=3;r<=end;r++){const p1=a.v(k1+(r-1)),q1=a.v(k1+r),c1=urutBanding(p1,q1)*d1;if(c1>0)return L.sortMsg||`Urutan kolom ${k1} belum benar.`;if(c1===0&&urutBanding(a.v(k2+(r-1)),a.v(k2+r))*d2>0)return L.sortMsg||`Untuk ${k1} yang sama, urutkan juga kolom ${k2}.`}return true}
function sortKusDlg(){const o=(k,d)=>`<div class="row" style="align-items:center;gap:6px"><b style="min-width:84px">${k==='k1'?'Urutkan menurut':'Lalu menurut'}</b>${L.cols.split('').map(c=>`<button class="${sortTmp[k]===c?'bg':'ghost'}" data-a="skol" data-k="${k}" data-c="${c}">${c}${cells[c+1]?': '+esc(String(cells[c+1])).slice(0,10):''}</button>`).join('')}</div><div class="row"><button class="${sortTmp[d]===1?'bg':'ghost'}" data-a="sarah" data-k="${d}" data-v="1">Kecil → besar / A→Z</button><button class="${sortTmp[d]===-1?'bg':'ghost'}" data-a="sarah" data-k="${d}" data-v="-1">Besar → kecil / Z→A</button></div>`;
 modal(`<h3>Urutkan Kustom</h3><p style="margin:0 0 6px;color:var(--mute);font-size:14px">Tingkat 1 diurutkan dulu. Kalau isinya sama, baru tingkat 2 dipakai.</p>${o('k1','d1')}<hr style="border:0;border-top:1px solid var(--line);margin:8px 0">${o('k2','d2')}<div class="row"><button class="bg" data-a="skok">Urutkan</button><button class="ghost" data-a="close">Batal</button></div>`)}
function sortBy2(){pushUndo();hitungSpill();const end=L.sortEnd||L.rows,rows=[],nv=x=>x&&x.err?'':x;for(let r=2;r<=end;r++){const row=[...L.cols].map(c=>cells[c+r]);row.r0=r;row.v=[...L.cols].map(c=>nv(safe(c+r)));rows.push(row)}const i1=L.cols.indexOf(sortTmp.k1),i2=L.cols.indexOf(sortTmp.k2);
 rows.sort((a,b)=>urutBanding(a.v[i1],b.v[i1])*sortTmp.d1||urutBanding(a.v[i2],b.v[i2])*sortTmp.d2);
 rows.forEach((row,i)=>[...L.cols].forEach((c,j)=>{const v=row[j];if(v==null)delete cells[c+(i+2)];else cells[c+(i+2)]=typeof v==='string'&&v[0]==='='?shift(v,i+2-row.r0):v}));sorted=true;render();check()}
function rentangDlg(){const c=selCol||(L.nama&&L.nama.col)||'A';modal(`<h3>Tentukan Nama</h3><p style="margin:0 0 6px;color:var(--mute);font-size:14px">Beri nama untuk sebuah rentang, lalu pakai nama itu di rumus. Contoh: =SUM(Gaji).</p>
 <label class="fld">Nama<input id="rnIn" autocomplete="off" maxlength="20" placeholder="Ketik nama di sini"></label><label class="fld">Mengacu ke<input id="rnRg" value="$${c}$2:$${c}$${(L.nama&&L.nama.end)||L.rows}" readonly></label><small style="color:var(--mute)">Ketuk kolom lain di tabel dulu kalau mau mengganti rentangnya.</small>
 <div class="row"><button class="bg" data-a="nmok">Simpan Nama</button><button class="ghost" data-a="close">Batal</button></div>`);setTimeout(()=>{const x=$('#rnIn');if(x&&!TOUCH)x.focus()},60)}
function urutBanding(x,y){return isNum(x)&&isNum(y)?x-y:String(x).trim().localeCompare(String(y).trim(),'id',{sensitivity:'base',numeric:true})}
function sortCheck(a){const vs=[];for(let r=2;r<=(L.sortEnd||L.rows);r++){const v=a.v(L.sortCol+r);if(v!=='')vs.push(v)}return vs.every((x,i)=>!i||urutBanding(vs[i-1],x)<=0)?true:L.sortMsg}
function okFinish(){if(momenOn)return;if(L.phases&&phaseI<L.phases.length-1){const tk=token;hasilMomen(tk,true).then(()=>{if(tk===token)nextPhase()});return}return win()}
function cekMenu(){const pend=(L.edit||[]).find(id=>!touched.has(id));if(pend){select(pend);toast('Sekarang isi sel kuning: '+pend);return}check()}
function check(){if(momenOn)return;hitungSpill();if(L.cf||L.dd||L.dup||L.pivot||L.chart||L.cg||L.tk)return;const api={v:id=>{const x=safe(id);return x&&x.err?NaN:x},raw:id=>String(cells[id]||''),sorted};
 if(L.filter){if(filt&&filt.col===L.filter.col&&filt.val===L.filter.val)return win();add([L.boss2||'r',filt&&filt.col!==L.filter.col?'Itu kolom yang salah. Pilih kolom Divisi (C) dulu.':'Bukan itu. Tampilkan yang Gudang saja.']);return}
 if(L.freeze&&!frozen){add([L.boss2||'sari','Bekukan dulu baris judulnya: Tampilan › Bekukan Baris Atas.']);return}
 if(L.nama&&!NAMES[L.nama.n.toUpperCase()]){add([L.boss2||'sari',`Rumusnya belum bisa jalan karena nama "${L.nama.n}" belum dibuat. Ketuk sel ${L.nama.col}2, buka Rumus › Tentukan Nama (sudah kubukakan), ketik ${L.nama.n}, lalu Simpan Nama. Rumusmu akan langsung jalan.`]);select(L.nama.col+'2');ribTab='rumus';if(matchMedia('(max-width:699px)').matches)$('#rib').classList.add('open');ribUI();return}
 if(L.freeze&&!L.ans&&!L.sort&&!L.sort2&&!L.nilai)return okFinish();
 let r=L.ans?genCheck(api):L.sort2?sort2Check(api):L.sort?sortCheck(api):true;
 if(r===true&&L.nama){const bad=Object.keys(L.ans||{}).find(id=>!api.raw(id).toUpperCase().includes(L.nama.n.toUpperCase()));if(bad){add([L.boss2||'sari',`Hasil di ${bad} sudah benar, tapi pakai nama rentang "${L.nama.n}" di rumusnya, bukan alamat sel.`]);return}}
 if(r===true&&L.nilai){const end=L.nilai.end||L.rows,f=[];for(let q=2;q<=end;q++){const x=cells[L.nilai.col+q];if(typeof x==='string'&&x[0]==='=')f.push(q)}if(f.length){add([L.boss2||'sari',`Angkanya sudah benar. Sekarang ubah kolom ${L.nilai.col} jadi nilai biasa: ketuk kolom ${L.nilai.col}, lalu Beranda › Tempel Nilai.`]);return}}
 if(r===true){if(L.phases&&phaseI<L.phases.length-1)return nextPhase();return win()}
 hearts--;if(window.AES&&li>=0&&!L.lembur)AES.catat('gagal',bab,li+1);heartsUI();snd('bad');flash('bad');oyen('sad',2200);if(L.lembur){if(LB){LB.nyawa=hearts;LB.combo=0}if(hearts<=0){stopT();won=true;setTimeout(L.latihan?latihanGagal:lemburSelesai,700)}return}
 $('#sheet').classList.remove('shake');void $('#sheet').offsetWidth;$('#sheet').classList.add('shake');
 add([L.boss2||'darto',typeof r==='string'?r:OOPS[0]]);if(salah){if(salah.why&&hearts>0)add([L.boss2||'sari',salah.why+(salah.ok.length?' Sel yang hijau sudah benar.':'')]);if(hearts===2&&!L.boss2&&Math.random()<.3)add(['sari',SARI_JOKES[Math.floor(Math.random()*SARI_JOKES.length)]]);if(sel!==salah.id)select(salah.id);else render()}else if(hearts===2&&Math.random()<.6)add(['sari',SARI_JOKES[Math.floor(Math.random()*SARI_JOKES.length)]]);
 if(hearts===1)add([L.boss2||'darto',(L.boss2?'Aku bantu ya: ':'Ya sudah, saya bantu sedikit: ')+L.hints[0].replace(/<[^>]+>/g,'')]);
 if(hearts<=0){stopT();setTimeout(()=>modal(`<h3>Dipanggil ke ruangan bos!</h3><p>Kesabaran Pak Darto habis. Tenang, kamu boleh mengulang tugas ini dari awal.</p><div class="row"><button class="bg" data-a="retry">Ulangi</button></div>`,true),700)}}
async function win(){if(L.latihan){if(won)return;won=true;stopT();oyen('happy',1500);fIn.readOnly=true;render();latihanMenang();return}if(L.lembur){if(won)return;won=true;stopT();oyen('happy',1500);fIn.readOnly=true;render();lemburMenang();return}if(window.AES&&li>=0)AES.catat('menang',bab,li+1);setTimeout(refCek,2500);won=true;stopT();oyen('happy',3500);const tk=token;const st=Math.max(1,hearts-hintN);
 const kilat=L.time?tLeft>=20:(t0&&(Date.now()-t0)/1000<=L.par);
 const prev=ST().stars[li+1]||0;let earn=(Math.max(0,st-prev))*5+(kilat?5:0);if(!earn)earn=1;
 {const jam=new Date().getHours(),dtk=Math.round((Date.now()-t0)/1000);misiEv('menang');if(st===3)misiEv('bintang3');if(!hintN)misiEv('tanpaBantuan');if(kilat)misiEv('kilat');if(/^Detektif/.test(L.skill||''))misiEv('detektif');if(L.boss)misiEv('boss');if(prev>0)misiEv('ulang');if(jam<9)misiEv('pagi');if(jam>=21)misiEv('malam');if(hearts===3)misiEv('hint0');L._dtk=dtk;const T=S.tantang;if(T&&T.b===bab&&T.l===li+1){setTimeout(()=>{modal(`<h3>${dtk<T.t?'Kamu menang tantangan!':'Hampir!'}</h3><p>Waktumu <b>${dtk} detik</b>, ${esc(T.dari)} <b>${T.t} detik</b>.</p><div class="row"><button class="bg" data-a="tantangBagi" data-t="${dtk}">Tantang balik</button><button class="ghost" data-a="close">Oke</button></div>`)},2500);S.tantang=null}}
 const kartuBaru=L.kombo&&!(S.kombo||{})[L.kombo.id];if(kartuBaru){S.kombo=S.kombo||{};S.kombo[L.kombo.id]=Date.now()}ST().stars[li+1]=Math.max(prev,st);ST().unlocked=Math.max(ST().unlocked,li+2);S.coins+=earn;if(kilat)S.kilatN=(S.kilatN||0)+1;if(new Date().getHours()<4)S.subuh=true;save();cekLencana();setTimeout(kirimPapan,3000);
 render();fIn.readOnly=true;snd('ok');confetti();selesaiCoba();await stamp(st,kilat,earn);if(tk!==token)return;coins();snd('coin');await hasilMomen(tk);if(tk!==token)return;
 $('#tText').textContent=`Beres! ${stars(st)} · +${earn} koin${kilat?' · Kilat!':''}`;
 if(!L.ending)storyMode(true);
 if(kartuBaru)kartuChat(L.kombo);
 await say(L.win,tk);if(tk!==token)return;
 if(L.ending){await ending(tk);if(tk!==token)return;storyMode(true)}
 if(L.ask&&!S.pack)askCard();
 if(L.boss&&st===3)setTimeout(()=>ulasTawar('Boss tumbang dengan ★★★!'),1200);
 if(!S.pack&&!S.trial&&((bab===1&&li===4)||(bab===2&&li===7)))teaseCard();
 if(bab===1&&li===2)instCard();
 const lbl=li===LV.length-1?'Lihat rapor':'Lanjut ke level berikutnya';
 const b=$('#bHint');b.textContent=lbl;b.dataset.next='1';
 if(L.time&&L._dtk){const tb=document.createElement('button');tb.className='ghost';tb.dataset.a='tantangBagi';tb.dataset.t=L._dtk;tb.textContent='⚡ Tantang teman ('+L._dtk+' detik)';tb.style.alignSelf='center';chat.append(tb)}
 pelajariCard();const nb=document.createElement('button');nb.className='next-chat';nb.textContent=lbl+' ›';nb.onclick=()=>b.click();chat.append(nb);chat.scrollTop=1e6}
var momenOn=false;
function hasilSel(){const ids=new Set();let ring='',det='';
 const tx=id=>{const td=document.querySelector(`#sheet td[data-id="${id}"]`);return td?td.textContent.trim():''};
 if(L.ans&&Object.keys(L.ans).length){const ks=Object.keys(L.ans);ks.forEach(id=>ids.add(id));
  const f0=String(cells[ks[0]]||'');const rng=ks.length>1?`${ks[0]}:${ks[ks.length-1]}`:ks[0];
  ring=ks.length>1?`<b>✓ ${rng} terisi</b> · <code>${esc(f0[0]==='='?f0:tx(ks[0]))}</code>`:`<b>✓ ${rng}</b> → <b>${esc(tx(ks[0]))}</b> · <code>${esc(f0)}</code>`;
  det=ks.map(id=>{const raw=String(cells[id]||'');return `<div><b>${id}</b> ${raw[0]==='='?`<code>${esc(raw)}</code> `:''}<span style="white-space:nowrap">→ <b>${esc(tx(id))}</b></span></div>`}).join('')}
 else if(L.sort2){ring=`<b>✓ Diurutkan bertingkat:</b> kolom ${L.sort2.k[0][0]}, lalu kolom ${L.sort2.k[1][0]}.`}
 else if(L.freeze&&!L.ans){ring='<b>✓ Baris judul dibekukan.</b> Geser tabel ke bawah, judulnya tetap terlihat.'}
 else if(L.sort&&L.sortCol){const end=L.sortEnd||L.rows;for(let r=2;r<=end;r++)ids.add(L.sortCol+r);ring=`<b>✓ Kolom ${L.sortCol} sudah terurut.</b> Lihat urutannya di tabel.`}
 else if(L.filter&&filt){ring=`<b>✓ Filter aktif:</b> hanya ${esc(String(filt.val))} yang tampil.`}
 else{touched.forEach(id=>ids.add(id));ring='<b>✓ '+(L.dup?'Data dobel sudah dibuang.':L.cf?'Format bersyarat terpasang. Lihat warnanya.':L.chart?'Grafiknya jadi. Lihat bentuknya.':L.pivot?'Ringkasan (pivot) sudah jadi.':'Ini hasil kerjamu.')+'</b>'}
 return{ids:[...ids],ring,det}}
function hasilMomen(tk,fase){if(!L||L.lembur||L.tut)return Promise.resolve();const{ids,ring,det}=hasilSel();if(!ring)return Promise.resolve();
 momenOn=true;
 ids.forEach(id=>{const td=document.querySelector(`#sheet td[data-id="${id}"]`);if(td)td.classList.add('hasilk')});
 const t1=ids[0]&&document.querySelector(`#sheet td[data-id="${ids[0]}"]`);if(t1)t1.scrollIntoView({block:'nearest',inline:'nearest'});
 const h=$('#hasil');h.classList.remove('buka');h.innerHTML=`<div class="hr"><div class="hs">${ring}</div>${det?'<button type="button" class="hx">Lihat rumus ▾</button>':''}<button type="button" class="hl">${fase?'Lanjut ke tahap berikutnya':'Lanjut ke cerita'} ›</button></div>${det?`<div class="hd">${det}</div>`:''}`;h.classList.remove('hide');$('#sPlay').classList.add('momen');document.body.classList.add('momen');
 {const x=h.querySelector('.hx');if(x)x.onclick=()=>{const o=h.classList.toggle('buka');x.textContent=o?'Tutup ▴':'Lihat rumus ▾'}}
 const bt=h.querySelector('.hl');setTimeout(()=>{try{bt.focus({preventScroll:true})}catch(e){}},50);
 return new Promise(res=>{let selesai=false;
  const done=e=>{if(selesai)return;selesai=true;if(e){e.preventDefault();e.stopPropagation()}document.removeEventListener('keydown',kd,true);
   h.classList.add('hide');$('#sPlay').classList.remove('momen');document.body.classList.remove('momen');document.querySelectorAll('#sheet td.hasilk').forEach(td=>td.classList.remove('hasilk'));momenOn=false;res()};
  const kd=e=>{if(tk!==token)return done();if(e.key==='Enter'||e.key===' '&&document.activeElement===bt)done(e)};
  bt.onclick=done;document.addEventListener('keydown',kd,true)})}
function pelajariCard(){if(!L||L.tut||L.lembur)return;const k=KAMUS.find(x=>x.id===(L.kamus||[])[0]);const sk=String(L.skill||'').replace(/^(Latihan|Detektif|Boss|Kilat)\s*:\s*/i,'').replace(/^./,c=>c.toUpperCase());
 if(!sk&&!k)return;const what=k?String(k.what||'').replace(/<[^>]+>/g,''):'';
 const d=document.createElement('div');d.className='pelajari';d.innerHTML=`📘 Yang kamu pelajari: <b>${esc(sk||k.t)}</b>${what?'<br>'+esc(what):''}`;chat.append(d)}
async function stamp(st,kilat,earn){const el=$('#stamp');
 el.innerHTML=`<div class="s"><b>BERES!</b><div class="ss" id="ssv"></div><div>+${earn} koin${kilat?' · Bonus kilat!':''}</div></div>`;el.classList.remove('hide');
 for(let i=1;i<=3;i++){await wait(260);$('#ssv').textContent=stars(0).split('').map((c,j)=>j<Math.min(i,st)?'★':'☆').join('');if(i<=st)snd('star')}
 await wait(1100);el.classList.add('hide')}
function confetti(){const TH=packOn()?curTheme():'std',cs={sakura:['#f9a8c9','#ffd6e5','#fff','#d4567f','#ffe4ec'],batik:['#8b5a2b','#d4a017','#5a3a1a','#f3e6cf','#a0703c'],retro:['#000080','#c0c0c0','#008080','#fff','#ff0'],malam:['#6d28d9','#a78bfa','#1d1830','#fff','#d81b45']}[TH]||['#107c41','#f59e0b','#d81b45','#2563eb','#fff'];for(let i=0;i<36;i++){const c=document.createElement('i');c.className='cf';c.style.left=Math.random()*100+'vw';c.style.background=cs[i%5];c.style.animationDelay=Math.random()*.4+'s';document.body.append(c);setTimeout(()=>c.remove(),2600)}}
function flash(k,txt){const f=$('#flash');f.className='';void f.offsetWidth;f.className=k;f.textContent=txt||'';setTimeout(()=>{f.className='';f.textContent=''},k==='scare'?1100:450)}
async function ending(tk){const{cell,text}=L.ending;await wait(600);L.ghost=cell;
 for(let k=1;k<=text.length;k++){if(tk!==token)return;cells[cell]=text.slice(0,k);render();await wait(140)}
 await wait(400);snd('scare');oyen('scared',0);flash('scare',L.ending.flash||'aku Bayu.');await wait(1200);
 const t=document.createElement('span');t.className='spook';t.textContent=L.ending.tab||'JANGAN_DIBUKA';t.onclick=()=>toast('Terkunci. Bab '+(bab+1)+(bab<BAB.length?' sudah menunggu.':' segera hadir.'));$('#tabs').append(t);
 await say(L.after,tk)}
function timeUp(){snd('bad');modal(`<h3>Lampu padam</h3><p>Waktu habis. Layar gelap... lalu menyala lagi. Coba sekali lagi.</p><div class="row"><button class="bg" data-a="retry">Coba lagi</button></div>`,true)}


// ---------- fase boss ----------
function nextPhase(){oyen('happy',1500);phaseI++;const p=L.phases[phaseI];L.drag=null;L.sort=false;L.ans=null;L.cf=null;L.dd=null;L.dup=null;L.pivot=null;L.chart=null;L.cg=null;L.tk=null;L.freeze=false;L.nilai=null;L.nama=null;L.sort2=null;Object.assign(L,p);if(!L.edit)L.edit=[];touched=new Set();sorted=false;
 snd('ok');const d=LV[li].phases[phaseI-1].done;if(d)add(d);$('#tText').textContent=L.task;chipsFor();if(L.edit.length)select(L.edit[0]);else render();toast('Tahap '+(phaseI+1)+' dimulai!')}

// ---------- tarik-isi (fill handle) ----------
function nextList(v,k){for(const lst of [DAYS,MONTHS]){const i=lst.indexOf(v);if(i>=0)return lst[(i+k)%lst.length]}return null}
function doFill(to,series){misiEv('fill');pushUndo();const src=L.drag.src,c=src[0],r0=+src.slice(1),raw=cells[src];if(raw==null||raw===''||to<=r0)return;
 const isNumConst=typeof raw==='number'||(/^-?\d+(\.\d+)?$/.test(String(raw)));
 for(let r=r0+1;r<=to;r++){const k=r-r0;let v;
  if(typeof raw==='string'&&raw[0]==='=')v=shift(raw,k);
  else if(isNumConst)v=series?Number(raw)+k:Number(raw);
  else v=nextList(raw,k)??raw;
  cells[c+r]=v;touched.add(c+r)}
 lastFill=to;hideDragHint();snd('tap');render();
 if(isNumConst&&!series){fillOpt=true;showFillOpt();toast('Excel menyalin angka yang sama. Pilih "Isi seri" supaya berurutan.');return}
 if(to<L.drag.to){toast('Belum sampai baris '+L.drag.to+'. Tarik lebih jauh ya.');return}
 if(L.drag.num&&!series)return;
 {const pend=L.edit.find(id=>!touched.has(id)&&id!==L.drag.src);if(pend){select(pend);toast('Lanjut isi sel kuning berikutnya: '+pend);return}}
 check()}
let lastFill=0;
function showFillOpt(){const c=$('#chips');c.innerHTML='<span class="optl">Opsi isi:</span><button data-fo="copy">Salin sel</button><button class="k" data-fo="series">Isi seri</button>'}
let fhDrag=false,fhTo=0;
let fhLast=0;
function fhAutoEnd(){const src=L.drag.src,c=src[0],r0=+src.slice(1),ci=L.cols.indexOf(c),nb=[L.cols[ci-1],L.cols[ci+1]].filter(Boolean);let end=r0;for(const n of nb){let r=r0;while(r<L.rows&&cells[n+(r+1)]!=null&&cells[n+(r+1)]!=='')r++;if(r>end){end=r;break}}return Math.min(end,L.drag.to)}
let fhCalon=null;
$('#sheet').addEventListener('pointerdown',e=>{const td=e.target.closest&&e.target.closest('td.fhsrc');if(td&&!e.target.classList.contains('fh')){fhCalon={x:e.clientX,y:e.clientY,id:e.pointerId,el:td};return}});
$('#sheet').addEventListener('pointermove',e=>{if(!fhCalon||fhDrag||e.pointerId!==fhCalon.id)return;const dy=e.clientY-fhCalon.y,dx=e.clientX-fhCalon.x;if(Math.abs(dx)>24&&Math.abs(dx)>Math.abs(dy)){fhCalon=null;return}if(dy<14)return;const f=fhCalon.el.querySelector('.fh');fhCalon=null;if(!f)return;
 fhLast=0;fhDrag=true;fhX=e.clientX;fhY=e.clientY;noClick=true;setTimeout(()=>noClick=false,400);requestAnimationFrame(fhLoop);fhTo=+L.drag.src.slice(1);try{f.setPointerCapture(e.pointerId)}catch(_){};hideDragHint();fhUpd()});
['pointerup','pointercancel'].forEach(t=>$('#sheet').addEventListener(t,()=>{fhCalon=null}));
$('#sheet').addEventListener('pointerdown',e=>{if(!e.target.classList.contains('fh'))return;e.preventDefault();e.stopPropagation();const now=Date.now();if(now-fhLast<380){fhLast=0;fhDrag=false;hideDragHint();const end=fhAutoEnd();if(end>+L.drag.src.slice(1)){toast('Ketuk dua kali: terisi otomatis sampai baris '+end+'.');doFill(end,false)}return}fhLast=now;fhDrag=true;fhX=e.clientX;fhY=e.clientY;requestAnimationFrame(fhLoop);fhTo=+L.drag.src.slice(1);try{e.target.setPointerCapture(e.pointerId)}catch(_){};hideDragHint()});
let fhY=0,fhX=0;
function fhLoop(){if(!fhDrag)return;const sh=$('#sheet'),o=sh.getBoundingClientRect(),max=sh.scrollHeight-sh.clientHeight;
 if(fhY>o.bottom-36&&sh.scrollTop<max){sh.scrollTop+=10;fhUpd()}else if(fhY<o.top+40&&sh.scrollTop>0){sh.scrollTop-=10;fhUpd()}requestAnimationFrame(fhLoop)}
$('#sheet').addEventListener('pointermove',e=>{if(!fhDrag)return;fhX=e.clientX;fhY=e.clientY;fhUpd()});
function fhUpd(){const r0=+L.drag.src.slice(1),c=L.drag.src[0];let best=r0;
 for(let r=r0;r<=L.rows;r++){const x=document.querySelector(`#sheet td[data-id="${c+r}"]`);if(!x)continue;const b=x.getBoundingClientRect();if(b.height&&fhY>=b.top)best=r}
 fhTo=best;document.querySelectorAll('#sheet td.frng').forEach(x=>x.classList.remove('frng'));for(let r=r0+1;r<=fhTo;r++){const x=document.querySelector(`#sheet td[data-id="${c+r}"]`);if(x)x.classList.add('frng')}}
document.addEventListener('pointerup',()=>{if(!fhDrag)return;fhDrag=false;noClick=true;setTimeout(()=>noClick=false,80);if(fhTo>+L.drag.src.slice(1))doFill(fhTo,false);else render()});
function fhGuide(){modal(`<h3>Kotak kecil di pojok sel (fill handle)</h3>
 <div class="fhdemo" aria-hidden="true"><div class="fd-col"><span class="fd-c fd-s">=B2+C2</span><span class="fd-c fd-1">=B3+C3</span><span class="fd-c fd-2">=B4+C4</span><span class="fd-c fd-3">=B5+C5</span></div><i class="fd-h"></i><i class="fd-p"></i></div>
 <p style="margin:6px 0;font-size:14px">Ini skill Excel yang paling sering dipakai di kantor. Daripada menulis rumus yang sama berkali-kali, cukup tulis sekali lalu tarik.</p>
 <ol style="margin:0 0 6px;padding-left:20px;font-size:14px;line-height:1.5"><li>Pilih sel yang sudah berisi rumus.</li><li>Tekan dan tahan <b>kotak kecil di pojok kanan bawah</b> sel itu.</li><li>Geser ke bawah sampai baris terakhir, lalu lepaskan.</li></ol>
 <p style="margin:0 0 6px;font-size:14px"><b>Kenapa hasilnya tetap benar?</b> Excel ikut menggeser alamat selnya: <code>=B2+C2</code> di baris 2 otomatis jadi <code>=B3+C3</code> di baris 3, dan seterusnya.</p>
 <p style="margin:0;font-size:14px;color:var(--mute)"><b>Jalan pintas:</b> ketuk dua kali kotak kecilnya, Excel mengisi sampai baris terakhir data di sebelahnya. Sama persis di Excel asli.</p>
 <div class="row"><button class="bg" data-a="fhok">Coba sekarang</button></div>`,true)}
function dragHint(){if(!S.fhGuide){fhGuide();return}hideDragHint();const h=document.createElement('div');h.id='dragHint';h.innerHTML='<i></i><span>Tarik ke bawah ↓</span>';document.body.append(h);dragHintPos()}
function hideDragHint(){const h=$('#dragHint');if(h)h.remove()}
function dragHintPos(){const h=$('#dragHint'),fh=document.querySelector('#sheet .fh');if(!h)return;if(!fh){h.style.display='none';return}const b=fh.getBoundingClientRect(),cell=fh.parentElement.getBoundingClientRect();{const sh=$('#sheet').getBoundingClientRect(),hd=(document.querySelector('#sheet thead')||{}).offsetHeight||26,fz=frozen?((document.querySelector('#sheet tr.frz')||{}).offsetHeight||0):0;if(b.top<sh.top+hd+fz-2||b.top>sh.bottom){h.style.display='none';return}}
 h.style.display='block';h.classList.toggle('kiri',b.left>innerWidth-170);h.style.left=(b.left+b.width/2-14)+'px';h.style.top=(b.top+b.height/2-14)+'px';h.style.setProperty('--dist',Math.max(60,(L.drag.to-+L.drag.src.slice(1))*cell.height)+'px')}
$('#sheet').addEventListener('scroll',dragHintPos);

// ---------- warna otomatis & dropdown ----------
const OPS={'>':'lebih dari (>)','<':'kurang dari (<)','=':'sama dengan (=)','dup':'nilai duplikat'};
function cfDlg(){if(!selCol){toast('Ketuk kolomnya dulu.');return}
 modal(`<h3>Format Bersyarat: kolom ${selCol}</h3><p style="margin:0 0 6px;color:var(--mute);font-size:14px">1. Pilih syarat, 2. pilih nilainya. Sel yang cocok akan berwarna merah.</p>
 <div class="row">${Object.entries(OPS).map(([o,t])=>`<button class="${cfTmp.op===o?'bg':'ghost'}" data-a="cfop" data-o="${o}">${t}</button>`).join('')}</div>
 <div class="row">${(cfTmp.op==='dup'?[]:L.cf.vals||[]).map((v,i)=>`<button class="ghost" data-a="cfval" data-i="${i}">${esc(isNum(v)?v.toLocaleString('id-ID'):v)}</button>`).join('')}</div>
 <div class="row"><button class="ghost" data-a="close">Batal</button></div>`)}
function dupCount(c,v){let k=0;for(let r=2;r<=L.rows;r++){const x=safe(c+r);if(x!==''&&!(x&&x.err)&&cmp(x,v,'='))k++}return k}
function checkCF(){if(!L.cf)return;const t=L.cf;if(cfRule.col===t.col&&cfRule.op===t.op&&(t.op==='dup'||String(cfRule.val)===String(t.val)))return okFinish();
 add([L.boss2||'r',cfRule.col!==t.col?`Itu kolom ${cfRule.col}. Pilih kolom ${t.col} dulu.`:'Warnanya belum pas. Cek lagi syarat dan nilainya.'])}
function ddDlg(){if(!selCol){toast('Ketuk kolomnya dulu.');return}
 modal(`<h3>Validasi Data (dropdown): kolom ${selCol}</h3><p style="margin:0 0 6px;color:var(--mute);font-size:14px">Pilih isian yang boleh dipakai, lalu tekan Pasang.</p>
 <div class="row">${L.dd.items.map((v,i)=>`<button class="${ddTmp.has(v)?'bg':'ghost'}" data-a="ddit" data-i="${i}">${ddTmp.has(v)?'✓ ':''}${esc(v)}</button>`).join('')}</div>
 <div class="row"><button class="bg" data-a="ddok">Pasang</button><button class="ghost" data-a="close">Batal</button></div>`)}
function ddPick(id){modal(`<h3>Isi ${id}</h3><div class="row" style="flex-direction:column">${L.dd.items.map(v=>`<button class="ghost" data-a="ddset" data-v="${esc(v)}">${esc(v)}</button>`).join('')}</div>`)}
// pesan tombol centang untuk level tanpa sel kuning
function arahan(){if(L.edit.length)return'Pilih sel kuning dulu.';const f=featOf();
 if(f)return isNewLv()?`Tugas ini dikerjakan lewat menu ${RPATH[f]}.`:'Tugas ini dikerjakan lewat menu di pita atas. Cari menu yang tepat.';
 if(L.drag)return`Tarik kotak kecil di pojok sel ${L.drag.src} sampai ${L.drag.src[0]}${L.drag.to}.`;return'Baca lagi tugasnya di atas.'}
// id = sel yang baru dipilih, atau 'cek' kalau pemain menekan tombol centang
function checkDD(id){const st=L.dd.set,ks=Object.keys(st),ok=ks.filter(k=>cells[k]===st[k]);if(ok.length===ks.length)return okFinish();
 const isi=k=>cells[k]!=null&&cells[k]!=='',nm=k=>String(cells['A'+k.slice(1)]||k),bad=id==='cek'?ks.find(k=>isi(k)&&!ok.includes(k)):ks.includes(id)&&!ok.includes(id)?id:null;
 if(bad){salah={id:bad,raw:String(cells[bad]||''),ok};snd('bad');add([L.boss2||'sari',`${nm(bad)} di ${bad} sekarang "${cells[bad]}", padahal di tugas diminta "${st[bad]}". Ketuk ${bad}, lalu pilih lagi.`]);if(sel!==bad)select(bad);else render();return}
 if(id==='cek'){const k=ks.find(k=>!isi(k));toast(`${nm(k)} belum diisi. Ketuk ${k}, lalu pilih isinya.`)}}

// ---------- hapus duplikat, pivot, grafik ----------
function doDup(){const cs=[...L.cols],r1=L.dup.r1,r2=L.dup.r2,seen=new Set(),keep=[];pushUndo();
 for(let r=r1;r<=r2;r++){const row=cs.map(c=>cells[c+r]);if(row.every(v=>v==null||v===''))continue;const k=JSON.stringify(row);if(seen.has(k))continue;seen.add(k);keep.push(row)}
 const removed=(r2-r1+1)-keep.length-[...Array(r2-r1+1)].filter((_,i)=>cs.every(c=>cells[c+(r1+i)]==null||cells[c+(r1+i)]==='')).length;
 for(let r=r1;r<=r2;r++)cs.forEach(c=>delete cells[c+r]);keep.forEach((row,i)=>cs.forEach((c,j)=>{if(row[j]!=null)cells[c+(r1+i)]=row[j]}));
 render();toast(removed+' baris ganda dihapus.');if(removed===L.dup.expect)okFinish();else add([L.boss2||'darto','Jumlah baris ganda yang dihapus belum sesuai. Coba urungkan (Ctrl+Z) lalu ulangi.'])}
const hdr=c=>String(cells[c+'1']||c);
let pvTmp={};
function pvDlg(){const cs=[...L.cols].filter(c=>c!==L.pivot.out&&c!==L.pivot.out2&&cells[c+'1']);const b=(k,c)=>`<button class="${pvTmp[k]===c?'bg':'ghost'}" data-a="pv" data-k="${k}" data-c="${c}">${esc(hdr(c))}</button>`;
 modal(`<h3>PivotTable (ringkasan otomatis)</h3><p style="margin:0;color:var(--mute);font-size:14px">1. Kelompokkan berdasarkan kolom apa?</p><div class="row">${cs.map(c=>b('rows',c)).join('')}</div>
 <p style="margin:8px 0 0;color:var(--mute);font-size:14px">2. Angka yang dihitung dari kolom apa?</p><div class="row">${cs.map(c=>b('val',c)).join('')}</div>
 <p style="margin:8px 0 0;color:var(--mute);font-size:14px">3. Dihitung bagaimana?</p><div class="row">${['SUM','COUNT'].map(a=>`<button class="${pvTmp.agg===a?'bg':'ghost'}" data-a="pv" data-k="agg" data-c="${a}">${a==='SUM'?'Jumlahkan':'Hitung banyaknya'}</button>`).join('')}</div>
 <div class="row"><button class="bg" data-a="pvok">Buat</button><button class="ghost" data-a="close">Batal</button></div>`)}
function pvMake(){const P=L.pivot;if(!pvTmp.rows||!pvTmp.val||!pvTmp.agg){toast('Lengkapi ketiga pilihan.');return}close();
 if(pvTmp.rows!==P.rows||pvTmp.val!==P.val||pvTmp.agg!==P.agg){add([L.boss2||'darto',pvTmp.rows!==P.rows?'Kelompokkan berdasarkan kolom '+hdr(P.rows)+'.':pvTmp.agg!==P.agg?(P.agg==='SUM'?'Kita perlu totalnya, jadi pilih Jumlahkan.':'Kita perlu banyaknya, jadi pilih Hitung banyaknya.'):'Angkanya diambil dari kolom '+hdr(P.val)+'.']);return}
 const m=new Map();for(let r=2;r<=(P.end||L.rows);r++){const k=cells[P.rows+r];if(k==null||k==='')continue;const v=safe(P.val+r);m.set(k,(m.get(k)||0)+(P.agg==='SUM'?(isNum(v)?v:0):1))}
 pushUndo();cells[P.out+'1']=hdr(P.rows);cells[P.out2+'1']=(P.agg==='SUM'?'Total ':'Banyak ')+hdr(P.val).toLowerCase();let r=2;for(const[k,v]of m){cells[P.out+r]=k;cells[P.out2+r]=v;r++}
 L.pvRows=r-1;render();okFinish()}
let chTmp='';
function chDlg(){modal(`<h3>Buat grafik</h3><p style="margin:0;color:var(--mute);font-size:14px">Data: ${esc(hdr(L.chart.x))} dan ${esc(hdr(L.chart.y))}. Pilih jenis grafik:</p><div class="row">${[['bar','Kolom'],['line','Garis'],['pie','Lingkaran']].map(([t,n])=>`<button class="ghost" data-a="ch" data-t="${t}">${n}</button>`).join('')}</div><div class="row"><button class="ghost" data-a="close">Batal</button></div>`)}
function chDraw(type){const C=L.chart,xs=[],ys=[];for(let r=C.r1;r<=C.r2;r++){xs.push(str(cells[C.x+r]??''));const v=safe(C.y+r);ys.push(isNum(v)?v:0)}
 const W=340,H=180,pad=28,mx=Math.max(...ys,1),n=ys.length,g=cv('--g','#107c41');let svg='';
 if(type==='pie'){let a0=-Math.PI/2;const tot=ys.reduce((a,b)=>a+b,0)||1,cl=['#107c41','#f59e0b','#d81b45','#2563eb','#7c3aed','#0e7490','#a16207','#be185d'];ys.forEach((v,i)=>{const a1=a0+v/tot*2*Math.PI,x0=W/2+70*Math.cos(a0),y0=H/2+70*Math.sin(a0),x1=W/2+70*Math.cos(a1),y1=H/2+70*Math.sin(a1);if(v>0)svg+=`<path d="M${W/2} ${H/2}L${x0} ${y0}A70 70 0 ${a1-a0>Math.PI?1:0} 1 ${x1} ${y1}Z" fill="${cl[i%8]}"/>`;a0=a1})}
 else{const bw=(W-2*pad)/n;svg+=`<line x1="${pad}" y1="${H-pad}" x2="${W-pad/2}" y2="${H-pad}" stroke="currentColor" opacity=".3"/>`;
  const pts=ys.map((v,i)=>[pad+bw*i+bw/2,H-pad-(v/mx)*(H-2*pad)]);
  if(type==='bar')ys.forEach((v,i)=>svg+=`<rect x="${pad+bw*i+bw*.15}" y="${pts[i][1]}" width="${bw*.7}" height="${H-pad-pts[i][1]}" fill="${g}"/>`);
  else svg+=`<polyline points="${pts.map(p=>p.join(',')).join(' ')}" fill="none" stroke="${g}" stroke-width="3"/>`+pts.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="${g}"/>`).join('');
  xs.forEach((x,i)=>svg+=`<text x="${pad+bw*i+bw/2}" y="${H-10}" font-size="10" text-anchor="middle" fill="currentColor">${esc(x.slice(0,4))}</text>`)}
 const b=$('#chartBox');b.innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Grafik ${esc(hdr(C.y))}">${svg}</svg><div style="font-size:12px;color:var(--mute)">${esc(hdr(C.y))} per ${esc(hdr(C.x).toLowerCase())}</div>`;b.classList.remove('hide')}

// ---------- filter ----------
function filterDlg(){if(!selCol){toast('Ketuk kolomnya dulu.');return}const vals=[];for(let r=2;r<=L.rows;r++){const v=String(safe(selCol+r));if(v&&!vals.includes(v))vals.push(v)}
 modal(`<h3>Filter kolom ${selCol}</h3><p style="margin:0 0 8px;color:var(--mute);font-size:14px">Pilih isi yang mau ditampilkan. Baris lain disembunyikan sementara.</p><div class="row" style="flex-direction:column">${vals.map(v=>`<button class="ghost" data-a="flt" data-v="${esc(v)}">${esc(v)}</button>`).join('')}</div><div class="row"><button class="ghost" data-a="close">Batal</button></div>`)}

// ---------- ajakan traktir di cerita ----------
function askCard(){const hr=new Date().toDateString();if(S.askTgl===hr)return;S.askTgl=hr;save();const d=document.createElement('div');d.className='askc';d.innerHTML=`<b>Suka game ini sejauh ini?</b><p>Game ini dibuat satu orang. Traktir kopi developer ☕, kamu langsung dapat Paket Pentraktir, dan namamu bisa muncul di tabel karyawan di dalam cerita.</p>${PENCOUNT>=3?`<small class="bukti">☕ ${PENCOUNT} pemain sudah jadi pentraktir</small>`:''}<div class="row"><button class="bg" data-sup>☕ Traktir Kopi</button><button class="ghost" data-x>Nanti saja</button></div>`;
 d.querySelector('[data-x]').onclick=()=>d.remove();chat.append(d);chat.scrollTop=1e6}

// ---------- data pentraktir untuk cameo & bukti ----------
async function loadPen(){try{const d=await sb('aes_traktir?select=nama&order=created_at.desc&limit=100');PENCOUNT=d.length;
 CAMEO=[...new Set(d.map(x=>String(x.nama||'').trim().slice(0,14)).filter(n=>/^\p{L}/u.test(n)&&n.toLowerCase()!=='seseorang'))].sort(()=>Math.random()-.5).slice(0,4)}catch(e){}}

// ---------- bantuan & kamus ----------
function modal(h,lock){lockOv=!!lock;$('#dlg').innerHTML=h;$('#ov').classList.remove('hide')}
function close(){$('#ov').classList.add('hide');paused=false;lockOv=false}
function hintDlg(){if(L&&L.latihan&&LT&&LT.i===2){modal(`<h3>Soal sulit</h3><p style="margin:0">Soal sulit tidak memakai Bantuan. Kamus tetap bisa dibuka gratis kalau lupa susunan rumusnya.</p><div class="row"><button class="bg" data-a="kamus">Buka Kamus</button><button class="ghost" data-a="close">Tutup</button></div>`);return}const shown=L.hints.slice(0,hintN).map((h,i)=>`<div class="hint">Petunjuk ${i+1}: ${h}</div>`).join('');
 const more=hintN<L.hints.length,can=S.coins>=HINT;
 modal(`<h3>Bantuan</h3><p style="margin:0;color:var(--mute);font-size:14px">Satu petunjuk = ${HINT} koin dan mengurangi 1 bintang. Koinmu: <b>${S.coins}</b>. Kamus selalu gratis.</p>${shown}
 ${more&&!can?`<p style="font-size:14px">Koinmu kurang. Dapatkan koin dari bintang (1 bintang = 5 koin) dan bonus kilat. Pak Darto juga memberi petunjuk gratis kalau kesabarannya tinggal 1.</p>`:''}
 <div class="row">${more?`<button class="bg" data-a="hint" ${can?'':'disabled style="opacity:.5"'}>Buka petunjuk ${hintN+1} (${HINT} koin)</button>`:''}
 <button class="ghost" data-a="kamus">Buka Kamus (gratis)</button><button class="ghost" data-a="close">Tutup</button></div>`)}
function kamusDlg(back){modal(`<h3>Kamus untuk level ini</h3>${KAMUS.filter(k=>(L.kamus||[]).includes(k.id)).map(k=>kCard(k,true)).join('')}<div class="row"><button class="ghost" data-a="${back||'close'}">${back?'Kembali':'Tutup'}</button></div>`,!!back)}
$('#ov').onclick=e=>{const a=e.target.closest('[data-a]');if(!a){if(e.target.id==='ov'&&!lockOv)close();return}
 const k=a.dataset.a;
 if(k==='close')close();
 if(k==='go')go();if(k==='lewati'){lewatiLv();return}if(k==='jalurUbah'){close();setTimeout(()=>jalurDlg(()=>{renderTitle();renderMap()},true),50);return}
 if(k==='mission'){missionDlg()}
 if(k==='kamus')kamusDlg(lockOv?'mission':'');
 if(k==='hint'&&S.coins>=HINT){S.coins-=HINT;hintN++;if(window.AES)AES.catat('bantuan',bab,li+1);save();coins();snd('coin');hintDlg()}
 if(k==='retry'){close();start(li)}
 if(k==='oySem'){S.oyenSembunyi=!S.oyenSembunyi;save();oyApply();a.textContent='Oyen: '+(S.oyenSembunyi?'sembunyi':'tampil')}
 if(k==='oyPos'){S.oyenPos=null;S.oyenSembunyi=false;save();oyApply();toast('Oyen kembali ke pojok kanan bawah.')}
 if(k==='oyDiam'){S.oyenDiam=!S.oyenDiam;save();a.textContent='Oyen bicara: '+(S.oyenDiam?'mati':'nyala');const b=$('#oybub');if(b)b.style.display='none'}
 if(k==='fhok'){S.fhGuide=true;save();close();setTimeout(dragHint,150)}
 if(k==='dupok'){close();doDup()}
 if(k==='cgok')cgDo();
 if(k==='tkok')tkDo(a.dataset.p);
 if(k==='pv'){pvTmp[a.dataset.k]=a.dataset.c;pvDlg()}
 if(k==='pvok')pvMake();
 if(k==='ch'){close();chPick(a.dataset.t)}
 if(k==='skol'){sortTmp[a.dataset.k]=a.dataset.c;sortKusDlg();return}
 if(k==='sarah'){sortTmp[a.dataset.k]=+a.dataset.v;sortKusDlg();return}
 if(k==='skok'){close();sortBy2();return}
 if(k==='nmok'){const n=($('#rnIn').value||'').trim(),rg=$('#rnRg').value.replace(/\$/g,'');if(!n){toast(L.nama?`Ketik dulu namanya: ${L.nama.n}`:'Ketik namanya dulu.');$('#rnIn').focus();return}if(!/^[A-Za-z_][A-Za-z0-9_]*$/.test(n)||/^[A-Za-z]\d+$/.test(n)){toast('Nama harus diawali huruf, tanpa spasi, dan tidak boleh mirip alamat sel.');return}const[a1,a2]=rg.split(':');NAMES[n.toUpperCase()]=[a1,a2];close();toast(`Nama "${n}" sekarang berarti ${rg}.`);if(L.nama&&(n.toUpperCase()!==L.nama.n.toUpperCase()||a1[0]!==L.nama.col)){add([L.boss2||'sari',`Hampir. Yang diminta: kolom ${L.nama.col} dengan nama "${L.nama.n}".`]);delete NAMES[n.toUpperCase()]}chipsFor();render();cekMenu();return}
 if(k==='cfop'){cfTmp.op=a.dataset.o;if(cfTmp.op==='dup'){cfRule={col:selCol,op:'dup'};close();render();checkCF();return}cfDlg()}
 if(k==='cfval'){if(!cfTmp.op){toast('Pilih syaratnya dulu.');return}cfRule={col:selCol,op:cfTmp.op,val:L.cf.vals[+a.dataset.i]};close();render();checkCF()}
 if(k==='ddit'){const v=L.dd.items[+a.dataset.i];ddTmp.has(v)?ddTmp.delete(v):ddTmp.add(v);ddDlg()}
 if(k==='ddok'){if(selCol!==L.dd.col){close();add(['sari',`Dropdown-nya untuk kolom ${L.dd.col}. Pilih kolom itu dulu.`]);return}if(ddTmp.size!==L.dd.items.length){toast('Pilih semua isian: '+L.dd.items.join(', '));return}ddOn=true;close();chipsFor();render();toast('Dropdown terpasang. Ketuk sel bertanda ▾.')}
 if(k==='ddset'){cells[sel]=a.dataset.v;close();snd('tap');render();checkDD(sel)}
 if(k==='flt'){filt={col:selCol,val:a.dataset.v};close();render();check()}
 if(k==='salin'){navigator.clipboard.writeText(S.kode).then(()=>toast('Kode disalin: '+S.kode),()=>toast('Salin manual: '+S.kode))}
 if(k==='cek')cekPaket(false);
 if(k==='pen')bukaPen();
 if(k==='tema')temaDlg();
 if(k==='pakai')pakaiTema(a.dataset.t);
 if(k==='kostum')pakaiKostum(a.dataset.k);
 if(k==='sup')supDlg()};

// ---------- interaksi ----------
const f4=before=>{const m=before.match(/\$?([A-Z])\$?(\d+)(?::\$?([A-Z])\$?(\d+))?$/i);if(!m)return null;let rep='$'+m[1].toUpperCase()+'$'+m[2];if(m[3])rep+=':$'+m[3].toUpperCase()+'$'+m[4];return{len:m[0].length,rep}};
function insertTxt(t){const v=fIn.value;fIn.value=v.slice(0,caret)+t+v.slice(caret);caret+=t.length;editing=true;render()}
const canRef=id=>!won&&editing&&L.edit.includes(sel)&&fIn.value[0]==='='&&id!==sel;
$('#sheet').onclick=e=>{const td=e.target.closest('td');if(!td||noClick)return;snd('tap');select2(td)};
function select2(td){const id=td.dataset.id;
 if(ddOn&&L.dd&&!won&&id[0]===L.dd.col&&+id.slice(1)>=L.dd.r1&&+id.slice(1)<=L.dd.r2){select(id);ddPick(id);return}
 if(canRef(id)){const v=fIn.value,before=v.slice(0,caret),m=before.match(/(^|[^A-Z0-9$])(\$?[A-Z]\$?\d+)$/i);if(m&&before.length>1){const at=before.length-m[2].length;fIn.value=v.slice(0,at)+id+v.slice(caret);caret=at+id.length;editing=true;render()}else insertTxt(id);kbPt={at:caret-id.length,len:id.length,anchor:id,cur:id};return}
 if(editing&&!won&&L.edit.includes(sel)&&id!==sel){commit(id);return}
 select(id)}
$('#sheet').addEventListener('mousedown',e=>{const td=e.target.closest('td');if(td&&!won&&editing&&L.edit.includes(sel)&&fIn.value[0]==='='){dragFrom=td.dataset.id;dragTo='';e.preventDefault()}});
$('#sheet').addEventListener('mouseover',e=>{if(!dragFrom)return;const td=e.target.closest('td');if(!td)return;dragTo=td.dataset.id;const set=new Set(expand(dragFrom,dragTo));document.querySelectorAll('#sheet td').forEach(c=>c.classList.toggle('ref',set.has(c.dataset.id)))});
document.addEventListener('mouseup',()=>{if(!dragFrom)return;const f=dragFrom,t=dragTo;dragFrom='';if(t&&t!==f){sisipRentang(f,t);noClick=true;setTimeout(()=>noClick=false,60)}});
function sisipRentang(f,t){const v=fIn.value,before=v.slice(0,caret),m=before.match(/(^|[^A-Z0-9$:])(\$?[A-Z]\$?\d+)$/i),rg=f+':'+t;if(m&&before.length>1&&m[2].replace(/\$/g,'').toUpperCase()===f){const at=before.length-m[2].length;fIn.value=v.slice(0,at)+rg+v.slice(caret);caret=at+rg.length;editing=true;render()}else insertTxt(rg)}
(()=>{let lp=null,lpT=0;const sh=$('#sheet'),bisa=()=>!won&&editing&&L&&L.edit.includes(sel)&&fIn.value[0]==='=';
 sh.addEventListener('touchstart',e=>{const td=e.target.closest('td');if(!td||e.touches.length>1||!bisa()||td.dataset.id===sel)return;const t=e.touches[0];lp={x:t.clientX,y:t.clientY,on:false,from:td.dataset.id,to:''};clearTimeout(lpT);lpT=setTimeout(()=>{if(!lp)return;lp.on=true;lp.to=lp.from;document.querySelectorAll('#sheet td').forEach(c=>c.classList.toggle('ref',c.dataset.id===lp.from));if(navigator.vibrate)navigator.vibrate(12)},260)},{passive:true});
 sh.addEventListener('touchmove',e=>{if(!lp)return;const t=e.touches[0];if(!lp.on){if(Math.hypot(t.clientX-lp.x,t.clientY-lp.y)>8){clearTimeout(lpT);lp=null}return}e.preventDefault();const el=document.elementFromPoint(t.clientX,t.clientY),td=el&&el.closest('#sheet td');if(!td)return;lp.to=td.dataset.id;const set=new Set(expand(lp.from,lp.to));document.querySelectorAll('#sheet td').forEach(c=>c.classList.toggle('ref',set.has(c.dataset.id)))},{passive:false});
 const akhir=()=>{clearTimeout(lpT);if(!lp)return;const d=lp;lp=null;if(!d.on)return;noClick=true;setTimeout(()=>noClick=false,400);snd('tap');if(d.to&&d.to!==d.from)sisipRentang(d.from,d.to);else select2(document.querySelector(`#sheet td[data-id="${d.from}"]`))};
 sh.addEventListener('touchend',akhir);sh.addEventListener('touchcancel',()=>{clearTimeout(lpT);lp=null;render()})})();
fIn.addEventListener('input',()=>{kbPt=null;editing=true;caret=fIn.selectionStart;render()});['keyup','click','focus','blur'].forEach(ev=>fIn.addEventListener(ev,()=>setTimeout(fxTip,0)));
['keyup','click'].forEach(ev=>fIn.addEventListener(ev,()=>{caret=fIn.selectionStart}));
fIn.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key==='Tab'){e.preventDefault();const r0=sel;commit();if(e.key==='Tab'&&!won&&sel===r0)moveSel(1,0);return}
 if(e.key==='Escape'){e.preventDefault();fIn.value=cells[sel]==null?'':String(cells[sel]);editing=false;fIn.blur();render();return}
 if(e.key==='F4'){misiEv('f4');e.preventDefault();caret=fIn.selectionStart;const b=document.querySelector('#chips [data-c="F4 ($)"]');if(b)b.click();else{const v=fIn.value,before=v.slice(0,caret),m=f4(before);if(m){fIn.value=before.slice(0,before.length-m.len)+m.rep+v.slice(caret);caret=before.length-m.len+m.rep.length;render()}}}});
let undoSt=[];
var redoSt=[];
function pushUndo(){undoSt.push(JSON.stringify(cells));if(undoSt.length>30)undoSt.shift();redoSt=[]}
function moveSel(dc,dr){if(!sel||!L)return;const cs=[...L.cols];let ci=cs.indexOf(sel[0])+dc,r=+sel.slice(1)+dr;ci=Math.max(0,Math.min(cs.length-1,ci));r=Math.max(1,Math.min(L.rows,r));select(cs[ci]+r)}
document.addEventListener('keydown',e=>{if($('#sPlay').classList.contains('hide')||!$('#ov').classList.contains('hide')||won||story)return;if(document.activeElement===fIn||e.altKey||e.metaKey)return;
 if(editing&&L.edit.includes(sel)&&fIn.value[0]==='='&&!e.ctrlKey){const fok=()=>{fIn.focus({preventScroll:true});fIn.setSelectionRange(caret,caret)};
  if(e.key.length===1){e.preventDefault();insertTxt(e.key);fok();return}
  if(e.key==='Backspace'){e.preventDefault();if(caret>0){const v=fIn.value;fIn.value=v.slice(0,caret-1)+v.slice(caret);caret--;render()}fok();return}
  if(e.key==='Enter'||e.key==='Tab'){e.preventDefault();commit();return}
  if(e.key==='Escape'){e.preventDefault();fIn.value=cells[sel]==null?'':String(cells[sel]);editing=false;render();return}}
 if(e.ctrlKey&&(e.key==='z'||e.key==='Z')){e.preventDefault();undoAct();return}
 if(e.ctrlKey)return;
 const mv={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];if(mv){e.preventDefault();moveSel(...mv);return}
 if(e.key==='Enter'&&L.edit.includes(sel)){e.preventDefault();fIn.focus();caret=fIn.value.length;return}
 if((e.key==='Delete'||e.key==='Backspace')&&L.edit.includes(sel)){e.preventDefault();fIn.value='';editing=true;commit();return}
 if(e.key.length===1&&L.edit.includes(sel)){e.preventDefault();fIn.focus();fIn.value=e.key;caret=1;editing=true;render();fIn.setSelectionRange(1,1)}});
$('#fOk').onclick=()=>commit();
['#chips','#sheet'].forEach(q=>$(q).addEventListener('click',()=>{if(TOUCH||won||!L||!L.edit.includes(sel)||!editing)return;setTimeout(()=>{if(document.activeElement!==fIn){fIn.focus({preventScroll:true});fIn.setSelectionRange(caret,caret)}},0)}));
$('#chips').onclick=e=>{const b=e.target.closest('button');if(!b||won)return;snd('tap');
 if(b.dataset.fill){if(!cells[L.drag.src]){toast('Isi dulu sel '+L.drag.src+'.');return}doFill(L.drag.to,false);return}
 if(b.dataset.fo){fillOpt=false;doFill(lastFill||L.drag.to,b.dataset.fo==='series');if(b.dataset.fo==='copy')chipsFor();else if(!won)chipsFor();return}
 if(b.dataset.dup){modal(`<h3>Hapus duplikat</h3><p>Hapus baris yang isinya sama persis di seluruh kolom? Satu baris asli tetap disimpan.</p><div class="row"><button class="bg" data-a="dupok">Hapus</button><button class="ghost" data-a="close">Batal</button></div>`);return}
 if(b.dataset.pv){pvTmp={};pvDlg();return}
 if(b.dataset.ch){chDlg();return}
 if(b.dataset.cfb){if(b.dataset.cfb==='1'){cfTmp={};cfDlg()}else{cfRule=null;render()}return}
 if(b.dataset.ddb){ddTmp=new Set();ddDlg();return}
 if(b.dataset.flt){if(b.dataset.flt==='1')filterDlg();else{filt=null;render()}return}
 if(b.dataset.c==='F4 ($)'){misiEv('f4');if(!L.edit.includes(sel))return;const v=fIn.value,before=v.slice(0,caret),m=f4(before);if(!m){toast('Ketuk sel dulu, lalu tekan F4 ($).');return}fIn.value=before.slice(0,before.length-m.len)+m.rep+v.slice(caret);caret=before.length-m.len+m.rep.length;editing=true;render();return}
 if(b.dataset.s){if(!selCol){toast('Ketuk kolomnya dulu.');return}sortBy(selCol,+b.dataset.s);return}
 const c=b.dataset.c;if(!L.edit.includes(sel)){toast('Pilih sel kuning dulu.');return}
 if(c==='kb'){const on=fIn.getAttribute('inputmode')!=='text';setKb(on);fIn.focus();toast(on?'Keyboard aktif':'Keyboard disembunyikan');return}
 const v=fIn.value;
 if(c==='Hapus isi'){fIn.value='';caret=0;editing=true;render();return}
 if(c==='⌫'){if(caret>0){fIn.value=v.slice(0,caret-1)+v.slice(caret);caret--}editing=true;render()}
 else insertTxt(c)};
function sortBy(col,dir){pushUndo();hitungSpill();const end=L.sortEnd||L.rows,rows=[];for(let r=2;r<=end;r++){const row=[...L.cols].map(c=>cells[c+r]);row.r0=r;const sv=safe(col+r);row.sv=sv&&sv.err?'':sv;rows.push(row)}
 const ci=L.cols.indexOf(col);rows.sort((a,b)=>{const x=a[ci],y=b[ci];if(x==null||x==='')return 1;if(y==null||y==='')return -1;return urutBanding(a.sv,b.sv)*dir});
 const camBaru=new Set();rows.forEach((row,i)=>[...L.cols].forEach(c=>{if(cameoSet.has(c+row.r0))camBaru.add(c+(i+2))}));cameoSet=camBaru;
 rows.forEach((row,i)=>[...L.cols].forEach((c,j)=>{const v=row[j];if(v==null)delete cells[c+(i+2)];else cells[c+(i+2)]=typeof v==='string'&&v[0]==='='?shift(v,i+2-row.r0):v}));sorted=true;render();check()}
$('#bHint').onclick=()=>{if($('#bHint').dataset.next){if(li===LV.length-1)rapor();else start(li+1);return}hintDlg()};
$('#coachGo').onclick=()=>{S.tut=true;save();start(0)};
$('#pBack').onclick=()=>{if(LT){token++;stopT();close();latihanKeluar();return}if(LB){const s=LB;token++;stopT();lemburSelesai();return}token++;momenOn=false;$("#hasil").classList.add("hide");$("#sPlay").classList.remove("momen");document.body.classList.remove("momen");stopT();close();storyMode(false);$('#notif').innerHTML='';show('sMap');renderMap()};
const curBab=()=>{let b=1;while(b<BAB.length&&babDone(b))b++;return b};
function cont(){if(!S.tut)return start(-1);setBab(curBab());start(Math.min(ST().unlocked,LV.length)-1)}
$('#bStart').onclick=()=>{snd('tap');if(!S.intro)return coldOpen();cont()};
$('#bReplay').onclick=()=>coldOpen();
// ---------- pasang (PWA) ----------
let instEv=null;const IOS=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const isInst=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();instEv=e;instUI()});
addEventListener('appinstalled',()=>{instEv=null;instUI();toast('Terpasang! Buka dari layar utama.')});
function instUI(){const r=$('#hInstRow');if(r)r.classList.toggle('hide',isInst());const h=$('#hInst');if(h)h.textContent=instEv?'Sekali tekan, langsung terpasang':IOS?'iPhone/iPad: lihat caranya (3 langkah)':'Buka seperti aplikasi, bisa offline'}
async function pasang(){if(window.AES)AES.catat('pasang');if(instEv){instEv.prompt();const r=await instEv.userChoice.catch(()=>null);instEv=null;instUI();return}
 const ios=IOS;modal(`<h3>Cara pasang di ${ios?'iPhone / iPad':'HP atau komputer'}</h3>${ios?`<ol class="steps"><li>Buka game ini di <b>Safari</b>.</li><li>Tekan tombol <b>Bagikan</b> (kotak dengan panah ke atas) di bawah layar.</li><li>Gulir, pilih <b>Tambah ke Layar Utama</b>, lalu tekan <b>Tambah</b>.</li></ol>`:`<ol class="steps"><li>Buka game ini di <b>Chrome</b> (Android atau komputer).</li><li>Tekan menu <b>⋮</b> di pojok kanan atas.</li><li>Pilih <b>Instal aplikasi</b> atau <b>Tambahkan ke layar utama</b>.</li></ol>`}<p style="font-size:14px;color:var(--mute)">Setelah terpasang, Admin Excel Simulator muncul di layar utama seperti aplikasi biasa dan tetap bisa dibuka tanpa internet.</p><div class="row"><button class="bg" data-a="close">Mengerti</button></div>`)}
$('#bInstall').onclick=pasang;
function instCard(){if(isInst())return;const d=document.createElement('div');d.className='askc';d.innerHTML=`<b>Tips dari Sari:</b><p>Pasang game ini di layar HP-mu, biar besok tinggal ketuk ikonnya untuk lanjut kerja.</p><div class="row"><button class="bg" data-inst>Pasang sekarang</button><button class="ghost" data-x>Nanti</button></div>`;d.querySelector('[data-x]').onclick=()=>d.remove();d.querySelector('[data-inst]').onclick=()=>{d.remove();pasang()};chat.append(d);chat.scrollTop=1e6}
instUI();
function renderTitle(){coins();{const e=$('#hKomS'),all=semuaKombo(),t=all.length,k=all.filter(x=>(S.kombo||{})[x.id]).length;if(e)e.textContent=t?`${k} dari ${t} kartu`:'Terbuka mulai Bab 11'}{const e=$('#hKenS'),k=Object.keys(S.kenang||{}).length;if(e)e.textContent=k?`${k} dari ${KENANG.length} kenangan`:'Terbuka mulai Bab 13'}oyenHome();misiUI();mejaUI();{const e=$('#hLemS');if(e)e.textContent=lemburBuka()?lbInfo():'Terbuka setelah Bab 1 Level 5'}if(S.tantang&&S.intro&&!S.tantangLihat){S.tantangLihat=true;save();setTimeout(tantangDlg,900)}const t=totStars(),u=Math.min(ST().unlocked,LV.length);
 const cb=curBab(),CL=BAB[cb-1].lv,cu=Math.min(ST(cb).unlocked,CL.length);$('#hNext').textContent=!S.intro?'Mulai dari cerita pembuka':!S.tut?'Orientasi dulu (1 menit)':`Bab ${cb} · Level ${cu} · ${CL[cu-1].t}`;
 $('#hStartT').textContent=S.intro?'Lanjut kerja':'Mulai main';{const j=new Date().getHours(),sp=j<11?'pagi':j<15?'siang':j<18?'sore':'malam';$('#hSapa').textContent=`Selamat ${sp}, ${S.nama||'Karyawan baru'}`;
 $('#hFile').textContent=!S.intro?'Cerita_Pembuka.xlsx':!S.tut?'Orientasi.xlsx':`Bab${cb}_Level${cu}.xlsx`;
 $('#hBar').style.width=Math.round(100*totStars(cb)/(CL.length*3))+'%';const hc=$('#hCat');if(hc)hc.textContent=catBaca()+'/'+CATATAN.length+' halaman'+((S.catN||0)>catBaca()?'':'');$('#hSub').textContent='PT Mencari Cinta Sejati · '+(BAB.length>1?'Bab 1–'+BAB.length:'Bab 1')}
 $('#hStar').textContent=BAB.map(b=>`Bab ${b.n} ★ ${totStars(b.n)}/60`).join(' · ');
 $('#hTema').textContent=THEMES[curTheme()]+(S.pack?'':' · coba gratis')}
document.querySelectorAll('#sTitle [data-f]').forEach(b=>{const f=()=>{if(!$('#hFx'))return;$('#hFx').textContent=b.dataset.f;$('#hNb').textContent=b.dataset.r};b.addEventListener('mouseenter',f);b.addEventListener('focus',f);b.addEventListener('pointerdown',f)});
document.addEventListener('click',e=>{const h=e.target.closest('[data-h]');if(!h)return;if(h.dataset.h==='map'){show('sMap');renderMap()}else show('sKamus')});
$('#bMap').onclick=()=>{show('sMap');renderMap()};
$('#mBack').onclick=()=>show('sTitle');
// ---------- tombol kembali HP (Android back / geser iOS) ----------
(function(){if(!window.history||!history.pushState)return;let exitT=0,playT=0,tmr=0;
 const guard=()=>{try{if(!(history.state&&history.state.aesG))history.pushState({aesG:1},'')}catch(e){}};
 try{if(!(history.state&&history.state.aesG)){history.replaceState({aesRoot:1},'');history.pushState({aesG:1},'')}}catch(e){}
 const BACK={sMap:'#mBack',sPlay:'#pBack',sRap:'#rMap',sKamus:'#kBack',sPen:'#penBack',sPapan:'#papBack',sUlas:'#ulBack',sMeja:'#mjBack'};
 addEventListener('popstate',()=>{
  const cur=['sTitle','sMap','sPlay','sRap','sKamus','sPen','sPapan','sUlas','sMeja'].find(id=>{const e=$('#'+id);return e&&!e.classList.contains('hide')});
  if(!$('#ov').classList.contains('hide')){if(!lockOv)close();guard();return}
  if(!cur||cur==='sTitle'){clearTimeout(tmr);exitT=Date.now();toast('Tekan kembali sekali lagi untuk keluar');tmr=setTimeout(guard,2000);return}
  if(cur==='sPlay'&&!won&&Date.now()-playT>2000){playT=Date.now();toast('Tekan kembali sekali lagi untuk keluar dari level');guard();return}
  const b=$(BACK[cur]);if(b)b.click();guard()});
})();
document.addEventListener('click',e=>{const b=e.target.closest('[data-bab]');if(!b)return;if(b.dataset.lock){toast('Selesaikan Bab '+(+b.dataset.bab-1)+' dulu untuk membuka bab ini.');return}setBab(+b.dataset.bab);renderMap()});
$('#mRows').onclick=e=>{const tr=e.target.closest('tr.lv');if(tr)start(+tr.dataset.i)};
$('#rBab2').onclick=()=>{const nb=bab+1;setBab(nb);start(Math.min(ST(nb).unlocked,LV.length)-1)};
$('#rMap').onclick=()=>{show('sMap');renderMap()};
sndUI();
// ---------- online: Halaman Pentraktir & paket kosmetik (Supabase, project yang sama dengan Warkop) ----------
const GAME_URL='https://adminexcel.pages.dev';
const SB_URL='https://dtuejftlbsirvhtchhjp.supabase.co',SB_KEY='sb_publishable_4E-Sw8hgdZyrj9W7B4VOKA_iIPA8Vw1';
const SAWERIA='https://saweria.co/ahmddzul';
async function sb(path,body){const r=await fetch(SB_URL+'/rest/v1/'+path,{method:body?'POST':'GET',headers:{apikey:SB_KEY,'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined,signal:AbortSignal.timeout(8000)});if(!r.ok)throw new Error('HTTP '+r.status);return r.json()}
function kodeSaya(){if(S.kode&&S.kode.startsWith('LB-')){S.kode='AE-'+S.kode.slice(3);save()}if(!S.kode){const a='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',b=new Uint8Array(8);crypto.getRandomValues(b);S.kode='AE-'+[...b].map(x=>a[x%a.length]).join('');save()}return S.kode}
async function cekPaket(diam){try{const n=await sb('rpc/aes_cek',{p_kode:kodeSaya()});if(n>0&&!S.pack){S.pack=true;save();applyTheme();snd('coin');modal(`<h3>Paket Pentraktir terbuka!</h3><p>Terima kasih sudah mentraktir. Oyen sampai pakai dasi untuk menyambutmu.</p><ul class="goals"><li><b>Tema</b> Malam Jumat, Kantor Sakura, Retro 98, Batik Senin</li><li><b>Oyen</b> Pendamping kerja + kostum</li><li><b>Rapor</b> Bingkai emas dan gelar Karyawan Teladan</li><li><b>Terima kasih</b> Namamu masuk kredit akhir bab dan Halaman Pentraktir</li></ul><div class="row"><button class="bg" data-a="tema">Pilih tema</button><button class="ghost" data-a="close">Nanti</button></div>`)}else if(!diam)toast(n>0?'Paket sudah terbuka. Terima kasih!':'Belum ada traktiran dengan kode '+S.kode+'. Kalau baru saja mentraktir, tunggu 1 menit lalu cek lagi.');return n>0}catch(e){if(!diam)toast('Tidak bisa mengecek. Pastikan internet menyala, lalu coba lagi.');return null}}

// ---------- online: akun, rilis bab, ajak teman, kode redeem, klaim, lapor bug ----------
let RILIS=[],INFO=null;
const HARI=['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'],BLN=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
function tglRilis(t){const d=new Date(t);return HARI[d.getDay()]+', '+d.getDate()+' '+BLN[d.getMonth()]+' pukul '+String(d.getHours()).padStart(2,'0')+'.'+String(d.getMinutes()).padStart(2,'0')}
function cdTeks(t){let s=Math.max(0,Math.floor((new Date(t)-Date.now())/1000));if(!s)return'sekarang!';const h=Math.floor(s/86400);s%=86400;const j=Math.floor(s/3600);s%=3600;const m=Math.floor(s/60);s%=60;return(h?h+' hari ':'')+String(j).padStart(2,'0')+':'+String(m).padStart(2,'0')+':'+String(s).padStart(2,'0')}
function renum(){let i=1;document.querySelectorAll('#sTitle .hg tbody tr').forEach(tr=>{if(!tr.classList.contains('hide')){const th=tr.querySelector('th.rh');if(th)th.textContent=i;tr.querySelectorAll('[data-r]').forEach(b=>b.dataset.r=(b.dataset.r||'A')[0]+i);i++}})}
function addBab(n,d){if(!d||!d.lv||BAB.some(b=>b.n===n)||n!==BAB.length+1)return false;BAB.push({n,t:d.t,sub:d.sub,lv:d.lv});if(d.chars)Object.assign(P,d.chars);if(d.kamus)d.kamus.forEach(k=>{if(!KAMUS.some(x=>x.id===k.id))KAMUS.push(k)});$('#kList').innerHTML=KAMUS.map((k,i)=>kCard(k,i===0)).join('');$('#hSub').textContent='Bab 1–'+BAB.length+' · Belajar Excel + misteri kantor';return true}
// Isi bab diunduh dari Cloudflare (folder bab/). Bab yang belum rilis terkunci; kuncinya diminta ke server saat rilis.
let DAFTAR={};
async function muatDaftar(){try{const r=await fetch('bab/daftar.json',{cache:'no-cache'});if(r.ok)DAFTAR=await r.json()}catch(e){}}
async function ambilIsi(n){const e=DAFTAR[n];if(!e)return AES.ambilBab(n,kodeSaya());let d=null,kunci=null;
 if(e.k){try{kunci=await AES.kunciBab(n,e.v)}catch(x){if(e.c&&Date.now()>=Date.parse(e.at))kunci=e.c} // server mati: pakai jadwal cadangan
  if(!kunci)return null}
 try{const r=await fetch('bab/'+e.f);if(!r.ok)throw 0;
  if(e.k){const b=new Uint8Array(await r.arrayBuffer()),k=await crypto.subtle.importKey('raw',new Uint8Array(kunci.match(/../g).map(x=>parseInt(x,16))),'AES-GCM',false,['decrypt']);d=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},k,b.slice(12))))}
  else d=await r.json()}catch(x){return AES.ambilBab(n,kodeSaya())}
 if(d&&d.lv)try{localStorage.setItem('aes-bab-ver-'+n,e.v)}catch(x){}return d}
async function segarkanBab(n){const e=DAFTAR[n],kc='aes-bab-cek-'+n;try{if(e?localStorage.getItem('aes-bab-ver-'+n)===e.v:Date.now()-(+localStorage.getItem(kc)||0)<24*3600e3)return}catch(x){return}
 let d=null;try{d=await ambilIsi(n)}catch(x){}if(!d||!d.lv)return;try{localStorage.setItem(kc,String(Date.now()))}catch(x){}
 const js=JSON.stringify(d);if(js===localStorage.getItem('aes-bab-'+n))return;try{localStorage.setItem('aes-bab-'+n,js)}catch(x){}
 const B=BAB[n-1];if(!B||B.n!==n)return;B.t=d.t;B.sub=d.sub;B.lv=d.lv;if(d.chars)Object.assign(P,d.chars);if(d.kamus)d.kamus.forEach(k=>{if(!KAMUS.some(x=>x.id===k.id))KAMUS.push(k)})}
function babCache(n){try{return JSON.parse(localStorage.getItem('aes-bab-'+n)||'null')}catch(e){return null}}
async function muatRilis(){if(!window.AES)return;await muatDaftar();
 // server mati: bab yang sudah rilis tetap bisa dimainkan
 try{RILIS=await AES.rilis()||[]}catch(e){if(!RILIS.length)RILIS=Object.keys(DAFTAR).filter(n=>!DAFTAR[n].k||DAFTAR[n].c).map(n=>({bab:+n,judul:DAFTAR[n].j,rilis_at:DAFTAR[n].at||'2026-12-01T00:00:00Z'}));if(!RILIS.length)return}
 for(const r of RILIS){if(r.bab<=BAB.length){if(babCache(r.bab))segarkanBab(r.bab);continue}const now=Date.now(),t=r.rilis_at?new Date(r.rilis_at).getTime():0,awal=t-(r.awal_jam||0)*3600e3;
  if((t&&now>=t)||AES.admin){let d=null;try{d=await ambilIsi(r.bab)}catch(e){}if(d){try{localStorage.setItem('aes-bab-'+r.bab,JSON.stringify(d))}catch(e){}if(!addBab(r.bab,d))break}else break}else break}
 newsUI();if(!$('#sTitle').classList.contains('hide'))renderTitle();if(!$('#sMap').classList.contains('hide'))renderMap()}
function newsUI(){const adm=window.AES&&AES.admin,belum=x=>!x.rilis_at||new Date(x.rilis_at).getTime()>Date.now(),r=RILIS.find(x=>x.bab>BAB.length||(adm&&belum(x))),row=$('#hNewsRow'),catAdm=adm&&r&&r.bab<=BAB.length?' · Kamu admin, bab ini sudah bisa kamu mainkan':'';
 if(r&&r.rilis_at){row.classList.remove('hide');$('#hNewsT').innerHTML='Bab '+r.bab+' "'+esc(r.judul)+'" rilis dalam <span class="cd" data-cd="'+r.rilis_at+'">'+cdTeks(r.rilis_at)+'</span>';$('#hNewsS').textContent=tglRilis(r.rilis_at)+' · semua pemain main bersamaan'+catAdm}
 else if(INFO&&INFO.pengumuman_aktif&&INFO.pengumuman){row.classList.remove('hide');$('#hNewsT').textContent='Pengumuman';$('#hNewsS').textContent=INFO.pengumuman}
 else if(r){row.classList.remove('hide');$('#hNewsT').textContent='Bab '+r.bab+' "'+r.judul+'" sedang ditulis';$('#hNewsS').textContent='Tanggal rilis segera diumumkan di sini'+catAdm}
 else row.classList.add('hide');renum()}
setInterval(()=>{let due=false;document.querySelectorAll('.cd[data-cd]').forEach(e=>{e.textContent=cdTeks(e.dataset.cd);if(new Date(e.dataset.cd)<=Date.now())due=true});// jam perangkat bisa lebih cepat dari server, jadi percobaan ulang diberi jeda 1, 2, 4 ... maksimal 30 menit
 if(!due)muatRilis.jeda=0;else if(!muatRilis.busy&&Date.now()>=(muatRilis.lagi||0)){muatRilis.busy=true;const j=muatRilis.jeda=Math.min((muatRilis.jeda||30000)*2,18e5);muatRilis.lagi=Date.now()+j;setTimeout(()=>{muatRilis().finally(()=>muatRilis.busy=false)},1500+Math.random()*4000)}},1000);
document.addEventListener('click',e=>{const s=e.target.closest('[data-soon]');if(s){const r=RILIS.find(x=>x.bab===+s.dataset.soon);toast(r&&r.rilis_at?'Bab '+r.bab+' rilis '+tglRilis(r.rilis_at)+'.':'Bab '+s.dataset.soon+' sedang ditulis. Tanggal rilis segera diumumkan.')}});
$('#bNews').onclick=()=>{const r=RILIS.find(x=>x.bab>BAB.length);if(r)modal(`<h3>Bab ${r.bab}: ${esc(r.judul)}</h3><p>${r.rilis_at?'Rilis '+tglRilis(r.rilis_at)+'. Hitung mundur: <b class="cd" data-cd="'+r.rilis_at+'">'+cdTeks(r.rilis_at)+'</b>':'Sedang ditulis. Tanggal rilis akan muncul di beranda.'}</p><p style="color:var(--mute);font-size:14px">Sambil menunggu, ulangi level untuk mengejar ★★★ atau ajak teman main.</p><div class="row"><button class="bg" data-a="lencana">Kejar lencana</button><button class="ghost" data-a="close">Tutup</button></div>`);else if(INFO&&INFO.pengumuman)modal(`<h3>Pengumuman</h3><p>${esc(INFO.pengumuman)}</p><div class="row"><button class="bg" data-a="close">Oke</button></div>`)};

// --- akun Google ---
function akunUI(){adminUI();const u=window.AES&&AES.user;$('#hAkunT').textContent=u?'Akun: '+(u.user_metadata&&u.user_metadata.full_name||u.email):'Simpan progres (akun Google)';$('#hAkunS').textContent=u?'Progres otomatis tersimpan di cloud':'Pindah HP tanpa kehilangan progres'}
async function akunDlg(){if(!window.AES){toast('Fitur online belum siap. Cek internet.');return}const u=AES.user;
 if(!u){modal(`<h3>Simpan progres dengan Google</h3><p style="margin:0 0 6px">Masuk supaya progresmu aman di cloud, bisa lanjut di HP atau laptop lain, dan ajakan temanmu terhitung.</p><p style="margin:0 0 10px;color:var(--mute);font-size:14px">Yang muncul nanti adalah nama <b>Admin Excel Simulator</b>. Kami hanya menerima nama dan email, tidak bisa membaca isi akun Google-mu.</p><div id="gBtn" style="min-height:44px;display:flex;justify-content:center">Memuat tombol Google…</div><div class="row"><button class="ghost" data-a="close">Nanti saja</button><button class="ghost" data-a="kartuKaryawan">Ubah nama &amp; sapaan</button></div>`);
  try{await AES.tombolGoogle($('#gBtn'),{onMulai:()=>{$('#gBtn').textContent='Masuk…'},onOk:()=>{close();toast('Berhasil masuk. Progres tersimpan di cloud.')},onGagal:e=>{$('#gBtn').textContent='Gagal masuk: '+(e.message||e)}})}catch(e){$('#gBtn').textContent=e.message||'Tidak bisa memuat Google.'}return}
 modal(`<h3>Akun</h3><p style="margin:0">Masuk sebagai <b>${esc(u.email)}</b>. Progres tersimpan otomatis.</p><div class="kode"><span>Kode Pemain</span><b>${kodeSaya()}</b></div><div class="row"><button class="bg" data-a="awSimpan">Simpan sekarang</button><button class="ghost" data-a="awAmbil">Ambil progres dari cloud</button></div>${AES.admin?'<div class="row"><a class="bg btnlink" href="admin.html">Buka Dasbor Admin</a></div>':''}<div class="row"><button class="ghost" data-a="kartuKaryawan">Ubah nama &amp; sapaan</button></div><div class="row"><button class="ghost" data-a="awKeluar">Keluar</button><button class="ghost" data-a="awHapus" style="color:var(--red)">Hapus akun</button><button class="ghost" data-a="close">Tutup</button></div>`)}
async function pakaiCloud(c){if(!c||!c.data)return;const d=c.data;const keep={theme:S.theme,mode:S.mode,sound:S.sound};Object.keys(S).forEach(k=>delete S[k]);Object.assign(S,d,keep);if(c.kode&&!S.kode)S.kode=c.kode;save();applyTheme();modeUI&&modeUI();show('sTitle');toast('Progres dari cloud dipakai.')}
async function setelahLogin(u){akunUI();if(!u)return;const c=await AES.ambilCloud();
 if(c&&c.data){const sebelum=AES.ringkasProgres(S).skor,keep={theme:S.theme,mode:S.mode,sound:S.sound,kostum:S.kostum};const g=AES.gabung({...S},c.data);Object.keys(S).forEach(k=>delete S[k]);Object.assign(S,g,keep);if(c.kode&&!S.kode)S.kode=c.kode;save();applyTheme();refHadiah();
  if(AES.ringkasProgres(S).skor>sebelum){const r=AES.ringkasProgres(S);toast('Progres dari akunmu dimuat: Bab '+r.bab_max+' Level '+r.lv_max+'.');if(!$('#sTitle').classList.contains('hide'))renderTitle();if(!$('#sMap').classList.contains('hide'))renderMap()}}
 AES.simpanCloud(S);if(S.pack!==true)cekPaket(true);refCek();kirimPapan()}
document.addEventListener('click',async e=>{const a=e.target.closest('[data-a]');if(!a)return;const k=a.dataset.a;
 if(k==='awSimpan'){const ok=await AES.simpanCloud(S);toast(ok?'Tersimpan di cloud.':'Gagal menyimpan. Cek internet.')}
 if(k==='awAmbil'){close();await setelahLogin(AES.user);toast('Progres sudah disinkronkan.')}
 if(k==='awCloud'){close();pakaiCloud(AES._cloud)}
 if(k==='awLokal'){close();AES.simpanCloud(S);toast('Progres di perangkat ini disimpan ke cloud.')}
 if(k==='awKeluar'){await AES.keluar();close();akunUI();toast('Sudah keluar. Progres tetap ada di perangkat ini.')}
 if(k==='awHapus'){if(a.dataset.ok){try{await AES.hapusAkun();close();akunUI();toast('Akun dan progres cloud dihapus.')}catch(er){toast('Gagal menghapus: '+(er.message||er))}}else{a.dataset.ok='1';a.textContent='Yakin? Tekan lagi'}}
 if(k==='redeem'){const v=($('#rdIn')&&$('#rdIn').value||'').trim().toUpperCase();if(!v){toast('Ketik kode redeem dulu.');return}a.disabled=true;try{const r=await AES.redeem(v,kodeSaya());const m={tidak_ada:'Kode tidak ditemukan. Cek lagi huruf dan angkanya.',kedaluwarsa:'Kode ini sudah kedaluwarsa.',habis:'Kode ini sudah habis dipakai.',sudah:'Kode ini sudah kamu pakai sebelumnya.',kode_pemain:'Kode pemain tidak valid.'};if(String(r).startsWith('ok')){close();S.pack=true;save();applyTheme();snd('coin');modal(`<h3>Kode berhasil!</h3><p>Paket Pentraktir terbuka. Semua tema, Oyen pendamping, dan kartu Rapor premium sekarang milikmu.</p><div class="row"><button class="bg" data-a="tema">Pilih tema</button></div>`)}else toast(m[r]||'Kode tidak bisa dipakai.')}catch(er){toast('Tidak bisa mengecek. Pastikan internet menyala.')}a.disabled=false}
 if(k==='klaim')klaimDlg();
 if(k==='klaimKirim'){const nama=($('#klNama').value||'').trim(),jml=parseInt(($('#klJml').value||'').replace(/\D/g,''))||0;if(!nama||!jml){toast('Isi nama dan nominalnya dulu.');return}a.disabled=true;a.textContent='Mencocokkan…';
  const th='<p style="font-size:14px;margin:8px 0 0">Masih kesulitan? Hubungi developer di Threads, sertakan Kode Pemain dan bukti traktiran.</p><div class="row"><a class="ghost btnlink" href="https://www.threads.com/@ahmddzul" target="_blank" rel="noopener">Hubungi @ahmddzul di Threads</a></div>';
  try{const r=await AES.klaimSendiri({kode:kodeSaya(),nama:nama.slice(0,40),jumlah:jml});if(r&&r.ok){close();await cekPaket(false)}else{const m={tidak_cocok:'Belum ketemu traktiran dengan nama dan nominal itu dalam 3 hari terakhir. Cek lagi ejaan nama dan nominalnya, atau tunggu 2 menit kalau baru saja mentraktir.',sudah:'Traktiran itu sudah diklaim sebelumnya.',terlalu_sering:'Terlalu banyak percobaan. Coba lagi 10 menit lagi.'};$('#klHasil').innerHTML='<p class="warnk">'+(m[r&&r.alasan]||'Belum bisa dicocokkan.')+'</p>'+th;a.disabled=false;a.textContent='Coba lagi'}}catch(er){$('#klHasil').innerHTML='<p class="warnk">Tidak bisa terhubung. Cek internet.</p>'+th;a.disabled=false;a.textContent='Coba lagi'}}
 if(k==='ajakSalin'){misiEv('bagikan');navigator.clipboard.writeText(linkAjak()).then(()=>toast('Link disalin'),()=>toast(linkAjak()));AES.catat('bagikan')}
 if(k==='ajakShare'){misiEv('bagikan');AES.catat('bagikan');if(navigator.share)navigator.share({title:'Admin Excel Simulator',text:teksAjak(),url:linkAjak()}).catch(()=>{});else navigator.clipboard.writeText(teksAjak()+' '+linkAjak()).then(()=>toast('Teks ajakan disalin'))}
 if(k==='bugKirim'){const v=($('#bugIn').value||'').trim();if(v.length<3){toast('Ceritakan bug-nya dulu.');return}a.disabled=true;try{await AES.bug({pesan:v.slice(0,1000),kode:kodeSaya(),posisi:(LV&&li>=0?'Bab '+bab+' Level '+(li+1):'Beranda').slice(0,60),perangkat:navigator.userAgent.slice(0,60)});close();toast('Terima kasih! Laporan terkirim.')}catch(er){toast('Gagal mengirim. Cek internet.');a.disabled=false}}
});
$('#bAkun').onclick=akunDlg;$('#bUlas').onclick=bukaUlasan;

// --- klaim "lupa tempel kode" ---
function klaimDlg(){modal(`<h3>Lupa tempel kode? Klaim sendiri</h3><p style="margin:0 0 8px;font-size:14px">Isi <b>persis</b> seperti saat mentraktir di Saweria. Sistem mencocokkan otomatis dengan traktiran 3 hari terakhir.</p>
 <label class="fl">Nama yang kamu tulis di Saweria<input id="klNama" maxlength="40" autocomplete="off"></label>
 <label class="fl">Nominal persis (tanpa titik)<input id="klJml" inputmode="numeric" placeholder="Contoh: 10000"></label>
 <div class="kode"><span>Paket akan dibuka untuk Kode Pemain</span><b>${kodeSaya()}</b></div>
 <div id="klHasil"></div>
 <div class="row"><button class="bg" data-a="klaimKirim">Cocokkan & buka paket</button><button class="ghost" data-a="close">Batal</button></div>`)}

// --- pengingat setelah membuka Saweria + cek otomatis 15 menit ---
let supPoll=null;
function supMulai(){S.supAt=Date.now();save();if(window.AES)AES.catat('klik_traktir');supTunggu()}
function supTunggu(){if(supPoll||S.pack||!S.supAt||Date.now()-S.supAt>15*60e3)return;supPoll=setInterval(async()=>{if(S.pack||Date.now()-S.supAt>15*60e3){clearInterval(supPoll);supPoll=null;return}if(!document.hidden)await cekPaket(true)},20000)}
document.addEventListener('visibilitychange',()=>{if(document.hidden||S.pack||!S.supAt||Date.now()-S.supAt>15*60e3||$('#supBack'))return;
 const d=document.createElement('div');d.id='supBack';d.className='supback';d.innerHTML=`<b>Sudah mentraktir?</b><span>Kami cek otomatis tiap 20 detik. Pastikan kode <b>${kodeSaya()}</b> ada di kolom pesan Saweria.</span><div class="row"><button class="bg" data-a="cek">Cek sekarang</button><button class="ghost" data-a="klaim">Lupa tempel kode?</button><button class="ghost" data-x>Tutup</button></div>`;d.querySelector('[data-x]').onclick=()=>d.remove();document.body.append(d);supTunggu()});

// --- ajak teman ---
const linkAjak=()=>GAME_URL+'/?ref='+kodeSaya();
const teksAjak=()=>'Ada game belajar Excel sambil memecahkan misteri kantor berhantu. Seru dan gratis, coba deh:';
const REF_HADIAH=[[3,'Stiker Oyen berkacamata di kartu Rapor'],[5,'Sorotan sel perak saat bekerja'],[10,'Oyen Bos, bingkai Rapor perak, dan gelar Duta Kantor']];
async function ajakDlg(){const k=kodeSaya();let n=S.refN||0;modal(`<h3>Ajak teman main</h3><p style="margin:0 0 6px">Bagikan link di bawah. Teman dihitung setelah dia menyelesaikan Level 3 dan masuk dengan Google.</p>
 <div class="kode"><span>Teman yang sudah dihitung</span><b id="refN">${n}</b></div>
 <ul class="goals">${REF_HADIAH.map(([t,h])=>`<li><b>${n>=t?'✓':t+' teman'}</b> ${h}</li>`).join('')}</ul>
 <div class="row"><a class="bg btnlink" href="https://wa.me/?text=${encodeURIComponent(teksAjak()+' '+linkAjak())}" target="_blank" rel="noopener" data-a="ajakWa">WhatsApp</a><button class="ghost" data-a="ajakShare">Bagikan…</button><button class="ghost" data-a="ajakSalin">Salin link</button></div>
 <p style="font-size:13px;color:var(--mute);margin:6px 0 0">Hadiah ajakan berbeda dari Paket Pentraktir. Tema, Oyen pendamping, dan Rapor emas tetap khusus Pentraktir.</p>
 <div class="row"><button class="ghost" data-a="close">Tutup</button></div>`);
 if(window.AES)try{n=await AES.refHitung(k);if(n!==S.refN){S.refN=n;save();refHadiah()}const e=$('#refN');if(e)e.textContent=n}catch(e){}}
function refHadiah(){document.body.classList.toggle('perak',(S.refN||0)>=5);$('#hAjakS').textContent=(S.refN||0)?(S.refN+' teman sudah ikut'+((S.refN||0)<10?' · '+[3,5,10].find(t=>t>(S.refN||0))+' untuk hadiah berikutnya':' · semua hadiah terbuka')):'Ajak 3 teman, dapat hadiah kosmetik'}
$('#bAjak').onclick=ajakDlg;
async function refCek(){if(!S.refDari||S.refOk||!window.AES)return;if(!(ST(1).unlocked>3))return;
 if(!AES.user){if(!S.refTanya){S.refTanya=true;save();setTimeout(()=>{if(!AES.user)modal(`<h3>Satu langkah lagi</h3><p>Kamu main dari ajakan teman. Masuk dengan Google supaya temanmu dapat poin ajakan, dan progresmu tersimpan aman.</p><div class="row"><button class="bg" data-a="akun">Masuk dengan Google</button><button class="ghost" data-a="close">Nanti saja</button></div>`)},4500)}return}
 try{const r=await AES.refSah(S.refDari,kodeSaya());if(r==='ok'||r==='diri_sendiri'){S.refOk=true;save()}}catch(e){}}
document.addEventListener('click',e=>{const a=e.target.closest('[data-a="akun"]');if(a){close();akunDlg()}});

// --- lapor bug ---
$('#bBug').onclick=e=>{e.preventDefault();modal(`<h3>Lapor bug</h3><p style="margin:0 0 6px;font-size:14px">Ceritakan apa yang terjadi dan di level mana. Terima kasih sudah membantu!</p><textarea id="bugIn" rows="5" maxlength="1000" style="width:100%;font:inherit;padding:8px;border:1px solid var(--line);border-radius:8px;background:var(--card);color:var(--ink)"></textarea><div class="row"><button class="bg" data-a="bugKirim">Kirim</button><button class="ghost" data-a="close">Batal</button></div>`)};

// --- mulai ---
(function(){const p=new URLSearchParams(location.search),r=(p.get('ref')||'').toUpperCase();if(/^AE-[A-Z0-9]{8}$/.test(r)&&!S.refDari&&r!==kodeSaya()){S.refDari=r;save();setTimeout(()=>{if(window.AES)AES.catat('ref_buka')},500)}
 for(let n=BAB.length+1;n<30;n++){const d=babCache(n);if(!d||!addBab(n,d))break}refHadiah();renum()})();
document.addEventListener('DOMContentLoaded',async()=>{if(!window.AES)return;AES.catat('buka');AES.onAuth(u=>setelahLogin(u));await AES.init();akunUI();if(AES.user)setelahLogin(AES.user);
 try{INFO=await AES.info()}catch(e){}muatKopi();await muatRilis();newsUI();supTunggu();if(S.refN||S.refDari)try{const n=await AES.refHitung(kodeSaya());if(n!==S.refN){S.refN=n;save();refHadiah()}}catch(e){}setTimeout(()=>AES.flush(),3000);let lastSync=Date.now();document.addEventListener('visibilitychange',()=>{if(!document.hidden&&AES.user&&Date.now()-lastSync>300000){lastSync=Date.now();setelahLogin(AES.user)}});cekLencana()});

// ---------- lencana (badge) ----------
const LENCANA=[
 ['baru','Anak Baru','Lulus orientasi hari pertama','🪪',()=>S.tut],
 ['hantu','Tidak Takut Hantu','Tamat Bab 1, termasuk lembur malam','👻',()=>babDone(1)],
 ['vlookup','Raja VLOOKUP','Tamat Bab 2','👑',()=>babDone(2)],
 ['na','Pemburu #N/A','Menaklukkan IFERROR','🎯',()=>ST(2).unlocked>13],
 ['rangga','Penyelamat Rangga','Membersihkan nama baik Rangga','💘',()=>ST(2).unlocked>14],
 ['rapi','Si Paling Rapi','Menghapus duplikat pertama','🧹',()=>ST(3).unlocked>11],
 ['pivot','Penakluk Pivot','Membuat PivotTable pertama','📊',()=>ST(3).unlocked>13],
 ['detektif','Detektif Gudang','Tamat Bab 3','🕵️',()=>babDone(3)],
 ['kilat','Kilat Bagai Petir','Dapat bonus Kilat 10 kali','⚡',()=>(S.kilatN||0)>=10],
 ['subuh','Lembur Sampai Subuh','Menang level antara pukul 00.00–04.00','🌙',()=>!!S.subuh],
 ['oyen','Sahabat Oyen','Mengelus Oyen 7 hari','🐱',()=>(S.elusN||0)>=7],
 ['sempurna','Bintang Sempurna','Semua ★★★ di satu bab','🌟',()=>BAB.some(b=>totStars(b.n)>=b.lv.length*3)]];
function cekLencana(){if(!S.lencana)S.lencana={};const baru=[];for(const[id,n,,,ok]of LENCANA){try{if(!S.lencana[id]&&ok()){S.lencana[id]=Date.now();baru.push(n)}}catch(e){}}if(baru.length){misiEv('lencana',baru.length);setTimeout(()=>ulasTawar('Lencana baru terbuka!'),4000);save();setTimeout(()=>{snd('coin');toast(baru.length>2?baru.length+' lencana baru terbuka! Lihat di menu Lencana.':'Lencana baru: '+baru.join(', ')+'!');kirimPapan()},2200)}return baru}
const jmlLencana=()=>Object.keys(S.lencana||{}).length;
function lencanaDlg(){cekLencana();modal(`<h3>Lencana ${jmlLencana()}/${LENCANA.length}</h3><div class="lgrid">${LENCANA.map(([id,n,d,e],i)=>{const ok=S.lencana&&S.lencana[id];return`<button class="lc${ok?' on':''}" data-a="lcShare" data-i="${i}" ${ok?'':'disabled'}><img class="lci" src="assets/lencana/${id}.webp" alt="" loading="lazy" onerror="this.outerHTML='<span class=lci>${e}</span>'"><b>${n}</b><small>${ok?d:'Terkunci · '+d}</small></button>`}).join('')}</div><p style="font-size:13px;color:var(--mute);margin:6px 0 0">Ketuk lencana yang sudah terbuka untuk membagikannya.</p><div class="row"><button class="ghost" data-a="papan">Papan Peringkat</button><button class="ghost" data-a="close">Tutup</button></div>`)}
async function kartuLencana(i){const[id,n,d,e]=LENCANA[i],W=1080,H=1080,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
 x.fillStyle='#107c41';x.fillRect(0,0,W,H);x.fillStyle='#fff';x.fillRect(50,50,W-100,H-100);x.strokeStyle='#107c41';x.globalAlpha=.1;for(let k=50;k<W-50;k+=110){x.beginPath();x.moveTo(k,50);x.lineTo(k,H-50);x.stroke()}for(let k=50;k<H-50;k+=55){x.beginPath();x.moveTo(50,k);x.lineTo(W-50,k);x.stroke()}x.globalAlpha=1;
 x.fillStyle='#107c41';x.font='800 44px Inter, sans-serif';x.fillText('ADMIN EXCEL SIMULATOR',110,160);x.fillStyle='#14201a';x.font='600 34px Inter, sans-serif';x.fillText('Lencana baru untuk '+(S.nama||'Karyawan'),110,220);
 x.textAlign='center';await new Promise(r=>{const im=new Image();im.onload=()=>{x.drawImage(im,W/2-190,250,380,380);r()};im.onerror=()=>{x.font='260px serif';x.fillText(e,W/2,560);r()};im.src='assets/lencana/'+id+'.webp'});x.font='800 76px Inter, sans-serif';x.fillStyle='#107c41';x.fillText(n,W/2,700);x.font='500 36px Inter, sans-serif';x.fillStyle='#14201a';x.fillText(d,W/2,770);
 x.textAlign='left';x.fillStyle='#107c41';x.font='700 36px Inter, sans-serif';x.fillText('Main gratis: '+GAME_URL.replace('https://',''),110,960);return c}
async function bagiLencana(i){misiEv('bagikan');const c=await kartuLencana(i),n=LENCANA[i][1],txt=`Aku dapat lencana "${n}" di Admin Excel Simulator! Belajar Excel sambil memecahkan misteri kantor berhantu. Berani coba?`;if(window.AES)AES.catat('bagikan');
 try{const blob=await new Promise(r=>c.toBlob(r,'image/png'));const f=new File([blob],'lencana.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],text:txt+' '+GAME_URL});return}}catch(e){}
 modal(`<h3>Bagikan lencana</h3><img src="${c.toDataURL('image/png')}" alt="Kartu lencana ${esc(n)}" style="width:100%;border-radius:12px"><p style="font-size:13px;color:var(--mute)">Tekan lama gambar untuk menyimpan.</p><div class="row"><a class="bg btnlink" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(txt+' '+GAME_URL)}">WhatsApp</a><button class="ghost" data-a="close">Tutup</button></div>`)}

// ---------- papan peringkat ----------
const mingguIni=()=>{const d=new Date(),j=new Date(d.getFullYear(),0,1);return d.getFullYear()+'-'+Math.ceil(((d-j)/864e5+j.getDay()+1)/7)};
let papT=0,papTunda=null,papLama='';function kirimPapan(){if(!window.AES||!AES.user)return;const sisa=papT+3e5-Date.now();if(sisa>0){if(!papTunda)papTunda=setTimeout(()=>{papTunda=null;kirimPapan()},sisa+50);return}const b=BAB.reduce((a,x)=>a+totStars(x.n),0);const row={p_nama:(S.papanNama||S.nama||'Karyawan').slice(0,24),p_bintang:b,p_lencana:jmlLencana(),p_lembur:S.lemburMinggu===isoMinggu()?(S.lemburSkor||0):0,p_minggu:isoMinggu()},js=AES.user.id+JSON.stringify(row);if(js===papLama)return;papT=Date.now();papLama=js;AES.kirimPapan(row).catch(()=>{papLama=''})}
async function bukaPapan(urut){misiEv('papan');close();show('sPapan');urut=urut||'bintang';$('#papTab').querySelectorAll('[data-u]').forEach(b=>b.classList.toggle('on',b.dataset.u===urut));$('#papNote').textContent='Memuat…';$('#papGrid').innerHTML='';
 let d=[];try{d=await AES.papan(urut,urut==='lembur'?isoMinggu():'')}catch(e){$('#papNote').textContent='Tidak bisa memuat. Cek internet.';return}
 const me=(S.papanNama||S.nama||'');$('#papNote').innerHTML=window.AES&&AES.user?'Kamu tampil sebagai <b>'+esc(me)+'</b>. <a href="#" id="papNama">Ganti nama tampilan</a>':'Masuk dengan Google untuk ikut papan peringkat. <a href="#" id="papMasuk">Masuk</a>';
 const L2={bintang:'Bintang ★',lencana:'Lencana',lembur:'Skor Lembur'};$('#papGrid').innerHTML=`<table class="grid pen"><thead><tr><th class="rh"></th><th>A</th><th>B</th><th>C</th></tr></thead><tbody><tr><th class="rh">1</th><td class="hd">Peringkat</td><td class="hd">Nama</td><td class="hd">${L2[urut]}</td></tr>${d.map((r,i)=>`<tr${r.nama===me?' class="mine"':''}><th class="rh">${i+2}</th><td>${i<3?['🥇','🥈','🥉'][i]:i+1}</td><td>${esc(r.nama)}</td><td>${r[urut]}</td></tr>`).join('')||'<tr><th class="rh">2</th><td colspan="3">Belum ada. Jadilah yang pertama!</td></tr>'}</tbody></table>`;
 const pn=$('#papNama');if(pn)pn.onclick=e=>{e.preventDefault();const v=prompt('Nama tampilan di papan peringkat (maks. 24 huruf):',me);if(v&&v.trim()){S.papanNama=v.trim().slice(0,24);save();papT=0;kirimPapan();setTimeout(()=>bukaPapan(urut),1500)}};const pm=$('#papMasuk');if(pm)pm.onclick=e=>{e.preventDefault();akunDlg()}}
$('#papTab').onclick=e=>{const b=e.target.closest('[data-u]');if(b)bukaPapan(b.dataset.u)};$('#papBack').onclick=()=>show('sTitle');

// ---------- ulasan ----------
let ulasData=[],ulasUrut='baru',ulasFlt=0;
async function bukaUlasan(){misiEv('ulasan');close();show('sUlas');$('#ulNote').textContent='Memuat ulasan…';try{ulasData=await AES.ulasan()}catch(e){ulasData=[];$('#ulNote').textContent='Tidak bisa memuat ulasan. Cek internet.'}renderUlas()}
function renderUlas(){let d=[...ulasData];if(ulasFlt)d=d.filter(r=>r.rating===ulasFlt);if(ulasUrut==='tinggi')d.sort((a,b)=>b.rating-a.rating);if(ulasUrut==='rendah')d.sort((a,b)=>a.rating-b.rating);
 const avg=ulasData.length?(ulasData.reduce((a,r)=>a+r.rating,0)/ulasData.length):0;$('#ulFx').textContent=ulasData.length?`=AVERAGE(B3:B${ulasData.length+2}) → ${avg.toFixed(1).replace('.',',')} ★ dari ${ulasData.length} ulasan`:'=COUNTA(ULASAN) → 0';
 if(!$('#ulNote').textContent.startsWith('Tidak'))$('#ulNote').textContent='';const sj=S.ulasSaya||{};
 $('#ulGrid').innerHTML=`<div class="ulform"><div class="ulfh"><b>Ulasanmu</b><small>${esc((S.nama||'Kamu').slice(0,24))}${sj.at?' · '+tgl(sj.at):''}</small></div><span class="ulst" id="ulSt">${[1,2,3,4,5].map(n=>`<button data-r="${n}" class="${(sj.rating||0)>=n?'on':''}" aria-label="${n} bintang">★</button>`).join('')}</span><textarea id="ulIsi" maxlength="280" rows="3" placeholder="Ketik ulasanmu di sel kuning ini…">${esc(sj.isi||'')}</textarea><button class="bg" id="ulKirim">${sj.isi?'Perbarui ulasan':'Kirim ulasan'}</button><small class="ulcred">Ulasanmu dibaca langsung oleh pembuatnya, <a href="https://www.threads.com/@ahmddzul" target="_blank" rel="noopener">@ahmddzul</a>.</small></div><table class="grid pen ulas"><thead><tr><th class="rh"></th><th>A</th><th>B</th><th>C</th><th>D</th></tr></thead><tbody>
 <tr><th class="rh">1</th><td class="hd">Nama</td><td class="hd">Rating <select id="ulF" aria-label="Filter rating"><option value="0">Semua</option>${[5,4,3,2,1].map(n=>`<option value="${n}" ${ulasFlt===n?'selected':''}>${n}★</option>`).join('')}</select></td><td class="hd">Ulasan <select id="ulU" aria-label="Urutkan"><option value="baru">Terbaru</option><option value="tinggi" ${ulasUrut==='tinggi'?'selected':''}>Rating tertinggi</option><option value="rendah" ${ulasUrut==='rendah'?'selected':''}>Rating terendah</option></select></td><td class="hd">Tanggal</td></tr>
 ${d.map((r,i)=>`<tr><th class="rh">${i+2}</th><td>${esc(r.nama)}${r.pentraktir?' <span class="ptag" title="Pentraktir">☕</span>':''}</td><td class="st">${'★'.repeat(r.rating)}<span style="opacity:.25">${'★'.repeat(5-r.rating)}</span></td><td>${esc(r.isi)}${r.balasan?`<div class="ulbls"><b>Balasan pembuat · @ahmddzul</b>${esc(r.balasan)}</div>`:''}<button class="ullap" data-lap="${r.id}" title="Laporkan ulasan tidak pantas" aria-label="Laporkan">⚑</button></td><td>${tgl(r.updated_at)}</td></tr>`).join('')}</tbody></table>`}
$('#ulGrid').addEventListener('click',async e=>{const st=e.target.closest('#ulSt [data-r]');if(st){S.ulasSaya={...(S.ulasSaya||{}),rating:+st.dataset.r};save();document.querySelectorAll('#ulSt button').forEach(b=>b.classList.toggle('on',+b.dataset.r<=+st.dataset.r));return}
 if(e.target.id==='ulKirim'){const isi=$('#ulIsi').value.trim(),rt=(S.ulasSaya||{}).rating||0;if(!rt){toast('Pilih bintangnya dulu.');return}if(isi.length<3){toast('Tulis ulasannya dulu.');return}e.target.disabled=true;
  try{const r=await AES.ulas(kodeSaya(),S.nama||'Karyawan',rt,isi);const m={tunggu:'Tunggu 2 menit sebelum mengubah ulasan lagi.',ditinjau:'Ulasanmu sedang ditinjau admin.',isi_kurang:'Ulasan terlalu pendek.'};if(r==='ok'){S.ulasSaya={rating:rt,isi,at:new Date().toISOString()};save();toast('Ulasan tersimpan. Terima kasih!');bukaUlasan()}else{toast(m[r]||'Tidak bisa menyimpan.');e.target.disabled=false}}catch(er){toast('Gagal mengirim. Cek internet.');e.target.disabled=false}return}
 const lp=e.target.closest('[data-lap]');if(lp){if(lp.dataset.ok){try{await AES.laporUlasan(+lp.dataset.lap,kodeSaya());toast('Terima kasih, laporan diterima.');lp.disabled=true}catch(er){toast('Gagal melapor.')}}else{lp.dataset.ok='1';lp.textContent='Laporkan?';setTimeout(()=>{if(!lp.disabled){delete lp.dataset.ok;lp.textContent='⚑'}},3000)}}});
$('#ulGrid').addEventListener('change',e=>{if(e.target.id==='ulF'){ulasFlt=+e.target.value;renderUlas()}if(e.target.id==='ulU'){ulasUrut=e.target.value;renderUlas()}});
$('#ulBack').onclick=()=>show('sTitle');
document.addEventListener('click',e=>{const a=e.target.closest('[data-a]');if(!a)return;const k=a.dataset.a;if(k==='lcShare')bagiLencana(+a.dataset.i);if(k==='papan')bukaPapan();if(k==='lencana')lencanaDlg()});

// ---------- tawarkan ulasan di momen senang ----------
let ulasSesi=false;
function ulasTawar(alasan){if(!(babDone(1)||ST(1).unlocked>10))return;if(ulasSesi||!window.AES||(S.ulasSaya&&S.ulasSaya.isi)||Date.now()-(S.ulasTanya||0)<4*864e5||(S.ulasTolak||0)>=3)return;ulasSesi=true;S.ulasTanya=Date.now();save();
 const isi=`<b>${esc(alasan)}</b><p style="margin:4px 0 6px">Gimana rasanya main sejauh ini? Satu ketukan sudah sangat membantu developer.</p><div class="ulst big">${[1,2,3,4,5].map(n=>`<button data-a="ulasCepat" data-r="${n}" aria-label="${n} bintang">★</button>`).join('')}</div><div class="row"><button class="ghost" data-a="ulasNanti">Nanti saja</button></div>`;
 if(document.body.classList.contains('inplay')){const d=document.createElement('div');d.className='askc ulasc';d.innerHTML=isi;chat.append(d);chat.scrollTop=1e6}else modal(`<h3>Kasih bintang?</h3>${isi}`)}
document.addEventListener('click',e=>{const a=e.target.closest('[data-a]');if(!a)return;const k=a.dataset.a;
 if(k==='ulasCepat'){const r=+a.dataset.r;S.ulasSaya={...(S.ulasSaya||{}),rating:r};save();snd('tap');const c=a.closest('.ulasc');if(c)c.remove();close();bukaUlasan().then(()=>{const t=$('#ulIsi');if(t){t.placeholder=r>=4?'Ceritakan bagian favoritmu… (misalnya Oyen, ceritanya, atau rumus yang akhirnya kamu paham)':'Apa yang bisa dibuat lebih baik? Developer membaca semua masukan.';t.focus()}if(r<=3)$('#ulNote').innerHTML='Terima kasih atas kejujuranmu. Ada bug? Kirim juga lewat <a href="#" id="ulBug">Lapor bug</a>.';const ub=$('#ulBug');if(ub)ub.onclick=ev=>{ev.preventDefault();show('sTitle');$('#bBug').click()}})}
 if(k==='kartuKaryawan'){close();setTimeout(()=>namaDlg(()=>{renderTitle();toast('Kartu karyawan diperbarui.')}),50);return}
 if(k==='ulasNanti'){S.ulasTolak=(S.ulasTolak||0)+1;save();const c=a.closest('.ulasc');if(c)c.remove();close()}});

// ---------- dasbor admin di dalam game ----------
function adminUI(){const r=$('#hAdminRow');if(r)r.classList.toggle('hide',!(window.AES&&AES.admin));renum()}
function bukaAdmin(){let f=$('#admFrame');if(!f){f=document.createElement('div');f.id='admFrame';f.innerHTML='<div class="admbar"><button id="admTutup">‹ Kembali ke game</button><b>Dasbor Admin</b></div><iframe src="admin.html" title="Dasbor Admin"></iframe>';document.body.append(f);$('#admTutup').onclick=()=>{f.remove();muatRilis()}}}
$('#bAdmin').onclick=bukaAdmin;


// ---------- Kartu Kombo ----------
const TINGKAT={r:['Rangkai','#2563eb'],s:['Sarang','#7c3aed'],a:['Array','#b45309']};
function semuaKombo(){const o=[];BAB.forEach(B=>(B.lv||[]).forEach((L,li)=>{if(L.kombo)o.push({...L.kombo,bab:B.n,lv:li+1})}));return o}
function kartuHtml(k,buka){const[tn,wr]=TINGKAT[k.tk]||TINGKAT.r;return buka?`<div class="kcard" style="--kw:${wr}"><small>${tn}</small><b>${esc(k.n)}</b><code>${esc(k.f)}</code><span>${esc(k.guna||'')}</span></div>`:`<div class="kcard kunci"><small>🔒 Bab ${k.bab} · Level ${k.lv}</small><b>???</b><code>=????(</code></div>`}
function kartuChat(k){const d=document.createElement('div');d.className='kbaru';d.innerHTML='<p>🃏 Kartu Kombo baru!</p>'+kartuHtml(k,true);chat.append(d);chat.scrollTop=1e6;snd('coin')}
function komboAlbum(){const all=semuaKombo(),mine=S.kombo||{},n=all.filter(k=>mine[k.id]).length;
 modal(`<h3>Kombo.xlsx</h3><p style="margin:0 0 8px">Setiap rumus gabungan yang kamu taklukkan jadi satu kartu. <b>${n} dari ${all.length}</b> kartu terkumpul.</p><p class="jknote" style="margin:0 0 8px"><b style="color:#2563eb">Rangkai</b>: dua rumus berdampingan · <b style="color:#7c3aed">Sarang</b>: rumus di dalam rumus · <b style="color:#b45309">Array</b>: mengolah satu rentang sekaligus</p><div class="kalbum">${all.length?all.map(k=>kartuHtml(k,!!mine[k.id])).join(''):'<p>Kartu pertama terbuka di Bab 11.</p>'}</div><div class="row"><button class="ghost" data-a="close">Tutup</button></div>`)}
document.addEventListener('click',e=>{const a=e.target.closest('[data-a="komboAlbum"]');if(a){e.preventDefault();komboAlbum()}});
// ---------- Kenangan: ilustrasi romansa ----------
// f per jalur (mas/mbak); baris cerita bisa memberi f sendiri, misalnya gebetan pilihan pemain
const KENANG=[{id:'b13',bab:13,t:'Satu payung',ket:'Halte lima puluh meter. Hujan tidak mau kompromi.',f:{mbak:'b13-rangga',mas:'b13-sari'}},
 {id:'b17',bab:17},{id:'b18',bab:18},{id:'b30',bab:30},{id:'b38',bab:38},
 {id:'b43',bab:43,t:'Selfie lembur',ket:'Dua orang yang tidak bisa selfie, satu kucing yang tidak peduli.',f:{mbak:'selfie-bab43',mas:'selfie-bab43'}},{id:'b48',bab:48}];
const kenSrc=f=>'assets/wajah/'+String(f).replace(/^(\w+)-payung$/,'b13-$1')+'.webp';
function kenangChat(id,f){const k=KENANG.find(x=>x.id===id);if(!k)return;f=f||(k.f&&(k.f[S.jk]||k.f.mbak));if(!f)return;
 S.kenang=S.kenang||{};const baru=!S.kenang[id];S.kenang[id]=f;save();
 const b=document.createElement('button');b.className='kenang';b.dataset.kv=id;b.innerHTML=`<img src="${kenSrc(f)}" alt="${esc(k.t||'Kenangan')}" loading="lazy"><span>${baru?'📸 Kenangan baru tersimpan · ':''}<b>${esc(k.t||'')}</b></span>`;
 chat.append(b);chat.scrollTop=1e6;b.querySelector('img').onload=()=>{chat.scrollTop=1e6};if(baru)snd('coin')}
function kenangLihat(id){const k=KENANG.find(x=>x.id===id),f=(S.kenang||{})[id];if(!k||!f)return;
 modal(`<div class="kview"><img src="${kenSrc(f)}" alt="${esc(k.t||'')}"></div><h3 style="margin:10px 0 2px">${esc(k.t||'')}</h3><p style="margin:0 0 8px">Bab ${k.bab}. ${esc(k.ket||'')}</p><div class="row"><button class="ghost" data-a="kenangAlbum">Album</button><button class="bg" data-a="close">Tutup</button></div>`)}
function kenangAlbum(){const mine=S.kenang||{},n=KENANG.filter(k=>mine[k.id]).length;
 modal(`<h3>Kenangan.xlsx</h3><p style="margin:0 0 8px">Momen yang tidak bisa dihitung dengan rumus. <b>${n} dari ${KENANG.length}</b> tersimpan.</p><div class="kgal">${KENANG.map(k=>mine[k.id]?`<button data-kv="${k.id}"><img src="${kenSrc(mine[k.id])}" alt="${esc(k.t||'')}" loading="lazy"><small><b>${esc(k.t||'')}</b><br>Bab ${k.bab}</small></button>`:`<div><div class="lk">🔒</div><small><b>???</b><br>Bab ${k.bab}</small></div>`).join('')}</div><div class="row"><button class="ghost" data-a="close">Tutup</button></div>`)}
document.addEventListener('click',e=>{const a=e.target.closest('[data-a="kenangAlbum"]');if(a){e.preventDefault();kenangAlbum();return}const v=e.target.closest('[data-kv]');if(v){e.preventDefault();if(v.closest('#chat')&&(sayRun||Date.now()-sayEnd<2500||!$('#chat .next-chat')&&!won))return;kenangLihat(v.dataset.kv)}});
// ---------- Lembur Tanpa Akhir ----------
const acak=a=>a[Math.floor(Math.random()*a.length)],rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),ribu=(a,b)=>rnd(a,b)*1000;
const NAMA=['Andi','Sari','Rangga','Dewi','Joko','Rina','Budi','Wati','Agus','Lina','Tono','Maya','Eko','Fitri','Yudi','Nia'];
const BRG=['Kertas A4','Tinta','Lakban','Map plastik','Pulpen','Stapler','Kardus','Spidol','Amplop','Klip kertas','Baterai','Lem'];
const DIV=['Gudang','Keuangan','HRD','IT','Pemasaran'];
const PEMINTA=[['darto','Pak Darto'],['sari','Mbak Sari'],['r','Rangga'],['w','Pak Wiryo']];
const isoMinggu=()=>{const d=new Date(),t=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()));const dn=t.getUTCDay()||7;t.setUTCDate(t.getUTCDate()+4-dn);const y=t.getUTCFullYear(),w=Math.ceil(((t-Date.UTC(y,0,1))/864e5+1)/7);return y+'-'+String(w).padStart(2,'0')};
const pilihUnik=(arr,n)=>{const a=[...arr];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a.slice(0,n)};
const bk=(b,l)=>BAB.length>=b&&ST(b).unlocked>l;
const HNIP=['Kopi Sevel','Susu EGM','Madu Fitago','Madu Habbat HNI','Hania Matcha','Green Wash HNI','UrColla'],KOTA=['Jakarta','Bandung','Surabaya','Medan','Makassar'],HR2=['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
const tglS=x=>new Date(Date.UTC(1899,11,30)+x*864e5),hariKe=x=>tglS(x).getUTCDay()||7,tglAcak=()=>46023+rnd(0,364);
const kerja=(a,b)=>{let c=0;for(let x=a;x<=b;x++)if(hariKe(x)<=5)c++;return c},workday=(a,h)=>{let x=a;while(h>0){x++;if(hariKe(x)<=5)h--}return x};
const eom=(x,k)=>{const d=tglS(x);return Math.round((Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+k+1,0)-Date.UTC(1899,11,30))/864e5)};
const thn=(a,b)=>{const p=tglS(a),q=tglS(b);let y=q.getUTCFullYear()-p.getUTCFullYear();if(q.getUTCMonth()<p.getUTCMonth()||(q.getUTCMonth()===p.getUTCMonth()&&q.getUTCDate()<p.getUTCDate()))y--;return y};
const TPL=[
 {k:'SUM',ok:()=>true,g:n=>{const m=rnd(4,4+Math.min(4,n>>1)),it=pilihUnik(BRG,m),d={A1:'Barang',B1:'Belanja'};let t=0;it.forEach((x,i)=>{const v=ribu(5,90);d['A'+(i+2)]=x;d['B'+(i+2)]=v;t+=v});const r=m+2;d['A'+r]='Total';return{t:'Total belanja',skill:'SUM',ask:`Tolong totalkan belanja ATK minggu ini di B${r}.`,cols:'AB',rows:r,fmt:{B:'rp'},edit:['B'+r],data:d,ans:{['B'+r]:[t,'SUM']},chips:['=','SUM(',':',')'],hints:[`<code>=SUM(B2:B${r-1})</code>`],kamus:['sum']}}},
 {k:'AVERAGE',ok:()=>true,g:n=>{const m=rnd(4,7),nm=pilihUnik(NAMA,m),d={A1:'Nama',B1:'Nilai'};let t=0;nm.forEach((x,i)=>{const v=rnd(50,100);d['A'+(i+2)]=x;d['B'+(i+2)]=v;t+=v});const r=m+2;d['A'+r]='Rata-rata';return{t:'Rata-rata nilai',skill:'AVERAGE',ask:`Berapa rata-rata nilai pelatihan tim? Tulis di B${r}.`,cols:'AB',rows:r,edit:['B'+r],data:d,ans:{['B'+r]:[t/m,'AVERAGE']},chips:['=','AVERAGE(',':',')'],hints:[`<code>=AVERAGE(B2:B${r-1})</code>`],kamus:['average']}}},
 {k:'MAX',ok:()=>true,g:n=>{const m=rnd(5,8),nm=pilihUnik(NAMA,m),d={A1:'Nama',B1:'Lembur (jam)'};const v=nm.map(()=>rnd(1,30));nm.forEach((x,i)=>{d['A'+(i+2)]=x;d['B'+(i+2)]=v[i]});const r=m+2,mx=Math.random()<.5;d['A'+r]=mx?'Paling lama':'Paling sebentar';return{t:mx?'Lembur terlama':'Lembur tersingkat',skill:mx?'MAX':'MIN',ask:`Cari jam lembur ${mx?'paling lama':'paling sebentar'} bulan ini di B${r}.`,cols:'AB',rows:r,edit:['B'+r],data:d,ans:{['B'+r]:[mx?Math.max(...v):Math.min(...v),mx?'MAX':'MIN']},chips:['=',mx?'MAX(':'MIN(',':',')'],hints:[`<code>=${mx?'MAX':'MIN'}(B2:B${r-1})</code>`],kamus:['maxmin']}}},
 {k:'KALI',ok:()=>true,g:n=>{const m=rnd(3,6),it=pilihUnik(BRG,m),d={A1:'Barang',B1:'Jumlah',C1:'Harga',D1:'Total'},a={};it.forEach((x,i)=>{const q=rnd(1,12),h=ribu(2,40),r=i+2;d['A'+r]=x;d['B'+r]=q;d['C'+r]=h;a['D'+r]=[q*h]});a.D2[1]='*';return{t:'Total per barang',skill:'Rumus × + tarik',ask:'Hitung total tiap barang (jumlah × harga) di kolom D, lalu tarik ke bawah.',cols:'ABCD',rows:m+1,fmt:{C:'rp',D:'rp'},edit:['D2'],drag:{src:'D2',to:m+1},data:d,ans:a,chips:['=','*'],hints:['<code>=B2*C2</code>, lalu tarik kotak kecil di pojok sel.'],kamus:['rumus','isi']}}},
 {k:'COUNTIF',ok:()=>babDone(1),g:n=>{const m=rnd(6,9),d={A1:'Nama',B1:'Divisi'},dv=acak(DIV);let c=0;pilihUnik(NAMA,m).forEach((x,i)=>{const v=Math.random()<.4?dv:acak(DIV);if(v===dv)c++;d['A'+(i+2)]=x;d['B'+(i+2)]=v});const r=m+2;d['A'+r]='Jumlah '+dv;return{t:'Hitung divisi',skill:'COUNTIF',ask:`Ada berapa orang divisi ${dv}? Tulis di B${r}.`,cols:'AB',rows:r,edit:['B'+r],data:d,ans:{['B'+r]:[c,'COUNTIF']},chips:['=','COUNTIF(',':',',',`"${dv}"`,')'],hints:[`<code>=COUNTIF(B2:B${r-1},"${dv}")</code>`],kamus:['countif']}}},
 {k:'SUMIF',ok:()=>babDone(1),g:n=>{const m=rnd(6,9),d={A1:'Divisi',B1:'Biaya'},dv=acak(DIV);let t=0;for(let i=0;i<m;i++){const v=i===0?dv:(Math.random()<.4?dv:acak(DIV)),b=ribu(10,200);if(v===dv)t+=b;d['A'+(i+2)]=v;d['B'+(i+2)]=b}const r=m+2;d['A'+r]='Total '+dv;return{t:'Biaya per divisi',skill:'SUMIF',ask:`Berapa total biaya divisi ${dv}? Tulis di B${r}.`,cols:'AB',rows:r,fmt:{B:'rp'},edit:['B'+r],data:d,ans:{['B'+r]:[t,'SUMIF']},chips:['=','SUMIF(',':',',',`"${dv}"`,')'],hints:[`<code>=SUMIF(A2:A${r-1},"${dv}",B2:B${r-1})</code>`],kamus:['sumif']}}},
 {k:'IF',ok:()=>ST(2).unlocked>1,g:n=>{const m=rnd(4,6),d={A1:'Nama',B1:'Tagihan',C1:'Dibayar',D1:'Status'},a={};pilihUnik(NAMA,m).forEach((x,i)=>{const r=i+2,tg=ribu(50,300),by=Math.random()<.5?tg:tg-ribu(5,40);d['A'+r]=x;d['B'+r]=tg;d['C'+r]=by;a['D'+r]=[by>=tg?'Lunas':'Kurang']});a.D2[1]='IF';return{t:'Status tagihan',skill:'IF',ask:'Tandai "Lunas" kalau dibayar sudah sama dengan tagihan, selain itu "Kurang". Isi kolom D.',cols:'ABCD',rows:m+1,fmt:{B:'rp',C:'rp'},edit:['D2'],drag:{src:'D2',to:m+1},data:d,ans:a,chips:['=','IF(','>=',',','"Lunas"','"Kurang"',')'],hints:['<code>=IF(C2>=B2,"Lunas","Kurang")</code>, lalu tarik.'],kamus:['if']}}},
 {k:'VLOOKUP',ok:()=>ST(2).unlocked>11,g:n=>{const m=rnd(4,6),nm=pilihUnik(NAMA,m),d={A1:'Kode',B1:'Nama',D1:'Kode',E1:'Nama'};nm.forEach((x,i)=>{d['D'+(i+2)]='K-'+String(rnd(10,99))+i;d['E'+(i+2)]=x});const j=rnd(0,m-1);d.A2=d['D'+(j+2)];return{t:'Pemilik kartu',skill:'VLOOKUP',ask:`Kartu ${d.A2} punya siapa? Cari di B2.`,cols:'ABCDE',rows:m+1,edit:['B2'],data:d,ans:{B2:[nm[j],'LOOKUP']},chips:['=','VLOOKUP(','XLOOKUP(',':',',','2','FALSE',')'],hints:[`<code>=VLOOKUP(A2,D2:E${m+1},2,FALSE)</code>`],kamus:['vlookup']}}},
 {k:'LEFT',ok:()=>babDone(2),g:n=>{const m=rnd(3,5),d={A1:'Kode barang',B1:'Kategori'},a={},kat=['LAP','PRJ','MON','KRT','TNT','SPK'];for(let i=0;i<m;i++){const k=acak(kat),r=i+2;d['A'+r]=k+'-'+rnd(10,99)+'-'+acak(['JKT','BDG','SBY']);a['B'+r]=[k]}a.B2[1]='LEFT';return{t:'Kategori barang',skill:'LEFT',ask:'Ambil 3 huruf kategori dari setiap kode di kolom B.',cols:'AB',rows:m+1,edit:['B2'],drag:{src:'B2',to:m+1},data:d,ans:a,chips:['=','LEFT(',',','3',')'],hints:['<code>=LEFT(A2,3)</code>, lalu tarik.'],kamus:['teks']}}},
 {k:'PROPER',ok:()=>babDone(2),g:n=>{const m=rnd(3,5),d={A1:'Nama (asli)',B1:'Nama rapi'},a={};pilihUnik(NAMA,m).forEach((x,i)=>{const r=i+2,v=acak([x.toUpperCase(),x.toLowerCase(),'  '+x.toLowerCase()+' ']);d['A'+r]=v;a['B'+r]=[x]});a.B2[1]='PROPER';return{t:'Rapikan nama',skill:'TRIM + PROPER',ask:'Nama di formulir berantakan. Rapikan di kolom B.',cols:'AB',rows:m+1,edit:['B2'],drag:{src:'B2',to:m+1},data:d,ans:a,chips:['=','PROPER(','TRIM(',')'],hints:['<code>=PROPER(TRIM(A2))</code>, lalu tarik.'],kamus:['teks']}}},
 {k:'SUMIFS',ok:()=>ST(3).unlocked>9,g:n=>{const m=rnd(6,8),d={A1:'Divisi',B1:'Bulan',C1:'Biaya'},dv=acak(DIV),bl=acak(['Jan','Feb','Mar']);let t=0;for(let i=0;i<m;i++){const r=i+2,v=i===0?dv:acak(DIV),b=i===0?bl:acak(['Jan','Feb','Mar']),c=ribu(10,150);if(v===dv&&b===bl)t+=c;d['A'+r]=v;d['B'+r]=b;d['C'+r]=c}const r=m+2;d['A'+r]=dv+', '+bl;return{t:'Biaya dua syarat',skill:'SUMIFS',ask:`Total biaya ${dv} bulan ${bl}? Tulis di C${r}.`,cols:'ABC',rows:r,fmt:{C:'rp'},edit:['C'+r],data:d,ans:{['C'+r]:[t,'SUMIF']},chips:['=','SUMIFS(',':',',',`"${dv}"`,`"${bl}"`,')'],hints:[`<code>=SUMIFS(C2:C${r-1},A2:A${r-1},"${dv}",B2:B${r-1},"${bl}")</code>`],kamus:['sumifs']}}},
 {k:'ROUND',ok:()=>BAB.length>=5&&ST(5).unlocked>7,g:n=>{const m=rnd(3,5),d={A1:'Biaya',B1:'Dibulatkan'},a={};for(let i=0;i<m;i++){const r=i+2,v=rnd(1000000,90000000)+rnd(1,999);d['A'+r]=v;a['B'+r]=[Math.round(v/1000)*1000]}a.B2[1]='ROUND';return{t:'Bulatkan ribuan',skill:'ROUND',ask:'Bulatkan biaya ke ribuan terdekat di kolom B.',cols:'AB',rows:m+1,fmt:{A:'rp',B:'rp'},edit:['B2'],drag:{src:'B2',to:m+1},data:d,ans:a,chips:['=','ROUND(',',','-3',')'],hints:['<code>=ROUND(A2,-3)</code>, lalu tarik.'],kamus:['round']}}},
 {k:'PANTRY',ok:()=>ST(2).unlocked>1,g:n=>{const HNI=['Kopi Sevel','Susu EGM','Madu Fitago','Madu Habbat HNI','Hania Matcha','Detergent Green Wash HNI','Minuman Kolagen UrColla'],UM=['Gula 1 kg','Teh celup','Air mineral','Tisu','Gelas plastik','Sendok plastik'],m=rnd(4,6),h=rnd(1,2),it=[...pilihUnik(HNI,h),...pilihUnik(UM,m-h)].sort(()=>Math.random()-.5),d={A1:'Barang pantry',B1:'Stok',C1:'Minimum',D1:'Status'},a={};
  it.forEach((x,i)=>{const r=i+2,mn=rnd(3,8),st=Math.random()<.45?rnd(0,mn-1):rnd(mn,mn+12);d['A'+r]=x;d['B'+r]=st;d['C'+r]=mn;a['D'+r]=[st<mn?'Pesan':'Aman']});a.D2[1]='IF';
  return{t:'Stok pantry',skill:'IF + tarik',ask:'Tandai barang pantry yang perlu dipesan. Di D2: kalau Stok kurang dari Minimum tulis "Pesan", selain itu "Aman". Tarik ke bawah.',cols:'ABCD',rows:m+1,edit:['D2'],drag:{src:'D2',to:m+1},data:d,ans:a,chips:['=','IF(','<',',','"Pesan"','"Aman"',')'],hints:['Bandingkan B2 dengan C2.','<code>=IF(B2<C2,"Pesan","Aman")</code>, lalu tarik.'],kamus:['if']}}},
 {k:'DETSUM',ok:()=>ST(1).unlocked>13,g:n=>{const m=rnd(5,7),it=pilihUnik(BRG,m),d={A1:'Barang',B1:'Belanja'};let t=0;it.forEach((x,i)=>{const v=ribu(5,90);d['A'+(i+2)]=x;d['B'+(i+2)]=v;t+=v});const r=m+2,cut=rnd(1,3);d['A'+r]='Total';d['B'+r]=`=SUM(B2:B${r-1-cut})`;return{t:'Total yang kurang',skill:'Detektif: SUM',ask:`Total di B${r} kelihatannya kurang. Ketuk B${r}, cek rumusnya di kotak fx, lalu perbaiki.`,cols:'AB',rows:r,fmt:{B:'rp'},edit:['B'+r],data:d,ans:{['B'+r]:[t,'SUM']},chips:['=','SUM(',':',')','Hapus isi'],hints:[`Rentangnya berhenti terlalu cepat. Datanya sampai baris ${r-1}.`,`<code>=SUM(B2:B${r-1})</code>`],kamus:['sum']}}},
 {k:'DETMAX',ok:()=>ST(1).unlocked>11,g:n=>{const m=rnd(5,7),nm=pilihUnik(NAMA,m),d={A1:'Nama',B1:'Penjualan'},v=nm.map(()=>ribu(20,400));nm.forEach((x,i)=>{d['A'+(i+2)]=x;d['B'+(i+2)]=v[i]});const r=m+2;d['A'+r]='Tertinggi';d['B'+r]=`=MIN(B2:B${r-1})`;return{t:'Juara yang salah',skill:'Detektif: MAX',ask:`B${r} seharusnya penjualan tertinggi, tapi yang muncul malah terendah. Perbaiki rumusnya.`,cols:'AB',rows:r,fmt:{B:'rp'},edit:['B'+r],data:d,ans:{['B'+r]:[Math.max(...v),'MAX']},chips:['=','MAX(','MIN(',':',')','Hapus isi'],hints:['Ketuk sel itu: rumusnya pakai MIN.',`<code>=MAX(B2:B${r-1})</code>`],kamus:['maxmin']}}},
 {k:'DETCOUNTIF',ok:()=>ST(2).unlocked>5,g:n=>{const m=rnd(6,8),d={A1:'Nama',B1:'Divisi'},dv=acak(DIV);let c=0;pilihUnik(NAMA,m).forEach((x,i)=>{const v=i===0||Math.random()<.4?dv:acak(DIV);if(v===dv)c++;d['A'+(i+2)]=x;d['B'+(i+2)]=v});const r=m+2;d['A'+r]='Jumlah '+dv;d['B'+r]=`=COUNTIF(B2:B${r-1},"${dv.slice(0,-1)}")`;return{t:'Hasilnya nol',skill:'Detektif: COUNTIF',ask:`Hitungan orang divisi ${dv} di B${r} hasilnya 0. Ada yang salah ketik di rumusnya.`,cols:'AB',rows:r,edit:['B'+r],data:d,ans:{['B'+r]:[c,'COUNTIF']},chips:['=','COUNTIF(',':',',',`"${dv}"`,')','Hapus isi'],hints:['Bandingkan kata di dalam tanda kutip dengan isi tabel.',`<code>=COUNTIF(B2:B${r-1},"${dv}")</code>`],kamus:['countif']}}},
 {k:'INDEXMATCH',ok:()=>BAB.length>=4&&ST(4).unlocked>3,g:n=>{const m=rnd(4,6),nm=pilihUnik(NAMA,m),d={A1:'Kartu',B1:'Pemilik',D1:'Kartu',E1:'Nama'};nm.forEach((x,i)=>{d['D'+(i+2)]='K-'+String(rnd(10,99))+i;d['E'+(i+2)]=x});const j=rnd(0,m-1);d.A2=d['D'+(j+2)];return{t:'Kartu siapa',skill:'INDEX + MATCH',ask:`Kartu ${d.A2} punya siapa? Cari di B2 pakai INDEX dan MATCH.`,cols:'ABCDE',rows:m+1,edit:['B2'],data:d,ans:{B2:[nm[j],'MATCH']},chips:['=','INDEX(','MATCH(',':',',','0',')'],hints:[`<code>=INDEX(E2:E${m+1},MATCH(A2,D2:D${m+1},0))</code>`],kamus:['indexmatch']}}},
 {k:'COUNTIFS',ok:()=>BAB.length>=4&&ST(4).unlocked>5,g:n=>{const m=rnd(6,9),d={A1:'Nama',B1:'Divisi',C1:'Absen'},dv=acak(DIV),ab=acak(['Hadir','Izin']);let c=0;pilihUnik(NAMA,m).forEach((x,i)=>{const r=i+2,v=i===0||Math.random()<.45?dv:acak(DIV),a=i===0?ab:acak(['Hadir','Izin','Hadir']);if(v===dv&&a===ab)c++;d['A'+r]=x;d['B'+r]=v;d['C'+r]=a});const r=m+2;d['A'+r]=dv+' · '+ab;return{t:'Dua syarat',skill:'COUNTIFS',ask:`Berapa orang divisi ${dv} yang statusnya ${ab}? Tulis di C${r}.`,cols:'ABC',rows:r,edit:['C'+r],data:d,ans:{['C'+r]:[c,'COUNTIFS']},chips:['=','COUNTIFS(',':',',',`"${dv}"`,`"${ab}"`,')'],hints:[`<code>=COUNTIFS(B2:B${r-1},"${dv}",C2:C${r-1},"${ab}")</code>`],kamus:['countifs']}}},
 {k:'SUBSTITUTE',ok:()=>BAB.length>=4&&ST(4).unlocked>11,g:n=>{const m=rnd(3,5),d={A1:'Nomor (asli)',B1:'Tanpa strip'},a={};for(let i=0;i<m;i++){const r=i+2,x='08'+rnd(11,99)+'-'+rnd(1000,9999)+'-'+rnd(1000,9999);d['A'+r]=x;a['B'+r]=[x.split('-').join('')]}a.B2[1]='SUBSTITUTE';return{t:'Rapikan nomor HP',skill:'SUBSTITUTE',ask:'Buang semua tanda strip dari nomor HP di kolom B, lalu tarik ke bawah.',cols:'AB',rows:m+1,edit:['B2'],drag:{src:'B2',to:m+1},data:d,ans:a,chips:['=','SUBSTITUTE(',',','"-"','""',')'],hints:['<code>=SUBSTITUTE(A2,"-","")</code>, lalu tarik.'],kamus:['substitute']}}},
 {k:'DATEDIF',ok:()=>BAB.length>=5&&ST(5).unlocked>1,g:n=>{const a=46000+rnd(0,300),b=a+rnd(20,240),d={A1:'Mulai',B1:'Selesai',C1:'Lama (hari)',A2:a,B2:b};return{t:'Berapa hari',skill:'DATEDIF',ask:'Proyek ini berjalan berapa hari? Hitung di C2.',cols:'ABC',rows:2,fmt:{A:'date',B:'date'},edit:['C2'],data:d,ans:{C2:[b-a,'DATEDIF']},chips:['=','DATEDIF(',',','"d"',')'],hints:['<code>=DATEDIF(A2,B2,"d")</code>'],kamus:['tanggal2']}}},
 {k:'SUMPRODUCT',ok:()=>BAB.length>=5&&ST(5).unlocked>8,g:n=>{const m=rnd(3,5),it=pilihUnik(BRG,m),d={A1:'Barang',B1:'Jumlah',C1:'Harga'};let t=0;it.forEach((x,i)=>{const q=rnd(1,9),h=ribu(5,90),r=i+2;d['A'+r]=x;d['B'+r]=q;d['C'+r]=h;t+=q*h});const r=m+3;d['A'+r]='Nilai total';return{t:'Nilai sekaligus',skill:'SUMPRODUCT',ask:`Hitung nilai semua barang (jumlah × harga) sekaligus di C${r}.`,cols:'ABC',rows:r,fmt:{C:'rp'},edit:['C'+r],data:d,ans:{['C'+r]:[t,'SUMPRODUCT']},chips:['=','SUMPRODUCT(',':',',',')'],hints:[`<code>=SUMPRODUCT(B2:B${m+1},C2:C${m+1})</code>`],kamus:['sumproduct']}}},
 // ---- soal tambahan: Bab 1–10, gabungan rumus, kasus sehari-hari ----
 {k:'SISA',ok:()=>bk(1,18),g:n=>{const m=rnd(3,5),it=pilihUnik(['Kos','Makan','Bensin','Pulsa','Arisan','Tabungan','Kopi Sevel','Listrik'],m),g=ribu(3000,7000),d={A1:'Keterangan',B1:'Jumlah',A2:'Gaji',B2:g};let t=0;it.forEach((x,i)=>{const v=ribu(100,900);d['A'+(i+3)]=x;d['B'+(i+3)]=v;t+=v});const r=m+3;d['A'+r]='Sisa';return{t:'Sisa gaji',skill:'SUM + sisa',ask:`Gaji dikurangi semua pengeluaran. Berapa sisanya? Tulis di B${r}.`,cols:'AB',rows:r,fmt:{B:'rp'},edit:['B'+r],data:d,ans:{['B'+r]:[g-t,'SUM']},sol:`=B2-SUM(B3:B${r-1})`,chips:['=','-','SUM(',':',')'],hints:['Gaji ada di B2. Pengeluaran dijumlahkan dulu dengan SUM.',`<code>=B2-SUM(B3:B${r-1})</code>`],kamus:['sum','rumus']}}},
 {k:'COUNTA',ok:()=>bk(1,14),g:n=>{const m=rnd(6,9),d={A1:'Peserta rapat',B1:'Tanda tangan'};let c=0;pilihUnik(NAMA,m).forEach((x,i)=>{d['A'+(i+2)]=x;if(i===0||Math.random()<.65){d['B'+(i+2)]='✓ '+x.slice(0,3);c++}});const r=m+3;d['A'+r]='Sudah tanda tangan';return{t:'Daftar hadir',skill:'COUNTA',ask:`Berapa orang yang sudah tanda tangan? Hitung sel yang terisi di kolom B, tulis di B${r}.`,cols:'AB',rows:r,edit:['B'+r],data:d,ans:{['B'+r]:[c,'COUNTA']},sol:`=COUNTA(B2:B${m+1})`,chips:['=','COUNTA(',':',')'],hints:['COUNTA menghitung sel yang tidak kosong, isinya teks pun dihitung.',`<code>=COUNTA(B2:B${m+1})</code>`],kamus:['counta']}}},
 {k:'KOMISI',ok:()=>bk(1,19),g:n=>{const m=rnd(4,6),k=acak([0.05,0.1,0.02]),d={A1:'Nama',B1:'Penjualan',C1:'Komisi',E1:'Tarif komisi',E2:k},a={};pilihUnik(NAMA,m).forEach((x,i)=>{const r=i+2,v=ribu(500,9000);d['A'+r]=x;d['B'+r]=v;a['C'+r]=[v*k]});a.C2[1]='$E$2';return{t:'Komisi sales',skill:'Sel tetap $',ask:'Hitung komisi tiap orang: penjualan × tarif di E2. Kunci E2, lalu tarik ke bawah.',cols:'ABCDE',rows:m+1,fmt:{B:'rp',C:'rp',E:'pct'},edit:['C2'],drag:{src:'C2',to:m+1},data:d,ans:a,sol:'=B2*$E$2',absHint:'Hasil bawah salah karena E2 ikut bergeser. Kunci dengan $: $E$2.',chips:['=','*','F4 ($)'],hints:['Tarifnya selalu di E2, jadi harus dikunci.','<code>=B2*$E$2</code>, lalu tarik.'],kamus:['absolut']}}},
 {k:'DISKON',ok:()=>bk(2,7),g:n=>{const m=rnd(3,5),it=pilihUnik(HNIP,m),d={A1:'Produk',B1:'Harga',C1:'Diskon',D1:'Harga akhir'},a={};it.forEach((x,i)=>{const r=i+2,h=ribu(20,150),c=acak([0.05,0.1,0.15,0.2,0.25]);d['A'+r]=x;d['B'+r]=h;d['C'+r]=c;a['D'+r]=[h*(1-c)]});a.D2[1]='*';return{t:'Harga setelah diskon',skill:'Persen (%)',ask:'Promo akhir bulan! Hitung harga akhir setelah diskon di kolom D, lalu tarik.',cols:'ABCD',rows:m+1,fmt:{B:'rp',C:'pct',D:'rp'},edit:['D2'],drag:{src:'D2',to:m+1},data:d,ans:a,sol:'=B2*(1-C2)',chips:['=','*','(','1','-',')'],hints:['Diskon 10% artinya yang dibayar 90%, yaitu 1 dikurangi diskon.','<code>=B2*(1-C2)</code>, lalu tarik.'],kamus:['persen']}}},
 {k:'DETIF',ok:()=>bk(2,2),g:n=>{const m=rnd(4,6),d={A1:'Nama',B1:'Nilai',C1:'Hasil'},a={};pilihUnik(NAMA,m).forEach((x,i)=>{const r=i+2,v=i===1?70:rnd(55,95);d['A'+r]=x;d['B'+r]=v;d['C'+r]=`=IF(B${r}>70,"Lulus","Gagal")`;a['C'+r]=[v>=70?'Lulus':'Gagal']});a.C2[1]='IF';return{t:'Nilai pas-pasan',skill:'Detektif: IF',ask:'Aturannya: nilai 70 ke atas LULUS. Tapi yang nilainya tepat 70 malah "Gagal". Perbaiki C2, lalu tarik ulang.',cols:'ABC',rows:m+1,edit:['C2'],drag:{src:'C2',to:m+1},data:d,ans:a,sol:'=IF(B2>=70,"Lulus","Gagal")',chips:['=','IF(','>','>=',',','70','"Lulus"','"Gagal"',')','Hapus isi'],hints:['"70 ke atas" artinya 70 juga termasuk.','<code>=IF(B2>=70,"Lulus","Gagal")</code>, lalu tarik.'],kamus:['if']}}},
 {k:'IFCOUNTIF',ok:()=>bk(2,18),g:n=>{const m=rnd(5,7),nm=pilihUnik(NAMA,m),sd=pilihUnik(nm,rnd(2,m-2)),d={A1:'Anggota arisan',B1:'Status',D1:'Sudah setor'},a={};nm.forEach((x,i)=>{d['A'+(i+2)]=x;a['B'+(i+2)]=[sd.includes(x)?'Sudah':'Belum']});sd.forEach((x,i)=>d['D'+(i+2)]=x);const k=sd.length+1;a.B2[1]='COUNTIF';return{t:'Kas arisan',skill:'Latihan: IF + COUNTIF + $',ask:`Tandai "Sudah" kalau nama ada di daftar setoran (D2:D${k}), selain itu "Belum". Tarik sampai baris ${m+1}.`,cols:'ABCD',rows:m+1,edit:['B2'],drag:{src:'B2',to:m+1},data:d,ans:a,sol:`=IF(COUNTIF($D$2:$D$${k},A2)>0,"Sudah","Belum")`,absHint:`Kunci daftar setoran dengan $: $D$2:$D$${k}.`,chips:['=','IF(','COUNTIF(',':',',','>','0','"Sudah"','"Belum"',')','F4 ($)'],hints:['COUNTIF menghitung berapa kali nama muncul di daftar. Lebih dari 0 artinya sudah setor.',`<code>=IF(COUNTIF($D$2:$D$${k},A2)>0,"Sudah","Belum")</code>`],kamus:['if','countif','absolut']}}},
 {k:'IFERRORVL',ok:()=>bk(2,13),g:n=>{const m=rnd(4,5),it=pilihUnik(HNIP,m),d={A1:'Kode',B1:'Produk',D1:'Kode',E1:'Nama produk'},a={};it.forEach((x,i)=>{d['D'+(i+2)]='P'+(10+i*7);d['E'+(i+2)]=x});const q=rnd(3,4);for(let i=0;i<q;i++){const r=i+2,hil=i===q-1||Math.random()<.2,j=rnd(0,m-1),kd=hil?'P'+rnd(90,99):d['D'+(j+2)];d['A'+r]=kd;a['B'+r]=[hil?'Tidak ada':it[j]]}a.B2[1]='IFERROR';return{t:'Kode pesanan',skill:'Latihan: VLOOKUP + IFERROR',ask:'Cari nama produk tiap kode. Kalau kodenya tidak ada di tabel, tulis "Tidak ada". Tarik ke bawah.',cols:'ABCDE',rows:Math.max(q,m)+1,edit:['B2'],drag:{src:'B2',to:q+1},data:d,ans:a,sol:`=IFERROR(VLOOKUP(A2,$D$2:$E$${m+1},2,FALSE),"Tidak ada")`,absHint:`Kunci tabelnya dengan $: $D$2:$E$${m+1}.`,chips:['=','IFERROR(','VLOOKUP(',':',',','2','FALSE','"Tidak ada"',')','F4 ($)'],hints:['VLOOKUP dulu, lalu bungkus dengan IFERROR supaya #N/A berubah jadi "Tidak ada".',`<code>=IFERROR(VLOOKUP(A2,$D$2:$E$${m+1},2,FALSE),"Tidak ada")</code>`],kamus:['vlookup','iferror','absolut']}}},
 {k:'ANDBONUS',ok:()=>bk(2,15),g:n=>{const m=rnd(4,6),d={A1:'Nama',B1:'Terjual (pcs)',C1:'Hadir (hari)',D1:'Bonus'},a={};pilihUnik(NAMA,m).forEach((x,i)=>{const r=i+2,t=i===0?rnd(50,80):rnd(30,80),h=i===0?rnd(20,24):rnd(15,24);d['A'+r]=x;d['B'+r]=t;d['C'+r]=h;a['D'+r]=[t>=50&&h>=20?'Bonus':'-']});a.D2[1]='AND';return{t:'Syarat bonus',skill:'Latihan: IF + AND',ask:'Bonus hanya untuk yang terjual minimal 50 pcs DAN hadir minimal 20 hari. Tulis "Bonus", selain itu "-". Tarik ke bawah.',cols:'ABCD',rows:m+1,edit:['D2'],drag:{src:'D2',to:m+1},data:d,ans:a,sol:'=IF(AND(B2>=50,C2>=20),"Bonus","-")',chips:['=','IF(','AND(','>=',',','50','20','"Bonus"','"-"',')'],hints:['Dua syarat yang harus benar semua: pakai AND di dalam IF.','<code>=IF(AND(B2>=50,C2>=20),"Bonus","-")</code>'],kamus:['andor','if']}}},
 {k:'NILAIHURUF',ok:()=>bk(2,17),g:n=>{const m=rnd(4,6),d={A1:'Nama',B1:'Nilai',C1:'Huruf'},a={};pilihUnik(NAMA,m).forEach((x,i)=>{const r=i+2,v=[90,75,60][i]||rnd(50,100);d['A'+r]=x;d['B'+r]=v;a['C'+r]=[v>=85?'A':v>=70?'B':'C']});a.C2[1]='IF';return{t:'Nilai huruf',skill:'IF bertingkat',ask:'Ubah nilai pelatihan jadi huruf: 85 ke atas "A", 70 ke atas "B", sisanya "C". Tarik ke bawah.',cols:'ABC',rows:m+1,edit:['C2'],drag:{src:'C2',to:m+1},data:d,ans:a,sol:'=IF(B2>=85,"A",IF(B2>=70,"B","C"))',chips:['=','IF(','>=',',','85','70','"A"','"B"','"C"',')'],hints:['IF di dalam IF. Cek yang paling tinggi dulu.','<code>=IF(B2>=85,"A",IF(B2>=70,"B","C"))</code>'],kamus:['ifbertingkat']}}},
 {k:'GABUNG',ok:()=>bk(3,1),g:n=>{const m=rnd(3,5),BL=['Saputra','Lestari','Wibowo','Hidayat','Pratama','Kusuma','Rahayu'],d={A1:'Nama depan',B1:'Nama belakang',C1:'Nama lengkap'},a={};pilihUnik(NAMA,m).forEach((x,i)=>{const r=i+2,b=acak(BL);d['A'+r]=x;d['B'+r]=b;a['C'+r]=[x+' '+b]});a.C2[1]='&';return{t:'Nama lengkap',skill:'Gabung teks &',ask:'Gabungkan nama depan dan belakang dengan satu spasi di tengah. Tarik ke bawah.',cols:'ABC',rows:m+1,edit:['C2'],drag:{src:'C2',to:m+1},data:d,ans:a,sol:'=A2&" "&B2',chips:['=','&','" "'],hints:['Spasi ditulis dalam kutip: " ".','<code>=A2&" "&B2</code>, lalu tarik.'],kamus:['gabung']}}},
 {k:'MID',ok:()=>bk(3,3),g:n=>{const m=rnd(3,5),d={A1:'No. faktur',B1:'Bulan'},a={};for(let i=0;i<m;i++){const r=i+2,b=String(rnd(1,12)).padStart(2,'0');d['A'+r]='INV-'+b+'-'+rnd(1000,9999);a['B'+r]=[b]}a.B2[1]='MID';return{t:'Bulan faktur',skill:'MID',ask:'Nomor faktur berisi bulan di tengah, misalnya INV-07-4521 artinya bulan 07. Ambil dua angka bulannya, lalu tarik.',cols:'AB',rows:m+1,edit:['B2'],drag:{src:'B2',to:m+1},data:d,ans:a,sol:'=MID(A2,5,2)',chips:['=','MID(',',','5','2',')'],hints:['"INV-" panjangnya 4 huruf, jadi bulannya mulai huruf ke-5.','<code>=MID(A2,5,2)</code>'],kamus:['teks']}}},
 {k:'XLHARGA',ok:()=>bk(3,6),g:n=>{const m=rnd(4,6),it=pilihUnik(HNIP,m),d={A1:'Produk',B1:'Jumlah',C1:'Total',E1:'Produk',F1:'Harga'},hr=[];it.forEach((x,i)=>{const h=ribu(20,150);hr.push(h);d['E'+(i+2)]=x;d['F'+(i+2)]=h});const j=rnd(0,m-1),q=rnd(2,12);d.A2=it[j];d.B2=q;return{t:'Total pesanan',skill:'Latihan: XLOOKUP',ask:`Pelanggan pesan ${q} ${it[j]}. Hitung totalnya di C2: jumlah × harga dari daftar harga.`,cols:'ABCDEF',rows:m+1,fmt:{C:'rp',F:'rp'},edit:['C2'],data:d,ans:{C2:[q*hr[j],'XLOOKUP']},sol:`=B2*XLOOKUP(A2,E2:E${m+1},F2:F${m+1})`,chips:['=','*','XLOOKUP(',':',',',')'],hints:['Cari harganya dengan XLOOKUP, lalu kalikan dengan jumlah.',`<code>=B2*XLOOKUP(A2,E2:E${m+1},F2:F${m+1})</code>`],kamus:['xlookup']}}},
 {k:'LAMAPINJAM',ok:()=>bk(3,7),g:n=>{const m=rnd(3,5),d={A1:'Dipinjam',B1:'Dikembalikan',C1:'Lama (hari)',E1:'Barang'},a={};const it=pilihUnik(['Proyektor','Kamera','Laptop cadangan','Tripod','Speaker'],m);it.forEach((x,i)=>{const r=i+2,p=tglAcak(),k=p+rnd(1,21);d['A'+r]=p;d['B'+r]=k;d['E'+r]=x;a['C'+r]=[k-p]});a.C2[1]='-';return{t:'Lama dipinjam',skill:'Selisih tanggal',ask:'Berapa hari setiap barang dipinjam? Hitung di kolom C, lalu tarik.',cols:'ABCDE',rows:m+1,fmt:{A:'date',B:'date'},edit:['C2'],drag:{src:'C2',to:m+1},data:d,ans:a,sol:'=B2-A2',chips:['=','-'],hints:['Tanggal bisa langsung dikurangi.','<code>=B2-A2</code>, lalu tarik.'],kamus:['tanggal']}}},
 {k:'DETXL',ok:()=>bk(3,15),g:n=>{const m=rnd(4,6),nm=pilihUnik(NAMA,m),d={A1:'NIK',B1:'Nama',D1:'NIK',E1:'Nama'};nm.forEach((x,i)=>{d['D'+(i+2)]='EMP-'+(100+i*13);d['E'+(i+2)]=x});const j=rnd(0,m-1);d.A2=d['D'+(j+2)];d.B2=`=XLOOKUP(A2,D2:D${m+1},D2:D${m+1})`;return{t:'Nama yang jadi kode',skill:'Detektif: XLOOKUP',ask:'B2 seharusnya menampilkan nama, tapi yang keluar malah NIK lagi. Cek rumusnya dan perbaiki.',cols:'ABCDE',rows:m+1,edit:['B2'],data:d,ans:{B2:[nm[j],'XLOOKUP']},sol:`=XLOOKUP(A2,D2:D${m+1},E2:E${m+1})`,chips:['=','XLOOKUP(',':',',',')','Hapus isi'],hints:['Bagian ketiga XLOOKUP adalah kolom hasil. Sekarang masih kolom D.',`<code>=XLOOKUP(A2,D2:D${m+1},E2:E${m+1})</code>`],kamus:['xlookup']}}},
 {k:'AVERAGEIFS',ok:()=>bk(4,6),g:n=>{const m=rnd(6,9),kt=acak(KOTA),pr=acak(HNIP),d={A1:'Cabang',B1:'Produk',C1:'Terjual'};let t=0,c=0;for(let i=0;i<m;i++){const r=i+2,k=i===0||Math.random()<.4?kt:acak(KOTA),p=i===0||Math.random()<.5?pr:acak(HNIP),v=rnd(5,60);if(k===kt&&p===pr){t+=v;c++}d['A'+r]=k;d['B'+r]=p;d['C'+r]=v}const r=m+2;d['A'+r]='Rata-rata';return{t:'Rata-rata bersyarat',skill:'Latihan: AVERAGEIFS',ask:`Berapa rata-rata ${pr} terjual di cabang ${kt}? Tulis di C${r}.`,cols:'ABC',rows:r,edit:['C'+r],data:d,ans:{['C'+r]:[t/c,'AVERAGEIFS']},sol:`=AVERAGEIFS(C2:C${r-1},A2:A${r-1},"${kt}",B2:B${r-1},"${pr}")`,chips:['=','AVERAGEIFS(',':',',',`"${kt}"`,`"${pr}"`,')'],hints:['Kolom angka dulu, lalu pasangan kolom syarat dan syaratnya.',`<code>=AVERAGEIFS(C2:C${r-1},A2:A${r-1},"${kt}",B2:B${r-1},"${pr}")</code>`],kamus:['averageifs']}}},
 {k:'MATCH',ok:()=>bk(4,2),g:n=>{const m=rnd(6,9),nm=pilihUnik(NAMA,m),d={A1:'Antrean',D1:'Cari',E1:'Urutan ke'};nm.forEach((x,i)=>d['A'+(i+2)]=x);const j=rnd(1,m-1);d.D2=nm[j];return{t:'Antrean ke berapa',skill:'MATCH',ask:`${nm[j]} ada di antrean ke berapa? Cari di E2.`,cols:'ABCDE',rows:m+1,edit:['E2'],data:d,ans:{E2:[j+1,'MATCH']},sol:`=MATCH(D2,A2:A${m+1},0)`,chips:['=','MATCH(',':',',','0',')'],hints:['MATCH memberi nomor urut di dalam daftar.',`<code>=MATCH(D2,A2:A${m+1},0)</code>`],kamus:['indexmatch']}}},
 {k:'NETWORKDAYS',ok:()=>bk(5,3),g:n=>{const a=tglAcak(),b=a+rnd(3,20),d={A1:'Cuti mulai',B1:'Cuti selesai',C1:'Hari kerja',A2:a,B2:b};return{t:'Jatah cuti terpakai',skill:'NETWORKDAYS',ask:'Berapa hari kerja (Senin–Jumat) yang terpakai untuk cuti ini? Hitung di C2.',cols:'ABC',rows:2,fmt:{A:'date',B:'date'},edit:['C2'],data:d,ans:{C2:[kerja(a,b),'NETWORKDAYS']},sol:'=NETWORKDAYS(A2,B2)',chips:['=','NETWORKDAYS(',',',')'],hints:['NETWORKDAYS menghitung Senin–Jumat saja.','<code>=NETWORKDAYS(A2,B2)</code>'],kamus:['tanggal2']}}},
 {k:'EOMONTH',ok:()=>bk(5,4),g:n=>{const m=rnd(3,5),d={A1:'Tanggal faktur',B1:'Jatuh tempo'},a={};for(let i=0;i<m;i++){const r=i+2,t=tglAcak();d['A'+r]=t;a['B'+r]=[eom(t,1)]}a.B2[1]='EOMONTH';return{t:'Jatuh tempo',skill:'EOMONTH',ask:'Faktur jatuh tempo di akhir bulan BERIKUTNYA. Hitung di kolom B, lalu tarik.',cols:'AB',rows:m+1,fmt:{A:'date',B:'date'},edit:['B2'],drag:{src:'B2',to:m+1},data:d,ans:a,sol:'=EOMONTH(A2,1)',chips:['=','EOMONTH(',',','0','1',')'],hints:['Angka 0 = akhir bulan ini, 1 = akhir bulan depan.','<code>=EOMONTH(A2,1)</code>'],kamus:['tanggal2']}}},
 {k:'TEXTHARI',ok:()=>bk(5,5),g:n=>{const m=rnd(3,5),d={A1:'Tanggal kirim',B1:'Hari'},a={};for(let i=0;i<m;i++){const r=i+2,t=tglAcak();d['A'+r]=t;a['B'+r]=[HR2[tglS(t).getUTCDay()]]}a.B2[1]='TEXT';return{t:'Hari pengiriman',skill:'TEXT (tanggal)',ask:'Kurir minta nama hari tiap pengiriman. Tulis nama harinya di kolom B, lalu tarik.',cols:'AB',rows:m+1,fmt:{A:'date'},edit:['B2'],drag:{src:'B2',to:m+1},data:d,ans:a,sol:'=TEXT(A2,"dddd")',chips:['=','TEXT(',',','"dddd"',')'],hints:['Format "dddd" menampilkan nama hari.','<code>=TEXT(A2,"dddd")</code>'],kamus:['teks2']}}},
 {k:'MASAKERJA',ok:()=>bk(5,2),g:n=>{const m=rnd(3,5),hi=46387,d={A1:'Nama',B1:'Mulai kerja',C1:'Masa kerja (tahun)',E1:'Per tanggal',E2:hi},a={};pilihUnik(NAMA,m).forEach((x,i)=>{const r=i+2,t=rnd(40000,46000);d['A'+r]=x;d['B'+r]=t;a['C'+r]=[thn(t,hi)]});a.C2[1]='DATEDIF';return{t:'Masa kerja',skill:'Latihan: DATEDIF + $',ask:'HRD butuh masa kerja tiap karyawan dalam tahun penuh, dihitung sampai tanggal di E2. Kunci E2, lalu tarik.',cols:'ABCDE',rows:m+1,fmt:{B:'date',E:'date'},edit:['C2'],drag:{src:'C2',to:m+1},data:d,ans:a,sol:'=DATEDIF(B2,$E$2,"y")',absHint:'Tanggal patokan ikut bergeser. Kunci dengan $: $E$2.',chips:['=','DATEDIF(',',','"y"',')','F4 ($)'],hints:['Satuan "y" untuk tahun penuh.','<code>=DATEDIF(B2,$E$2,"y")</code>, lalu tarik.'],kamus:['tanggal2','absolut']}}},
 {k:'IFS',ok:()=>bk(6,2),g:n=>{const m=rnd(4,6),d={A1:'Pelanggan',B1:'Belanja',C1:'Kategori'},a={};pilihUnik(NAMA,m).forEach((x,i)=>{const r=i+2,v=[1200000,650000,200000][i]||ribu(100,1500);d['A'+r]=x;d['B'+r]=v;a['C'+r]=[v>=1000000?'Gold':v>=500000?'Silver':'Bronze']});a.C2[1]='IFS';return{t:'Kategori pelanggan',skill:'IFS',ask:'Belanja ≥ Rp1.000.000 "Gold", ≥ Rp500.000 "Silver", selain itu "Bronze". Pakai IFS, lalu tarik.',cols:'ABC',rows:m+1,fmt:{B:'rp'},edit:['C2'],drag:{src:'C2',to:m+1},data:d,ans:a,sol:'=IFS(B2>=1000000,"Gold",B2>=500000,"Silver",TRUE,"Bronze")',chips:['=','IFS(','>=',',','1000000','500000','"Gold"','"Silver"','"Bronze"','TRUE',')'],hints:['Syarat paling tinggi ditaruh paling depan, TRUE untuk "selain itu".','<code>=IFS(B2>=1000000,"Gold",B2>=500000,"Silver",TRUE,"Bronze")</code>'],kamus:['ifs']}}},
 {k:'MAXMINIFS',ok:()=>bk(6,5),g:n=>{const m=rnd(6,9),kt=acak(KOTA),mx=Math.random()<.5,d={A1:'Cabang',B1:'Omzet harian'},v=[];for(let i=0;i<m;i++){const r=i+2,k=i<2?kt:acak(KOTA),x=ribu(200,3000);d['A'+r]=k;d['B'+r]=x;if(k===kt)v.push(x)}const r=m+2,f=mx?'MAXIFS':'MINIFS';d['A'+r]=(mx?'Tertinggi ':'Terendah ')+kt;return{t:'Omzet cabang',skill:f,ask:`Cari omzet harian ${mx?'tertinggi':'terendah'} cabang ${kt}. Tulis di B${r}.`,cols:'AB',rows:r,fmt:{B:'rp'},edit:['B'+r],data:d,ans:{['B'+r]:[mx?Math.max(...v):Math.min(...v),f]},sol:`=${f}(B2:B${r-1},A2:A${r-1},"${kt}")`,chips:['=',f+'(',':',',',`"${kt}"`,')'],hints:['Kolom angka dulu, lalu kolom syarat dan syaratnya.',`<code>=${f}(B2:B${r-1},A2:A${r-1},"${kt}")</code>`],kamus:['maxminifs']}}},
 {k:'SWITCH',ok:()=>bk(6,8),g:n=>{const m=rnd(4,6),MP={P:'Pagi',S:'Siang',M:'Malam'},d={A1:'Nama',B1:'Kode shift',C1:'Shift'},a={};pilihUnik(NAMA,m).forEach((x,i)=>{const r=i+2,k=acak(['P','S','M']);d['A'+r]=x;d['B'+r]=k;a['C'+r]=[MP[k]]});a.C2[1]='SWITCH';return{t:'Jadwal shift',skill:'SWITCH',ask:'Ubah kode shift: P = "Pagi", S = "Siang", M = "Malam". Pakai SWITCH, lalu tarik.',cols:'ABC',rows:m+1,edit:['C2'],drag:{src:'C2',to:m+1},data:d,ans:a,sol:'=SWITCH(B2,"P","Pagi","S","Siang","M","Malam")',chips:['=','SWITCH(',',','"P"','"Pagi"','"S"','"Siang"','"M"','"Malam"',')'],hints:['Pasangan kode dan hasilnya ditulis berurutan.','<code>=SWITCH(B2,"P","Pagi","S","Siang","M","Malam")</code>'],kamus:['switch']}}},
 {k:'ABS',ok:()=>bk(6,14),g:n=>{const m=rnd(4,6),it=pilihUnik([...HNIP,...BRG],m),d={A1:'Barang',B1:'Stok sistem',C1:'Stok fisik',D1:'Selisih'},a={};it.forEach((x,i)=>{const r=i+2,s=rnd(5,40),f=s+(i===0?-3:rnd(-4,4));d['A'+r]=x;d['B'+r]=s;d['C'+r]=f;a['D'+r]=[Math.abs(s-f)]});a.D2[1]='ABS';return{t:'Stok opname',skill:'ABS',ask:'Hitung selisih stok sistem dan stok fisik tanpa tanda minus. Tarik ke bawah.',cols:'ABCD',rows:m+1,edit:['D2'],drag:{src:'D2',to:m+1},data:d,ans:a,sol:'=ABS(B2-C2)',chips:['=','ABS(','-',')'],hints:['ABS membuang tanda minus.','<code>=ABS(B2-C2)</code>'],kamus:['abs']}}},
 {k:'DETIFS',ok:()=>bk(6,6),g:n=>{const v=ribu(1000,2500),d={A1:'Pelanggan',B1:'Belanja',C1:'Kategori',A2:acak(NAMA),B2:v,C2:'=IFS(B2>=500000,"Silver",B2>=1000000,"Gold",TRUE,"Bronze")'};return{t:'Gold jadi Silver',skill:'Detektif: IFS',ask:'Pelanggan ini belanja lebih dari sejuta, tapi kategorinya "Silver". Ada yang terbalik di rumusnya.',cols:'ABC',rows:2,fmt:{B:'rp'},edit:['C2'],data:d,ans:{C2:['Gold','IFS']},sol:'=IFS(B2>=1000000,"Gold",B2>=500000,"Silver",TRUE,"Bronze")',chips:['=','IFS(','>=',',','1000000','500000','"Gold"','"Silver"','"Bronze"','TRUE',')','Hapus isi'],hints:['IFS berhenti di syarat pertama yang benar. Syarat yang paling tinggi harus di depan.','<code>=IFS(B2>=1000000,"Gold",B2>=500000,"Silver",TRUE,"Bronze")</code>'],kamus:['ifs']}}},
 {k:'RANK',ok:()=>bk(7,1),g:n=>{const m=rnd(4,6),v=pilihUnik([...Array(40)].map((_,i)=>(i+5)*25000),m),d={A1:'Sales',B1:'Penjualan',C1:'Peringkat'},a={};pilihUnik(NAMA,m).forEach((x,i)=>{const r=i+2;d['A'+r]=x;d['B'+r]=v[i];a['C'+r]=[1+v.filter(y=>y>v[i]).length]});a.C2[1]='$B$2';return{t:'Peringkat sales',skill:'RANK',ask:`Beri peringkat penjualan tiap sales (terbesar = 1). Kunci daftar pembandingnya, lalu tarik.`,cols:'ABC',rows:m+1,fmt:{B:'rp'},edit:['C2'],drag:{src:'C2',to:m+1},data:d,ans:a,sol:`=RANK(B2,$B$2:$B$${m+1})`,absHint:`Kunci daftar pembanding dengan $: $B$2:$B$${m+1}.`,chips:['=','RANK(',':',',',')','F4 ($)'],hints:['Daftar pembanding harus tetap saat ditarik.',`<code>=RANK(B2,$B$2:$B$${m+1})</code>`],kamus:['rank','absolut']}}},
 {k:'LARGESMALL',ok:()=>bk(7,3),g:n=>{const m=rnd(5,8),lg=Math.random()<.5,k=rnd(2,3),v=pilihUnik([...Array(50)].map((_,i)=>i+10),m),d={A1:'Kurir',B1:lg?'Paket terkirim':'Waktu antar (menit)'};pilihUnik(NAMA,m).forEach((x,i)=>{d['A'+(i+2)]=x;d['B'+(i+2)]=v[i]});const s=[...v].sort((p,q)=>lg?q-p:p-q),r=m+2,f=lg?'LARGE':'SMALL';d['A'+r]=(lg?'Terbanyak ke-':'Tercepat ke-')+k;return{t:lg?'Juara pengiriman':'Kurir tercepat',skill:f,ask:`Cari nilai ${lg?'terbanyak':'tercepat (terkecil)'} ke-${k}. Tulis di B${r}.`,cols:'AB',rows:r,edit:['B'+r],data:d,ans:{['B'+r]:[s[k-1],f]},sol:`=${f}(B2:B${r-1},${k})`,chips:['=',f+'(',':',',',String(k),')'],hints:[`${f} mengambil nilai ${lg?'terbesar':'terkecil'} urutan ke-sekian.`,`<code>=${f}(B2:B${r-1},${k})</code>`],kamus:['largesmall']}}},
 {k:'NAIKTURUN',ok:()=>bk(7,4),g:n=>{const m=rnd(3,5),it=pilihUnik(HNIP,m),d={A1:'Produk',B1:'Bulan lalu',C1:'Bulan ini',D1:'Perubahan'},a={};it.forEach((x,i)=>{const r=i+2,b=rnd(10,80)*5,c=b+rnd(-8,12)*5;d['A'+r]=x;d['B'+r]=b;d['C'+r]=c;a['D'+r]=[(c-b)/b]});a.D2[1]='/';return{t:'Naik berapa persen',skill:'Persen perubahan',ask:'Penjualan naik atau turun berapa persen dibanding bulan lalu? Isi kolom D, lalu tarik.',cols:'ABCD',rows:m+1,fmt:{D:'pct'},edit:['D2'],drag:{src:'D2',to:m+1},data:d,ans:a,sol:'=(C2-B2)/B2',chips:['=','(','-',')','/'],hints:['(baru − lama) / lama. Kurungnya penting.','<code>=(C2-B2)/B2</code>'],kamus:['persenubah']}}},
 {k:'KEMAS',ok:()=>bk(7,8),g:n=>{const ip=bk(7,11)&&Math.random()<.5,m=rnd(3,5),it=pilihUnik(HNIP,m),d={A1:'Produk',B1:'Stok (pcs)',C1:'Isi per dus',D1:ip?'Dus penuh':'Sisa pcs'},a={};it.forEach((x,i)=>{const r=i+2,s=rnd(30,300),c=acak([6,10,12,24]);d['A'+r]=x;d['B'+r]=s;d['C'+r]=c;a['D'+r]=[ip?Math.floor(s/c):s%c]});a.D2[1]=ip?'INT':'MOD';return{t:ip?'Dus penuh':'Sisa kemasan',skill:ip?'INT':'MOD',ask:ip?'Berapa dus penuh yang bisa dikemas dari stok? Isi kolom D, lalu tarik.':'Setelah dikemas per dus, berapa pcs yang tersisa? Isi kolom D, lalu tarik.',cols:'ABCD',rows:m+1,edit:['D2'],drag:{src:'D2',to:m+1},data:d,ans:a,sol:ip?'=INT(B2/C2)':'=MOD(B2,C2)',chips:ip?['=','INT(','/',')']:['=','MOD(',',',')'],hints:[ip?'Bagi stok dengan isi per dus, lalu buang angka di belakang koma.':'MOD memberi sisa pembagian.',ip?'<code>=INT(B2/C2)</code>':'<code>=MOD(B2,C2)</code>'],kamus:[ip?'int':'mod']}}},
 {k:'LEN',ok:()=>bk(8,1),g:n=>{const m=rnd(4,6),d={A1:'Kode voucher',B1:'Panjang'},a={};for(let i=0;i<m;i++){const r=i+2,x=acak(['HNI','KOPI','MADU','SUSU'])+rnd(10,99)+(Math.random()<.4?'X':'');d['A'+r]=x;a['B'+r]=[x.length]}a.B2[1]='LEN';return{t:'Cek kode voucher',skill:'LEN',ask:'Kode voucher yang sah panjangnya tepat 6 karakter. Hitung panjang tiap kode di kolom B, lalu tarik.',cols:'AB',rows:m+1,edit:['B2'],drag:{src:'B2',to:m+1},data:d,ans:a,sol:'=LEN(A2)',chips:['=','LEN(',')'],hints:['LEN menghitung jumlah karakter.','<code>=LEN(A2)</code>'],kamus:['len']}}},
 {k:'EMAILUSER',ok:()=>bk(8,3),g:n=>{const m=rnd(3,5),d={A1:'Email',B1:'Nama pengguna'},a={};pilihUnik(NAMA,m).forEach((x,i)=>{const r=i+2,u=x.toLowerCase()+acak(['','.hni',String(rnd(1,99))]);d['A'+r]=u+'@'+acak(['mcs.co.id','gmail.com']);a['B'+r]=[u]});a.B2[1]='FIND';return{t:'Nama pengguna',skill:'LEFT + FIND',ask:'Ambil bagian email sebelum tanda @. Panjangnya beda-beda, jadi cari dulu posisi @. Tarik ke bawah.',cols:'AB',rows:m+1,edit:['B2'],drag:{src:'B2',to:m+1},data:d,ans:a,sol:'=LEFT(A2,FIND("@",A2)-1)',chips:['=','LEFT(','FIND(','"@"',',','-','1',')'],hints:['FIND memberi posisi @. Ambil dari kiri sebanyak posisi itu dikurangi 1.','<code>=LEFT(A2,FIND("@",A2)-1)</code>'],kamus:['findsearch','teks']}}},
 {k:'RIGHT',ok:()=>bk(8,5),g:n=>{const m=rnd(3,5),d={A1:'No. rekening',B1:'4 digit akhir'},a={};for(let i=0;i<m;i++){const r=i+2,e=String(rnd(1000,9999));d['A'+r]='REK-'+rnd(100,999)+'-'+e;a['B'+r]=[e]}a.B2[1]='RIGHT';return{t:'Konfirmasi transfer',skill:'RIGHT',ask:'Untuk konfirmasi transfer, cukup tampilkan 4 digit terakhir rekening. Isi kolom B, lalu tarik.',cols:'AB',rows:m+1,edit:['B2'],drag:{src:'B2',to:m+1},data:d,ans:a,sol:'=RIGHT(A2,4)',chips:['=','RIGHT(',',','4',')'],hints:['RIGHT mengambil dari kanan.','<code>=RIGHT(A2,4)</code>'],kamus:['right']}}},
 {k:'TEXTJOIN',ok:()=>bk(8,7),g:n=>{const m=rnd(3,6),nm=pilihUnik(NAMA,m),d={A1:'Belum bayar kas'};nm.forEach((x,i)=>d['A'+(i+2)]=x);const r=m+3;d['A'+r]='Untuk grup WA:';return{t:'Pengumuman kas',skill:'TEXTJOIN',ask:`Gabungkan semua nama jadi satu baris dengan pemisah koma dan spasi, di B${r}, untuk diumumkan di grup.`,cols:'AB',rows:r,edit:['B'+r],data:d,ans:{['B'+r]:[nm.join(', '),'TEXTJOIN']},sol:`=TEXTJOIN(", ",TRUE,A2:A${m+1})`,chips:['=','TEXTJOIN(','", "',',','TRUE',':',')'],hints:['Pemisahnya ", " lalu TRUE supaya sel kosong dilewati.',`<code>=TEXTJOIN(", ",TRUE,A2:A${m+1})</code>`],kamus:['textjoin']}}},
 {k:'WEEKDAY',ok:()=>bk(8,8),g:n=>{const m=rnd(3,5),d={A1:'Tanggal piket',B1:'Hari ke-'},a={};for(let i=0;i<m;i++){const r=i+2,t=tglAcak();d['A'+r]=t;a['B'+r]=[hariKe(t)]}a.B2[1]='WEEKDAY';return{t:'Jadwal piket',skill:'WEEKDAY',ask:'Tulis nomor hari tiap tanggal piket, dengan Senin = 1 sampai Minggu = 7. Tarik ke bawah.',cols:'AB',rows:m+1,fmt:{A:'date'},edit:['B2'],drag:{src:'B2',to:m+1},data:d,ans:a,sol:'=WEEKDAY(A2,2)',chips:['=','WEEKDAY(',',','2',')'],hints:['Angka 2 di belakang membuat Senin = 1.','<code>=WEEKDAY(A2,2)</code>'],kamus:['weekday']}}},
 {k:'WORKDAY',ok:()=>bk(8,11),g:n=>{const m=rnd(3,4),d={A1:'Pesanan masuk',B1:'Lama proses (hari kerja)',C1:'Siap kirim'},a={};for(let i=0;i<m;i++){const r=i+2,t=tglAcak(),h=rnd(2,10);d['A'+r]=t;d['B'+r]=h;a['C'+r]=[workday(t,h)]}a.C2[1]='WORKDAY';return{t:'Estimasi siap kirim',skill:'WORKDAY',ask:'Kapan pesanan siap dikirim? Hitung dari tanggal masuk ditambah hari kerja (Sabtu dan Minggu libur). Tarik ke bawah.',cols:'ABC',rows:m+1,fmt:{A:'date',C:'date'},edit:['C2'],drag:{src:'C2',to:m+1},data:d,ans:a,sol:'=WORKDAY(A2,B2)',chips:['=','WORKDAY(',',',')'],hints:['WORKDAY melompati Sabtu dan Minggu.','<code>=WORKDAY(A2,B2)</code>'],kamus:['weekday']}}},
 {k:'WILDCARD',ok:()=>bk(8,18),g:n=>{const kw=acak(['Madu','Kopi','Susu']),SEM=['Madu Fitago','Madu Habbat HNI','Madu hutan','Kopi Sevel','Kopi sachet','Susu EGM','Susu UHT','Teh celup','Gula 1 kg','Green Wash HNI'],m=rnd(6,9),it=pilihUnik(SEM,m),d={A1:'Pesanan hari ini'};it.forEach((x,i)=>d['A'+(i+2)]=x);const c=it.filter(x=>x.includes(kw)).length,r=m+3;d['A'+r]='Jumlah '+kw;return{t:'Hitung pesanan '+kw,skill:'COUNTIF wildcard',ask:`Berapa pesanan yang mengandung kata "${kw}"? Tulis di B${r}.`,cols:'AB',rows:r,edit:['B'+r],data:d,ans:{['B'+r]:[c,'COUNTIF']},sol:`=COUNTIF(A2:A${m+1},"*${kw}*")`,chips:['=','COUNTIF(',':',',',`"*${kw}*"`,')'],hints:['Tanda * artinya "teks apa saja".',`<code>=COUNTIF(A2:A${m+1},"*${kw}*")</code>`],kamus:['wildcard']}}},
 {k:'ONGKIR',ok:()=>bk(9,2),g:n=>{const T=[[0,9000],[1,15000],[3,25000],[5,40000]],m=rnd(3,5),d={A1:'Paket',B1:'Berat (kg)',C1:'Ongkir',E1:'Berat mulai',F1:'Tarif'},a={};T.forEach(([b,t],i)=>{d['E'+(i+2)]=b;d['F'+(i+2)]=t});for(let i=0;i<m;i++){const r=i+2,b=rnd(0,8);d['A'+r]='PKT-'+rnd(100,999);d['B'+r]=b;a['C'+r]=[[...T].reverse().find(x=>x[0]<=b)[1]]}a.C2[1]='LOOKUP';return{t:'Ongkir bertingkat',skill:'VLOOKUP rentang',ask:'Tarif ongkir bertingkat menurut berat. Cari tarif tiap paket dari tabel E:F (pakai TRUE), kunci tabelnya, lalu tarik.',cols:'ABCDEF',rows:Math.max(m,4)+1,fmt:{C:'rp',F:'rp'},edit:['C2'],drag:{src:'C2',to:m+1},data:d,ans:a,sol:'=VLOOKUP(B2,$E$2:$F$5,2,TRUE)',absHint:'Kunci tabel tarifnya dengan $: $E$2:$F$5.',chips:['=','VLOOKUP(',':',',','2','TRUE',')','F4 ($)'],hints:['TRUE mencari baris "mulai" terbesar yang tidak melebihi beratnya.','<code>=VLOOKUP(B2,$E$2:$F$5,2,TRUE)</code>'],kamus:['vlookuprentang','absolut']}}},
 {k:'HLOOKUP',ok:()=>bk(9,3),g:n=>{const BL=['Jan','Feb','Mar','Apr','Mei','Jun'],C='BCDEFG',d={A1:'Bulan',A2:'Target',A3:'Realisasi'},tg=[];BL.forEach((b,i)=>{const t=rnd(20,60)*10;tg.push(t);d[C[i]+'1']=b;d[C[i]+'2']=t;d[C[i]+'3']=t+rnd(-8,8)*10});const j=rnd(0,5);d.A5='Target '+BL[j];return{t:'Target bulanan',skill:'HLOOKUP',ask:`Berapa target bulan ${BL[j]}? Tabelnya menyamping. Tulis di B5.`,cols:'ABCDEFG',rows:5,edit:['B5'],data:d,ans:{B5:[tg[j],'HLOOKUP']},sol:`=HLOOKUP("${BL[j]}",B1:G3,2,FALSE)`,chips:['=','HLOOKUP(',`"${BL[j]}"`,':',',','2','FALSE',')'],hints:['HLOOKUP mencari di baris paling atas, lalu turun ke baris yang diminta.',`<code>=HLOOKUP("${BL[j]}",B1:G3,2,FALSE)</code>`],kamus:['hlookup']}}},
 {k:'STOKCABANG',ok:()=>bk(9,4),g:n=>{const kt=pilihUnik(KOTA,3),it=pilihUnik(HNIP,4),C='BCD',d={A1:'Produk'},v={};kt.forEach((k,j)=>d[C[j]+'1']=k);it.forEach((p,i)=>{d['A'+(i+2)]=p;kt.forEach((k,j)=>{const x=rnd(0,60);d[C[j]+(i+2)]=x;v[p+k]=x})});const p=acak(it),k=acak(kt);d.A7=p;d.B7=k;d.A8='Stok:';return{t:'Stok di cabang',skill:'Latihan: INDEX + MATCH 2 arah',ask:`Berapa stok ${p} di cabang ${k}? Cari di B8 pakai INDEX dan dua MATCH (produk di A7, cabang di B7).`,cols:'ABCD',rows:8,edit:['B8'],data:d,ans:{B8:[v[p+k],'MATCH']},sol:'=INDEX(B2:D5,MATCH(A7,A2:A5,0),MATCH(B7,B1:D1,0))',chips:['=','INDEX(','MATCH(',':',',','0',')'],hints:['MATCH pertama mencari baris produk, MATCH kedua mencari kolom cabang.','<code>=INDEX(B2:D5,MATCH(A7,A2:A5,0),MATCH(B7,B1:D1,0))</code>'],kamus:['indexmatch2']}}},
 {k:'XLNF',ok:()=>bk(9,5),g:n=>{const m=rnd(4,5),nm=pilihUnik(NAMA,m),d={A1:'Kartu member',B1:'Pemilik',D1:'Kartu',E1:'Nama'},a={};nm.forEach((x,i)=>{d['D'+(i+2)]='M-'+(200+i*11);d['E'+(i+2)]=x});const q=rnd(3,4);for(let i=0;i<q;i++){const r=i+2,hil=i===q-1||Math.random()<.2,j=rnd(0,m-1);d['A'+r]=hil?'M-'+rnd(900,999):d['D'+(j+2)];a['B'+r]=[hil?'Belum terdaftar':nm[j]]}a.B2[1]='XLOOKUP';return{t:'Kartu member',skill:'XLOOKUP tidak ditemukan',ask:'Cari pemilik tiap kartu. Kalau tidak ada di daftar, tulis "Belum terdaftar" pakai bagian keempat XLOOKUP. Kunci daftarnya, lalu tarik.',cols:'ABCDE',rows:Math.max(m,q)+1,edit:['B2'],drag:{src:'B2',to:q+1},data:d,ans:a,sol:`=XLOOKUP(A2,$D$2:$D$${m+1},$E$2:$E$${m+1},"Belum terdaftar")`,absHint:'Kunci kolom D dan E dengan $.',chips:['=','XLOOKUP(',':',',','"Belum terdaftar"',')','F4 ($)'],hints:['Bagian keempat XLOOKUP dipakai kalau tidak ketemu.',`<code>=XLOOKUP(A2,$D$2:$D$${m+1},$E$2:$E$${m+1},"Belum terdaftar")</code>`],kamus:['xlookup','absolut']}}},
 {k:'COUNTBLANK',ok:()=>bk(9,8),g:n=>{const m=rnd(6,9),d={A1:'Anggota',B1:'Tanggal setor'};let c=0;pilihUnik(NAMA,m).forEach((x,i)=>{d['A'+(i+2)]=x;if(i===0||Math.random()<.35)c++;else d['B'+(i+2)]=tglAcak()});const r=m+3;d['A'+r]='Belum setor';return{t:'Belum setor kas',skill:'COUNTBLANK',ask:`Berapa anggota yang tanggal setornya masih kosong? Tulis di B${r}.`,cols:'AB',rows:r,fmt:{B:'date'},edit:['B'+r],data:d,ans:{['B'+r]:[c,'COUNTBLANK']},sol:`=COUNTBLANK(B2:B${m+1})`,chips:['=','COUNTBLANK(',':',')'],hints:['COUNTBLANK menghitung sel yang kosong.',`<code>=COUNTBLANK(B2:B${m+1})</code>`],kamus:['countblank']}}},
 {k:'SUMIFSTGL',ok:()=>bk(9,11),g:n=>{const m=rnd(6,8),a0=tglAcak(),d={A1:'Tanggal',B1:'Penjualan',D1:'Dari',D2:'Sampai',D4:'Total periode'},t=[];for(let i=0;i<m;i++){const s=a0+i*rnd(2,4),v=ribu(100,900);t.push([s,v]);d['A'+(i+2)]=s;d['B'+(i+2)]=v}const p=t[1][0],q=t[m-2][0];d.E1=p;d.E2=q;const tot=t.filter(([s])=>s>=p&&s<=q).reduce((x,[,v])=>x+v,0);return{t:'Penjualan periode',skill:'SUMIFS tanggal',ask:'Jumlahkan penjualan antara tanggal di E1 sampai E2 (termasuk keduanya). Tulis di E4.',cols:'ABCDE',rows:m+1,fmt:{A:'date',B:'rp',E:'date'},edit:['E4'],data:d,ans:{E4:[tot,'SUMIF']},sol:`=SUMIFS(B2:B${m+1},A2:A${m+1},">="&E1,A2:A${m+1},"<="&E2)`,chips:['=','SUMIFS(',':',',','">="','"<="','&',')'],hints:['Tanda pembanding dalam kutip, lalu sambung dengan & ke sel tanggalnya.',`<code>=SUMIFS(B2:B${m+1},A2:A${m+1},">="&E1,A2:A${m+1},"<="&E2)</code>`],kamus:['sumifstgl']}}},
 {k:'UNIQUE',ok:()=>bk(10,1),g:n=>{const u=pilihUnik(NAMA,rnd(3,4)),m=rnd(6,8),d={A1:'Pembeli',C1:'Daftar pelanggan'},seq=[...u];while(seq.length<m)seq.push(acak(u));seq.sort(()=>Math.random()-.5);seq.forEach((x,i)=>d['A'+(i+2)]=x);const un=[...new Set(seq)],a={};un.forEach((x,i)=>a['C'+(i+2)]=[x]);a.C2[1]='UNIQUE';return{t:'Daftar pelanggan',skill:'UNIQUE',ask:'Buat daftar pelanggan tanpa nama dobel di C2. Hasilnya tumpah ke bawah sendiri.',cols:'ABC',rows:m+1,edit:['C2'],data:d,ans:a,sol:`=UNIQUE(A2:A${m+1})`,chips:['=','UNIQUE(',':',')'],hints:['Cukup tulis di C2.',`<code>=UNIQUE(A2:A${m+1})</code>`],kamus:['unique']}}},
 {k:'FILTERBELUM',ok:()=>bk(10,2),g:n=>{const m=rnd(5,7),nm=pilihUnik(NAMA,m),d={A1:'Nama',B1:'Status',D1:'Belum lunas'},bl=[];nm.forEach((x,i)=>{const s=i===0?'Belum':i===1?'Lunas':acak(['Lunas','Belum']);d['A'+(i+2)]=x;d['B'+(i+2)]=s;if(s==='Belum')bl.push(x)});const a={};bl.forEach((x,i)=>a['D'+(i+2)]=[x]);a.D2[1]='FILTER';return{t:'Siapa belum lunas',skill:'FILTER',ask:'Tampilkan nama yang statusnya "Belum" di D2 dengan FILTER.',cols:'ABCD',rows:m+1,edit:['D2'],data:d,ans:a,sol:`=FILTER(A2:A${m+1},B2:B${m+1}="Belum")`,chips:['=','FILTER(',':',',','=','"Belum"',')'],hints:['=FILTER(yang ditampilkan, syarat).',`<code>=FILTER(A2:A${m+1},B2:B${m+1}="Belum")</code>`],kamus:['filter']}}},
 {k:'SORTPOIN',ok:()=>bk(10,3),g:n=>{const m=rnd(4,5),nm=pilihUnik(NAMA,m),v=pilihUnik([...Array(60)].map((_,i)=>i*5+10),m),d={A1:'Nama',B1:'Poin',D1:'Nama',E1:'Poin'};nm.forEach((x,i)=>{d['A'+(i+2)]=x;d['B'+(i+2)]=v[i]});const s=nm.map((x,i)=>[x,v[i]]).sort((p,q)=>q[1]-p[1]),a={};s.forEach(([x,p],i)=>{a['D'+(i+2)]=[x];a['E'+(i+2)]=[p]});a.D2[1]='SORT';return{t:'Klasemen poin',skill:'SORT',ask:'Tampilkan klasemen dari poin terbesar di D2, tanpa mengubah urutan data asli.',cols:'ABCDE',rows:m+1,edit:['D2'],data:d,ans:a,sol:`=SORT(A2:B${m+1},2,-1)`,chips:['=','SORT(',':',',','2','-1',')'],hints:['Urut menurut kolom ke-2, -1 artinya dari besar ke kecil.',`<code>=SORT(A2:B${m+1},2,-1)</code>`],kamus:['sortfn']}}},
 {k:'SPBERSYARAT',ok:()=>bk(10,8),g:n=>{const m=rnd(6,8),pr=acak(HNIP),d={A1:'Produk',B1:'Penjualan'};let t=0;for(let i=0;i<m;i++){const p=i===0?pr:acak(HNIP),v=ribu(50,500);if(p===pr)t+=v;d['A'+(i+2)]=p;d['B'+(i+2)]=v}const r=m+3;d['A'+r]='Total '+pr;return{t:'Total per produk',skill:'SUMPRODUCT bersyarat',ask:`Jumlahkan penjualan ${pr} dengan SUMPRODUCT bersyarat. Tulis di B${r}.`,cols:'AB',rows:r,fmt:{B:'rp'},edit:['B'+r],data:d,ans:{['B'+r]:[t,'SUMPRODUCT']},sol:`=SUMPRODUCT((A2:A${m+1}="${pr}")*B2:B${m+1})`,chips:['=','SUMPRODUCT(','(',':','=',`"${pr}"`,')','*'],hints:['Syarat dalam kurung bernilai 1 atau 0, lalu dikali kolom angka.',`<code>=SUMPRODUCT((A2:A${m+1}="${pr}")*B2:B${m+1})</code>`],kamus:['sumproduct2']}}},
];
let LB=null;const lemburBuka=()=>ST(1).unlocked>5;
function genTugas(n){const pool=TPL.filter(t=>{try{return t.ok()}catch(e){return false}});const lv=acak(pool.length>3?pool.filter(t=>t.k!==LB.lastK):pool);LB.lastK=lv.k;const x=lv.g(n),[w,nm]=acak(PEMINTA);
 return Object.assign(x,{lembur:true,goal:x.ask,task:x.ask,par:Math.max(25,60-n*2),intro:[[w,x.ask]],win:[],hints:x.hints.concat(x.hints,x.hints)})}
if(/[?&]ujitpl/.test(location.search))window.__ujiTpl=k=>{const t=TPL.find(x=>x.k===k);LB={skor:0,combo:0,n:0,nyawa:3,koin:0,lastK:''};const x=t.g(6),sol=x.sol;LV=[Object.assign(x,{lembur:true,goal:x.ask,task:x.ask,par:60,intro:[],win:[]})];start(0);const api={v:id=>{const y=safe(id);return y&&y.err?NaN:y},raw:id=>String(cells[id]||''),sorted};hitungSpill();const before=genCheck(api);L.edit.forEach(id=>cells[id]=sol);if(L.drag){const c=L.drag.src[0],r0=+L.drag.src.slice(1);for(let r=r0+1;r<=L.drag.to;r++)cells[c+r]=shift(sol,r-r0)}hitungSpill();const after=genCheck(api),vals={};for(const id in L.ans)vals[id]=[api.v(id),L.ans[id][0]];LB=null;return{k,before,after,vals,sol}};
const tglLok=(o=0)=>{const d=new Date(Date.now()+o*864e5);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const LBTARGET=10,LBBONUS=10;
function lbHari(){const t=tglLok();if(!S.lbHari||S.lbHari.tgl!==t)S.lbHari={tgl:t,n:0,bonus:false};return S.lbHari}
function lbStreak(){return S.lbStreakTgl===tglLok()||S.lbStreakTgl===tglLok(-1)?(S.lbStreak||0):0}
function lbInfo(){const h=lbHari(),st=lbStreak();return (h.bonus?'Target hari ini selesai ✓':`Hari ini ${Math.min(h.n,LBTARGET)}/${LBTARGET} tugas`)+(st?` · 🔥 ${st} hari`:'')}
function lbTambah(){const h=lbHari();h.n++;if(h.n>=LBTARGET&&!h.bonus){h.bonus=true;S.coins+=LBBONUS;S.lbStreak=(S.lbStreakTgl===tglLok(-1)?(S.lbStreak||0):0)+1;S.lbStreakTgl=tglLok();if(LB)LB.koin+=LBBONUS;return`Target lembur hari ini tercapai! +${LBBONUS} koin · 🔥 ${S.lbStreak} hari beruntun`}return''}
function lemburMulai(){if(!lemburBuka()){toast('Lembur Tanpa Akhir terbuka setelah Bab 1 Level 5.');return}close();LB={skor:0,combo:0,n:0,nyawa:3,koin:0,lastK:''};S.lemburMain=(S.lemburMain||0)+1;save();lemburNext()}
function lemburNext(){const t=genTugas(LB.n);LV=[t];start(0);hearts=LB.nyawa;heartsUI();$('#pTitle').textContent=`Lembur · Tugas ${LB.n+1} · Skor ${LB.skor}`}
function lemburMenang(){const det=(Date.now()-t0)/1000,cepat=Math.max(0,Math.round((L.par-det)*3));LB.combo=hintN?0:LB.combo+1;const pt=100+cepat+LB.combo*20;LB.skor+=pt;LB.n++;const kn=3+(LB.combo>=3?1:0);LB.koin+=kn;S.coins+=kn;const capai=lbTambah();
 const w=isoMinggu();if(S.lemburMinggu!==w){S.lemburMinggu=w;S.lemburSkor=0}if(LB.skor>(S.lemburSkor||0))S.lemburSkor=LB.skor;S.lemburBest=Math.max(S.lemburBest||0,LB.skor);save();coins();
 misiEv('lemburTugas',1);misiMax('lemburSkor',LB.skor);misiMax('combo',LB.combo);
 snd('ok');confetti();if(capai){toast(capai);oyen('win',3500);setTimeout(()=>{if(LB)lemburNext()},1800);return}toast(`+${pt} poin${LB.combo>=2?' · Kombo x'+LB.combo:''} · +${kn} koin · ${Math.min(lbHari().n,LBTARGET)}/${LBTARGET} hari ini`);setTimeout(()=>{if(LB)lemburNext()},900)}
function lemburSelesai(){const s=LB;if(s&&s.skor>=(S.lemburSkor||0)&&s.skor>500)setTimeout(()=>ulasTawar('Rekor lembur baru!'),2500);LB=null;setBab(bab);kirimPapan();modal(`<h3>Shift lembur selesai</h3><p style="margin:0">Pak Darto menyuruhmu pulang. Kesabarannya habis, tapi kerjamu lumayan.</p><ul class="goals"><li><b>Tugas</b> ${s.n} selesai</li><li><b>Skor</b> ${s.skor}${s.skor>=(S.lemburSkor||0)&&s.skor>0?' · rekor minggu ini!':''}</li><li><b>Koin</b> +${s.koin}</li></ul><div class="row"><button class="bg" data-a="lembur">Lembur lagi</button><button class="ghost" data-a="papanLembur">Papan peringkat</button><button class="ghost" data-a="pulang">Pulang</button></div>`,true)}
function lemburDlg(){const b=lemburBuka();modal(`<h3>Lembur Tanpa Akhir</h3><p style="margin:0 0 6px">Tugas Excel acak terus berdatangan dari Pak Darto, Sari, Rangga, dan Pak Wiryo. Jenis tugasnya mengikuti rumus yang sudah kamu pelajari, dan makin lama makin cepat.</p><ul class="goals"><li><b>Poin</b> 100 per tugas + bonus cepat + kombo tanpa bantuan</li><li><b>Nyawa</b> 3 kesalahan, shift selesai</li><li><b>Hadiah</b> koin, dan skor terbaik minggu ini masuk papan peringkat</li></ul><p style="margin:6px 0 0;font-size:14px"><b>Target harian:</b> selesaikan ${LBTARGET} tugas hari ini, dapat +${LBBONUS} koin dan hari beruntun 🔥. ${lbInfo()}</p><p style="margin:6px 0 0;font-size:14px">Rekor minggu ini: <b>${S.lemburMinggu===isoMinggu()?(S.lemburSkor||0):0}</b> · Terbaik sepanjang masa: <b>${S.lemburBest||0}</b></p><div class="row"><button class="bg" data-a="lembur" ${b?'':'disabled'}>${b?'Mulai shift':'Terbuka setelah Bab 1 Level 5'}</button><button class="ghost" data-a="papanLembur">Papan peringkat</button><button class="ghost" data-a="close">Tutup</button></div>`)}

// ---------- misi harian ----------
const MISI=[['menang',1,'Menangkan 1 level',5],['menang',2,'Menangkan 2 level',8],['menang',3,'Menangkan 3 level',10],['menang',5,'Menangkan 5 level',15],
 ['bintang3',1,'Dapat ★★★ di 1 level',6],['bintang3',2,'Dapat ★★★ di 2 level',10],['bintang3',3,'Dapat ★★★ di 3 level',14],
 ['tanpaBantuan',1,'Menang tanpa bantuan',5],['tanpaBantuan',3,'Menang 3 level tanpa bantuan',12],
 ['kilat',1,'Dapat bonus Kilat',6],['kilat',2,'Dapat bonus Kilat 2 kali',10],['detektif',1,'Selesaikan level Detektif',8],['boss',1,'Kalahkan satu level BOSS',12],
 ['ulang',1,'Ulangi level yang sudah tamat',5],['ulang',2,'Ulangi 2 level lama untuk mengejar ★',8],
 ['lemburTugas',3,'Selesaikan 3 tugas Lembur',6],['lemburTugas',5,'Selesaikan 5 tugas Lembur',9],['lemburTugas',8,'Selesaikan 8 tugas Lembur',13],['lemburTugas',12,'Selesaikan 12 tugas Lembur',18],
 ['lemburSkor',300,'Skor Lembur 300 dalam satu shift',6],['lemburSkor',600,'Skor Lembur 600 dalam satu shift',10],['lemburSkor',1000,'Skor Lembur 1.000 dalam satu shift',15],['lemburSkor',1500,'Skor Lembur 1.500 dalam satu shift',20],
 ['combo',3,'Kombo x3 di Lembur',7],['combo',5,'Kombo x5 di Lembur',12],['combo',8,'Kombo x8 di Lembur',18],
 ['elus',1,'Elus Oyen hari ini',3],['meja',1,'Tata atau tambah barang di Meja Kerjaku',4],['kamus',1,'Buka Kamus Excel',3],['bagikan',1,'Bagikan Rapor, lencana, atau ajakan',6],
 ['fill',2,'Tarik kotak kecil (fill handle) 2 kali',5],['fill',5,'Tarik kotak kecil 5 kali',8],['f4',1,'Kunci sel dengan F4 ($)',5],['f4',3,'Pakai F4 ($) 3 kali',8],
 ['ribbon',2,'Pakai menu pita (Beranda/Sisipkan/Data) 2 kali',5],['pagi',1,'Menang level sebelum pukul 09.00',7],['malam',1,'Menang level setelah pukul 21.00',7],
 ['papan',1,'Lihat papan peringkat',3],['ulasan',1,'Baca ulasan pemain',3],['lencana',1,'Buka satu lencana baru',15],['hint0',2,'Menang 2 level tanpa salah satu kali pun',10]];
function hashStr(s){let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function misiHari(){const t=hariIni();if(S.misi&&S.misi.tgl===t)return S.misi;let seed=hashStr(t+kodeSaya());const r=()=>{seed=Math.imul(seed^seed>>>15,2246822507)>>>0;return seed/4294967296};
 const lb=lemburBuka(),pool=MISI.map((m,i)=>i).filter(i=>{const e=MISI[i][0];return lb||!/^lembur|combo/.test(e)}),ev=new Set(),pick=[];
 while(pick.length<3&&pool.length){const k=pool.splice(Math.floor(r()*pool.length),1)[0];if(ev.has(MISI[k][0]))continue;ev.add(MISI[k][0]);pick.push(k)}
 const kemarin=new Date(Date.now()-864e5).toLocaleDateString('sv');if(S.misi&&S.misi.tgl!==kemarin&&S.misi.tgl!==t&&S.misiStreak){const cutiW=isoMinggu();if(S.misiCuti!==cutiW){S.misiCuti=cutiW}else S.misiStreak=0}
 S.misi={tgl:t,ids:pick,prog:{},klaim:{}};save();return S.misi}
function misiEv(e,n){const m=misiHari();let ubah=false;m.ids.forEach(i=>{if(MISI[i][0]===e&&!m.klaim[i]){m.prog[i]=(m.prog[i]||0)+(n||1);ubah=true;if(m.prog[i]>=MISI[i][1]&&!m.done){toast('Misi selesai: '+MISI[i][2]+'! Ambil hadiahnya di Misi Harian.')}}});if(ubah){save();misiUI()}}
function misiMax(e,v){const m=misiHari();let ubah=false;m.ids.forEach(i=>{if(MISI[i][0]===e&&!m.klaim[i]&&v>(m.prog[i]||0)){const sebelum=m.prog[i]||0;m.prog[i]=v;ubah=true;if(sebelum<MISI[i][1]&&v>=MISI[i][1])toast('Misi selesai: '+MISI[i][2]+'!')}});if(ubah){save();misiUI()}}
function misiUI(){const m=misiHari(),sel=m.ids.filter(i=>m.klaim[i]).length,siap=m.ids.filter(i=>!m.klaim[i]&&(m.prog[i]||0)>=MISI[i][1]).length;const e=$('#hMisiS');if(e)e.textContent=siap?`${siap} hadiah siap diambil!`:`${sel}/3 selesai · 🔥 ${S.misiStreak||0} hari`;const b=$('#bMisi');if(b)b.classList.toggle('siap',siap>0)}
function misiDlg(){const m=misiHari();modal(`<h3>Misi harian</h3><p style="margin:0 0 6px;font-size:14px;color:var(--mute)">Berganti setiap hari pukul 00.00. Selesaikan ketiganya untuk bonus +20 koin dan menjaga rentetan.</p>
 <div class="misi">${m.ids.map(i=>{const[,tg,tx,kn]=MISI[i],p=Math.min(m.prog[i]||0,tg),ok=p>=tg,kl=m.klaim[i];return`<div class="mi${kl?' kl':''}"><div><b>${tx}</b><div class="bar2"><i style="width:${p/tg*100}%"></i></div><small>${tg>=100?p.toLocaleString('id-ID')+' / '+tg.toLocaleString('id-ID'):p+' / '+tg}</small></div>${kl?'<span>✓</span>':`<button class="${ok?'bg':'ghost'}" data-a="misiAmbil" data-i="${i}" ${ok?'':'disabled'}>+${kn}</button>`}</div>`}).join('')}</div>
 <p style="margin:8px 0 0;font-size:14px">Rentetan: <b>${S.misiStreak||0} hari</b>. Libur sehari? Tidak apa-apa, ada 1 jatah cuti per minggu.</p>
 <div class="catrow"><div><b>📓 Catatan Bayu</b><small>${catBaca()}/${CATATAN.length} halaman · setiap hari semua misi selesai, 1 halaman terbuka</small></div><button class="ghost" data-a="catatan">Baca</button></div><div class="row"><button class="ghost" data-a="close">Tutup</button></div>`)}
// ---------- Catatan Bayu: halaman buku harian yang terbuka dari misi harian ----------
const CATATAN=[
 [()=>babDone(1),'Desember tahun lalu','Pesta ulang tahun Pak Darto. Kuenya kebesaran, lilinnya kurang satu. Beliau pura-pura tidak terharu. Gagal total. Mug-nya kupilih yang tulisannya "Bos Galak". Beliau tetap memakainya.'],
 [()=>babDone(1),'Februari','Oyen tidur di keyboard-ku lagi. Hasilnya 400 baris huruf "j". Satu sel kusimpan sebagai kenang-kenangan.'],
 [()=>babDone(1),'Maret','Rangga minta diajari VLOOKUP. Katanya "cuma penasaran". Besoknya dia pamer ke Mbak Sari. Dasar anak IT.'],
 [()=>babDone(1),'Juni','Stok laptop di sistem dan hitunganku di gudang beda dua. Mungkin salah catat. Kubuat sheet baru, namanya JANGAN_DIBUKA, biar tidak ada yang iseng mengubahnya.'],
 [()=>babDone(1),'Juni','Pak Wiryo kelihatan capek. Anaknya baru dioperasi. Kubelikan martabak. Katanya, "Kepala gudang harus beda," lalu tertawa. Pertama kali minggu ini.'],
 [()=>babDone(2),'Juli','Selisihnya selalu ketahuan hari Rabu pagi. Berarti barangnya hilang Selasa malam. Mulai sekarang aku mencatat jam.'],
 [()=>babDone(2),'Juli','Kartu cadangan K-099 dipinjam sejak Juni. Nama peminjamnya kosong. Siapa yang bisa menghapus nama di sistem?'],
 [()=>babDone(2),'4 Agustus','Kamera gudang mati pukul 23.00. Lagi. Aku tanya Pak Wiryo. Dia diam lama sekali sebelum menjawab, "Rusak, Bay."'],
 [()=>BAB.length>=5&&ST(5).unlocked>3,'20 Agustus','Semua bukti sudah kukirim ke komisaris@. Kalau sampai Selasa tidak ada jawaban, aku lihat sendiri ke gudang.'],
 [()=>BAB.length>=5&&ST(5).unlocked>10,'25 Agustus, 22.58','Aku di gudang. Lampunya kumatikan supaya tidak ketahuan. Kalau ada yang membaca ini: tolong jaga meja ini. Dan jangan biarkan Pak Darto yang disalahkan.']];
function catBaca(){let n=0;for(let i=0;i<Math.min(S.catN||0,CATATAN.length);i++){if(!CATATAN[i][0]())break;n++}return n}
function catatanDlg(){misiEv('catatan');const n=catBaca(),sisa=Math.min(S.catN||0,CATATAN.length)-n;
 modal(`<h3>📓 Catatan Bayu</h3><p style="margin:0 0 8px;font-size:14px;color:var(--mute)">Ditemukan di laci meja yang sekarang kamu pakai.</p><div class="catl">${CATATAN.map((c,i)=>i<n?`<div class="cat"><small>${c[1]}</small><p>${esc(c[2])}</p></div>`:`<div class="cat lock"><small>Halaman ${i+1}</small><p>${i<n+sisa?'Halaman ini masih kabur. Lanjutkan ceritanya dulu untuk bisa membacanya.':'Terkunci. Selesaikan semua misi harian dalam satu hari untuk membuka 1 halaman.'}</p></div>`).join('')}</div><div class="row"><button class="ghost" data-a="misi">Misi harian</button><button class="ghost" data-a="close">Tutup</button></div>`)}
function misiAmbil(i){const m=misiHari();if(m.klaim[i]||(m.prog[i]||0)<MISI[i][1])return;m.klaim[i]=true;S.coins+=MISI[i][3];let ex='';if(m.ids.every(k=>m.klaim[k])){S.coins+=20;S.misiStreak=(S.misiStreak||0)+1;const sb=catBaca();S.catN=Math.min(CATATAN.length,(S.catN||0)+1);ex=' · Semua misi selesai! +20 koin'+(catBaca()>sb?' · Halaman baru Catatan Bayu terbuka!':'');snd('coin');confetti()}save();coins();toast('+'+MISI[i][3]+' koin'+ex);misiDlg();misiUI()}

// ---------- patungan mesin kopi & hadiah untuk teman ----------
let KOPI=null;async function muatKopi(){if(!window.AES)return;try{KOPI=await AES.kopi();if(KOPI&&KOPI.n>=KOPI.target&&S.kopiMinggu!==KOPI.minggu){S.kopiMinggu=KOPI.minggu;S.barista=true;save();toast('Patungan kopi tercapai! Semua pemain dapat Oyen Barista. Terima kasih para pentraktir!');oyenHome()}}catch(e){}}
const kopiHtml=()=>KOPI&&KOPI.target?`<div class="kopi"><b>☕ Patungan mesin kopi minggu ini</b><div class="bar2"><i style="width:${Math.min(100,KOPI.n/KOPI.target*100)}%"></i></div><small>${KOPI.n}/${KOPI.target} pentraktir. ${KOPI.n>=KOPI.target?'Tercapai! Semua pemain dapat '+esc(KOPI.hadiah||'hadiah')+'.':'Kalau tercapai, semua pemain dapat '+esc(KOPI.hadiah||'hadiah')+'.'}</small></div>`:'';
async function hadiahDlg(){try{const r=await AES.hadiahBuat(kodeSaya());if(!/^HADIAH-/.test(r)){toast(r==='belum_traktir'?'Kode hadiah tersedia setelah traktiranmu tercatat.':'Belum bisa membuat kode hadiah.');return}
 const tx=`Aku hadiahkan Paket Pentraktir Admin Excel Simulator buat kamu! Buka ${GAME_URL}, tekan "Dukung developer", lalu masukkan kode redeem: ${r}`;modal(`<h3>Hadiah untuk teman</h3><p style="margin:0 0 6px">Terima kasih sudah mentraktir! Kamu dapat <b>1 kode hadiah</b> untuk membuka Paket Pentraktir milik temanmu.</p><div class="kode big"><span>Kode hadiah</span><b>${r}</b></div><div class="row"><a class="bg btnlink" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(tx)}">Kirim lewat WhatsApp</a><button class="ghost" data-a="salinHadiah" data-t="${esc(tx)}">Salin pesan</button><button class="ghost" data-a="close">Tutup</button></div>`)}catch(e){toast('Tidak bisa terhubung. Cek internet.')}}

// ---------- tantangan kilat ----------
function tantangLink(b,l,dtk){return GAME_URL+'/?tantang='+b+'-'+l+'&t='+dtk+'&dari='+encodeURIComponent((S.nama||'Teman').slice(0,16))}
function tantangDlg(){const T=S.tantang;if(!T)return;modal(`<h3>Kamu ditantang!</h3><p style="margin:0 0 6px"><b>${esc(T.dari)}</b> menyelesaikan <b>Bab ${T.b} Level ${T.l}</b> dalam <b>${T.t} detik</b>. Bisa lebih cepat?</p><div class="row"><button class="bg" data-a="tantangMain">Terima tantangan</button><button class="ghost" data-a="close">Nanti</button></div>`)}
document.addEventListener('click',e=>{const a=e.target.closest('[data-a]');if(!a)return;const k=a.dataset.a;
 if(k==='lembur')lemburMulai();if(k==='lemburDlg')lemburDlg();if(k==='papanLembur'){close();bukaPapan('lembur')}if(k==='pulang'){close();show('sTitle')}
 if(k==='misi')misiDlg();if(k==='pintasan')pintasanDlg();if(k==='catatan')catatanDlg();if(k==='misiAmbil')misiAmbil(+a.dataset.i);if(k==='hadiah')hadiahDlg();if(k==='salinHadiah')navigator.clipboard.writeText(a.dataset.t).then(()=>toast('Pesan disalin'));
 if(k==='tantangMain'){close();const T=S.tantang;setBab(Math.min(T.b,BAB.length));start(Math.min(T.l,LV.length)-1)}
 if(k==='tantangBagi'){const u=tantangLink(bab,li+1,+a.dataset.t),tx=`Aku selesaikan Bab ${bab} Level ${li+1} di Admin Excel Simulator dalam ${a.dataset.t} detik. Bisa lebih cepat?`;misiEv('bagikan');if(window.AES)AES.catat('bagikan');if(navigator.share)navigator.share({text:tx,url:u}).catch(()=>{});else window.open('https://wa.me/?text='+encodeURIComponent(tx+' '+u),'_blank')}});
(function(){const p=new URLSearchParams(location.search),t=p.get('tantang');if(t&&/^\d+-\d+$/.test(t)){const[b,l]=t.split('-').map(Number);if(b>=1&&b<=BAB.length+5&&l>=1&&l<=20){S.tantang={b,l,t:Math.max(1,parseInt(p.get('t'))||60),dari:(p.get('dari')||'Temanmu').slice(0,16)};save()}}})();

// ---------- tema ----------
const THEMES={std:'Standar (hijau Excel)',malam:'Malam Jumat',sakura:'Kantor Sakura',retro:'Retro 98',batik:'Batik Senin'};
const THDESC={std:'Hijau Excel klasik',malam:'Lampu redup, bayangan lewat, suara angin',sakura:'Kelopak berjatuhan, bunyi lonceng',retro:'Komputer jadul, bunyi klik tek-tek',batik:'Motif batik, bunyi gamelan'};
const KOSTUM={none:'Tanpa kostum',dasi:'Dasi kantor',peci:'Peci',jas:'Jas hujan',hantu:'Kostum hantu'};
const KOSTUM_EXTRA={bos:'Oyen Bos (Duta Kantor)',barista:'Oyen Barista (hadiah patungan)'};
const kostumNama=k=>KOSTUM[k]||KOSTUM_EXTRA[k]||'';
const packOn=()=>!!(S.pack||S.trial);
function curTheme(){if(S.theme==='pastel')S.theme='sakura';return packOn()?(S.theme||'std'):'std'}
function applyTheme(){document.body.dataset.tema=curTheme();document.body.classList.toggle('pack',packOn());
 P.oyen=packOn()&&S.kostum&&S.kostum!=='none'&&kostumNama(S.kostum)?['Oyen ('+kostumNama(S.kostum).toLowerCase()+')','#d4a017','O']:(S.refN||0)>=10?['Oyen Bos','#8a97a1','O']:['Oyen si kucing','#ea580c','O'];
 const o=$('#oyen');if(o){o.classList.toggle('hide',!packOn());o.dataset.k=S.kostum||'none'}try{oyApply()}catch(e){}petals()}
function temaDlg(){const pk=S.pack;if(S.barista)KOSTUM.barista=KOSTUM_EXTRA.barista;if((S.refN||0)>=10)KOSTUM.bos=KOSTUM_EXTRA.bos;modal(`<h3>Paket Pentraktir</h3><p style="margin:0 0 8px;color:var(--mute);font-size:14px">${pk?'Pilih tema dan kostum Oyen favoritmu.':'Semua tema, Oyen pendamping, dan kartu Rapor premium ada di Paket Pentraktir. Coba gratis untuk 1 level!'}</p>
 <div class="themes">${Object.entries(THEMES).map(([k,n])=>`<button class="th th-${k}${curTheme()===k?' on':''}" data-a="pakai" data-t="${k}"><i></i>${n}<small>${THDESC[k]}${k!=='std'&&!pk?' · coba 1 level':''}</small></button>`).join('')}</div>
 <h3 style="margin-top:14px;font-size:17px">Kostum Oyen pendamping</h3><div class="row"><button class="ghost" data-a="oyDiam">Oyen bicara: ${S.oyenDiam?'mati':'nyala'}</button><button class="ghost" data-a="oySem">Oyen: ${S.oyenSembunyi?'sembunyi':'tampil'}</button><button class="ghost" data-a="oyPos">Kembalikan posisi Oyen</button></div>
 <div class="row kos">${Object.entries(KOSTUM).map(([k,n])=>`<button class="${(S.kostum||'none')===k?'bg':'ghost'}" data-a="kostum" data-k="${k}">${n}</button>`).join('')}</div>
 <div class="row">${pk?'':'<button class="bg" data-a="sup">☕ Traktir kopi, pasang selamanya</button>'}<button class="ghost" data-a="close">Tutup</button></div>`)}
function pakaiTema(k){if(k==='std'||S.pack){S.theme=k;S.trial=false}else{S.theme=k;S.trial=true;toast('Paket aktif untuk 1 level: tema '+THEMES[k]+' + Oyen pendamping. Selamat mencoba!')}save();applyTheme();temaDlg();if(!$('#sTitle').classList.contains('hide'))renderTitle()}
function pakaiKostum(k){S.kostum=k;if(!S.pack&&!S.trial){S.trial=true;if(!S.theme||S.theme==='std')S.theme='sakura';toast('Paket aktif untuk 1 level. Selamat mencoba!')}save();applyTheme();temaDlg()}
function selesaiCoba(paksa){if(!S.trial||(S.trialBab&&!paksa))return false;S.trialBab=0;const n=THEMES[S.theme]||'Paket';S.trial=false;S.theme='std';save();setTimeout(applyTheme,1600);
 setTimeout(()=>modal(`<h3>✨ Suka paketnya?</h3><p>Masa coba tema <b>${esc(n)}</b> dan Oyen pendamping sudah selesai. Pasang <b>permanen</b> dengan traktir kopi developer ☕, plus kartu Rapor premium.</p>${PENCOUNT>=3?`<small class="bukti">☕ ${PENCOUNT} pemain sudah jadi pentraktir</small>`:''}<p class="kecil">Traktiran berapa pun tetap dapat paket lengkap, otomatis.</p><div class="row"><button class="bg" data-a="sup">☕ Pasang Permanen</button><button class="ghost" data-a="close">Nanti saja</button></div>`),2600);return true}
// --- Oyen pendamping ---
let oyT=0,idleT=0;
function oyen(st,ms){const o=$('#oyen');if(!o||o.classList.contains('hide'))return;if(st&&OYL[st]&&ms!==0)oyenSay(oyAcak(st));else if(st==='sleep')oyenSay(oyAcak('sleep'),5000);clearTimeout(oyT);o.className='oy '+(st||'');if(st&&ms)oyT=setTimeout(()=>{o.className='oy'+(L&&L.night?' scared':'')},ms);idle()}
const OYL={win:['Meong! Rapi sekali. Pak Darto pasti pura-pura tidak terkesan.','Prrr... kamu hebat. Boleh minta ikan?','Mantap! Aku catat di Kamus Kucing: karyawan teladan.','Selesai! Sekarang waktunya tidur siang. Aku, maksudnya.'],
 sad:['Meong... cek lagi tanda kurungnya.','Tidak apa-apa. Aku juga sering salah lompat ke meja.','Hmm, baca lagi tugasnya pelan-pelan.','Coba lihat sel yang berkedip kuning.'],
 sleep:['Zzz... ketuk aku kalau butuh semangat.','Zzz... mimpi ikan asin...'],
 scared:['Meong!! Lampunya kedip lagi...','Aku di sini. Tapi aku sembunyi di belakangmu ya.'],
 pet:['Prrrr...','Meong~ terima kasih elusannya.','Prrr... semangat kerjanya!']};
let oybT=0;function oyenSay(t,ms,paksa){if((S.oyenDiam&&!paksa)||S.oyenSembunyi||document.activeElement===fIn||!packOn()||!$('#oyen')||$('#oyen').classList.contains('hide')||!document.body.classList.contains('inplay'))return;let b=$('#oybub');if(!b){b=document.createElement('div');b.id='oybub';b.className='oybub';b.setAttribute('aria-live','polite');b.title='Ketuk untuk menutup';b.onclick=()=>{b.style.display='none'};document.body.append(b)}b.textContent=t;b.classList.toggle('panjang',!!paksa);oyBubPos(b);b.style.display='';b.style.animation='none';void b.offsetWidth;b.style.animation='';clearTimeout(oybT);oybT=setTimeout(()=>{b.style.display='none'},Math.max(3500,Math.min(Math.max(ms||0,1500+t.length*60),12000)))}
const oyAcak=k=>OYL[k][Math.floor(Math.random()*OYL[k].length)];
function idle(){clearTimeout(idleT);idleT=setTimeout(()=>{if(!$('#sPlay').classList.contains('hide'))oyen('sleep')},25000)}
document.addEventListener('pointerdown',()=>{const o=$('#oyen');if(o&&o.classList.contains('sleep'))oyen('',0);idle()});
$('#oyen').onclick=()=>{if(oyDrag.moved)return;oyen('happy',1200);snd('coin');elusOyen(true)};
// --- Oyen bisa digeser & disembunyikan ---
const oyDrag={on:false,moved:false};
function oyApply(){const o=$('#oyen');if(!o)return;let tab=$('#oyTab');
 if(!tab){tab=document.createElement('button');tab.id='oyTab';tab.type='button';tab.setAttribute('aria-label','Panggil Oyen kembali');tab.title='Panggil Oyen';tab.textContent='🐱';tab.onclick=()=>{S.oyenSembunyi=false;save();oyApply();oyen('happy',1200);oyenSay('Meong! Aku kembali.',2500)};document.body.append(tab)}
 const p=S.oyenPos;if(p){o.style.top=Math.round(Math.min(Math.max(p.y,.08),.88)*innerHeight)+'px';o.style.bottom='auto';if(p.s==='L'){o.style.left='6px';o.style.right='auto'}else{o.style.right='6px';o.style.left='auto'}}else{o.style.top=o.style.bottom=o.style.left=o.style.right=''}
 const sem=!!S.oyenSembunyi&&!o.classList.contains('hide');o.style.display=S.oyenSembunyi?'none':'';
 tab.classList.toggle('on',sem&&document.body.classList.contains('inplay'));tab.classList.toggle('kiri',!!(p&&p.s==='L'));
 const r=o.getBoundingClientRect();tab.style.top=(p?Math.round(Math.min(Math.max(p.y,.08),.88)*innerHeight):Math.max(60,innerHeight-160))+'px';
 const b=$('#oybub');if(b&&S.oyenSembunyi)b.style.display='none'}
function oyBubPos(b){const o=$('#oyen');if(!o||!S.oyenPos){b.style.left=b.style.right=b.style.top=b.style.bottom='';return}const r=o.getBoundingClientRect();b.style.top=Math.max(8,r.top+8)+'px';b.style.bottom='auto';if(S.oyenPos.s==='L'){b.style.left=(r.right+6)+'px';b.style.right='auto';b.style.borderRadius='12px 12px 12px 2px'}else{b.style.right=(innerWidth-r.left+6)+'px';b.style.left='auto';b.style.borderRadius=''}}
(()=>{const o=$('#oyen');let sx=0,sy=0,ox=0,oy=0,lp=0,x=null,pid=null;
 const tgt=()=>{let t=$('#oyX');if(!t){t=document.createElement('div');t.id='oyX';t.innerHTML='<span>✕</span><small>Sembunyikan</small>';document.body.append(t)}return t};
 const kena=(cx,cy)=>{const r=tgt().getBoundingClientRect();return Math.hypot(cx-(r.left+r.width/2),cy-(r.top+r.height/2))<70};
 const mulai=()=>{oyDrag.on=true;oyDrag.moved=true;o.classList.add('seret');tgt().classList.add('on');const b=$('#oybub');if(b)b.style.display='none';if(navigator.vibrate)try{navigator.vibrate(15)}catch(e){}};
 o.addEventListener('pointerdown',e=>{if(e.button>0)return;pid=e.pointerId;sx=e.clientX;sy=e.clientY;const r=o.getBoundingClientRect();ox=sx-r.left;oy=sy-r.top;oyDrag.moved=false;oyDrag.on=false;clearTimeout(lp);lp=setTimeout(()=>{if(pid!==null&&!oyDrag.on)mulai()},280);try{o.setPointerCapture(pid)}catch(_){}});
 o.addEventListener('pointermove',e=>{if(pid!==e.pointerId)return;if(!oyDrag.on){if(Math.hypot(e.clientX-sx,e.clientY-sy)>8){clearTimeout(lp);mulai()}else return}
  e.preventDefault();o.style.left=(e.clientX-ox)+'px';o.style.top=(e.clientY-oy)+'px';o.style.right=o.style.bottom='auto';tgt().classList.toggle('kena',kena(e.clientX,e.clientY))});
 const akhir=e=>{if(pid!==e.pointerId)return;pid=null;clearTimeout(lp);if(!oyDrag.on){return}oyDrag.on=false;o.classList.remove('seret');const t=tgt(),hide=kena(e.clientX,e.clientY);t.classList.remove('on','kena');
  const r=o.getBoundingClientRect(),side=(r.left+r.width/2)<innerWidth/2?'L':'R';if(!hide)S.oyenPos={s:side,y:Math.min(Math.max(r.top/innerHeight,.08),.88)};
  if(hide){S.oyenSembunyi=true;save();oyApply();toast('Oyen sembunyi. Ketuk 🐱 di tepi layar untuk memanggilnya.')}else{save();oyApply();oyen('happy',900)}
  setTimeout(()=>{oyDrag.moved=false},60)};
 o.addEventListener('pointerup',akhir);o.addEventListener('pointercancel',akhir);
 addEventListener('resize',()=>oyApply())})();
function oyHintSekali(){if(S.oyHint||!packOn()||S.oyenSembunyi)return;let n=0;const coba=()=>{if(S.oyHint||++n>80||!document.body.classList.contains('inplay'))return;const o=$('#oyen'),r=o&&o.getBoundingClientRect();if(!r||!r.width||story){setTimeout(coba,1500);return}S.oyHint=1;save();oyenSay('Tahan & geser aku kalau menghalangi. Seret ke ✕ kalau mau aku sembunyi.',9000,true)};setTimeout(coba,1800)}
// --- kelopak sakura ---
function petals(){const p=$('#petals');if(!p)return;p.innerHTML=curTheme()==='sakura'?Array.from({length:12},(_,i)=>`<i style="left:${Math.random()*100}%;animation-delay:${-Math.random()*10}s;animation-duration:${8+Math.random()*6}s"></i>`).join(''):''}
// --- jejak bintang (komputer) ---
let trailT=0;document.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||!packOn()||Date.now()-trailT<45)return;trailT=Date.now();const t=document.createElement('i');t.className='trail';t.style.left=e.clientX+'px';t.style.top=e.clientY+'px';document.body.append(t);setTimeout(()=>t.remove(),600)});
// --- kartu rapor ---
function oyenSVG(k){return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80">${$('#oyen svg').innerHTML.replace(/class="c-(\w+)"/g,(m,c)=>c===k?'':'style="display:none"').replace(/class="(ec|es|paws|zz|fur)"/g,'style="display:none"')}</svg>`}
const cv=(n,fb)=>{const d=document.createElement('i');d.style.cssText='position:absolute;visibility:hidden;color:var('+n+')';document.body.append(d);const c=getComputedStyle(d).color;d.remove();return c||fb};
async function drawCard(title,tot,max){const W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');const cs=getComputedStyle(document.body);
 const g=packOn()?cv('--g','#107c41'):'#107c41',bg=packOn()?cv('--card','#fff'):'#ffffff',ink=packOn()?cv('--ink','#14201a'):'#14201a';
 x.fillStyle=g;x.fillRect(0,0,W,H);x.fillStyle=bg;x.fillRect(60,60,W-120,H-120);
 x.strokeStyle=g;x.globalAlpha=.12;x.lineWidth=2;for(let i=60;i<W-60;i+=120){x.beginPath();x.moveTo(i,60);x.lineTo(i,H-60);x.stroke()}for(let j=60;j<H-60;j+=60){x.beginPath();x.moveTo(60,j);x.lineTo(W-60,j);x.stroke()}x.globalAlpha=1;
 if(S.pack){x.strokeStyle='#d4a017';x.lineWidth=14;x.strokeRect(80,80,W-160,H-160)}
 x.fillStyle=g;x.font='800 54px Inter, sans-serif';x.fillText('ADMIN EXCEL',120,190);x.font='700 40px Inter, sans-serif';x.fillText('SIMULATOR',120,240);
 x.fillStyle=ink;x.font='600 34px Inter, sans-serif';x.fillText('Rapor Excel · Bab '+bab+' · '+(S.nama||'Karyawan'),120,340);
 x.fillStyle=g;x.font='800 '+(title.length>12?92:112)+'px Inter, sans-serif';x.fillText(title,120,500);
 x.fillStyle='#d4a017';x.font='800 84px Inter, sans-serif';x.fillText('★ '+tot+'/'+max,120,620);
 if(S.pack){x.fillStyle='#d4a017';x.font='800 34px Inter, sans-serif';x.fillText('KARYAWAN TELADAN · PENTRAKTIR',120,690)}
 if(packOn()){await new Promise(r=>{const im=new Image();im.onload=()=>{x.drawImage(im,560,700,420,420);r()};im.onerror=r;im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(oyenSVG((S.refN||0)>=10&&(S.kostum||'none')==='none'?'bos':(S.kostum||'none')))})}
 const rn=S.refN||0;if(rn>=10){x.strokeStyle='#aeb9c2';x.lineWidth=10;x.strokeRect(S.pack?100:80,S.pack?100:80,W-(S.pack?200:160),H-(S.pack?200:160));x.fillStyle='#8a97a1';x.font='800 30px Inter, sans-serif';x.fillText('DUTA KANTOR',120,S.pack?735:690)}
 if(rn>=3&&!packOn()){await new Promise(r=>{const im=new Image();im.onload=()=>{x.save();x.translate(820,880);x.rotate(-.12);x.fillStyle='#fff';x.beginPath();x.arc(80,80,96,0,7);x.fill();x.strokeStyle='#e2e8f0';x.lineWidth=4;x.stroke();x.drawImage(im,0,0,160,160);x.restore();r()};im.onerror=r;im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(oyenSVG(rn>=10?'bos':'kaca'))})}
 x.fillStyle=ink;x.font='500 34px Inter, sans-serif';['Belajar Excel sambil','memecahkan misteri','kantor berhantu.'].forEach((l,i)=>x.fillText(l,120,790+i*50));
 x.fillStyle=g;x.font='700 36px Inter, sans-serif';x.fillText('Main gratis: '+GAME_URL.replace('https://',''),120,1180);
 x.fillStyle=ink;x.font='500 28px Inter, sans-serif';x.fillText('Dibuat oleh @ahmddzul',120,1230);
 return c.toDataURL('image/png')}
// --- ajakan lihat paket (untuk pemain gratis) ---
function teaseCard(){const d=document.createElement('div');d.className='askc';d.innerHTML=`<b>Sari:</b><p>Eh, lihat meja Rangga deh. Dia pakai tema Sakura, terus ada Oyen kecil pakai dasi nemenin dia kerja. Lucu banget!</p><div class="row"><button class="bg" data-pilihtema>Lihat & coba gratis</button><button class="ghost" data-x>Nanti</button></div>`;d.querySelector('[data-x]').onclick=()=>d.remove();chat.append(d);chat.scrollTop=1e6}

// ---------- dukung developer ----------
function supDlg(){const k=kodeSaya();if(window.AES)AES.catat('tawar');const baru=(CAMEO||[]).slice(0,3);
 modal(`<h3>☕ Traktir Kopi Developer</h3><p style="margin:0">Admin Excel Simulator gratis, tanpa iklan, dan dibuat satu orang: <a href="https://www.threads.com/@ahmddzul" target="_blank" rel="noopener">@ahmddzul</a>. Traktiranmu yang membuat bab berikutnya bisa ditulis.</p>
 ${PENCOUNT>=3?`<p class="bukti" style="margin:8px 0 0">☕ ${PENCOUNT} pemain sudah mentraktir${baru.length?`, terbaru: ${baru.map(esc).join(', ')}`:''}. Terima kasih!</p>`:''}
 ${S.pack?'<div class="row"><button class="bg" data-a="hadiah">🎁 Hadiahkan paket ke 1 teman</button></div>':`<div class="pkg"><b class="pkgt">Paket Pentraktir, langsung aktif:</b><div class="pkgg"><span><i>🎨</i>4 tema meja kerja</span><span><i>🐱</i>Oyen + kostum</span><span><i>🏅</i>Rapor emas</span><span><i>📛</i>Namamu tampil di cerita</span></div><small>Namamu masuk Halaman Pentraktir, kredit, dan tabel karyawan di dalam cerita. Bonus 1 kode hadiah untuk temanmu. Cerita tetap sama untuk semua pemain.</small></div>`}
 <p class="kecil" style="text-align:center">Contoh: seharga segelas kopi. Tapi traktiran berapa pun tetap dapat paket lengkap, otomatis.</p>
 <div class="kode big"><span>Kode Pemain kamu</span><b>${k}</b></div>
 <a class="bg btnlink supgo" href="${SAWERIA}" target="_blank" rel="noopener" data-a="supGo">☕ Salin kode & buka Saweria</a>
 <ol class="steps"><li>Kode tersalin otomatis saat tombol di atas ditekan.</li><li>Di Saweria: isi nominal, lalu <b>tempel kode di kolom PESAN</b>.</li><li>Kembali ke sini. Paket terbuka sendiri dalam 1–2 menit.</li></ol>
 ${!S.pack&&!S.trial?'<div class="row" style="justify-content:center"><button class="ghost" data-pilihtema>Coba gratis dulu (1 level)</button></div>':''}
 <details class="rd"><summary>Sudah bayar, lupa kode, atau punya kode redeem?</summary><div class="row"><button class="ghost" data-a="cek">Cek paket sekarang</button><button class="ghost" data-a="klaim">Lupa tempel kode?</button><button class="ghost" data-a="pen">Halaman Pentraktir</button></div><div class="row"><input id="rdIn" maxlength="24" placeholder="Contoh: TRAKTIR-AB12CD" autocapitalize="characters" style="flex:1;min-width:0;font:inherit;padding:10px;border:1px solid var(--line);border-radius:10px;background:var(--card);color:var(--ink)"><button class="bg" data-a="redeem">Pakai</button></div></details>
 <div class="row"><button class="ghost" data-a="close">Tutup</button></div>`)}
document.addEventListener('click',e=>{const a=e.target.closest('[data-a="supGo"]');if(!a)return;const k=kodeSaya();try{navigator.clipboard.writeText(k)}catch(er){}toast('Kode '+k+' tersalin. Tempel di kolom pesan Saweria ya!');supMulai()});
document.addEventListener('click',e=>{if(e.target.closest('[data-sup]'))supDlg();if(e.target.closest('[data-pen]'))bukaPen();if(e.target.closest("[data-pilihtema]"))temaDlg()});

// ---------- Halaman Pentraktir (tampilan Excel) ----------
const CONTOH=[{nama:'Budi Akuntan',pesan:'Akhirnya paham VLOOKUP... eh belum, baru SUM. Lanjut Bab 2!',created_at:'2026-12-05T10:00:00Z'},{nama:'Rina HRD',pesan:'Pak Darto mirip bos saya. Persis.',created_at:'2026-12-04T09:00:00Z'},{nama:'Seseorang',pesan:null,created_at:'2026-12-03T20:00:00Z'},{nama:'Dimas',pesan:'Oyen harus dapat ikan asin lagi!!',created_at:'2026-12-02T15:00:00Z'}];
let penData=[],penSel=0;
async function bukaPen(){close();show('sPen');$('#penNote').textContent='Memuat daftar pentraktir…';$('#penGrid').innerHTML='';
 try{penData=await sb('aes_traktir?select=nama,pesan,created_at&order=created_at.desc&limit=200');$('#penNote').textContent=penData.length?'':'Belum ada pentraktir. Jadilah yang pertama!'}
 catch(e){penData=CONTOH;$('#penNote').textContent='Contoh tampilan. Data asli muncul saat game dibuka dari internet.'}
 penSel=0;renderPen()}
function tgl(s){const d=new Date(s);return isNaN(d)?'':d.toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'})}
function renderPen(){const n=penData.length;
 let h='<table class="grid pen"><thead><tr><th class="rh"></th><th>A</th><th>B</th><th>C</th><th>D</th></tr></thead><tbody><tr><th class="rh">1</th><td class="hd">No</td><td class="hd">Nama</td><td class="hd">Pesan</td><td class="hd">Tanggal</td></tr>';
 penData.forEach((p,i)=>{h+=`<tr data-i="${i}"><th class="rh">${i+2}</th><td>${i+1}</td><td class="${penSel===i?'sel':''}"><b>${esc(p.nama)}</b></td><td>${esc(p.pesan||'(tanpa pesan)')}</td><td>${tgl(p.created_at)}</td></tr>`});
 h+=`<tr><th class="rh">${n+2}</th><td></td><td class="hd">Jumlah</td><td class="ok">${n} orang baik</td><td></td></tr></tbody></table>`;
 $('#penGrid').innerHTML=h;
 const p=penData[penSel];$('#penBox').textContent=p?'B'+(penSel+2):'B1';
 $('#penFx').textContent=p?(p.pesan?`="${p.pesan}" — ${p.nama}`:`=TERIMAKASIH("${p.nama}")`):'=TERIMAKASIH(SEMUA)'}
$('#penGrid').onclick=e=>{const tr=e.target.closest('tr[data-i]');if(!tr)return;penSel=+tr.dataset.i;snd('tap');renderPen()};
$('#penBack').onclick=()=>show('sTitle');
function cobaRapor(){const el=$('#rCoba');if(!el)return;el.innerHTML='';if(S.pack)return;
 const bukti=PENCOUNT>=3?`<small class="bukti">☕ ${PENCOUNT} pemain sudah jadi pentraktir</small>`:'';
 if(S.trialBab&&S.trialBab!==bab){S.trial=false;S.trialBab=0;S.theme='std';save();applyTheme();if(window.AES)AES.catat('tawar');
  el.innerHTML=`<div class="cobak"><b>✨ Suka paketnya?</b><p>Masa coba Paket Pentraktir selesai. Pasang <b>permanen</b> dengan traktir kopi developer ☕: tema meja, Oyen pendamping + kostum, dan kartu Rapor emas.</p>${bukti}<div class="btns"><button class="bg" data-sup>☕ Pasang Permanen</button><button class="ghost" data-x>Nanti saja</button></div></div>`;
  el.querySelector('[data-x]').onclick=()=>{el.innerHTML=''};return}
 if(S.trial)return;const v=Object.values(ST(bab).stars||{}).filter(x=>x>0);if(v.length<10)return;const avg=v.reduce((a,b)=>a+b,0)/v.length;if(avg<2.5||bab<(S.ctaTunda||0))return;
 el.innerHTML=`<div class="cobak"><b>✨ Kerjamu rapi!</b><p>Mau coba <b>Paket Pentraktir</b> gratis selama 1 bab? Tema meja, Oyen pendamping + kostum, dan kartu Rapor emas langsung terpasang.</p>${bukti}<div class="btns"><button class="bg" data-coba>Coba Gratis 1 Bab</button><button class="ghost" data-x>Nanti saja</button></div></div>`;
 el.querySelector('[data-coba]').onclick=()=>{S.trial=true;S.trialBab=bab;if(!S.theme||S.theme==='std')S.theme='sakura';S.ctaTunda=bab+2;save();applyTheme();snd('coin');el.innerHTML='<div class="cobak"><b>✨ Siap!</b><p>Paket Pentraktir aktif sampai rapor bab berikutnya. Ganti tema dan kostum Oyen lewat menu Tema.</p></div>'};
 el.querySelector('[data-x]').onclick=()=>{S.ctaTunda=bab+2;save();el.innerHTML=''}}
function rapor(){if(PENUTUP[bab]&&(PENUTUP[bab].musim||bab+1>BAB.length)&&!(S.penutup||{})[bab]){S.penutup={...(S.penutup||{}),[bab]:1};save();if(window.AES)AES.catat('penutup',bab);penutup(bab).then(k=>{rapor();if(k==='sup')setTimeout(supDlg,300);if(k==='lembur')setTimeout(lemburDlg,300);if(k==='ulas')bukaUlasan();if(k==='game')setTimeout(gameLainDlg,300)});return}token++;show('sRap');try{cobaRapor()}catch(e){}$('#rBadge').classList.toggle('hide',!S.pack);$('#sRap .card').classList.toggle('gold',!!S.pack);const tot=totStars();
 const title=rankOf(tot)[0][1];setTimeout(()=>ulasTawar('Bab '+bab+' tamat!'),2500);$('#rSub').textContent='Rapor Excel · Bab '+bab;const nb=bab+1,ada=nb<=BAB.length;const rn=RILIS.find(r=>r.bab===nb);$('#rNext').textContent=ada?'Bab '+nb+' sudah terbuka!':rn&&rn.rilis_at?'Bab '+nb+' "'+rn.judul+'" rilis '+tglRilis(rn.rilis_at)+'.':'Bab '+nb+' segera hadir.';$('#rBab2').textContent='Lanjut ke Bab '+nb+' ›';$('#rBab2').classList.toggle('hide',!ada);
 $('#rTitle').textContent=title;$('#rStars').textContent=tot+'/'+LV.length*3+' ★';
 $('#rRows').innerHTML=LV.map((l,i)=>`<tr><td>${i+1}. ${esc(l.t)}</td><td>${esc(l.skill)}</td><td class="st">${stars(ST().stars[i+1]||0)}</td></tr>`).join('');
 const txt=`Aku dapat gelar "${title}" (${tot}/${LV.length*3} bintang) di Admin Excel Simulator, Bab ${bab}: ${BAB[bab-1].t}. Belajar Excel sambil memecahkan misteri kantor. Berani coba?`;
 $('#rText').textContent=txt;$('#rKredit').textContent='';sb('aes_traktir?select=nama&order=created_at.asc&limit=80').then(d=>{if(d&&d.length)$('#rKredit').textContent='Bab ini didukung oleh para pentraktir: '+[...new Set(d.map(x=>x.nama))].join(', ')+'. Terima kasih!'}).catch(()=>{});drawCard(title,tot,LV.length*3).then(u=>{$('#rCard').src=u;$('#rCardNote').textContent=(S.pack?'Kartu premium Pentraktir. ':'Kartu standar. Kartu premium bertema + Oyen ada di Paket Pentraktir. ')+'Tekan lama gambar untuk menyimpan, lalu bagikan.'});$('#rWa').href='https://wa.me/?text='+encodeURIComponent(txt);
 $('#rCopy').onclick=async()=>{try{await navigator.clipboard.writeText(txt);toast('Teks disalin')}catch(e){toast('Tidak bisa menyalin di sini')}}}
function fmtR(v){if(v&&v.err)return v.err;if(isNum(v))return v.toLocaleString('id-ID',{maximumFractionDigits:2});return v===''?'(kosong)':str(v)}
// ---------- Meja Kerjaku ----------
// Koordinat dalam satuan gambar meja 720x720. poly = permukaan meja (titik dasar barang wajib di dalamnya).
// blk = [x1,y1,x2,y2,dasarY]: benda tetap (monitor, kursi). Barang yang dasarnya di belakang dasarY tidak boleh tumpang tindih dengannya.
const MJ_T=[
 {n:'Meja Magang',h:0,max:4,poly:[[77,333],[417,172],[593,263],[273,433]],blk:[[187,73,413,347,347],[120,287,190,343,343],[557,340,630,673,999],[387,420,630,673,999]]},
 {n:'Kubikel',h:1000,bab:10,max:6,poly:[[57,365],[270,248],[650,347],[572,390],[480,347],[433,347],[400,360],[220,460]],blk:[[262,115,478,280,280],[93,290,187,370,370],[347,340,570,673,999]]},
 {n:'Meja Senior',h:3000,bab:25,max:8,poly:[[3,383],[343,210],[707,387],[580,467],[360,363],[153,470]],blk:[[87,117,300,347,340],[237,337,467,707,999]]},
 {n:'Ruang Manajer',h:6000,bab:40,max:10,poly:[[48,363],[237,265],[617,453],[420,553]],blk:[[133,187,215,385,385]]}];
// id: [nama, harga, ukuran, setengah lebar tapak, tinggi tapak, khusus pentraktir, batas kiri, batas atas, batas kanan gambar]
const MJ_I={mug:['Mug kopi',100,70,.28,.16,0,.2,.02,.8],kaktus:['Kaktus mini',125,80,.3,.16,0,.17,.02,.83],kerupuk:['Toples kerupuk',150,92,.3,.16,0,.18,.01,.82],kalender:['Kalender meja',150,104,.42,.3,0,.05,.01,.95],foto:['Foto bareng tim',200,100,.44,.32,0,.04,.02,.96],map:['Map ordner',200,112,.38,.3,0,.11,.01,.89],baki:['Baki dokumen',225,124,.46,.42,0,.02,.04,.99],headphone:['Headphone',300,100,.45,.3,0,.02,.12,.99],kipas:['Kipas mini',300,112,.36,.2,0,.11,.01,.89],papan:['Papan gabus',300,118,.44,.3,0,.07,.01,.93],keyboard:['Keyboard RGB',400,150,.48,.6,0,.01,.35,.99],lampu:['Lampu meja',400,136,.34,.18,0,.14,.01,.86],oyen:['Patung Oyen',500,104,.3,.18,0,.12,.02,.88],monstera:['Monstera',0,150,.3,.18,1,.09,.01,.91],lampuhias:['Lampu hias',0,130,.47,.5,1,.02,.38,.98],trofi:['Piala Pentraktir',0,100,.28,.16,1,.19,.01,.81]};
// varian warna dari gambar yang sama (filter CSS), tanpa aset baru
const MJ_F={mug_biru:{b:'mug',f:'hue-rotate(190deg)',n:'Mug kopi (biru)',h:150},mug_pink:{b:'mug',f:'hue-rotate(310deg)',n:'Mug kopi (pink)',h:150},
 kipas_toska:{b:'kipas',f:'hue-rotate(110deg)',n:'Kipas mini (toska)',h:400},kipas_pink:{b:'kipas',f:'hue-rotate(240deg)',n:'Kipas mini (pink)',h:400},
 lampu_ungu:{b:'lampu',f:'hue-rotate(160deg)',n:'Lampu meja (ungu)',h:500},lampu_pink:{b:'lampu',f:'hue-rotate(250deg)',n:'Lampu meja (pink)',h:500},
 headphone_ungu:{b:'headphone',f:'hue-rotate(170deg)',n:'Headphone (ungu)',h:400},oyen_emas:{b:'oyen',f:'sepia(.6) saturate(2.2) hue-rotate(5deg) brightness(1.08)',n:'Patung Oyen Emas',h:1500}};
for(const id in MJ_F){const v=MJ_F[id],d=MJ_I[v.b];MJ_I[id]=[v.n,v.h,...d.slice(2)]}
const mjSrc=id=>'assets/meja/'+(MJ_F[id]?MJ_F[id].b:id)+'.webp',mjFil=id=>MJ_F[id]?` style="filter:${MJ_F[id].f}"`:'';
const MJA='assets/meja/';let mjSel=null,mjTab='laci';
const mjBabOk=t=>!t.bab||(t.bab<=BAB.length&&babDone(t.bab));
function mjS(){const m=S.meja||(S.meja={t:1,tp:[1],punya:{},l:{}});m.tp=m.tp||[1];m.punya=m.punya||{};m.l=m.l||{};if(!m.l[m.t])m.l[m.t]={};return m}
function mjInPoly(p,x,y){let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[xi,yi]=p[i],[xj,yj]=p[j];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c}return c}
function mjSkala(t,y){const ys=MJ_T[t-1].poly.map(p=>p[1]),a=Math.min(...ys),b=Math.max(...ys);return .9+.1*Math.max(0,Math.min(1,(y-a)/(b-a)))}
// ukuran nyata, tapak (elips di permukaan meja), dan kotak gambar barang
function mjGeo(t,id,x,y,f){const d=MJ_I[id],s=d[2]*mjSkala(t,y),rx=s*d[3],h=s*d[4];let l=x-s/2+d[6]*s,r=x-s/2+d[8]*s;if(f){const L=2*x-r;r=2*x-l;l=L}return{s,rx,ry:h/2,cy:y-h/2,box:[l,y-s+d[7]*s,r,y]}}
function mjSah(t,id,x,y,f,abaikan){const T=MJ_T[t-1],g=mjGeo(t,id,x,y,f);
 for(let k=0;k<16;k++){const a=k*Math.PI/8,px=x+Math.cos(a)*(g.rx+8),py=g.cy+Math.sin(a)*(g.ry+5);if(!mjInPoly(T.poly,px,py))return false}
 for(const b of T.blk){const[x1,y1,x2,y2,by]=b;if(y-g.ry*2<by+(by>900?0:2)&&g.box[0]<x2&&g.box[2]>x1&&g.box[1]<y2&&g.box[3]>y1)return false}
 const L=mjS().l[t]||{};for(const k in L){if(k===abaikan||k===id)continue;const[ox,oy,of]=L[k],o=mjGeo(t,k,ox,oy,of),dx=(x-ox)/(g.rx+o.rx),dy=(g.cy-o.cy)/(g.ry+o.ry+6);if(dx*dx+dy*dy<1)return false}
 return true}
function mjDekat(t,id,x,y,f){let best=null,bd=1e9;for(let r=0;r<=240;r+=6){for(let dx=-r;dx<=r;dx+=6)for(let dy=-r;dy<=r;dy+=6){if(Math.max(Math.abs(dx),Math.abs(dy))!==r)continue;const px=Math.round(x+dx),py=Math.round(y+dy);if(mjSah(t,id,px,py,f,id)){const d=dx*dx+dy*dy;if(d<bd){bd=d;best=[px,py]}}}if(best)return best}return null}
function mjTempatBaru(t,id){const T=MJ_T[t-1],L=mjS().l[t],xs=T.poly.map(p=>p[0]),ys=T.poly.map(p=>p[1]),pt=[];let best=null,bs=-1e9;
 for(let x=Math.min(...xs);x<=Math.max(...xs);x+=10)for(let y=Math.min(...ys);y<=Math.max(...ys);y+=10)if(mjSah(t,id,x,y,false,id))pt.push([x,y]);if(!pt.length)return null;
 const cx=pt.reduce((a,p)=>a+p[0],0)/pt.length,cy=pt.reduce((a,p)=>a+p[1],0)/pt.length;
 for(const[x,y]of pt){let m=140;for(const k in L){const[ox,oy]=L[k];m=Math.min(m,Math.hypot(x-ox,(y-oy)*1.6))}const sc=m-.35*Math.hypot(x-cx,(y-cy)*1.6);if(sc>bs){bs=sc;best=[x,y]}}return best}
function mjCek(){const m=mjS(),L=m.l[m.t],T=MJ_T[m.t-1];let n=0;for(const k of Object.keys(L)){if(!m.punya[k]||n>=T.max){delete L[k];continue}const[x,y,f]=L[k];delete L[k];if(mjSah(m.t,k,x,y,f,k)){L[k]=[x,y,f];n++}else{const p=mjTempatBaru(m.t,k);if(p){L[k]=[p[0],p[1],f];n++}}}}
function bukaMeja(){close();show('sMeja');const m=mjS();let baru=false;if(!m.sambut){m.sambut=1;m.punya.mug=1;baru=true}mjCek();mjSel=null;mjTab=Object.keys(m.punya).length>1?'laci':'toko';mjRender();mjPanel();if(baru){mjTaruh('mug');mjSel=null;mjRender();setTimeout(()=>toast('Mbak Sari menaruh mug kopi di mejamu: "Selamat datang di Meja Magang! Hias sesukamu ya."'),300)}save();misiEv('meja')}
function mjRender(){const m=mjS(),st=$('#mjStage'),L=m.l[m.t],T=MJ_T[m.t-1];$('#mjCoin').textContent=S.coins;$('#mjFx').textContent=`=MEJA("${T.n}") · ${Object.keys(L).length}/${T.max} barang`;
 st.style.backgroundImage=`url(${MJA}t${m.t}.webp)`;const k=st.clientWidth/720;
 const ids=Object.keys(L).sort((a,b)=>L[a][1]-L[b][1]);st.innerHTML=ids.map((id,z)=>{const[x,y,f]=L[id],g=mjGeo(m.t,id,x,y,f);
  return `<div class="mjSh" style="left:${(x-g.rx*1.05)*k}px;top:${(y-g.ry*.9-4)*k}px;width:${g.rx*2.1*k}px;height:${Math.max(g.ry*1.3,7)*k}px;z-index:${z*2+1}"></div><div class="mjIt${f?' flip':''}${mjSel===id?' sel':''}" data-mj="${id}" role="button" aria-label="${esc(MJ_I[id][0])}" style="left:${(x-g.s/2)*k}px;top:${(y-g.s)*k}px;width:${g.s*k}px;height:${g.s*k}px;z-index:${z*2+2}"><img src="${mjSrc(id)}" alt=""${mjFil(id)}></div>`}).join('');
 const tl=$('#mjTool');if(mjSel&&L[mjSel]){tl.classList.remove('hide');tl.innerHTML=`<b>${esc(MJ_I[mjSel][0])}</b><button class="ghost" data-a="mjPutar">Putar</button><button class="ghost" data-a="mjLaci">Simpan ke laci</button><button class="bg" data-a="mjOke">Selesai</button>`}else{tl.classList.add('hide');mjSel=null}}
function mjPanel(){const m=mjS(),L=m.l[m.t],T=MJ_T[m.t-1],P=$('#mjPanel');document.querySelectorAll('[data-mjtab]').forEach(b=>b.classList.toggle('on',b.dataset.mjtab===mjTab));const img=id=>`<img src="${mjSrc(id)}" alt="" loading="lazy"${mjFil(id)}>`;
 if(mjTab==='laci'){const ids=Object.keys(MJ_I).filter(id=>m.punya[id]);P.innerHTML=ids.length?`<div class="mjGrid">${ids.map(id=>`<div class="mjC">${img(id)}<b>${esc(MJ_I[id][0])}</b>${L[id]?'<small>Di meja</small><button class="ghost" data-a="mjAmbil" data-id="'+id+'">Simpan ke laci</button>':'<small>Di laci</small><button class="bg" data-a="mjTaruh" data-id="'+id+'">Taruh di meja</button>'}</div>`).join('')}</div>`:`<p style="text-align:center;color:var(--mute);font-size:14px;margin:8px 0">Lacimu masih kosong. Beli barang pertamamu di Toko pakai koin dari menyelesaikan level.</p>`;return}
 if(mjTab==='toko'){const ids=Object.keys(MJ_I).filter(id=>!m.punya[id]).sort((a,b)=>MJ_I[a][5]-MJ_I[b][5]);P.innerHTML=ids.length?`<div class="mjGrid">${ids.map(id=>{const d=MJ_I[id];return `<div class="mjC">${img(id)}<b>${esc(d[0])}</b>${d[5]?(S.pack?'<small>Hadiah Pentraktir</small><button class="bg" data-a="mjBeli" data-id="'+id+'">Ambil</button>':'<small>Khusus Pentraktir</small><button class="ghost" data-sup>Lihat</button>'):`<small>${d[1].toLocaleString('id-ID')} koin</small><button class="${S.coins>=d[1]?'bg':'ghost'}" data-a="mjBeli" data-id="${id}" ${S.coins>=d[1]?'':'disabled'}>${S.coins>=d[1]?'Beli':'Koin kurang'}</button>`}</div>`}).join('')}</div>`:`<p style="text-align:center;color:var(--mute);font-size:14px">Semua barang sudah kamu miliki. Keren!</p>`;return}
 P.innerHTML=`<div class="mjGrid">${MJ_T.map((t,i)=>{const n=i+1,own=m.tp.includes(n);return `<div class="mjC t"><img src="${MJA}t${n}.webp" alt="" loading="lazy"><b>${t.n}</b><small>Muat ${t.max} barang</small>${m.t===n?'<button class="ghost" disabled>Dipakai</button>':own?'<button class="bg" data-a="mjPakai" data-n="'+n+'">Pakai</button>':!mjBabOk(t)?`<small>🔒 Terbuka setelah tamat Bab ${t.bab}</small><button class="ghost" disabled>${t.h.toLocaleString('id-ID')} koin</button>`:`<button class="${S.coins>=t.h?'bg':'ghost'}" data-a="mjNaik" data-n="${n}" ${S.coins>=t.h?'':'disabled'}>${t.h.toLocaleString('id-ID')} koin</button>`}</div>`}).join('')}</div>`}
function mjTaruh(id){const m=mjS(),L=m.l[m.t],T=MJ_T[m.t-1];if(Object.keys(L).length>=T.max){toast(`${T.n} hanya muat ${T.max} barang. Simpan barang lain ke laci, atau naikkan meja.`);return false}const p=mjTempatBaru(m.t,id);if(!p){toast('Tidak ada tempat kosong di meja. Geser atau simpan barang lain dulu.');return false}L[id]=[p[0],p[1],false];mjSel=id;save();misiEv('meja');mjRender();mjPanel();return true}
document.addEventListener('click',e=>{const a=e.target.closest('[data-a],[data-mjtab]');if(!a)return;if(a.dataset.mjtab){mjTab=a.dataset.mjtab;mjPanel();return}const k=a.dataset.a,m=S.meja?mjS():null,id=a.dataset.id;
 if(k==='meja'){bukaMeja();return}if(!m)return;
 if(k==='mjPutar'&&mjSel){const L=m.l[m.t],[x,y,f]=L[mjSel];if(mjSah(m.t,mjSel,x,y,!f,mjSel))L[mjSel]=[x,y,!f];else{const p=mjDekat(m.t,mjSel,x,y,!f);if(p)L[mjSel]=[p[0],p[1],!f];else{toast('Terlalu sempit untuk diputar di sini. Geser dulu barangnya.');return}}save();snd('tap');mjRender()}
 if(k==='mjLaci'&&mjSel){delete m.l[m.t][mjSel];mjSel=null;save();mjRender();mjPanel()}
 if(k==='mjOke'){mjSel=null;mjRender()}
 if(k==='mjAmbil'){delete m.l[m.t][id];if(mjSel===id)mjSel=null;save();mjRender();mjPanel()}
 if(k==='mjTaruh')mjTaruh(id);
 if(k==='mjBeli'&&MJ_I[id]&&!m.punya[id]){const d=MJ_I[id];if(d[5]&&!S.pack)return;if(!d[5]&&S.coins<d[1])return;if(!d[5])S.coins-=d[1];m.punya[id]=1;save();coins();snd('coin');if(window.AES)AES.catat('meja_beli');if(!mjTaruh(id)){mjTab='laci';mjPanel()}else toast(d[0]+' sudah di mejamu. Geser untuk memindahkan.');$('#mjCoin').textContent=S.coins}
 if(k==='mjNaik'){const n=+a.dataset.n,t=MJ_T[n-1];if(m.tp.includes(n)||S.coins<t.h||!mjBabOk(t))return;S.coins-=t.h;m.tp.push(n);coins();snd('coin');confetti();k2(n);toast('Selamat, kamu naik ke '+t.n+'!')}
 if(k==='mjPakai')k2(+a.dataset.n);
 if(k==='mjBagi')mjBagi();
 function k2(n){const lama=m.l[m.t]||{};m.t=n;if(!m.l[n]||!Object.keys(m.l[n]).length){m.l[n]={};Object.keys(lama).forEach(i=>{if(Object.keys(m.l[n]).length<MJ_T[n-1].max){const p=mjTempatBaru(n,i);if(p)m.l[n][i]=[p[0],p[1],lama[i][2]]}})}mjCek();mjSel=null;save();misiEv('meja');mjRender();mjPanel()}});
// geser barang: posisi selalu menempel ke titik sah terdekat, jadi barang tidak pernah melayang atau menimpa kursi
(()=>{let dr=null;const st=()=>$('#mjStage');
 document.addEventListener('pointerdown',e=>{const it=e.target.closest('.mjIt');if(!it)return;e.preventDefault();const m=mjS(),id=it.dataset.mj,[x,y]=m.l[m.t][id],k=st().clientWidth/720,r=st().getBoundingClientRect();dr={id,k,r,ox:(e.clientX-r.left)/k-x,oy:(e.clientY-r.top)/k-y,sx:e.clientX,sy:e.clientY,gerak:false,awal:[x,y]};it.setPointerCapture&&it.setPointerCapture(e.pointerId);it.classList.add('drag')});
 document.addEventListener('pointermove',e=>{if(!dr)return;if(!dr.gerak&&Math.hypot(e.clientX-dr.sx,e.clientY-dr.sy)<6)return;dr.gerak=true;const m=mjS(),L=m.l[m.t],f=L[dr.id][2],tx=(e.clientX-dr.r.left)/dr.k-dr.ox,ty=(e.clientY-dr.r.top)/dr.k-dr.oy,p=mjSah(m.t,dr.id,Math.round(tx),Math.round(ty),f,dr.id)?[Math.round(tx),Math.round(ty)]:mjDekat(m.t,dr.id,tx,ty,f);if(p&&(p[0]!==L[dr.id][0]||p[1]!==L[dr.id][1])){L[dr.id]=[p[0],p[1],f];mjSel=dr.id;mjRender();const n=document.querySelector(`.mjIt[data-mj="${dr.id}"]`);if(n)n.classList.add('drag')}});
 const akhir=()=>{if(!dr)return;const d=dr;dr=null;if(!d.gerak){mjSel=mjSel===d.id?null:d.id;snd('tap')}else{save();misiEv('meja')}mjRender()};
 document.addEventListener('pointerup',akhir);document.addEventListener('pointercancel',akhir);
 addEventListener('resize',()=>{if(!$('#sMeja').classList.contains('hide'))mjRender()})})();
const mjImg=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src});
async function mjKartu(){const m=mjS(),L=m.l[m.t],T=MJ_T[m.t-1],c=document.createElement('canvas');c.width=1080;c.height=1350;const x=c.getContext('2d');
 x.fillStyle='#f4ede2';x.fillRect(0,0,1080,1350);x.fillStyle='#1d6f42';x.fillRect(0,0,1080,150);x.fillStyle='#fff';x.font='800 54px system-ui,sans-serif';x.fillText('Meja Kerjaku',60,92);x.font='500 30px system-ui,sans-serif';x.fillText(`${S.nama||'Karyawan'} · ${T.n}`,60,134);
 const o=40,sc=1000/720,bg=await mjImg(`${MJA}t${m.t}.webp`);x.save();x.beginPath();x.roundRect?x.roundRect(o,190,1000,1000,28):x.rect(o,190,1000,1000);x.clip();x.drawImage(bg,o,190,1000,1000);
 for(const id of Object.keys(L).sort((a,b)=>L[a][1]-L[b][1])){const[px,py,f]=L[id],g=mjGeo(m.t,id,px,py,f),im=await mjImg(mjSrc(id));const gr=x.createRadialGradient(0,0,0,0,0,1);gr.addColorStop(0,'rgba(45,28,10,.42)');gr.addColorStop(.6,'rgba(45,28,10,.18)');gr.addColorStop(1,'rgba(45,28,10,0)');x.save();x.translate(o+px*sc,190+(py-g.ry*.25-4)*sc);x.scale(g.rx*1.05*sc,Math.max(g.ry*.65,3.5)*sc);x.fillStyle=gr;x.beginPath();x.arc(0,0,1,0,7);x.fill();x.restore();
  x.save();x.translate(o+px*sc,190+(py-g.s)*sc);if(f)x.scale(-1,1);if(MJ_F[id])x.filter=MJ_F[id].f;x.drawImage(im,-g.s/2*sc,0,g.s*sc,g.s*sc);x.restore()}
 x.restore();x.fillStyle='#3b2f22';x.font='600 30px system-ui,sans-serif';x.fillText('Admin Excel Simulator · Main gratis:',60,1250);x.fillStyle='#1d6f42';x.font='700 32px system-ui,sans-serif';x.fillText(GAME_URL.replace('https://',''),60,1296);return c}
async function mjBagi(){misiEv('bagikan');const c=await mjKartu(),txt=`Ini meja kerjaku di Admin Excel Simulator. Kantornya berhantu, kerjaannya Excel beneran. Mejamu sekeren ini?`;if(window.AES)AES.catat('bagikan');
 try{const blob=await new Promise(r=>c.toBlob(r,'image/png'));const f=new File([blob],'meja-kerjaku.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],text:txt+' '+GAME_URL});return}}catch(e){}
 modal(`<h3>Bagikan meja</h3><img src="${c.toDataURL('image/png')}" alt="Kartu Meja Kerjaku" style="width:100%;border-radius:12px"><p style="font-size:13px;color:var(--mute)">Tekan lama gambar untuk menyimpan.</p><div class="row"><a class="bg btnlink" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(txt+' '+GAME_URL)}">WhatsApp</a><button class="ghost" data-a="close">Tutup</button></div>`)}
$('#mjBack').onclick=()=>{mjSel=null;show('sTitle')};
function mejaUI(){const e=$('#hMeja');if(!e)return;const m=S.meja;e.textContent=m&&Object.keys(m.punya||{}).length?`${MJ_T[(m.t||1)-1].n} · ${Object.keys((m.l||{})[m.t]||{}).length} barang`:'Hias mejamu pakai koin, lalu pamerkan'}


// ---------- penutup bab: cliffhanger + ajakan dukungan, muncul di akhir bab terakhir yang sudah rilis ----------
const PENUTUP={
 3:{judul:'Bab 4 · Rapat Berdua',baris:[['sys','Kamis, pukul 06.58. Lantai direksi masih gelap.'],['r','{nama}, kamu sudah bangun? Ada kartu yang masuk lantai direksi barusan. Kartu yang seharusnya sudah hilang sejak Juni.'],['darto','Pak Gunawan baru menelepon saya. Rapat direksi dibatalkan. Saya diminta datang sendirian jam 8. Tanpa notulen. Tanpa laporan.'],['sys','Di meja Bayu, layar yang kabelnya dicabut menyala sekali, menampilkan satu sel:'],['sel','A1: JANGAN DATANG SENDIRIAN.']]},
 4:{judul:'Bab 5 · Yang Menyuruh',baris:[['sys','Kamis, pukul 23.13. Kamu baru sampai rumah.'],['r','{nama}, maaf malam-malam. Pak Wiryo baru saja masuk gedung. Sendirian, pakai kartunya sendiri.'],['r','Dia tidak ke gudang. Dia naik ke lantai 3, lalu duduk di meja Bayu. Sudah sepuluh menit dia diam di sana.'],['sys','Di layar CCTV, lampu di atas meja Bayu berkedip. Pak Wiryo menoleh ke kamera, seperti tahu sedang ditonton.'],['sel','B2: Hadir hari ini: Ya']]},
 5:{musim:true,judul:'Musim 2',baris:[['sys','Jumat, pukul 21.40. Kantor sudah sepi.'],['r','{nama}, aku cek ulang aturan penerusan surel "komisaris@". Dibuat bulan Mei, dari akun Pak Gunawan.'],['r','Masalahnya, bulan Mei Pak Gunawan sedang umrah dua minggu. Log masuknya dari komputer di lantai 3.'],['sari','Lantai 3... itu lantai kita.'],['darto','Sebelum masuk mobil polisi, Pak Gunawan bilang satu kalimat: "Saya bukan yang menyuruh."'],['sys','Printer di meja Bayu menyala sendiri. Satu lembar keluar, isinya satu sel:'],['sel','A1: MASIH ADA SATU.']]},
 6:{judul:'Bab 7 · Selasa Lagi',baris:[['sys','Selasa, pukul 05.40. Kamu belum berangkat.'],['ratna','{nama}, saya menelepon kenalan di maskapai. Ada nama Pak Gunawan di manifes penerbangan malam 24 Agustus.'],['ratna','Kalau benar, malam itu beliau di udara. Lalu siapa yang menulis "Urus anak itu"?'],['sys','Sari mengirim foto kalender pantry ke grup. Tanggal hari ini dilingkari merah.'],['sel','A1: Selasa.']]},
 7:{judul:'Bab 8 · Nama di Balik Nama',baris:[['sys','Selasa, pukul 23.20.'],['r','{nama}, jangan panik. Akunku baru saja dipakai dari komputer di mejamu. Yang dihapus: log pintu bulan Agustus.'],['r','Untung aku mencadangkan semuanya setiap jam.'],['darto','Besok pagi pasti ada yang menuduhmu. Datang lebih pagi. Bawa data, bukan perasaan.'],['sel','PC-L3-01: masuk 23.13']]},
 8:{judul:'Bab 9 · Peta Akses',baris:[['sys','Kamis, pukul 05.50. Stasiun Gambir masih gelap.'],['sari','Aku bawa bekal. Rangga bawa laptop. Kamu bawa apa?'],['r','Kursi kita sudah kupindah ke gerbong 5. Jangan tanya kenapa.'],['sys','Di papan keberangkatan, angka gerbong 3 berkedip sekali, lalu normal lagi.'],['sel','C9: Jangan naik gerbong 3.']]},
 9:{judul:'Bab 10 · Satu yang Tersisa',baris:[['sys','Kamis, pukul 21.55. Kalian berlari ke lantai 3.'],['darto','Dia sudah pergi. Lima menit sebelum kalian datang.'],['r','Ada file baru di komputermu: Rekap_Komisi_Admin.xlsx.'],['sari','Komisi? Untukmu? Dari siapa?'],['sel','A1: Untuk admin yang terlalu rapi.']]},
 10:{musim:true,musimNo:2,judul:'Musim 3',baris:[['sys','Senin, 11 Januari 2027. Pukul 08.00.'],['ratna','Akta Lintas Data sudah keluar dari notaris. Pemegang sahamnya dua orang.'],['ratna','Enam puluh persen, Larasati Wibisono.'],['darto','Empat puluh persennya?'],['ratna','...Arjuna Wiratama.'],['sari','Arjuna Wiratama. Itu nama pemilik perusahaan kita, kan? Yang katanya belum ketemu jodoh?'],['sys','Lift berdenting di lantai 3. Seorang pria berjas biru tua keluar dan tersenyum ke semua orang.'],['sel','A1: SELAMAT PAGI. SAYA PEMILIKNYA.']]},
 11:{judul:'Bab 12 · Calon Menantu',baris:[['sys','Selasa, pukul 07.25. Lobi gedung.'],['sys','Satpam berdiri tegak lebih tegak dari biasanya. Dua ajudan membukakan pintu untuk seorang perempuan bersanggul tinggi.'],['sari','{nama}, ada Komisaris Utama naik ke lantai 3. Ibunya Pak Arjuna. Dia bawa laptop dan... daftar nama?'],['r','Filenya bernama Calon_Menantu.xlsx. Aku tidak sengaja lihat dari pantulan kacamatanya.'],['sel','B2: Calon menantu: ?']]},
 12:{judul:'Bab 13 · Notaris yang Sama',baris:[['sys','Rabu, pukul 06.50. Hujan sejak subuh.'],['bagas','Notaris pembuat akta 2018 tidak mengangkat telepon. Kantornya bilang beliau sakit gigi.'],['r','Aku sudah minta salinan buku daftar akta tahun 2018. Kalau ada yang diselipkan, nomornya akan bercerita.'],['kirana','Om Hendro baik sekali kemarin. Kenapa aku merasa tidak enak?'],['sel','B9: bawa payung.']]},
 13:{judul:'Bab 14 · NIK yang Salah Satu Angka',baris:[['sys','Kamis, pukul 07.30. Ruang Komisaris, lantai 8. Bau bolu pandan.'],['hendro','Masuk, Nak. Duduk. Om cuma mau ngobrol soal masa depanmu.'],['sari','(lewat chat) Kalau dia menawarimu bolu, makan. Kalau dia menawarimu jabatan, jangan jawab dulu.'],['r','(lewat chat) Data kependudukan bisa kita cek siang ini. Iptu Bagas sudah dapat surat resminya.'],['sel','C3: satu angka saja.']]},
 14:{judul:'Bab 15 · Kunjungan Rutan',baris:[['sys','Jumat, pukul 09.40. Gerbang rumah tahanan.'],['bagas','Saya duduk di ruangan yang sama. Kalau dia mencoba apa pun, kunjungan selesai.'],['kirana','Aku tunggu di mobil. Bawa kopi dua. Satu untukmu, satu untuk... keberanian.'],['sys','Di balik kaca, Bu Laras duduk tegak. Di tangannya selembar kertas berisi angka-angka.'],['sel','A7: tujuh.']]},
 15:{musim:true,musimNo:3,judul:'Musim 4',baris:[['sys','Senin, 18 Januari 2027. Pukul 08.00.'],['ratna','Konsultan IPO kita datang hari ini. PT Harmoni Kapital. Perwakilannya akan berkantor di lantai 3 selama persiapan.'],['darto','Harmoni. Nama yang sama dengan rekening setoran Bu Laras.'],['sys','Lift berdenting. Seorang perempuan berblazer putih keluar, tersenyum ke semua orang, lalu berhenti tepat di depan mejamu.'],['sys','"Selamat pagi. Saya Clara Salim. Kamu pasti admin yang sangat rapi itu."'],['sel','B2: Clara S. = 0%']]}};
function penutup(n){const D=PENUTUP[n];return new Promise(async selesai=>{show('');OP.classList.remove('hide');opSkip=false;
 opScene(false,'<div class="pn" id="pnL"></div><p class="pnh">Ketuk layar untuk mempercepat</p>');const box=$('#pnL');await opWait(500);
 for(const[who,t0]of D.baris){const t=tx(t0);const d=document.createElement('div');
  if(who==='sys'){d.className='pnsys';box.append(d);await typeIn(d,t,28)}else if(who==='sel'){d.className='pnsel';box.append(d);await opWait(700);await typeIn(d,t,90);snd('scare')}else{d.className='pnm';d.innerHTML=`<b style="color:${P[who][1]}">${esc(P[who][0])}</b><span></span>`;box.append(d);await typeIn(d.querySelector('span'),t,22)}
  box.scrollTop=1e6;await opWait(Math.min(3200,700+t.length*28))}
 await opTap('Lanjut');
 const rn=RILIS.find(r=>r.bab===n+1),jadwal=rn&&rn.rilis_at&&new Date(rn.rilis_at).getTime()>Date.now()?rn.rilis_at:null,mNo=D.musimNo||1;
 const ajak=D.musim?`Musim ${mNo+1} ${n+1<=BAB.length?'sudah dimulai':jadwal?'sudah di depan mata':'akan ditulis kalau kalian masih mau'}. Game ini dibuat oleh satu orang, gratis, dan tanpa iklan. Kalau mau menemani prosesnya, traktir kopi developer ☕. Kalau tidak, tulis ulasan atau ajak teman main. Itu sudah sangat membantu.`:`Game ini dibuat oleh satu orang, gratis, dan tanpa iklan. Kalau Bab 1–${n} bikin kamu ketawa, merinding, atau akhirnya paham VLOOKUP, boleh traktir kopi developer-nya ☕. Kalau tidak, cukup ceritakan ke teman. Pentraktir dapat Paket Pentraktir dan namanya masuk kredit Bab ${n+1}.`;
 opScene(true,`<div class="pncard"><small>${D.musim?'MUSIM '+mNo+' SELESAI':'BERSAMBUNG'}</small><h2>${esc(D.judul)}</h2><p class="pnrl">${n+1<=BAB.length?'Bab '+(n+1)+' sudah bisa dimainkan.':jadwal?(D.musim?'Bab '+(n+1)+' rilis ':'Rilis ')+tglRilis(jadwal)+' · <b class="cd" data-cd="'+jadwal+'">'+cdTeks(jadwal)+'</b>':D.musim?'Sedang dirancang.':'Sedang ditulis.'}</p><p>${ajak}</p>
  <div class="pnbt"><button class="next" data-p="sup">☕ Traktir Kopi</button>${D.musim?'<button class="ghost" data-p="ulas">Tulis ulasan</button>':''}<button class="ghost" data-p="lembur">Lembur sambil menunggu</button><button class="ghost" data-p="game">🎮 Main game lain dari developer</button><button class="ghost" data-p="rapor">Lihat Rapor</button></div></div>`);
 OP.querySelector('.skip').remove();
 OP.querySelector('.pnbt').onclick=e=>{const b=e.target.closest('[data-p]');if(!b)return;snd('tap');OP.classList.add('hide');selesai(b.dataset.p)}})}

document.addEventListener('click',e=>{const k=e.target.closest('[data-klik]');if(k){const t=document.querySelector(k.dataset.klik);if(t)t.click();return}
 if(e.target.closest('[data-a="ajakWa"],[data-a="ajakShare"],[data-a="ajakSalin"]')&&window.AES)AES.catat('ajak');
 const a=e.target.closest('[data-a="koleksi"]');if(!a)return;snd('tap');
 modal(`<h3>🗂️ Koleksi</h3><div class="hlist" style="margin-top:6px">
 <button data-a="meja" class="hfile"><span class="hi" style="--c:#f3e8dc">🪴</span><span class="ht"><b>Meja Kerjaku</b><small>${esc($('#hMeja').textContent)}</small></span><span class="chev">›</span></button>
 <button data-a="catatan" class="hfile"><span class="hi" style="--c:#f6efd9">📓</span><span class="ht"><b>Catatan Bayu</b><small>${catBaca()}/${CATATAN.length} halaman</small></span><span class="chev">›</span></button>
 <button data-a="lencana" class="hfile"><span class="hi" style="--c:#fbf3d0">🏅</span><span class="ht"><b>Lencana &amp; Papan Peringkat</b><small>${esc($('#hLenc').textContent)}</small></span><span class="chev">›</span></button>
 <button data-pen class="hfile"><span class="hi" style="--c:#fde4e8">☕</span><span class="ht"><b>Para Pentraktir</b><small>Daftar orang baik</small></span><span class="chev">›</span></button></div><div class="row"><button class="ghost" data-a="close">Tutup</button></div>`)});

// ---------- Game Lain: promosi game lain buatan developer (gaya galeri template Excel) ----------
const GAME_LAIN=[
 {id:'second-account',n:'Second Account Simulator',g:'Misteri · Medsos',baru:true,url:'https://second-account-simulator.pages.dev/',hook:'Postingan yang tidak pernah kamu tulis tiba-tiba viral. Siapa yang memegang akunmu?',isi:'Telusuri siapa di baliknya lewat utas, DM, dan grup keluarga.'},
 {id:'last-seen',n:'Last Seen',g:'Detektif · HP',url:'https://lastseen-game.pages.dev/',hook:'HP adikmu ditemukan di peron stasiun. Adikmu tidak.',isi:'Bongkar isi HP-nya, dari chat sampai lokasi terakhir. Satu musim lengkap dengan tiga ending.'},
 {id:'warkop',n:'Warkop Simulator',g:'Simulasi · Misteri',url:'https://warkopsimulator.pages.dev/',hook:'Jaga warkop sampai subuh. Jam 03.33 selalu datang pelanggan yang sama. Yakin dia manusia?',isi:'Racik kopi sesuai mood pelanggan, dengarkan curhat mereka, dan ungkap misteri malam yang terus berulang.'},
 {id:'jangan-typo',n:'JANGAN TYPO!',g:'Mengetik · Chat',url:'https://jangantypo.pages.dev/',hook:'Satu huruf salah, hidupmu berantakan.',isi:'Balas chat dengan ketikan yang sama persis. Ceritanya seru dan menegangkan, jadi jarimu harus tetap tenang.'},
 {id:'marbot-mekkah',n:'Marbot Mekkah Simulator',g:'Santai · Sejarah',url:'https://marbot-mekkah.pages.dev/',hook:'Tahun 1950, kakekmu menimba zamzam dengan ember. Hari ini giliranmu jadi marbot Masjidil Haram.',isi:'Dengarkan kisah kakek, layani jamaah dari seluruh dunia, dan bangun masjidnya sampai seperti hari ini.'},
 {id:'gundu-kapur',n:'Gundu & Kapur',g:'Puzzle · Fisika',url:'https://gundudankapur.pages.dev/',hook:'Garis kapur yang kamu gambar jadi benda sungguhan. Bisakah Gundu si kelereng pulang ke Ucup?',isi:'Gambar garis pakai jari untuk jadi jembatan, tanjakan, atau dinding. Satu garis yang tepat bisa menyelesaikan level.'}];
const glUrl=g=>g.url+'?ref=adminexcel';
const GL_NO={'second-account':1,'last-seen':2,'warkop':3,'jangan-typo':4,'marbot-mekkah':5,'gundu-kapur':6};const glNo=g=>GL_NO[g.id]||99;
function gameLainDlg(){if(window.AES)AES.catat('gl_buka',0,0);modal(`<h3>🎮 Game Lain</h3><p class="glsub">Dibuat developer yang sama. Semua gratis (FREEkitiw), langsung main di browser HP.</p>
 <div class="glg">${GAME_LAIN.map((g,i)=>`<button class="glc" data-a="glBuka" data-i="${i}">${g.baru?'<span class="glbaru">BARU</span>':''}<img src="assets/game-lain/${g.id}.jpg" alt="" width="640" height="336" loading="lazy" decoding="async"><span class="glt"><b>${esc(g.n)}</b><small>${esc(g.hook)}</small></span></button>`).join('')}</div>
 <div class="row"><button class="ghost" data-a="close">Tutup</button></div>`)}
function gameLainDetail(i){const g=GAME_LAIN[i];if(!g)return;if(window.AES)AES.catat('gl_lihat',0,glNo(g));modal(`<div class="gld"><img src="assets/game-lain/${g.id}.jpg" alt="${esc(g.n)}" width="640" height="336"><span class="glg2">${esc(g.g)}${g.baru?' · Baru':''}</span><h3>${esc(g.n)}</h3><p><b>${esc(g.hook)}</b></p><p style="margin-top:6px;color:var(--mute)">${esc(g.isi)}</p></div>
 <div class="row"><a class="bg btnlink" href="${glUrl(g)}" target="_blank" rel="noopener" data-glmain="${glNo(g)}">▶ Main sekarang</a><button class="ghost" data-a="gameLain">Kembali</button></div>`)}
document.addEventListener('click',e=>{const m=e.target.closest('[data-glmain]');if(m&&window.AES){AES.catat('gl_main',0,+m.dataset.glmain);AES.flush&&AES.flush()}});
document.addEventListener('click',e=>{const a=e.target.closest('[data-a="gameLain"],[data-a="glBuka"]');if(!a)return;snd('tap');if(a.dataset.a==='gameLain')gameLainDlg();else gameLainDetail(+a.dataset.i)});

// ---------- Keyboard seperti Excel (PC dan tablet dengan keyboard) ----------
var kbPt=null,kbF2=false,kbClip=null;
function kbIdx(id){return[L.cols.indexOf(id[0]),+id.slice(1)]}
function kbId(ci,r){return L.cols[Math.max(0,Math.min(L.cols.length-1,ci))]+Math.max(1,Math.min(L.rows,r))}
function kbIsi(id){const v=cells[id];return v!=null&&v!==''}
function kbGeser(id,dc,dr,jauh){let[ci,r]=kbIdx(id);if(!jauh)return kbId(ci+dc,r+dr);
 const ok=(c,rr)=>c>=0&&c<L.cols.length&&rr>=1&&rr<=L.rows,isi=(c,rr)=>kbIsi(L.cols[c]+rr);
 if(!ok(ci+dc,r+dr))return id;
 if(isi(ci,r)&&isi(ci+dc,r+dr)){while(ok(ci+dc,r+dr)&&isi(ci+dc,r+dr)){ci+=dc;r+=dr}}
 else{ci+=dc;r+=dr;while(ok(ci+dc,r+dr)&&!isi(ci,r)){ci+=dc;r+=dr}}
 return kbId(ci,r)}
function kbBolehTunjuk(){if(kbPt)return true;const b=fIn.value.slice(0,caret);return /[=+\-*/(,:<>&^;]$/.test(b)}
function kbSet(at,len,anchor,cur){const[a1,b1]=kbIdx(anchor),[a2,b2]=kbIdx(cur),txt=anchor===cur?cur:kbId(Math.min(a1,a2),Math.min(b1,b2))+':'+kbId(Math.max(a1,a2),Math.max(b1,b2)),v=fIn.value;
 fIn.value=v.slice(0,at)+txt+v.slice(at+len);caret=at+txt.length;kbPt={at,len:txt.length,anchor,cur};editing=true;render();
 try{fIn.focus({preventScroll:true});fIn.setSelectionRange(caret,caret)}catch(e){}}
function kbTunjuk(dc,dr,shift,jauh){if(!kbPt){const n=kbGeser(sel,dc,dr,jauh);kbSet(caret,0,n,n);return}const n=kbGeser(kbPt.cur,dc,dr,jauh);kbSet(kbPt.at,kbPt.len,shift?kbPt.anchor:n,n)}
function kbIsiRentang(){if(!L.drag)return false;const c=L.drag.src[0],r=+sel.slice(1),r0=+L.drag.src.slice(1);return sel[0]===c&&r>r0&&r<=L.drag.to}
function kbTempel(){if(!kbClip)return;const keRentang=!L.edit.includes(sel)&&kbIsiRentang();if(!L.edit.includes(sel)&&!keRentang)return;const[c0,r0]=kbIdx(kbClip.id),[c1,r1]=kbIdx(sel),dc=c1-c0,dr=r1-r0;let raw=kbClip.raw;
 if(typeof raw==='string'&&raw[0]==='=')raw=raw.split('"').map((p,i)=>i%2?p:p.replace(/(\$?)([A-Za-z])(\$?)(\d+)/g,(m,a,c,b,r)=>{const ci=L.cols.indexOf(c.toUpperCase());const nc=a||ci<0?c.toUpperCase():(L.cols[ci+dc]||String.fromCharCode(c.toUpperCase().charCodeAt(0)+dc));return a+nc+b+(b?r:(+r+dr))})).join('"');
 if(keRentang){pushUndo();cells[sel]=String(raw);touched.add(sel);snd('tap');render();const c=L.drag.src[0],r0=+L.drag.src.slice(1);let ok=true;for(let r=r0+1;r<=L.drag.to;r++)if(!kbIsi(c+r))ok=false;if(ok){lastFill=L.drag.to;check()}return}
 fIn.value=String(raw);caret=fIn.value.length;editing=true;commit()}
document.addEventListener('keydown',e=>{
 if($('#sPlay').classList.contains('hide')||!$('#ov').classList.contains('hide')||story||!L||!sel)return;
 const ae=document.activeElement;if(ae&&ae!==fIn&&/INPUT|TEXTAREA|SELECT/.test(ae.tagName))return;
 if(e.altKey||e.metaKey)return;
 const k=e.key,ctrl=e.ctrlKey,ed=L.edit.includes(sel)&&!won,rumus=editing&&ed&&fIn.value[0]==='=';
 const stop=()=>{e.preventDefault();e.stopPropagation()};
 if(k==='F1'||(ctrl&&k==='/')){stop();pintasanDlg();return}
 const arah={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[k];
 if(arah){
  if(rumus&&!kbF2&&kbBolehTunjuk()){stop();kbTunjuk(arah[0],arah[1],e.shiftKey,ctrl);return}
  if(editing&&kbF2)return;
  stop();const t=kbGeser(sel,arah[0],arah[1],ctrl);
  if(editing&&ed){kbPt=null;kbF2=false;commit(t);return}
  if(t!==sel){select(t);fIn.blur()}return}
 if(k==='Enter'||k==='Tab'){stop();const mundur=e.shiftKey,t=k==='Enter'?kbGeser(sel,0,mundur?-1:1):kbGeser(sel,mundur?-1:1,0);kbPt=null;kbF2=false;
  if(editing&&ed){const s0=sel;commit();setTimeout(()=>{if(!won&&sel===s0&&L.edit.includes(t)&&kbIsi(s0))select(t)},20);return}select(t);fIn.blur();return}
 if(k.length===1&&!ctrl&&ae!==fIn&&ed){stop();kbF2=false;fIn.readOnly=false;if(rumus){insertTxt(k);kbPt=null}else{fIn.value=k;caret=1;editing=true;kbPt=null;render()}try{fIn.focus({preventScroll:true});fIn.setSelectionRange(caret,caret)}catch(_){}return}
 if(k==='F2'){if(!ed)return;stop();kbF2=true;kbPt=null;editing=true;fIn.focus();caret=fIn.value.length;fIn.setSelectionRange(caret,caret);render();return}
 if(k==='Escape'){if(!editing)return;stop();kbPt=null;kbF2=false;fIn.value=cells[sel]==null?'':String(cells[sel]);editing=false;fIn.blur();render();return}
 if(ctrl&&k==='Home'){stop();select(L.cols[0]+'1');fIn.blur();return}
 if(ctrl&&(k==='y'||k==='Y')){if(editing&&ae===fIn)return;stop();redoAct();return}
 if(ctrl&&(k==='z'||k==='Z')){if(editing&&ae===fIn)return;stop();undoAct();return}
 if(ctrl&&(k==='c'||k==='C')){if(editing&&ae===fIn)return;stop();const raw=cells[sel];if(raw==null||raw===''){toast('Sel ini kosong.');return}kbClip={id:sel,raw};toast(`${sel} disalin. Pilih sel kuning lalu Ctrl+V.`);return}
 if(ctrl&&(k==='v'||k==='V')){if(editing&&ae===fIn)return;stop();if(!kbClip){toast('Belum ada yang disalin. Pilih sel lalu Ctrl+C.');return}if(!ed&&!kbIsiRentang()){toast('Tempel hanya bisa di sel kuning atau sel yang harus diisi dengan tarik.');return}kbTempel();return}
 if(ctrl&&(k==='d'||k==='D')){stop();if(!L.drag||won){toast('Ctrl+D dipakai di level tarik rumus.');return}const c=L.drag.src[0];if(sel[0]!==c){toast('Pilih sel di kolom '+c+' dulu.');return}if(!kbIsi(L.drag.src)){toast('Isi dulu sel '+L.drag.src+'.');return}doFill(L.drag.to,false);return}
},true);
function pintasanDlg(){const R=[['Panah','Pindah sel'],['Panah (saat menulis rumus)','Menunjuk sel untuk rumus'],['Shift + panah (saat menulis rumus)','Memblok rentang, contoh B2:B5'],['Enter / Shift+Enter','Simpan lalu turun / naik'],['Tab / Shift+Tab','Simpan lalu ke kanan / kiri'],['F2','Edit isi sel tanpa menghapusnya'],['Esc','Batal'],['Delete','Hapus isi sel'],['Ctrl + panah','Lompat ke ujung data'],['Ctrl + Home','Ke sel paling kiri atas'],['Ctrl+C lalu Ctrl+V','Salin rumus, rujukan ikut bergeser'],['Ctrl+D','Isi ke bawah (sama seperti tarik)'],['F4','Kunci sel dengan tanda $'],['Ctrl+Z / Ctrl+Y','Batal / ulangi'],['F1','Buka daftar ini']];
 modal(`<h3>⌨️ Pintasan keyboard</h3><p style="margin:0 0 8px;font-size:14px;color:var(--mute)">Sama seperti Excel di komputer.</p><div class="tw" style="max-height:56vh;overflow:auto"><table class="kbt">${R.map(r=>`<tr><td><kbd>${r[0].split(' / ').map(esc).join('</kbd> / <kbd>')}</kbd></td><td>${esc(r[1])}</td></tr>`).join('')}</table></div><div class="row"><button class="ghost" data-a="close">Tutup</button></div>`)}
window.__ev=(d,f)=>evalWith(d,f);window.__mjCek=()=>{const m=mjS(),L=m.l[m.t];return Object.keys(L).filter(k=>!mjSah(m.t,k,L[k][0],L[k][1],L[k][2],k))};window.__L=()=>L;window.__rapor=()=>rapor();
function evalWith(data,f){const bak=cells;cells={...data};let r;try{r=f.trim().startsWith('=')?evalF(f.trim().slice(1),0,true):f;if(r&&r.range)r=rowsOf(r).map(w=>w.map(v=>isNum(v)?v.toLocaleString('id-ID'):v).join(' | ')).join(' ; ')}catch(e){r={err:typeof e==='string'?e:'#ERROR!'}}cells=bak;return r}
function miniGrid(d){const ks=Object.keys(d),cs=[...new Set(ks.map(k=>k[0]))].sort(),rn=Math.max(...ks.map(k=>+k.slice(1)));
 let h='<table class="mini"><tr><th></th>'+cs.map(c=>`<th>${c}</th>`).join('')+'</tr>';
 for(let r=1;r<=rn;r++)h+=`<tr><th>${r}</th>`+cs.map(c=>`<td>${d[c+r]==null?'':esc(isNum(d[c+r])?d[c+r].toLocaleString('id-ID',{useGrouping:false}):d[c+r])}</td>`).join('')+'</tr>';return h+'</table>'}
function kCard(k,open,diKamus){return`<details class="kd" ${open?'open':''}><summary>${esc(k.n)}${(S.kuasai||{})[k.id]?' <span class="kok">✓ Dikuasai</span>':''}<em>${k.bab}</em></summary><div class="kb">${kSintaks(k)}<p style="margin:4px 0">${esc(k.what)}</p><ol>${k.how.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>
 ${k.data?`${miniGrid(k.data)}<div style="font-size:13px;color:var(--mute)">Coba ubah rumusnya:</div><div class="fx2"><input class="try" data-k="${k.id}" value="${esc(k.f)}" aria-label="Rumus contoh ${esc(k.n)}"><span class="res" id="res-${k.id}">= ${esc(fmtR(evalWith(k.data,k.f)))}</span></div>`:''}${diKamus?kLatihanBtn(k):''}</div></details>`}
document.addEventListener('input',e=>{const t=e.target;if(!t.classList||!t.classList.contains('try'))return;const k=KAMUS.find(x=>x.id===t.dataset.k);document.querySelectorAll('#res-'+k.id).forEach(r=>r.textContent='= '+fmtR(evalWith(k.data,t.value)))});
function renderKamusList(){$('#kList').innerHTML=KAMUS.map((k,i)=>kCard(k,i===0,true)).join('')}
$('#bKamus').onclick=()=>{misiEv('kamus');renderKamusList();show('sKamus')};$('#kBack').onclick=()=>show('sTitle');
$('#pKam').onclick=()=>modal(`<h3>Kamus untuk level ini</h3>${KAMUS.filter(k=>L.kamus.includes(k.id)).map(k=>kCard(k,true)).join('')}<div class="row"><button class="ghost" data-a="close">Tutup</button></div>`);
$('#tip').onclick=()=>{S.tipChat=true;save();$('#tip').classList.add('hide');$('#pChat').classList.remove('pulse')};
$('#pChat').onclick=()=>chatVis($('.body').classList.contains('nochat'));
$('#pIntip').onclick=()=>{const sp=$('#sPlay'),on=!sp.classList.contains('intip');sp.classList.toggle('intip',on);const b=$('#pIntip');b.textContent=on?'Kembali ke cerita':'Lihat tabel';b.setAttribute('aria-pressed',String(on));if(!on)chat.scrollTop=1e6};
try{applyTheme()}catch(e){console.error(e)}if(S.kode&&!S.pack)cekPaket(true);
// ---------- mode gelap / terang ----------
function modeNow(){return S.mode||'light'}
function modeUI(){const m=modeNow();document.documentElement.dataset.theme=m;document.querySelectorAll('.modeb').forEach(b=>b.textContent=m==='dark'?'Mode terang':'Mode gelap')}
document.addEventListener('click',e=>{if(e.target.closest('.modeb')){S.mode=modeNow()==='dark'?'light':'dark';save();modeUI();snd('tap')}});
modeUI();

// ---------- layar pembuka (animasi ala spreadsheet) ----------
let spSkip=false;
const spWait=ms=>spSkip?Promise.resolve():wait(ms);
async function splash(){window.__aesBoot=1;const sp=$('#sSplash'),body=$('#spBody'),fx=$('#spFx'),bar=$('#spBar'),msg=$('#spMsg');
 const done=()=>{spSkip=true};sp.addEventListener('click',done);
 body.innerHTML=[1,2,3].map(r=>`<tr><th>${r}</th>${'ABCDEF'.split('').map((c,i)=>`<td id="sp-${c}${r}" style="animation-delay:${(r-1)*.12+i*.05}s"></td>`).join('')}</tr>`).join('');
 const msgs=['Membuka AdminExcel.xlsx…','Menghitung gaji UMR…','Membangunkan Oyen…','Mencari cinta sejati… #N/A','Siap lembur!'];
 const step=(i)=>{bar.style.width=(i+1)/msgs.length*100+'%';msg.textContent=msgs[i]};
 step(0);await spWait(700);
 const cell=id=>$('#sp-'+id);
 const type=async(word,row)=>{for(let i=0;i<word.length;i++){const c='ABCDEF'[i];document.querySelectorAll('.sp-grid td.cur').forEach(x=>x.classList.remove('cur'));const el=cell(c+row);el.classList.add('cur');$('#spNb').textContent=c+row;fx.textContent=word[i];await spWait(100);el.textContent=word[i];await spWait(90)}};
 await type('ADMIN',1);step(1);await type('EXCEL',2);
 step(2);const f='=SERU+SEDIH+HOROR';fx.textContent='';$('#spNb').textContent='A3';
 for(let k=1;k<=f.length;k++){fx.textContent=f.slice(0,k);await spWait(45)}
 step(3);
 for(let i=0;i<5;i++){cell('ABCDEF'[i]+'1').classList.add('fill');cell('ABCDEF'[i]+'2').classList.add('fill');await spWait(60)}
 document.querySelectorAll('.sp-grid td.cur').forEach(x=>x.classList.remove('cur'));
 const tag=['SIMULATOR','','Belajar','Excel','+','Misteri'];tag.forEach((t,i)=>{const el=cell('ABCDEF'[i]+'3');el.classList.add('small');el.textContent=t});
 cell('A3').style.cssText='font-weight:800;color:#107c41';
 step(4);await spWait(spSkip?0:1100);
 sp.classList.add('out');setTimeout(()=>sp.remove(),500)}

const hariIni=()=>new Date().toLocaleDateString('sv');
function oyenHome(){const el=$('#hOyen');if(!el)return;const pk=packOn(),k=pk?(S.kostum||'none'):((S.refN||0)>=10?'bos':S.barista?'barista':'dasi'),sudah=S.elusTgl===hariIni();
 el.innerHTML=oyenSVG(k).replace('<svg ','<svg aria-hidden="true" ')+`<span class="bt"><b>Elus Oyen</b><small>${sudah?'Sudah dielus, besok lagi':'+1 koin hari ini'}</small></span>`;const b=$('#bOyen');if(b)b.classList.toggle('siap',!sudah)}
function elusOyen(diam){if(S.elusTgl===hariIni()){if(!diam)toast(oyAcak('pet')+' (koin elusan sudah diambil hari ini)');return}S.elusTgl=hariIni();S.elusN=(S.elusN||0)+1;misiEv('elus');S.coins=(S.coins||0)+1;cekLencana();save();coins();snd('coin');toast(oyAcak('pet')+' +1 koin');oyenHome()}
$('#bOyen').onclick=()=>{elusOyen(false);if(!packOn())setTimeout(()=>{if(!$('#ov')||$('#ov').classList.contains('hide'))teaseHome()},900)};
function teaseHome(){modal(`<h3>Oyen ingin ikut kerja</h3><div style="display:flex;justify-content:center">${oyenSVG('dasi').replace('<svg ','<svg width="120" height="120" ')}</div><p>Dengan Paket Pentraktir, Oyen duduk di pojok lembar kerjamu, bereaksi saat kamu benar atau salah, ikut takut di level malam, dan kadang menunjuk sel yang mencurigakan.</p><div class="row"><button class="bg" data-pilihtema>Coba gratis 1 level</button><button class="ghost" data-sup>☕ Traktir Kopi</button><button class="ghost" data-a="close">Nanti</button></div>`)}
function namaDlg(lanjut,hanyaSapa){const jkBtn=j=>`<button type="button" class="ghost jkb${S.jk===j?' on':''}" data-jk="${j}">${j==='mas'?'Mas':'Mbak'}</button>`;
 modal(`<h3>Kartu karyawan</h3><p style="margin:0 0 8px">${hanyaSapa?'HRD sedang memperbarui kartu karyawan. Satu kolom belum terisi.':'HRD baru ingat: kartu karyawanmu belum ada namanya. Namamu juga dipakai di Rapor.'}</p><div class="namebox"><table><tr><th></th><th>A</th><th>B</th></tr>${hanyaSapa?'':'<tr><th>1</th><td><b>Nama karyawan</b></td><td style="background:#fff6c7"><input id="nmIn" maxlength="16" placeholder="Namamu" aria-label="Nama karyawan"></td></tr>'}<tr><th>${hanyaSapa?1:2}</th><td><b>Sapaan</b></td><td style="background:#fff6c7"><div class="jkrow">${jkBtn('mas')}${jkBtn('mbak')}</div></td></tr>${!hanyaSapa&&(S.jalur||tesTerbuka())?`<tr><th>3</th><td><b>Jalur belajar</b></td><td>${S.jalur==='tes'?'Lulus Tes HRD':S.jalur?'Training dari awal':'Belum ikut tes'} <button type="button" class="ghost jkb" data-a="jalurUbah">${S.jalur?'Ubah':'Ikut Tes HRD'}</button></td></tr>`:''}</table></div><p class="jknote">💘 Namanya juga PT Mencari Cinta Sejati: sapaan ini <b>menentukan jalur romansamu di cerita</b>, yaitu siapa yang nanti bisa jadi gebetanmu. Pilih sesuai dirimu, ya. Bisa diubah lagi lewat menu Akun.</p><div class="row"><button class="bg" id="nmOk" disabled>Simpan</button></div>`,true);
 let jk=S.jk||'';const ok=$('#nmOk'),cek=()=>{ok.disabled=!jk};cek();
 document.querySelectorAll('[data-jk]').forEach(b=>b.onclick=()=>{jk=b.dataset.jk;document.querySelectorAll('[data-jk]').forEach(x=>x.classList.toggle('on',x===b));snd('tap');cek()});
 const f=()=>{if(!jk)return;const n=$('#nmIn');if(n)S.nama=(n.value||'').trim().slice(0,16)||S.nama||'Kamu';S.namaOk=true;S.jk=jk;save();close();lanjut&&lanjut()};
 setTimeout(()=>{const n=$('#nmIn');if(n){if(S.nama&&S.nama!=='Kamu')n.value=S.nama;n.focus();n.onkeydown=e=>{if(e.key==='Enter')f()}}},100);ok.onclick=f}
// ---------- jalur belajar: Training dari awal atau Tes HRD ----------
const TES_HRD=[
 {q:'Di sheet: A1 = 10, B1 = 4. Berapa hasil <code>=A1-B1*2</code>?',o:['12','2','6','28'],a:1,ok:'Betul. Perkalian dihitung dulu, baru pengurangan.',no:'Excel mengerjakan perkalian dulu: 4×2 = 8, lalu 10−8 = 2.',d:['Hitungan dasar. Saya suka.','Hmm. Kalkulator di HP Anda mungkin perlu istirahat.']},
 {q:'C2 berisi <code>=A2+B2</code>. Kotak kecil C2 ditarik ke bawah sampai C3. Rumus di C3 menjadi…',o:['=A2+B2','=A3+B3','=A3+B2','=$A$2+$B$2'],a:1,ok:'Betul. Alamat sel ikut bergeser satu baris.',no:'Saat ditarik ke bawah, alamat sel ikut bergeser: A2 jadi A3, B2 jadi B3.',d:['Tarik sekali, beres semua. Efisien.','Kalau begitu, nanti Anda mengetik ulang 300 baris satu per satu.']},
 {q:'Rumus untuk menghitung <b>rata-rata</b> nilai di B2 sampai B6 adalah…',o:['=SUM(B2:B6)','=COUNT(B2:B6)','=AVERAGE(B2:B6)','=MEAN(B2:B6)'],a:2,ok:'Betul. AVERAGE untuk rata-rata.',no:'Rata-rata pakai AVERAGE. MEAN bukan rumus Excel.',d:['Rata-rata nilai saya juga di atas rata-rata, omong-omong.','Hmm. Itu menjumlah, bukan merata-rata.']},
 {q:'B2 berisi 70. Apa hasil <code>=IF(B2&gt;=70,"Lulus","Ulang")</code>?',o:['Lulus','Ulang','TRUE','70'],a:0,ok:'Betul. 70 memenuhi syarat "lebih dari atau sama dengan 70".',no:'Tanda &gt;= artinya "lebih dari atau sama dengan". 70 memenuhi syarat, jadi hasilnya "Lulus".',d:['Lulus. Seperti Anda, semoga.','Tanda sama dengan itu penting. Seperti janji gajian.']},
 {q:'Kolom B berisi kategori, kolom C berisi nilai (baris 2–9). Untuk menjumlahkan nilai kategori "Elektronik" saja, rumusnya…',o:['=COUNTIF(B2:B9,"Elektronik")','=SUMIF(B2:B9,"Elektronik",C2:C9)','=SUM(C2:C9,"Elektronik")','=SUMIF(C2:C9,"Elektronik",B2:B9)'],a:1,ok:'Betul. SUMIF: rentang syarat, syaratnya, lalu rentang yang dijumlah.',no:'SUMIF(rentang syarat, syarat, rentang yang dijumlah). COUNTIF hanya menghitung banyaknya baris.',d:['Ini level kepala bagian. Jangan bilang Pak Wiryo.','Hampir. Urutannya yang tertukar.']}];
const LULUS_HRD=4;
function jalurDlg(lanjut,dariAkun){modal(`<h3>Sebelum mulai kerja, pilih jalurmu</h3><p style="margin:0 0 10px">Bu HRD: "Setiap admin baru boleh memilih. Tidak ada jawaban yang salah."</p>
 <button type="button" class="jalur-opt" data-j="training"><b>📘 Training dari awal</b><span>Belajar Excel pelan-pelan dari dasar. Disarankan untuk pemula, dan cocok juga kalau mau mengulang supaya makin lancar.</span></button>
 <button type="button" class="jalur-opt" data-j="tes"><b>📝 Ikut Tes HRD (±3 menit, ${TES_HRD.length} soal)</b><span>Untuk yang sudah biasa pakai Excel. Kalau lulus, level dasar Bab 1–3 boleh dilewati. Cerita tetap berjalan, jadi tidak ada yang ketinggalan. Belum lulus? Tidak apa-apa, kamu ikut Training seperti biasa.</span></button>
 <p class="jknote">Pilihan ini bisa diubah kapan saja lewat Akun › Ubah nama &amp; sapaan.</p>${dariAkun?'<div class="row"><button class="ghost" data-a="close">Batal</button></div>':''}`,!dariAkun);
 document.querySelectorAll('.jalur-opt').forEach(b=>b.onclick=()=>{snd('tap');if(window.AES)AES.catat(b.dataset.j==='tes'?'tes_hrd':'training',0,0);if(b.dataset.j==='training'){S.jalur='training';save();close();toast('Siap! Training dimulai dari dasar.');lanjut&&lanjut();return}close();setTimeout(()=>tesHRD(lanjut),60)})}
function tesHRD(lanjut){let i=0,benar=0;
 const soal=()=>{const T=TES_HRD[i];modal(`<div class="mis-k">Tes HRD · Soal ${i+1} dari ${TES_HRD.length}</div><h3 style="font-size:17px;line-height:1.4">${T.q}</h3><div class="tes-o">${T.o.map((o,k)=>`<button type="button" class="ghost" data-k="${k}"><code>${esc(o)}</code></button>`).join('')}</div>`,true);
  document.querySelectorAll('.tes-o [data-k]').forEach(b=>b.onclick=()=>{const k=+b.dataset.k,ok=k===T.a;if(ok)benar++;snd(ok?'ok':'bad');
   document.querySelectorAll('.tes-o [data-k]').forEach(x=>{x.disabled=true;const kk=+x.dataset.k;if(kk===T.a)x.classList.add('tes-ok');else if(kk===k)x.classList.add('tes-no')});
   const f=document.createElement('div');f.className='tes-f';f.innerHTML=`<p><b>${ok?'✓ ':'✗ '}</b>${esc(ok?T.ok:T.no)}</p><p class="tes-d"><b>Pak Darto:</b> ${esc(T.d[ok?0:1])}</p><div class="row"><button class="bg" id="tesNext">${i+1<TES_HRD.length?'Soal berikutnya':'Lihat hasil'}</button></div>`;
   $('#dlg').append(f);f.scrollIntoView({block:'nearest'});$('#tesNext').onclick=()=>{i++;if(i<TES_HRD.length)soal();else hasil()}})};
 const hasil=()=>{const lulus=benar>=LULUS_HRD;S.tesHRD={skor:benar,dari:TES_HRD.length,tgl:new Date().toISOString().slice(0,10)};S.jalur=lulus?'tes':'training';save();if(window.AES)AES.catat(lulus?'tes_lulus':'tes_ulang',0,benar);
  modal(lulus?`<h3>Lulus Tes HRD 🎉</h3><p>Skor <b>${benar}/${TES_HRD.length}</b>. Bu HRD: "Pak Darto, admin baru ini sudah paham dasar Excel."</p><p>Di Bab 1–3, level dasar sekarang punya tombol <b>⏭️ Lewati</b> di kartu misi. Ceritanya tetap diputar, jawabannya diisi otomatis, dan levelnya bisa dimainkan lagi kapan saja. Boss tetap wajib dikalahkan.</p><p class="jknote">Pak Darto: "Lulus tes bukan berarti boleh telat."</p><div class="row"><button class="bg" data-a="close" id="tesOk">Mulai kerja</button></div>`
  :`<h3>Hasil Tes HRD</h3><p>Skor <b>${benar}/${TES_HRD.length}</b>. Butuh ${LULUS_HRD} untuk melewati level dasar.</p><p>Bu HRD: "Tidak apa-apa. Training dari awal justru bikin dasarnya kuat. Semua soal tadi akan kamu pelajari di Bab 1–3."</p><p class="jknote">Kamu bisa ikut tes lagi kapan saja lewat Akun › Ubah nama &amp; sapaan.</p><div class="row"><button class="bg" data-a="close" id="tesOk">Mulai Training</button></div>`,true);
  $('#tesOk').onclick=()=>{close();lanjut&&lanjut()}};
 soal()}
const FITUR_LEWAT=['sort','sort2','filter','cf','pivot','chart','dup','dd','cg','tk','nilai','nama','freeze'];
// pemain lama tanpa jalur: tawarkan Tes HRD hanya kalau masih ada level belum selesai di Bab 1–3
function tesTerbuka(){return[1,2,3].some(b=>BAB[b-1]&&!babDone(b))}
function bisaLewati(){return S.jalur==='tes'&&bab<=3&&!(bab===1&&li===0)&&L&&!L.boss&&!L.phases&&!L.lembur&&!L.tut&&L.ans&&Object.keys(L.ans).length&&!FITUR_LEWAT.some(k=>L[k])&&!(ST().stars[li+1])&&li===ST().unlocked-1}
async function lewatiLv(){if(!bisaLewati()||won)return;close();snd('tap');const tk=token;won=true;stopT();
 for(const id in L.ans)cells[id]=L.ans[id][0];render();fIn.readOnly=true;
 S.lewat=S.lewat||{};S.lewat[bab+'-'+(li+1)]=1;ST().unlocked=Math.max(ST().unlocked,li+2);S.coins+=1;save();coins();
 if(window.AES)AES.catat('lewati',bab,li+1);
 $('#tText').textContent='Dilewati (lulus Tes HRD) · jawaban diisi otomatis · +1 koin';
 storyMode(true);add(['sys','⏭️ Level ini dilewati karena kamu lulus Tes HRD. Jawabannya sudah diisi di sheet supaya ceritanya tetap nyambung.']);
 await say(L.win,tk);if(tk!==token)return;
 const lbl=li===LV.length-1?'Lihat rapor':'Lanjut ke level berikutnya';const b=$('#bHint');b.textContent=lbl;b.dataset.next='1';
 const nb=document.createElement('button');nb.className='next-chat';nb.textContent=lbl+' ›';nb.onclick=()=>b.click();chat.append(nb);chat.scrollTop=1e6}
// ---------- Kamus: susunan rumus + latihan 3 soal ----------
function kSintaks(k){const fs=[...new Set(String(k.f||'').toUpperCase().match(/[A-Z][A-Z0-9.]*(?=\()/g)||[])].filter(f=>SINTAKS[f]);if(!fs.length)return'';
 return fs.map(f=>{const x=SINTAKS[f];return`<div class="ksin"><code>${f}(${x.a.map(esc).join(', ')})</code>${x.d&&x.d.length?`<ul>${x.a.map((a,i)=>a!=='...'&&x.d[i]?`<li><b>${esc(a.replace(/[\[\]]/g,''))}</b> ${esc(x.d[i])}</li>`:'').join('')}</ul>`:''}</div>`}).join('')}
let LT=null,TPLK=null;
function tplKamus(){if(TPLK)return TPLK;TPLK={};TPL.forEach(t=>{try{const x=t.g(0);(x.kamus||[]).forEach(id=>(TPLK[id]=TPLK[id]||[]).push({t,n:(x.kamus||[]).length}))}catch(e){}});return TPLK}
function levelKamus(id){for(const B of BAB)for(let i=0;i<B.lv.length;i++)if((B.lv[i].kamus||[]).includes(id))return{b:B.n,i};return null}
function kamusDipelajari(id){for(const B of BAB){const st=ST(B.n);for(let i=0;i<B.lv.length;i++)if((B.lv[i].kamus||[]).includes(id)&&((st.stars||{})[i+1]||(S.lewat||{})[B.n+'-'+(i+1)]))return true}return false}
function kLatihanBtn(k){const ada=(tplKamus()[k.id]||[]).some(x=>{try{return x.t.ok()}catch(e){return false}});const bisa=kamusDipelajari(k.id),lk=levelKamus(k.id);
 if(!bisa)return`<div class="klat"><span class="mute">🔒 Latihan terbuka setelah kamu mempelajarinya di cerita${lk?` (Bab ${lk.b} Level ${lk.i+1})`:''}.</span></div>`;
 if(ada)return`<div class="klat"><button class="bg" data-lat="${k.id}">🏋️ Latihan 3 soal</button><span class="mute">Mudah, sedang, sulit. Datanya selalu baru.${(S.kuasai||{})[k.id]?'':' Lulus ketiganya: +5 koin.'}</span></div>`;
 return lk?`<div class="klat"><button class="ghost" data-latlv="${lk.b}-${lk.i}">▶ Latihan lewat level cerita (Bab ${lk.b} Level ${lk.i+1})</button></div>`:''}
const TKLAT=['Mudah','Sedang','Sulit'];
function latihanMulai(id){const ok=(tplKamus()[id]||[]).filter(x=>{try{return x.t.ok()}catch(e){return false}}).sort((a,b)=>a.n-b.n);if(!ok.length){toast('Latihan untuk rumus ini belum tersedia.');return}
 const pil=[ok[0],ok[Math.min(1,ok.length-1)],ok[ok.length-1]];LT={id,i:0,pil,k:KAMUS.find(x=>x.id===id)};if(window.AES)AES.catat('latihan',0,0);latihanSoal()}
function latihanSoal(){const T=LT.pil[LT.i],n=[0,6,14][LT.i],x=T.t.g(n),[w]=acak(PEMINTA),polos=h=>String(h||'').replace(/<[^>]+>/g,'');
 const intro=[['sys',`Latihan ${LT.k?LT.k.n.split(':')[0]:''} · soal ${LT.i+1} dari 3 (${TKLAT[LT.i]})`],[w,x.ask]];
 if(LT.i===0&&x.hints&&x.hints.length)intro.push(['sari','Contoh susunannya: '+polos(x.hints[x.hints.length-1])]);
 if(LT.i===2)intro.push(['sari','Soal sulit: tanpa contoh dan tanpa Bantuan, dan kesabaran Pak Darto tinggal 2. Teliti rentangnya.']);
 LV=[Object.assign(x,{lembur:true,latihan:true,goal:x.ask,task:x.ask,par:999,intro,win:[],hints:(x.hints||[]).concat(x.hints||[],x.hints||[])})];start(0);if(LT.i===2){hearts=2;heartsUI()}
 $('#pTitle').textContent=`Latihan · ${TKLAT[LT.i]} · ${LT.i+1}/3`}
function latihanMenang(){snd('ok');confetti();LT.i++;if(LT.i<3){toast(`Soal ${LT.i} beres! Lanjut ke tingkat ${TKLAT[LT.i].toLowerCase()}.`);setTimeout(()=>{if(LT)latihanSoal()},1400);return}
 const id=LT.id,pertama=!(S.kuasai||{})[id];S.kuasai=S.kuasai||{};S.kuasai[id]=Date.now();if(pertama){S.coins+=5;coins()}save();if(window.AES)AES.catat('latihan_lulus',0,0);
 modal(`<h3>✓ Dikuasai!</h3><p style="margin:0">Tiga soal ${esc(LT.k?LT.k.n.split(':')[0]:'')} beres: mudah, sedang, sulit.${pertama?' <b>+5 koin.</b>':''}</p><p class="jknote">Pak Darto: "Latihan itu seperti lembur. Bedanya, ini tidak dibayar. Tapi ilmunya punya kamu."</p><div class="row"><button class="bg" data-a="latKamus">Kembali ke Kamus</button><button class="ghost" data-a="latUlang">Latihan lagi</button></div>`,true)}
function latihanGagal(){modal(`<h3>Belum berhasil</h3><p style="margin:0">Kesabaran Pak Darto habis di soal ${TKLAT[LT.i].toLowerCase()}. Tidak apa-apa, ini cuma latihan.</p><div class="row"><button class="bg" data-a="latCoba">Coba lagi dengan data baru</button><button class="ghost" data-a="latKamus">Kembali ke Kamus</button></div>`,true)}
function latihanKeluar(){LT=null;setBab(bab);renderKamusList();show('sKamus')}
document.addEventListener('click',e=>{const a=e.target.closest('[data-lat],[data-latlv],[data-a="latKamus"],[data-a="latUlang"],[data-a="latCoba"]');if(!a)return;snd('tap');
 if(a.dataset.lat){latihanMulai(a.dataset.lat);return}
 if(a.dataset.latlv){const[b,i]=a.dataset.latlv.split('-').map(Number);setBab(b);start(i);return}
 const k=a.dataset.a;close();if(k==='latKamus')latihanKeluar();else if(k==='latUlang'){const id=LT&&LT.id;LT=null;latihanMulai(id)}else if(k==='latCoba'&&LT)latihanSoal()});
// ---------- slide pendahuluan (pemain baru) ----------
function introSlides(){S.baru=true;save();if(window.AES)AES.catat('buka',0,1);return new Promise(selesai=>{const el=document.createElement('section');el.id='sIntro';el.className='intro';document.body.append(el);
 const SL=[`<div class="in-cell"><span>Bayu</span><span>Meninggal 3 bulan lalu</span><span class="in-ya">Hadir: <b>Ya</b></span></div><h2>Kamu admin baru di <em>PT Mencari Cinta Sejati</em>.</h2><p>Hari pertama kerja, kamu menemukan hal aneh: karyawan yang sudah meninggal <b>masih absen setiap hari</b>.</p>`,
  `<div class="in-chips"><span>=SUM()</span><span>=VLOOKUP()</span><span>Pivot</span><span>Grafik</span></div><h2>Pecahkan misterinya pakai Excel.</h2><p>Tidak perlu jago. Kamu belajar Excel sungguhan sambil main: lucu di siang hari, mencekam di malam hari.</p>`];
 let i=-1,t=0;const tutup=()=>{clearTimeout(t);el.classList.add('out');setTimeout(()=>{el.remove();selesai()},300)};
 const tampil=()=>{i++;if(i>=SL.length)return tutup();el.innerHTML=`<button class="in-skip">Lewati</button><div class="in-body">${SL[i]}</div><div class="in-dots">${SL.map((_,k)=>`<i class="${k===i?'on':''}"></i>`).join('')}</div><button class="in-next">${i===SL.length-1?'Mulai main ▶':'Lanjut ›'}</button>`;
  el.querySelector('.in-skip').onclick=e=>{e.stopPropagation();snd('tap');tutup()};el.querySelector('.in-next').onclick=e=>{e.stopPropagation();snd('tap');clearTimeout(t);tampil()};clearTimeout(t)};
 el.onclick=()=>{clearTimeout(t);tampil()};tampil()})}
// ---------- cerita pembuka (hook) ----------
const OP=$('#sOpen');
let opSkip=false;
function opTap(label){return new Promise(r=>{const b=document.createElement('button');b.className='next';b.textContent=label||'Lanjut';b.onclick=()=>{snd('tap');r()};OP.append(b);if(opSkip)r()})}
const opWait=ms=>opSkip?Promise.resolve():new Promise(r=>{const t=setTimeout(d,ms);function d(e){if(e&&e.target.closest('.skip,.next,input'))return;clearTimeout(t);OP.removeEventListener('click',d);r()}OP.addEventListener('click',d)});
async function typeIn(el,txt,ms){for(let k=1;k<=txt.length;k++){if(opSkip){el.textContent=txt;return}el.textContent=txt.slice(0,k);await wait(ms||45)}}
function opScene(day,html){OP.className='op'+(day?' day':'');OP.innerHTML='<button class="skip">Lewati</button>'+html;OP.querySelector('.skip').onclick=()=>{opSkip=true;OP.querySelectorAll('.next').forEach(b=>b.click())}}
async function coldOpen(){show('');OP.classList.remove('hide');opSkip=false;
 // 1. malam
 opScene(false,'<div class="tw" id="t1"></div><p style="color:#7c8a85;font-size:13px;margin:0">Ketuk layar untuk mempercepat</p>');await opWait(400);
 await typeIn($('#t1'),'Rabu, pukul 23.13. Lantai 3, PT Mencari Cinta Sejati.');await opWait(500);await opTap('Lanjut');
 // 2. sheet yang mengisi diri sendiri
 opScene(false,`<div class="sheet2"><div class="ttl">Absensi_Gudang.xlsx</div><table><tr><th></th><th>A</th><th>B</th><th>C</th></tr>
  <tr><th>1</th><td><b>Nama</b></td><td><b>Status</b></td><td><b>Hadir hari ini</b></td></tr>
  <tr><th>2</th><td>Andi</td><td>Aktif</td><td>Ya</td></tr>
  <tr><th>3</th><td>Bayu</td><td>Meninggal, 3 bulan lalu</td><td id="c3"></td></tr>
  <tr><th>4</th><td colspan="3" id="c4" class="ghostt"></td></tr></table></div>
  <p style="color:#7c8a85;font-size:14px;margin:0">Tidak ada siapa pun di depan komputer.</p>`);
 await opWait(1600);const c3=$('#c3');c3.classList.add('cur');await typeIn(c3,'Ya',300);await opWait(600);
 if(!opSkip){const hp=document.createElement('p');hp.className='ophint';hp.textContent='Ketuk sel "Ya" itu untuk menghapusnya.';OP.querySelector('.sheet2').after(hp);c3.classList.add('tapme');
  await new Promise(r=>{const t=setTimeout(r,9000);c3.addEventListener('click',()=>{clearTimeout(t);r()},{once:true});OP.querySelector('.skip').addEventListener('click',()=>{clearTimeout(t);r()},{once:true})});
  c3.classList.remove('tapme');snd('tap');c3.textContent='';hp.textContent='Terhapus…';await opWait(900);hp.textContent='';await typeIn(c3,'Ya',260);await opWait(700)}
 const c4=$('#c4');c4.classList.add('cur');c3.classList.remove('cur');await typeIn(c4,'siapa yang duduk di kursiku?',80);await opWait(1400);
 snd('scare');flash('scare','kamu.');await opWait(1300);
 // 3. tiga hari sebelumnya
 opScene(false,'<div class="tw" id="t3"></div>');await typeIn($('#t3'),'Tiga hari sebelumnya, Minggu sore…');await opWait(700);
 // 4. pesan diterima kerja
 opScene(true,`<div class="wa"><div class="hd">HRD PT Mencari Cinta Sejati</div><div class="bd" id="wa"></div></div>`);
 const lines=['Selamat! Kamu DITERIMA sebagai Admin di PT Mencari Cinta Sejati.','Mulai besok, Senin pukul 08.00. Gaji UMR + makan siang (kalau Pak Darto sedang baik).','Syarat utama: bisa Excel. Kamu bisa Excel kan? Di CV tertulis "mahir".','Oh ya, kamu akan menempati meja yang dulu dipakai Bayu. Pemiliknya... sudah tidak bekerja di sini.'];
 for(const t of lines){await opWait(t===lines[0]?700:Math.min(2600,900+t.length*20));const b=document.createElement('div');b.className='bb';b.textContent=t;$('#wa').append(b);snd('tap')}
 await opWait(400);await opTap('Balas: "Siap, saya mahir!"');
 if(!S.nama)S.nama='Kamu';S.intro=true;save();if(window.AES)AES.catat('mulai',0,0);
 OP.classList.add('hide');OP.innerHTML='';
 if(!S.jalur&&ST(1).unlocked<=1)jalurDlg(cont);else cont()}

(function aktifHarian(){let n=0;const t=setInterval(()=>{if(++n>30)return clearInterval(t);if(!window.AES)return;clearInterval(t);try{const d=new Date(Date.now()+7*3600e3).toISOString().slice(0,10);if(localStorage.getItem('aesAktif')!==d){localStorage.setItem('aesAktif',d);AES.catat('aktif',0,0)}}catch(e){}},1000)})();
splash().then(()=>{if(!S.intro)setTimeout(()=>introSlides().then(coldOpen),250)});renderTitle();loadPen();
try{if('serviceWorker'in navigator&&location.protocol==='https:'&&!/claude/.test(location.host))navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}
renderMap();
})();
</script>
<script src="online.js" defer></script>
<script>
/* PC: baris yang bisa digeser ke samping (tab bab, pita menu, chips) bisa digeser dengan roda mouse atau ditarik */
(function(){const SEL='.btabs,.rtabs,.rbody,.xl-rib,.chips';
addEventListener('wheel',e=>{const el=e.target.closest&&e.target.closest(SEL);if(!el||el.scrollWidth<=el.clientWidth+1||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;const ke=e.deltaY>0?el.scrollLeft+el.clientWidth<el.scrollWidth-1:el.scrollLeft>0;if(!ke)return;el.scrollLeft+=e.deltaY;e.preventDefault()},{passive:false});
let d=null;addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;const el=e.target.closest&&e.target.closest(SEL);if(el&&el.scrollWidth>el.clientWidth+1)d={el,x:e.clientX,s:el.scrollLeft,g:0}});
addEventListener('pointermove',e=>{if(!d)return;const dx=e.clientX-d.x;if(Math.abs(dx)>5)d.g=1;if(d.g)d.el.scrollLeft=d.s-dx});
addEventListener('click',e=>{if(d&&d.g){e.stopPropagation();e.preventDefault()}d=null},true);
addEventListener('pointerup',()=>{if(d&&!d.g)d=null});
const t=document.getElementById('mTabs');if(t)new MutationObserver(()=>{const on=t.querySelector('button.on');if(on&&t.scrollWidth>t.clientWidth)requestAnimationFrame(()=>t.scrollLeft=Math.max(0,on.offsetLeft-t.offsetLeft-t.clientWidth/2+on.offsetWidth/2))}).observe(t,{childList:true});
})();
</script>
</body>
</html>
