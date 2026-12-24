import { headers } from 'next/headers';
import { GAME_MARKUP } from '@/game/markup';

// The player game: original engine, split into css/js under public/game and served as one document.
export const dynamic = 'force-dynamic';

const HEAD = `<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#107c41">
<meta name="description" content="Karyawan yang sudah meninggal masih absen tiap hari. Belajar Excel sambil memecahkan misteri kantor berhantu. Gratis, main di HP.">
<meta name="robots" content="index,follow,max-image-preview:large">
<link rel="canonical" href="https://adminexcel.tih.biz.id/">
<link rel="artifact-thumbnail" href="assets/og-image.png">
<link rel="icon" type="image/png" href="assets/icon-192.png">
<link rel="apple-touch-icon" href="assets/icon-180.png">
<link rel="manifest" href="manifest.json">
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:site_name" content="Admin Excel Simulator">
<meta property="og:url" content="https://adminexcel.tih.biz.id/">
<meta property="og:title" content="Admin Excel Simulator">
<meta property="og:description" content="Karyawan yang sudah meninggal masih absen tiap hari. Belajar Excel sambil memecahkan misteri kantor berhantu. Gratis di HP.">
<meta property="og:image" content="https://adminexcel.tih.biz.id/assets/og-image.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Admin Excel Simulator">
<meta name="twitter:description" content="Karyawan yang sudah meninggal masih absen tiap hari. Belajar Excel sambil memecahkan misteri kantor berhantu. Gratis di HP.">
<meta name="twitter:image" content="https://adminexcel.tih.biz.id/assets/og-image.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<title>Admin Excel Simulator</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&family=Special+Elite&display=swap" rel="stylesheet">`;

const JSON_LD = `{"@context":"https://schema.org","@type":["VideoGame","WebApplication"],"name":"Admin Excel Simulator","description":"Karyawan yang sudah meninggal masih absen tiap hari. Belajar Excel sambil memecahkan misteri kantor berhantu. Gratis, main di HP.","url":"https://adminexcel.tih.biz.id/","inLanguage":"id","applicationCategory":"Game","operatingSystem":"Any","image":"https://adminexcel.tih.biz.id/assets/og-image.png","offers":{"@type":"Offer","price":"0","priceCurrency":"IDR"}}`;

export async function GET(): Promise<Response> {
  const nonce = (await headers()).get('x-nonce') ?? '';
  const n = nonce ? ` nonce="${nonce}"` : '';
  const html = `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<script${n} src="/game/boot.js"></script>
${HEAD}
<script type="application/ld+json"${n}>${JSON_LD}</script>
<link rel="stylesheet" href="/game/game.css">
</head>
<body>
${GAME_MARKUP}
<script${n} src="/game/game.js"></script>
<script${n} src="/online.js" defer></script>
<script${n} src="/game/tail.js"></script>
</body>
</html>`;
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}
