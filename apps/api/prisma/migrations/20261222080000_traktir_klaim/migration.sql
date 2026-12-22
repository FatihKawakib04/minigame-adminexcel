-- Klaim traktiran: hubungkan klaim ke traktiran + kode boleh null; tambah pesan traktiran.
ALTER TABLE "Klaim" ADD COLUMN "traktirId" TEXT;
ALTER TABLE "Klaim" ALTER COLUMN "kode" DROP NOT NULL;
CREATE UNIQUE INDEX "Klaim_traktirId_key" ON "Klaim"("traktirId");
CREATE INDEX "Klaim_traktirId_idx" ON "Klaim"("traktirId");
ALTER TABLE "Traktir" ADD COLUMN "pesan" TEXT;
