// Structured Kamus Excel sandbox entries, daily missions, Bayu's notes, and Excel ribbon tabs.

import type { CellMap } from '@/lib/formula-engine';

export interface KamusEntry {
  id: string;
  title: string;
  bab: string;
  what: string;
  how: string[];
  data?: CellMap;
  formula?: string;
}

export const KAMUS_ENTRIES: KamusEntry[] = [
  {
    id: 'sel',
    title: 'Sel dan alamat sel',
    bab: 'Bab 1',
    what: 'Sel adalah satu kotak di tabel. Alamatnya = huruf kolom + nomor baris.',
    how: ['Kolom ditandai huruf (A, B, C) di atas.', 'Baris ditandai angka (1, 2, 3) di kiri.', 'B2 artinya kolom B, baris 2.'],
    data: { A1: 'Buah', B1: 'Harga', A2: 'Apel', B2: 5000, A3: 'Jeruk', B3: 3000 },
    formula: '=B2',
  },
  {
    id: 'rumus',
    title: 'Rumus dasar: + − × ÷',
    bab: 'Bab 1',
    what: 'Rumus selalu diawali tanda =. Kali pakai *, bagi pakai /.',
    how: ['Ketik = di sel jawaban.', 'Contoh: =A2*B2 artinya isi A2 dikali isi B2.'],
    data: { A1: 'Harga', B1: 'Jumlah', A2: 5000, B2: 3 },
    formula: '=A2*B2',
  },
  {
    id: 'sum',
    title: 'SUM: menjumlahkan',
    bab: 'Bab 1',
    what: 'Menjumlahkan semua angka dalam satu rentang.',
    how: ['Rentang ditulis dengan titik dua: A2:A4.', 'Tulis =SUM(A2:A4).'],
    data: { A1: 'Nilai', A2: 10, A3: 20, A4: 30 },
    formula: '=SUM(A2:A4)',
  },
  {
    id: 'average',
    title: 'AVERAGE: rata-rata',
    bab: 'Bab 1',
    what: 'Menghitung rata-rata: jumlah angka dibagi banyaknya angka.',
    how: ['Tulis =AVERAGE(A2:A4).'],
    data: { A1: 'Nilai', A2: 10, A3: 20, A4: 30 },
    formula: '=AVERAGE(A2:A4)',
  },
  {
    id: 'maxmin',
    title: 'MAX dan MIN',
    bab: 'Bab 1',
    what: 'MAX mencari angka terbesar, MIN mencari angka terkecil.',
    how: ['=MAX(A2:A4) untuk terbesar.', '=MIN(A2:A4) untuk terkecil.'],
    data: { A1: 'Nilai', A2: 10, A3: 20, A4: 30 },
    formula: '=MAX(A2:A4)',
  },
  {
    id: 'count',
    title: 'COUNT vs COUNTA',
    bab: 'Bab 1',
    what: 'COUNT menghitung sel angka; COUNTA menghitung semua sel terisi.',
    how: ['=COUNT(A2:A5) hanya menghitung angka.', '=COUNTA(A2:A5) menghitung teks dan angka.'],
    data: { A1: 'Iuran', A2: 20000, A3: 'Lunas', A4: 20000, A5: '' },
    formula: '=COUNTA(A2:A5)',
  },
  {
    id: 'persen',
    title: 'Persen (%) & Sel Tetap ($)',
    bab: 'Bab 2',
    what: 'Tanda % membagi 100. Tanda $ mengunci sel agar tidak bergeser.',
    how: ['=A2*10% menghitung 10% dari A2.', '=A2*$B$2 mengunci B2.'],
    data: { A1: 'Harga', B1: 'Diskon', A2: 200000, B2: 0.1 },
    formula: '=A2*$B$2',
  },
  {
    id: 'if',
    title: 'IF: kalau... maka...',
    bab: 'Bab 2',
    what: 'Memberi hasil berbeda tergantung syarat.',
    how: ['=IF(syarat, hasil benar, hasil salah).'],
    data: { A1: 'Nilai', A2: 80 },
    formula: '=IF(A2>=70,"Lulus","Tidak")',
  },
  {
    id: 'countif',
    title: 'COUNTIF: hitung yang cocok',
    bab: 'Bab 2',
    what: 'Menghitung berapa sel yang cocok dengan kriteria.',
    how: ['=COUNTIF(A2:A5,"Apel").'],
    data: { A1: 'Buah', A2: 'Apel', A3: 'Jeruk', A4: 'Apel', A5: 'Mangga' },
    formula: '=COUNTIF(A2:A5,"Apel")',
  },
  {
    id: 'vlookup',
    title: 'VLOOKUP & XLOOKUP',
    bab: 'Bab 2',
    what: 'Mencari data di tabel referensi berdasarkan kunci.',
    how: ['=VLOOKUP("K02",A1:C2,2,FALSE).', '=XLOOKUP("K02",A1:A2,B1:B2,"Tidak ada").'],
    data: { A1: 'K01', B1: 'Pensil', C1: 3000, A2: 'K02', B2: 'Buku', C2: 12000 },
    formula: '=VLOOKUP("K02",A1:C2,2,FALSE)',
  },
  {
    id: 'gabung',
    title: 'Gabung teks dengan &',
    bab: 'Bab 3',
    what: 'Menyambung isi beberapa sel menjadi satu teks.',
    how: ['=A2&" "&B2 memberi spasi di tengah.'],
    data: { A1: 'Depan', B1: 'Belakang', A2: 'Sari', B2: 'Rahma' },
    formula: '=A2&" "&B2',
  },
];

