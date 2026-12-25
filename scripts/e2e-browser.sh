#!/usr/bin/env bash
# Playwright E2E browser verification: migrate/seed, build, start API+web, run Chromium tests.
# Requires PostgreSQL 16 on localhost:5432 (konfigurasi dari .env) and free ports 3100-3101.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
API_URL_HTTP="http://localhost:3101"
WEB_URL_HTTP="http://localhost:3100"
LOG="${TMPDIR:-/tmp}/aes-e2e-browser-$(date +%s)"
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

say "build API & web"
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

say "jalankan Playwright E2E"
BASE_URL="$WEB_URL_HTTP" npx playwright test
