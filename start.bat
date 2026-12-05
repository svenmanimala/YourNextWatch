@echo off
setlocal
cd /d "%~dp0"

echo ================================================
echo   Starting YourNextWatch on http://localhost:3000
echo ================================================

if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
)

start "" "http://localhost:3000"
npm run dev

endlocal
