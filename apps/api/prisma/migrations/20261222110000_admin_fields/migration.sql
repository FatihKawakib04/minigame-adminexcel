-- Admin: jadwal rilis boleh dibatalkan (rilis_at null) & waktu balasan ulasan
ALTER TABLE "Rilis" ALTER COLUMN "rilisAt" DROP NOT NULL;
ALTER TABLE "Ulasan" ADD COLUMN "balasAt" TIMESTAMP(3);
