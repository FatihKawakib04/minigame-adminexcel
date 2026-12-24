import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Admin Excel Simulator',
    short_name: 'Admin Excel',
    description: 'Belajar Excel sambil memecahkan misteri kantor berhantu.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'any',
    background_color: '#107c41',
    theme_color: '#107c41',
    lang: 'id',
    icons: [
      {
        src: '/game/assets/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/game/assets/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/game/assets/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  };
}
