-- Relasi Traktir -> User untuk admin (kode pemain pemilik traktiran)
ALTER TABLE "Traktir" ADD CONSTRAINT "Traktir_user_id_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
CREATE INDEX "Traktir_userId_idx" ON "Traktir"("userId");
