import { redirect } from 'next/navigation';

// Game disajikan statis di /game/index.html (vanilla JS, mirror 1:1 referensi).
export default function Home() {
  redirect('/game/index.html');
}
