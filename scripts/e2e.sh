#!/usr/bin/env bash
# Verifikasi end-to-end lokal: migrasi/seed, build, jalankan API+web, smoke HTTP.
# Butuh PostgreSQL 16 di localhost:5432 (konfigurasi dari .env) dan port 3100-3101 bebas.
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

# Muat .env lokal sebagai sumber tunggal jika tersedia (tanpa menimpa env CI/shell).
if [ -f "$ROOT/.env" ]; then
  set -a
  # shellcheck disable=SC1091
  . "$ROOT/.env"
  set +a
fi

: "${DATABASE_URL:?Set DATABASE_URL di .env atau environment}"
: "${JWT_ACCESS_SECRET:?Set JWT_ACCESS_SECRET di .env atau environment}"
: "${JWT_REFRESH_SECRET:?Set JWT_REFRESH_SECRET di .env atau environment}"
: "${ADMIN_EMAIL:?Set ADMIN_EMAIL di .env atau environment}"

DB_HOST="${POSTGRES_HOST:-localhost}"
DB_PORT="${POSTGRES_PORT:-5432}"
DB_USER="${POSTGRES_USER:-$(node -e "try{console.log(new URL(process.env.DATABASE_URL).username)}catch{}")}"

if ! pg_isready -h "$DB_HOST" -p "$DB_PORT" ${DB_USER:+-U "$DB_USER"} >/dev/null 2>&1; then
  echo "Postgres tidak siap di ${DB_HOST}:${DB_PORT}${DB_USER:+ (user $DB_USER)}. Mulai PostgreSQL 16, lalu ulangi." >&2
  exit 1
fi

export DATABASE_URL JWT_ACCESS_SECRET JWT_REFRESH_SECRET ADMIN_EMAIL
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
check "web index tanpa Supabase lama" "$WEB_URL_HTTP/" 'dtuejftlbsirvhtchhjp' invert
check "web index tanpa domain referensi" "$WEB_URL_HTTP/" 'adminexcel.pages.dev' invert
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