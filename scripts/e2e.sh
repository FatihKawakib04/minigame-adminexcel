#!/usr/bin/env bash
# Verifikasi end-to-end lokal: migrasi/seed, build, jalankan API+web, smoke HTTP.
# Butuh PostgreSQL 16 di localhost:5432 (db aes / aes:aes) dan port 3100-3101 bebas.
# Tidak melakukan login Google asli (butuh kredensial); alur auth/divesi ter-cover test API (google-auth-library dimock).
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
API_URL_HTTP="http://localhost:3101"
WEB_URL_HTTP="http://localhost:3100"
LOG="${TMPDIR:-/tmp}/aes-e2e-$(date +%s)"
mkdir -p "$LOG"
API_PID=""; WEB_PID=""

cleanup() {
  [ -n "$WEB_PID" ] && kill "$WEB_PID" 2>/dev/null || true
  [ -n "$API_PID" ] && kill "$API_PID" 2>/dev/null || true
  wait 2>/dev/null || true
}
trap cleanup EXIT

say() { printf '\n== %s ==\n' "$*"; }

if ! pg_isready -h localhost -p 5432 -U aes >/dev/null 2>&1; then
  echo "Postgres tidak siap di localhost:5432 (user aes). Mulai PostgreSQL 16, lalu ulangi." >&2
  exit 1
fi

export DATABASE_URL="${DATABASE_URL:-postgresql://aes:aes@localhost:5432/aes?schema=public}"
export JWT_ACCESS_SECRET="${JWT_ACCESS_SECRET:-e2e-access-secret-0123456789abcdef}"
export JWT_REFRESH_SECRET="${JWT_REFRESH_SECRET:-e2e-refresh-secret-0123456789abcdef}"
export ADMIN_EMAIL="${ADMIN_EMAIL:-adzoel@gmail.com}"
export GOOGLE_CLIENT_ID="${GOOGLE_CLIENT_ID:-}"
export COOKIE_SECURE="${COOKIE_SECURE:-false}"
export PUBLIC_GAME_URL="${PUBLIC_GAME_URL:-$WEB_URL_HTTP}"
export API_URL="$API_URL_HTTP"
export PORT_API=3101

say "migrasi & seed"
npm run prisma:deploy -w apps/api
npm run prisma:seed -w apps/api

say "build API & web (shim + Next; API_URL di-inline untuk middleware)"
npm run build -w apps/api
API_URL="$API_URL_HTTP" npm run build -w apps/web

say "jalankan API (:3101) & web (:3100)"
PORT_API=3101 node apps/api/dist/index.js > "$LOG/api.log" 2>&1 &
API_PID=$!
( cd apps/web && API_URL="$API_URL_HTTP" PORT=3100 npm run start > "$LOG/web.log" 2>&1 ) &
WEB_PID=$!

wait_for() {
  local url="$1" name="$2" i
  for i in $(seq 1 120); do
    curl -fsS -o /dev/null "$url" 2>/dev/null && return 0
    sleep 0.5
  done
  echo "TIMEOUT menunggu $name ($url)" >&2
  echo "--- api log ---" >&2; tail -50 "$LOG/api.log" >&2 || true
  echo "--- web log ---" >&2; tail -50 "$LOG/web.log" >&2 || true
  exit 1
}
wait_for "$API_URL_HTTP/healthz" "API health"
wait_for "$WEB_URL_HTTP/" "web"

FAIL=0
check() { # desc url pattern [invert]
  local desc="$1" url="$2" pat="$3" invert="${4:-}" body code
  body="$(mktemp)"
  code="$(curl -sS -o "$body" -w '%{http_code}' "$url" 2>/dev/null || echo 000)"
  local ok=1
  if [ "$code" = "200" ] && grep -q "$pat" "$body"; then ok=0; fi
  if [ "$invert" = "invert" ] && [ "$code" = "200" ] && ! grep -q "$pat" "$body"; then ok=0; fi
  if [ "$ok" = 0 ]; then echo "ok   $desc"
  else echo "FAIL $desc (HTTP $code, pola '$pat')"; head -c 400 "$body" | tr '\n' ' '; echo; FAIL=1; fi
  rm -f "$body"
}

check "API healthz" "$API_URL_HTTP/healthz" '"ok":true'
check "API info" "$API_URL_HTTP/api/info" 'kopi_target'
check "API rilis ada bab 4" "$API_URL_HTTP/api/rilis" '"bab":4'
check "API bab 4 terkunci/konten" "$API_URL_HTTP/api/bab/4" 'terkunci'
check "API cek paket DEMO10" "$API_URL_HTTP/api/klaim/cek/DEMO10" '"jumlah"'
check "API daftar traktir" "$API_URL_HTTP/api/traktir" '\['
check "web proxy /api/info" "$WEB_URL_HTTP/api/info" 'kopi_target'
check "web root game" "$WEB_URL_HTTP/" 'Admin Excel Simulator'
check "web /admin" "$WEB_URL_HTTP/admin" 'admin'
check "web /ketentuan.html" "$WEB_URL_HTTP/ketentuan.html" '<html'
check "web /privasi.html" "$WEB_URL_HTTP/privasi.html" '<html'
check "web online.js shim" "$WEB_URL_HTTP/game/online.js" '/api/klaim/cek/'
check "web index tanpa Supabase lama" "$WEB_URL_HTTP/game/index.html" 'dtuejftlbsirvhtchhjp' invert
check "web index tanpa domain referensi" "$WEB_URL_HTTP/game/index.html" 'adminexcel.pages.dev' invert
icon_ct="$(curl -sS -o /dev/null -w '%{content_type}' "$WEB_URL_HTTP/game/assets/icon-192.png")"
case "$icon_ct" in
  *png*) echo "ok   web aset icon ($icon_ct)" ;;
  *) echo "FAIL web aset icon (HTTP $icon_ct)"; FAIL=1 ;;
esac

# cek tipe response untuk JS/HTML
js_ct="$(curl -sS -o /dev/null -w '%{content_type}' "$WEB_URL_HTTP/game/online.js")"
case "$js_ct" in
  *javascript*) echo "ok   online.js content-type $js_ct" ;;
  *) echo "FAIL online.js content-type $js_ct"; FAIL=1 ;;
esac

say "hasil"
if [ "$FAIL" = 0 ]; then echo "E2E OK (semua smoke lolos). Log: $LOG"; else echo "E2E GAGAL. Log: $LOG"; exit 1; fi