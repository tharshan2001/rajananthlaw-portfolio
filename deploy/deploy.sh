#!/usr/bin/env bash
# Build the static site locally and publish it to the VPS as a new release (no rsync needed on the server).
# Usage: ./deploy/deploy.sh user@host [/opt/rajananthlaw/site]
set -euo pipefail
TARGET="${1:?usage: deploy.sh user@host [remote-dir]}"
DIR="${2:-/opt/rajananthlaw/site}"
REL="$DIR/releases/$(date +%Y%m%d%H%M%S)"

cd "$(dirname "$0")/.."
npm ci
NEXT_OUTPUT=export npm run build            # no BASE_PATH / DEMO: production, indexable
COPYFILE_DISABLE=1 tar -C out -cf - . | ssh "$TARGET" "mkdir -p '$REL' && tar -C '$REL' -xf - \
  && ln -sfn 'releases/$(basename "$REL")' '$DIR/current' \
  && ls -1dt '$DIR'/releases/* | tail -n +4 | xargs -r rm -rf"
echo "Deployed $REL"
