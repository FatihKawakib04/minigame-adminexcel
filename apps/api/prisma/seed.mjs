import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // aes_info baris tunggal
  await prisma.info.upsert({ where: { id: 1 }, create: { id: 1, kopiTarget: 20 }, update: {} });

  // aes_rilis — jadwal rilis contoh (sesuai data referensi per 2026-12)
  const rilis = [
    { bab: 4, judul: 'Rapat Berdua', rilisAt: '2026-12-09T12:00:00Z', awalJam: 6 },
    { bab: 5, judul: 'Yang Menyuruh', rilisAt: '2026-12-11T12:00:00Z', awalJam: 6 },
    { bab: 6, judul: 'Auditor Baru', rilisAt: '2026-12-13T12:00:00Z', awalJam: 6 },
    { bab: 7, judul: 'Selasa Lagi', rilisAt: '2026-12-15T12:00:00Z', awalJam: 6 },
    { bab: 8, judul: 'Nama di Balik Nama', rilisAt: '2026-12-17T12:00:00Z', awalJam: 6 },
    { bab: 9, judul: 'Peta Akses', rilisAt: '2026-12-19T12:00:00Z', awalJam: 6 },
  ];
  for (const r of rilis) {
    await prisma.rilis.upsert({
      where: { bab: r.bab },
      create: { ...r, rilisAt: new Date(r.rilisAt) },
      update: { judul: r.judul },
    });
  }

  // kode redeem contoh untuk testing/demo
  await prisma.redeemCode.upsert({
    where: { kode: 'DEMO10' },
    create: { kode: 'DEMO10', hadiah: { coins: 10, pesan: 'Hadiah demo 10 koin' }, maxUses: 1000 },
    update: {},
  });

  console.log('Seed selesai');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
