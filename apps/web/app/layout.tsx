import type { Metadata, Viewport } from 'next';

// Force dynamic rendering so Next.js attaches per-request middleware x-nonce to inline scripts.
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  metadataBase: new URL('https://adminexcel.tih.biz.id'),
  title: 'Admin Excel Simulator',
  description:
    'Karyawan yang sudah meninggal masih absen tiap hari. Belajar Excel sambil memecahkan misteri kantor berhantu. Gratis, main di HP.',
  alternates: { canonical: '/' },
  icons: {
    icon: '/game/assets/icon-192.png',
    apple: '/game/assets/icon-180.png',
  },
  openGraph: {
    title: 'Admin Excel Simulator',
    description: 'Belajar Excel sambil memecahkan misteri kantor berhantu.',
    url: 'https://adminexcel.tih.biz.id',
    images: ['/game/assets/og-image.png'],
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#107c41',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
