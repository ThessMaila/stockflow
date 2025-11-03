# Script de correction rapide
Write-Host "Correction des problemes..." -ForegroundColor Yellow
Write-Host ""

# Creer dossiers manquants backend
Write-Host "1. Creation dossiers backend..." -ForegroundColor Cyan
$backendDirs = @(
    "backend\bootstrap\cache",
    "backend\storage\framework\cache\data",
    "backend\storage\framework\sessions",
    "backend\storage\framework\views",
    "backend\storage\logs",
    "backend\storage\app\public"
)

foreach ($dir in $backendDirs) {
    if (-not (Test-Path $dir)) {
        New-Item -ItemType Directory -Path $dir -Force | Out-Null
        Write-Host "  Cree: $dir" -ForegroundColor Green
    }
}

# Creer base de donnees SQLite
Write-Host ""
Write-Host "2. Creation base de donnees SQLite..." -ForegroundColor Cyan
if (-not (Test-Path "backend\database")) {
    New-Item -ItemType Directory -Path "backend\database" -Force | Out-Null
}
if (-not (Test-Path "backend\database\database.sqlite")) {
    New-Item -ItemType File -Path "backend\database\database.sqlite" -Force | Out-Null
    Write-Host "  Base de donnees creee" -ForegroundColor Green
}

# Reinstaller backend
Write-Host ""
Write-Host "3. Reinstallation backend..." -ForegroundColor Cyan
Set-Location backend
composer install --no-interaction
php artisan key:generate --force
php artisan vendor:publish --provider="Spatie\Permission\PermissionServiceProvider" --force
php artisan migrate --force
php artisan db:seed --force
php artisan storage:link
Set-Location ..
Write-Host "  Backend OK" -ForegroundColor Green

# Reinstaller frontend
Write-Host ""
Write-Host "4. Reinstallation frontend..." -ForegroundColor Cyan
Set-Location frontend
npm install
Set-Location ..
Write-Host "  Frontend OK" -ForegroundColor Green

Write-Host ""
Write-Host "================================" -ForegroundColor Green
Write-Host "CORRECTION TERMINEE!" -ForegroundColor Green
Write-Host "================================" -ForegroundColor Green
Write-Host ""
Write-Host "Maintenant lancez:" -ForegroundColor Yellow
Write-Host ""
Write-Host "  Terminal 1: cd backend && php artisan serve" -ForegroundColor Cyan
Write-Host "  Terminal 2: cd frontend && ng serve" -ForegroundColor Cyan
Write-Host ""
pause
