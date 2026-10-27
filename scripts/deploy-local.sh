#!/bin/bash
# Build and assemble a self-contained bundle, then swap it into place atomically.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
TARGET="${DEPLOY_DIR:-$HOME/villaslesetoiles-deploy}"
cd "$ROOT"

echo "==> building"
npm run build

echo "==> assembling standalone bundle"
STAGE="$(mktemp -d "${TARGET}.stage.XXXX")"
cp -a .next/standalone/. "$STAGE/"
# next build leaves these out of the standalone tree on purpose
mkdir -p "$STAGE/.next"
cp -a .next/static "$STAGE/.next/static"
cp -a public "$STAGE/public"

# Swap: keep the old bundle until the new one is fully staged.
if [ -d "$TARGET" ]; then
  rm -rf "$TARGET.old"
  mv "$TARGET" "$TARGET.old"
fi
mv "$STAGE" "$TARGET"
rm -rf "$TARGET.old"

echo "==> deployed to $TARGET ($(du -sh "$TARGET" | cut -f1))"

# Pick up the new bundle if the service is running.
if systemctl --user is-active --quiet villaslesetoiles.service; then
  systemctl --user restart villaslesetoiles.service
  echo "==> restarted villaslesetoiles.service"
  for i in $(seq 1 40); do
    sleep 0.5
    if curl -sf -o /dev/null "http://localhost:${PORT:-3010}/fr"; then
      echo "==> live on http://localhost:${PORT:-3010}/fr"; exit 0
    fi
  done
  echo "!! service did not answer after restart" >&2; exit 1
fi
