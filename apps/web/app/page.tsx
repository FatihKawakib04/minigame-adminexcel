import GameClientLoader from '@/components/GameClientLoader';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'VideoGame',
  name: 'Admin Excel Simulator',
  url: 'https://adminexcel.tih.biz.id/',
  description:
    'Karyawan yang sudah meninggal masih absen tiap hari. Belajar Excel sambil memecahkan misteri kantor berhantu. Gratis, main di HP.',
  applicationCategory: 'Game',
  operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'IDR' },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <GameClientLoader />
    </>
  );
}
