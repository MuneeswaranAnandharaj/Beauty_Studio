@echo off
setlocal
title Svara Bridal Atelier - Local Server
cd /d "%~dp0"

echo ==================================================
echo   Svara Bridal Atelier - Local React Server
echo ==================================================
echo.

where npm.cmd >nul 2>&1
if errorlevel 1 (
  echo [Error] Node.js / npm was not found in PATH.
  echo Please install Node.js from https://nodejs.org/ and try again.
  echo.
  pause
  exit /b 1
)

if not exist "node_modules\" (
  echo Installing dependencies for first-time setup...
  call npm.cmd install
  if errorlevel 1 (
    echo.
    echo [Error] npm install failed. Check your internet connection and try again.
    pause
    exit /b 1
  )
  echo.
)

echo Starting Vite server and opening your browser...
echo Press Ctrl+C in this window to stop the server.
echo.
call npm.cmd run dev -- --open

if errorlevel 1 (
  echo.
  echo [Error] The server exited unexpectedly.
  pause
)
endlocal
