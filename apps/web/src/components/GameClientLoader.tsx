'use client';

import dynamic from 'next/dynamic';

const ExcelGame = dynamic(() => import('./ExcelGame'), { ssr: false });

export default function GameClientLoader() {
  return <ExcelGame />;
}
