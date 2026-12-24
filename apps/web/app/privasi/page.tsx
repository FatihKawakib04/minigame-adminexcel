import type { Metadata } from 'next';
import Link from 'next/link';
import styles from '../legal.module.css';

export const metadata: Metadata = {
  title: 'Kebijakan Privasi · Admin Excel Simulator',
  alternates: { canonical: '/privasi.html' },
};

export default function PrivasiPage() {
  return (
    <div className={styles.shell}>
      <header className={styles.header}>Admin Excel Simulator</header>
      <main className={styles.main}>
        <h1>Kebijakan Privasi</h1>
        <p>
          <small>Berlaku sejak 7 Desember 2026</small>
        </p>
        <p>
          Admin Excel Simulator adalah game latihan Excel berbasis browser yang dikelola oleh{' '}
          <a href="https://kawakib.ai.id/" target="_blank" rel="noopener noreferrer">
            Kawakib
          </a>{' '}
          di <code>adminexcel.tih.biz.id</code>. Halaman ini menjelaskan data apa yang kami simpan
          dan untuk apa.
        </p>

        <h2>Data yang disimpan di perangkatmu</h2>
        <p>
          Progres permainan (level, bintang, koin, nama panggilan, pilihan tema) disimpan di
          penyimpanan browser perangkatmu. Data ini tidak dikirim ke mana pun kecuali kamu masuk
          dengan akun Google.
        </p>

        <h2>Kalau kamu masuk dengan Google</h2>
        <p>
          Kami menerima nama, alamat email, dan foto profil dari akun Google-mu. Data ini dipakai
          hanya untuk: menyimpan progres supaya bisa dilanjutkan di perangkat lain, mencatat Paket
          Pentraktir dan kode redeem, serta menghitung ajakan teman (referral).
        </p>

        <h2>Statistik permainan</h2>
        <p>
          Kami mencatat statistik ringkas, misalnya berapa pemain yang menyelesaikan atau gagal di
          suatu level, supaya tingkat kesulitan game bisa diperbaiki. Statistik ini tidak dipakai
          untuk iklan.
        </p>

        <h2>Traktiran</h2>
        <p>
          Traktiran dibayar lewat Saweria. Kami tidak menerima atau menyimpan data kartu, rekening,
          atau dompet digitalmu. Kami hanya mencatat nama, nominal, dan pesan yang ditulis di
          Saweria untuk mencocokkan kode traktiranmu.
        </p>

        <h2>Yang tidak kami lakukan</h2>
        <p>
          Game ini tidak menampilkan iklan, tidak menjual data, dan tidak membagikan data pribadimu
          ke pihak lain. Data disimpan di basis data PostgreSQL terkelola (Neon) yang digunakan
          khusus oleh layanan ini.
        </p>

        <h2>Menghapus data</h2>
        <p>
          Kamu dapat menghapus akun langsung dari menu Akun di dalam game, atau kirim email ke{' '}
          <a href="mailto:kwkbkartono@gmail.com">kwkbkartono@gmail.com</a> dari alamat email akunmu.
          Progres di perangkat bisa dihapus sendiri dengan membersihkan data situs di browser.
        </p>
        <p>
          <Link href="/">‹ Kembali ke game</Link>
        </p>
      </main>
      <footer className={styles.footer}>
        Dikelola oleh{' '}
        <a href="https://kawakib.ai.id/" target="_blank" rel="noopener noreferrer">
          Kawakib
        </a>{' '}
        ·{' '}
        <a href="https://www.threads.com/@kwakibk" target="_blank" rel="noopener noreferrer">
          @kwakibk
        </a>
      </footer>
    </div>
  );
}
