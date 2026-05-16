#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

if [ -f .env ]; then
  set -a
  # shellcheck disable=SC1091
  . ./.env
  set +a
fi

COMPOSE_FILE="${COMPOSE_FILE:-docker-compose.prod.yml}"
BACKUP_DIR="${BACKUP_DIR:-$ROOT_DIR/backups}"
RETENTION_DAYS="${RETENTION_DAYS:-14}"
DB_SERVICE="${DB_SERVICE:-postgres}"
SERVER_CONTAINER="${SERVER_CONTAINER:-pw2-server}"
DB_NAME="${DB_NAME:-personal_website}"
DB_USER="${DB_USER:-postgres}"
STAMP="$(date +%Y%m%d-%H%M%S)"

mkdir -p "$BACKUP_DIR"

DB_BACKUP="$BACKUP_DIR/postgres-$STAMP.dump"
UPLOADS_BACKUP="$BACKUP_DIR/uploads-$STAMP.tar.gz"

echo "Creating PostgreSQL backup: $DB_BACKUP"
docker compose -f "$COMPOSE_FILE" exec -T "$DB_SERVICE" \
  pg_dump -U "$DB_USER" -d "$DB_NAME" -Fc > "$DB_BACKUP"

echo "Creating uploads backup: $UPLOADS_BACKUP"
if docker ps --format '{{.Names}}' | grep -qx "$SERVER_CONTAINER"; then
  docker exec "$SERVER_CONTAINER" tar -C /app -czf - uploads > "$UPLOADS_BACKUP"
else
  echo "Warning: $SERVER_CONTAINER is not running; skipped uploads backup." >&2
  rm -f "$UPLOADS_BACKUP"
fi

find "$BACKUP_DIR" -type f \( -name 'postgres-*.dump' -o -name 'uploads-*.tar.gz' \) -mtime +"$RETENTION_DAYS" -delete

echo "Backup completed. Retention: $RETENTION_DAYS days."
