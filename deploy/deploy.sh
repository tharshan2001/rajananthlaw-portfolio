#!/usr/bin/env bash
# Build the static site locally and publish it to the VPS.
# Usage: ./deploy/deploy.sh user@host
set -euo pipefail
TARGET="${1:?usage: deploy.sh user@host}"
REL="/var/www/rajananthlaw/releases/$(date +%Y%m%d%H%M%S)"

cd "$(dirname "$0")/.."
npm ci
NEXT_OUTPUT=export npm run build            # no BASE_PATH / DEMO: production, indexable
ssh "$TARGET" "mkdir -p '$REL'"
rsync -az --delete out/ "$TARGET:$REL/"
ssh "$TARGET" "ln -sfn '$REL' /var/www/rajananthlaw/current && ls -1dt /var/www/rajananthlaw/releases/* | tail -n +4 | xargs -r rm -rf"
echo "Deployed $REL"
