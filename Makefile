# Admin Excel Simulator — command standar
# Pakai: make <target>

.PHONY: help dev up down build lint test seed migrate db-reset logs clean e2e full

help: ## Daftar command
	@grep -E '^[a-zA-Z_-]+:.*?## ' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-12s\033[0m %s\n", $$1, $$2}'

up: ## Jalankan seluruh stack (docker compose)
	docker compose up -d --build

down: ## Hentikan stack
	docker compose down

dev: ## Dev lokal tanpa Docker (api + web)
	docker compose up -d db
	npm install
	make -j2 dev-api dev-web

dev-api:
	npm run dev -w apps/api

dev-web:
	npm run dev -w apps/web

build: ## Build semua app
	npm run build

lint: ## Lint + typecheck semua app
	npm run lint

test: ## Test API (butuh DATABASE_URL) + unit
	npm run test -w apps/api
	npm run test:unit -w apps/web

migrate: ## Prisma migrate dev
	npm run prisma:migrate -w apps/api

seed: ## Prisma db seed
	npm run prisma:seed -w apps/api

db-reset: ## Reset database (hati-hati!)
	docker compose exec -T db sh -c 'psql -U "$$POSTGRES_USER" -d "$$POSTGRES_DB" -c "DROP SCHEMA public CASCADE; CREATE SCHEMA public;"'
	make migrate seed

logs: ## Log stack
	docker compose logs -f --tail=100

e2e: ## E2E lokal: build, jalankan API+web, smoke HTTP (butuh Postgres di localhost:5432)
	bash scripts/e2e.sh

full: ## Pipeline lengkap: lint, test API, e2e
	npm run lint
	npm run test -w apps/api
	bash scripts/e2e.sh

clean: ## Bersihkan artefak build
	rm -rf apps/web/.next apps/web/dist apps/api/dist node_modules/.cache
