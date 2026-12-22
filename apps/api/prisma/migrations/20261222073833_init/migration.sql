-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "googleSub" TEXT,
    "nama" TEXT,
    "avatar" TEXT,
    "isAdmin" BOOLEAN NOT NULL DEFAULT false,
    "kode" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Profile" (
    "userId" TEXT NOT NULL,
    "nama" TEXT,
    "data" JSONB NOT NULL,
    "babMax" INTEGER NOT NULL DEFAULT 1,
    "lvMax" INTEGER NOT NULL DEFAULT 0,
    "skor" INTEGER NOT NULL DEFAULT 0,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Profile_pkey" PRIMARY KEY ("userId")
);

-- CreateTable
CREATE TABLE "RefreshToken" (
    "id" TEXT NOT NULL,
    "tokenHash" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "revokedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "ip" TEXT,

    CONSTRAINT "RefreshToken_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RedeemCode" (
    "id" TEXT NOT NULL,
    "kode" TEXT NOT NULL,
    "hadiah" JSONB NOT NULL,
    "maxUses" INTEGER NOT NULL DEFAULT 100,
    "dipakai" INTEGER NOT NULL DEFAULT 0,
    "aktif" BOOLEAN NOT NULL DEFAULT true,
    "expiresAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "RedeemCode_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RedeemUse" (
    "id" TEXT NOT NULL,
    "kodeId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "dipakaiAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "RedeemUse_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Klaim" (
    "id" TEXT NOT NULL,
    "kode" TEXT NOT NULL,
    "userId" TEXT,
    "nama" TEXT,
    "kontak" TEXT,
    "ip" TEXT,
    "hadiah" JSONB NOT NULL,
    "dibuatAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Klaim_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Bug" (
    "id" SERIAL NOT NULL,
    "pesan" TEXT NOT NULL,
    "kode" TEXT,
    "posisi" TEXT,
    "perangkat" TEXT,
    "userId" TEXT,
    "ip" TEXT,
    "dibuatAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Bug_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Ulasan" (
    "id" SERIAL NOT NULL,
    "userId" TEXT,
    "kode" TEXT,
    "nama" TEXT NOT NULL,
    "rating" INTEGER NOT NULL,
    "isi" TEXT NOT NULL,
    "pentraktir" BOOLEAN NOT NULL DEFAULT false,
    "tampil" BOOLEAN NOT NULL DEFAULT false,
    "balasan" TEXT,
    "laporan" INTEGER NOT NULL DEFAULT 0,
    "dibuatAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Ulasan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Stat" (
    "id" SERIAL NOT NULL,
    "ev" TEXT NOT NULL,
    "bab" INTEGER NOT NULL DEFAULT 0,
    "lv" INTEGER NOT NULL DEFAULT 0,
    "n" INTEGER NOT NULL DEFAULT 0,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Stat_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Referral" (
    "id" TEXT NOT NULL,
    "pemilikKode" TEXT NOT NULL,
    "pemilikId" TEXT NOT NULL,
    "pemakaiId" TEXT NOT NULL,
    "sah" BOOLEAN NOT NULL DEFAULT false,
    "dibuatAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Referral_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Rilis" (
    "bab" INTEGER NOT NULL,
    "judul" TEXT NOT NULL,
    "rilisAt" TIMESTAMP(3) NOT NULL,
    "awalJam" INTEGER NOT NULL DEFAULT 6,
    "konten" JSONB,
    "versi" INTEGER NOT NULL DEFAULT 1,
    "terkunci" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "Rilis_pkey" PRIMARY KEY ("bab")
);

-- CreateTable
CREATE TABLE "Info" (
    "id" INTEGER NOT NULL DEFAULT 1,
    "pengumuman" TEXT,
    "pengumumanAktif" BOOLEAN NOT NULL DEFAULT false,
    "kopiTarget" INTEGER NOT NULL DEFAULT 20,
    "kopiHadiah" TEXT,
    "kopiCount" INTEGER NOT NULL DEFAULT 0,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Info_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PapanEntry" (
    "id" TEXT NOT NULL,
    "userId" TEXT,
    "nama" TEXT NOT NULL,
    "bintang" INTEGER NOT NULL DEFAULT 0,
    "lencana" INTEGER NOT NULL DEFAULT 0,
    "lembur" INTEGER NOT NULL DEFAULT 0,
    "minggu" TEXT NOT NULL,
    "dikirimAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "PapanEntry_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Traktir" (
    "id" TEXT NOT NULL,
    "userId" TEXT,
    "nama" TEXT,
    "jumlah" INTEGER NOT NULL DEFAULT 1,
    "ip" TEXT,
    "dibuatAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Traktir_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AuditLog" (
    "id" SERIAL NOT NULL,
    "userId" TEXT,
    "aksi" TEXT NOT NULL,
    "meta" JSONB,
    "ip" TEXT,
    "dibuatAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AuditLog_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "User_googleSub_key" ON "User"("googleSub");

-- CreateIndex
CREATE UNIQUE INDEX "User_kode_key" ON "User"("kode");

-- CreateIndex
CREATE UNIQUE INDEX "RefreshToken_tokenHash_key" ON "RefreshToken"("tokenHash");

-- CreateIndex
CREATE INDEX "RefreshToken_userId_idx" ON "RefreshToken"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "RedeemCode_kode_key" ON "RedeemCode"("kode");

-- CreateIndex
CREATE UNIQUE INDEX "RedeemUse_kodeId_userId_key" ON "RedeemUse"("kodeId", "userId");

-- CreateIndex
CREATE INDEX "Klaim_kode_idx" ON "Klaim"("kode");

-- CreateIndex
CREATE INDEX "Bug_dibuatAt_idx" ON "Bug"("dibuatAt" DESC);

-- CreateIndex
CREATE INDEX "Ulasan_tampil_updatedAt_idx" ON "Ulasan"("tampil", "updatedAt" DESC);

-- CreateIndex
CREATE UNIQUE INDEX "Stat_ev_bab_lv_key" ON "Stat"("ev", "bab", "lv");

-- CreateIndex
CREATE UNIQUE INDEX "Referral_pemakaiId_key" ON "Referral"("pemakaiId");

-- CreateIndex
CREATE INDEX "Referral_pemilikKode_idx" ON "Referral"("pemilikKode");

-- CreateIndex
CREATE INDEX "Rilis_rilisAt_idx" ON "Rilis"("rilisAt");

-- CreateIndex
CREATE INDEX "PapanEntry_minggu_bintang_idx" ON "PapanEntry"("minggu", "bintang" DESC);

-- CreateIndex
CREATE UNIQUE INDEX "PapanEntry_userId_minggu_key" ON "PapanEntry"("userId", "minggu");

-- CreateIndex
CREATE INDEX "Traktir_dibuatAt_idx" ON "Traktir"("dibuatAt" DESC);

-- CreateIndex
CREATE INDEX "AuditLog_dibuatAt_idx" ON "AuditLog"("dibuatAt" DESC);

-- CreateIndex
CREATE INDEX "AuditLog_userId_idx" ON "AuditLog"("userId");

-- AddForeignKey
ALTER TABLE "Profile" ADD CONSTRAINT "Profile_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RefreshToken" ADD CONSTRAINT "RefreshToken_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RedeemUse" ADD CONSTRAINT "RedeemUse_kodeId_fkey" FOREIGN KEY ("kodeId") REFERENCES "RedeemCode"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RedeemUse" ADD CONSTRAINT "RedeemUse_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Klaim" ADD CONSTRAINT "Klaim_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Ulasan" ADD CONSTRAINT "Ulasan_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Referral" ADD CONSTRAINT "Referral_pemilikId_fkey" FOREIGN KEY ("pemilikId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Referral" ADD CONSTRAINT "Referral_pemakaiId_fkey" FOREIGN KEY ("pemakaiId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PapanEntry" ADD CONSTRAINT "PapanEntry_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
