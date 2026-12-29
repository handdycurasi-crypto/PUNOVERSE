@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
 echo Para emitir QR instala Node.js de https://nodejs.org/ o usa la laptop Linux.
 echo Para abrir solo el museo haz doble clic en index.html.
 pause
 exit /b 1
)
node servidor.cjs --abrir
pause
