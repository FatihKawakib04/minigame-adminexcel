#!/usr/bin/env bash
# Playwright E2E browser verification: migrate/seed, build, start API+web, run Chromium tests.
# Requires PostgreSQL 16 on localhost:5432 (db aes / aes:aes) and free ports 3100-3101.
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
