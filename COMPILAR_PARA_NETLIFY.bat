@echo off
setlocal
chcp 65001 >nul
cd /d "%~dp0"
title Repaso GO V12 - Build

if not exist "node_modules\" (
  call npm install
  if errorlevel 1 goto error
)

call npm run check
if errorlevel 1 goto error

echo.
echo ==========================================
echo  LISTO - carpeta dist generada para Netlify
 echo ==========================================
pause
exit /b 0

:error
echo [ERROR] No se pudo validar/compilar.
pause
exit /b 1
