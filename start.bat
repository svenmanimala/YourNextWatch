@echo off
setlocal
cd /d "%~dp0"

echo ================================================
echo   Starting YourNextWatch (FastAPI + Frontend)
echo ================================================

if exist ".venv\Scripts\python.exe" (
    set "PY_CMD=.venv\Scripts\python.exe"
) else (
    set "PY_CMD=python"
)

echo [1/2] Starting Python FastAPI ML backend on http://127.0.0.1:8765 ...
start "YourNextWatch Python ML Backend" cmd /k ""%PY_CMD%" -m uvicorn backend.main:app --host 127.0.0.1 --port 8765"

timeout /t 3 /nobreak >nul

echo [2/2] Starting Frontend + Express server on http://localhost:3000 ...
set "PYTHON_BACKEND_URL=http://127.0.0.1:8765"
start "" "http://localhost:3000"
npm run dev

endlocal
