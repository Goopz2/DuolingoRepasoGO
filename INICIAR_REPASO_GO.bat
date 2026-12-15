@echo off
setlocal
chcp 65001 >nul
cd /d "%~dp0"
title Repaso GO V12

echo.
echo ==========================================
echo       REPASO GO V12 - INICIAR
echo ==========================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo [ERROR] Instala Node.js LTS y vuelve a intentarlo.
  pause
  exit /b 1
)

if not exist "node_modules\" (
  echo Instalando dependencias...
  call npm install
  if errorlevel 1 goto error
)

echo Validando proyecto...
call npm run check
if errorlevel 1 goto error

echo.
echo [OK] Proyecto validado.
start "Repaso GO V12" cmd /k "cd /d ""%~dp0"" && npm run dev"
timeout /t 3 /nobreak >nul
start "" "http://localhost:5173"
exit /b 0

:error
echo.
echo [ERROR] Copia el error de arriba si necesitas ayuda.
pause
exit /b 1
