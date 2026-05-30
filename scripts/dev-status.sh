#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

show_port_status() {
  local port="$1"
  local name="$2"
  local output

  output="$(lsof -nP -iTCP:"$port" -sTCP:LISTEN 2>/dev/null || true)"
  if [ -z "$output" ]; then
    echo "$name ($port): stopped"
    return
  fi

  echo "$name ($port): running"
  echo "$output" | sed '1d' | awk '{printf "  pid=%s command=%s\n", $2, $1}'
}

echo "Project: $ROOT_DIR"
show_port_status 5173 "Frontend"
show_port_status 3001 "Backend"
