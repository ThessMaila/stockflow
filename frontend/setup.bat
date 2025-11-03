@echo off
echo ========================================
echo Configuration Frontend StockFlow
echo ========================================
echo.

echo Nettoyage...
if exist node_modules rmdir /s /q node_modules
if exist package-lock.json del package-lock.json

echo.
echo Installation dependances...
call npm install --legacy-peer-deps

echo.
echo ========================================
echo Configuration terminee!
echo ========================================
echo.
echo Demarrage serveur...
call ng serve --open

pause
