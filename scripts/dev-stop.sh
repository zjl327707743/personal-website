#!/usr/bin/env bash
set -euo pipefail

stop_port() {
  local port="$1"
  local name="$2"
  local pids

  pids="$(lsof -tiTCP:"$port" -sTCP:LISTEN 2>/dev/null || true)"
  if [ -z "$pids" ]; then
    echo "$name ($port): already stopped"
    return
  fi

  echo "$name ($port): stopping $pids"
  kill $pids 2>/dev/null || true
  sleep 1

  local remaining
  remaining="$(lsof -tiTCP:"$port" -sTCP:LISTEN 2>/dev/null || true)"
  if [ -n "$remaining" ]; then
    echo "$name ($port): forcing stop for $remaining"
    kill -9 $remaining 2>/dev/null || true
  fi

  if lsof -tiTCP:"$port" -sTCP:LISTEN >/dev/null 2>&1; then
    echo "$name ($port): failed to stop"
    return 1
  fi

  echo "$name ($port): stopped"
}

stop_port 5173 "Frontend"
stop_port 3001 "Backend"
