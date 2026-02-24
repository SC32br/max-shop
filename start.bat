@echo off
cd /d "%~dp0"
if not exist "package.json" (
    echo ERROR: package.json not found. Run this bat from MAX_APP folder.
    pause
    exit /b 1
)

echo Freeing port 5173...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":5173"') do taskkill /f /pid %%a 2>nul
timeout /t 2 /nobreak >nul

echo.
echo Starting Vite. One window. Browser will open automatically.
echo Do NOT close this window.
echo.
call npm run dev:open
pause
