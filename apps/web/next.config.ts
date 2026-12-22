import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'standalone',
  // Game statis (HTML/JS vanilla murni) disimpan di public/game/ dan diserve apa adanya.
  // Halaman root dirokok ke /game/index.html; halaman admin/ketentuan/privasi juga ikut rokok.
  poweredByHeader: false,
};

export default nextConfig;