export interface MissionDef {
  id: string;
  label: string;
  target: number;
  reward: number;
  kind: 'menang' | 'oyen' | 'lembur' | 'buka_kamus';
}

export const DAILY_MISSIONS: MissionDef[] = [
  { id: 'm_win1', label: 'Menangkan 1 level hari ini', target: 1, reward: 10, kind: 'menang' },
  { id: 'm_win3', label: 'Menangkan 3 level hari ini', target: 3, reward: 20, kind: 'menang' },
  { id: 'm_oyen', label: 'Elus Oyen hari ini', target: 1, reward: 10, kind: 'oyen' },
  { id: 'm_kamus', label: 'Buka Kamus Excel sekali', target: 1, reward: 5, kind: 'buka_kamus' },
];

export interface BayuNote {
  id: string;
  date: string;
  title: string;
  body: string;
  unlockBab: number;
  unlockLv: number;
}

export const BAYU_NOTES: BayuNote[] = [
  {
    id: 'n1',
    date: 'Catatan #01 · Senin, 21.14',
    title: 'Angka di gudang tidak cocok',
    body: 'Aku cek ulang stok lakban dan tinta dengan SUM. Selisihnya selalu muncul di baris paling bawah setelah jam 8 malam.',
    unlockBab: 1,
    unlockLv: 1,
  },
  {
    id: 'n2',
    date: 'Catatan #02 · Rabu, 23.02',
    title: 'Absen yang tidak pernah pulang',
    body: 'Kalau ada yang buka file JANGAN_DIBUKA, jangan hapus baris 13. Pak Wiryo tahu siapa yang sebenarnya mengubah jam absen.',
    unlockBab: 1,
    unlockLv: 10,
  },
  {
    id: 'n3',
    date: 'Catatan #03 · Kamis, 00.41',
    title: 'Untuk penggantiku',
    body: 'Rangga tidak bersalah. Gunakan VLOOKUP dan IFERROR untuk melihat nama asli di balik kode barang yang hilang.',
    unlockBab: 2,
    unlockLv: 1,
  },
  {
    id: 'n4',
    date: 'Catatan #04 · Senin, 02.18',
    title: 'Kunci terakhir di Bab 3',
    body: 'Semua bukti ada di PivotTable gudang. Kalau kamu membaca ini, terima kasih sudah meneruskan kerjaanku.',
    unlockBab: 3,
    unlockLv: 1,
  },
];

export type RibbonTabId = 'File' | 'Beranda' | 'Sisipkan' | 'Data' | 'Rumus' | 'Tinjau' | 'Tampilan' | 'Desain Tabel';

export const RIBBON_TABS: RibbonTabId[] = [
  'File',
  'Beranda',
  'Sisipkan',
  'Data',
  'Rumus',
  'Tinjau',
  'Tampilan',
  'Desain Tabel',
];

export type OyenMood = 'none' | 'm-senang' | 'm-tidur' | 'm-sedih' | 'm-takut';

export const OYEN_MOOD_LABEL: Record<OyenMood, { emoji: string; text: string }> = {
  none: { emoji: '🐱', text: 'Oyen siap menemani' },
  'm-senang': { emoji: '😺', text: 'Oyen senang!' },
  'm-tidur': { emoji: '😴', text: 'Oyen mengantuk…' },
  'm-sedih': { emoji: '😿', text: 'Coba lagi ya…' },
  'm-takut': { emoji: '🙀', text: 'Kok agak seram…' },
};
