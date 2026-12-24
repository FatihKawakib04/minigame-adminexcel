import type { Metadata } from 'next';
import Link from 'next/link';
import styles from '../legal.module.css';

export const metadata: Metadata = {
  title: 'Ketentuan Layanan · Admin Excel Simulator',
  alternates: { canonical: '/ketentuan.html' },
};

export default function KetentuanPage() {
  return (
    <div className={styles.shell}>
      <header className={styles.header}>Admin Excel Simulator</header>
      <main className={styles.main}>
        <h1>Ketentuan Layanan</h1>
        <p>
          <small>Berlaku sejak 7 Desember 2026</small>
        </p>
        <p>Dengan memainkan Admin Excel Simulator, kamu menyetujui ketentuan berikut.</p>

        <h2>Isi game</h2>
        <p>
          Semua tokoh, perusahaan (termasuk PT Mencari Cinta Sejati), dan kejadian di dalam game
          adalah fiksi. Kesamaan dengan orang atau perusahaan nyata hanya kebetulan. Game ini bukan
          produk resmi Microsoft dan tidak berafiliasi dengan Microsoft Excel.
        </p>

        <h2>Paket Pentraktir</h2>
        <p>
          Traktiran bersifat sukarela dengan nominal bebas. Paket Pentraktir hanya berisi tampilan
          (kosmetik) dan tidak memengaruhi isi cerita atau tingkat kesulitan. Traktiran yang sudah
          dikirim tidak dapat dikembalikan.
        </p>

        <h2>Kode redeem dan referral</h2>
        <p>
          Kode redeem berlaku sekali pakai dan tidak boleh diperjualbelikan. Ajakan teman hanya
          dihitung untuk pemain sungguhan. Akun yang curang (misalnya membuat akun palsu untuk
          referral) dapat dicabut hadiahnya.
        </p>

        <h2>Perubahan</h2>
        <p>
          Game ini dapat diperbarui, ditambah, atau diubah sewaktu-waktu. Ketentuan ini juga dapat
          diperbarui, dan tanggal berlakunya akan ditulis di atas.
        </p>

        <h2>Kontak</h2>
        <p>
          Pertanyaan dapat dikirim ke{' '}
          <a href="mailto:kwkbkartono@gmail.com">kwkbkartono@gmail.com</a>, lewat Threads{' '}
          <a href="https://www.threads.com/@kwakibk" target="_blank" rel="noopener noreferrer">
            @kwakibk
          </a>
          ,{' '}
          <a href="https://kawakib.ai.id/" target="_blank" rel="noopener noreferrer">
            kawakib.ai.id
          </a>
          , atau{' '}
          <a href="https://github.com/FatihKawakib04" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          .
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
