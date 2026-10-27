#!/bin/bash
# Restart the local production server on :3111, verifying it serves THIS build.
set -e
PORT=3111
SC=/tmp/claude-1000/-home-m4ntr4vm/a0e1a3d0-2570-4bfa-9d79-4b0e1aaf32d5/scratchpad
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

# Only ever kill a listener that belongs to this project.
for pid in $(ss -lptnH "sport = :$PORT" 2>/dev/null | grep -oP 'pid=\K[0-9]+' | sort -u); do
  if [ "$(readlink /proc/$pid/cwd 2>/dev/null)" = "$ROOT" ]; then
    echo "stopping old server pid $pid"; kill "$pid" 2>/dev/null || true
  else
    echo "WARNING: :$PORT held by a foreign process ($pid) — not touching it"; exit 1
  fi
done

for i in $(seq 1 40); do ss -lntH "sport = :$PORT" | grep -q . || break; sleep 0.25; done

nohup npx next start -p $PORT > "$SC/server.log" 2>&1 &
for i in $(seq 1 80); do
  sleep 0.5
  curl -sf -o /dev/null "http://localhost:$PORT/fr" && break
done

# The served HTML must reference a CSS chunk that exists in this build.
REF=$(curl -s "http://localhost:$PORT/fr" | grep -oE '/_next/static/chunks/[^"]+\.css' | head -1)
CODE=$(curl -s -o /dev/null -w '%{http_code}' "http://localhost:$PORT$REF")
TYPE=$(curl -sI "http://localhost:$PORT$REF" | grep -i '^content-type' | tr -d '\r')
echo "css: $REF -> HTTP $CODE ($TYPE)"
[ "$CODE" = "200" ] || { echo "STALE BUILD SERVED"; exit 1; }
echo "server ready on :$PORT"
