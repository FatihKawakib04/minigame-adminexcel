/* Penjaga pemuatan: kalau skrip utama gagal jalan, tampilkan jalan keluar dan kirim laporan otomatis. */
(function(){var errs=[],shown=false;
window.addEventListener('error',function(e){errs.push((e.message||'error')+' @'+(e.lineno||0)+':'+(e.colno||0));if(!window.__aesBoot)setTimeout(tampil,300)});
function lapor(){try{var k='aesBootLapor',t=new Date().toISOString().slice(0,10);if(localStorage.getItem(k)===t)return;localStorage.setItem(k,t)}catch(x){}
 try{var x=new XMLHttpRequest();x.open('POST','/api/bug');x.setRequestHeader('Content-Type','application/json');
 x.send(JSON.stringify({pesan:('[OTOMATIS] Game gagal dimuat. '+(errs.join(' | ')||'Tidak ada pesan error (kemungkinan koneksi lambat).')).slice(0,900),kode:'AUTO',posisi:'Layar pembuka',perangkat:navigator.userAgent.slice(0,200)}))}catch(x){}}
function tampil(){if(window.__aesBoot||shown)return;var sp=document.getElementById('sSplash');if(!sp)return;shown=true;lapor();
 var d=document.createElement('div');d.className='sp-gagal';d.innerHTML='<b>Game belum terbuka sempurna.</b><br>Biasanya karena koneksi lambat atau browser bawaan aplikasi (Threads, Instagram, dll).<br><button type="button" id="spUlang">Muat ulang</button><br><small>Kalau tetap begini, buka ulang halaman ini lewat Safari atau Chrome.</small>'+(errs.length?'<br><small style="opacity:.7">Kode: '+errs[0].replace(/</g,'&lt;').slice(0,120)+'</small>':'');
 sp.appendChild(d);document.getElementById('spUlang').onclick=function(e){e.stopPropagation();location.href=location.pathname+'?r='+Date.now()}}
window.addEventListener('load',function(){setTimeout(tampil,7000)});
})();
