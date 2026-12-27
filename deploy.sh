#!/usr/bin/env bash
# Build here, send the image to the home server and restart the site.
# The server keeps its own ~/portfolio/portfolio.env: this script never overwrites it.
set -euo pipefail
cd "$(dirname "$0")"

SERVER="${SERVER:-fhima@100.72.95.78}"
URL="https://malekfhima.lleyn-frog.ts.net"

echo "== 1/4 Checks"
npm run typecheck
npm run lint
npm test

echo "== 2/4 Build"
docker build -t circuit-os --build-arg NEXT_PUBLIC_SITE_URL="$URL" .

echo "== 3/4 Send to $SERVER"
# Keep the running version as circuit-os:previous, for a quick way back.
ssh "$SERVER" 'docker rmi circuit-os:previous >/dev/null 2>&1 || true; docker tag circuit-os circuit-os:previous 2>/dev/null || true'
docker save circuit-os | gzip | ssh "$SERVER" 'gunzip | docker load'
scp -r deploy/compose.yml deploy/ts "$SERVER":portfolio/

echo "== 4/4 Restart"
ssh "$SERVER" 'cd ~/portfolio && docker compose up -d'
echo "Done: $URL"
