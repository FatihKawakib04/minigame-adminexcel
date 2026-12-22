-- Panel admin: status bug, tampil traktiran, catatan kode, dan statistik per hari
ALTER TABLE "Bug" ADD COLUMN "selesai" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "Traktir" ADD COLUMN "tampil" BOOLEAN NOT NULL DEFAULT true;
ALTER TABLE "RedeemCode" ADD COLUMN "catatan" TEXT;
ALTER TABLE "Stat" ADD COLUMN "tgl" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;
DROP INDEX "Stat_ev_bab_lv_key";
CREATE UNIQUE INDEX "Stat_ev_bab_lv_tgl_key" ON "Stat"("ev", "bab", "lv", "tgl");
