#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"

echo "================================================"
echo "  Starting YourNextWatch on http://localhost:3000"
echo "================================================"

if [ ! -d "node_modules" ]; then
  echo "Installing dependencies..."
  npm install
fi

if command -v open >/dev/null 2>&1; then
  (sleep 2 && open "http://localhost:3000") &
elif command -v xdg-open >/dev/null 2>&1; then
  (sleep 2 && xdg-open "http://localhost:3000") &
fi

npm run dev
