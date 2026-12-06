#!/usr/bin/env bash
# Usage: ./set-base-url.sh https://new-domain.example/
# Replaces the site base URL in every text file of the site (all pages and machine-readable files).
set -euo pipefail
OLD="https://jetpunk3000.github.io/"
NEW="${1:?give the new base URL, with a trailing slash}"
cd "$(dirname "$0")"
grep -rlI --exclude=set-base-url.sh --exclude-dir=.git -F "$OLD" . | while read -r f; do
  sed -i.bak "s#${OLD}#${NEW}#g" "$f" && rm -f "$f.bak"; echo "updated $f"
done
sed -i.bak "s#^OLD=.*#OLD=\"${NEW}\"#" set-base-url.sh && rm -f set-base-url.sh.bak
