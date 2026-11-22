#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"

echo "================================================"
echo "  Starting YourNextWatch (FastAPI + Frontend)"
echo "================================================"

if [ -x ".venv/bin/python" ]; then
  PY_CMD=".venv/bin/python"
else
  PY_CMD="python3"
fi

echo "[1/2] Starting Python FastAPI ML backend on http://127.0.0.1:8765 ..."
"$PY_CMD" -m uvicorn backend.main:app --host 127.0.0.1 --port 8765 &
PY_PID=$!

cleanup() {
  echo ""
  echo "Stopping Python FastAPI backend (PID $PY_PID)..."
  kill "$PY_PID" 2>/dev/null || true
}
trap cleanup EXIT INT TERM

sleep 3

echo "[2/2] Starting Frontend + Express server on http://localhost:3000 ..."
export PYTHON_BACKEND_URL="http://127.0.0.1:8765"

if command -v open >/dev/null 2>&1; then
  (sleep 2 && open "http://localhost:3000") &
elif command -v xdg-open >/dev/null 2>&1; then
  (sleep 2 && xdg-open "http://localhost:3000") &
fi

npm run dev
