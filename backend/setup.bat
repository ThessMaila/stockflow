@echo off
echo ========================================
echo Configuration Backend StockFlow
echo ========================================
echo.

echo Nettoyage cache...
php artisan config:clear
php artisan cache:clear

echo.
echo Generation cle...
php artisan key:generate --force

echo.
echo Execution migrations...
php artisan migrate --force

echo.
echo Creation donnees test...
php artisan db:seed --force

echo.
echo Creation lien storage...
php artisan storage:link

echo.
echo ========================================
echo Configuration terminee!
echo ========================================
echo.
echo Demarrage serveur...
php artisan serve

pause
