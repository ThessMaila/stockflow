# StockFlow - Installation Automatique
Write-Host "Installation de StockFlow" -ForegroundColor Green
Write-Host "=========================" -ForegroundColor Green
Write-Host ""

$ErrorActionPreference = "Continue"

function Write-Step {
    param([string]$Message)
    Write-Host "[INFO] $Message" -ForegroundColor Cyan
}

function Write-OK {
    param([string]$Message)
    Write-Host "[OK] $Message" -ForegroundColor Green
}

# Verification PHP
Write-Step "Verification de PHP..."
try {
    $phpVersion = php -v 2>&1 | Select-Object -First 1
    Write-OK "PHP trouve"
} catch {
    Write-Host "[ERREUR] PHP non trouve" -ForegroundColor Red
    exit 1
}

# Verification Composer
Write-Step "Verification de Composer..."
try {
    composer --version 2>&1 | Out-Null
    Write-OK "Composer trouve"
} catch {
    Write-Host "[ERREUR] Composer non trouve" -ForegroundColor Red
    exit 1
}

# Verification Node.js
Write-Step "Verification de Node.js..."
try {
    node --version 2>&1 | Out-Null
    Write-OK "Node.js trouve"
} catch {
    Write-Host "[ERREUR] Node.js non trouve" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "=== BACKEND LARAVEL ===" -ForegroundColor Green
Write-Host ""

Set-Location backend

# Installer dependances
Write-Step "Installation des dependances PHP..."
composer install --no-interaction 2>&1 | Out-Null
Write-OK "Dependances installees"

# Configuration .env
Write-Step "Configuration environnement..."
$envContent = @"
APP_NAME=StockFlow
APP_ENV=local
APP_KEY=
APP_DEBUG=true
APP_URL=http://localhost:8000

LOG_CHANNEL=stack
LOG_LEVEL=debug

DB_CONNECTION=sqlite

BROADCAST_DRIVER=log
CACHE_DRIVER=file
FILESYSTEM_DISK=local
QUEUE_CONNECTION=sync
SESSION_DRIVER=file
SESSION_LIFETIME=120

SANCTUM_STATEFUL_DOMAINS=localhost:4200
SESSION_DOMAIN=localhost
"@

$envContent | Out-File -FilePath .env -Encoding UTF8 -Force
Write-OK "Fichier .env cree"

# Creer base de donnees SQLite
Write-Step "Creation base de donnees..."
if (-not (Test-Path database)) {
    New-Item -ItemType Directory -Path database -Force | Out-Null
}
New-Item -ItemType File -Path database\database.sqlite -Force | Out-Null
Write-OK "Base de donnees creee"

# Generer cle
Write-Step "Generation cle application..."
php artisan key:generate --force 2>&1 | Out-Null
Write-OK "Cle generee"

# Creer dossiers storage
Write-Step "Creation dossiers storage..."
$dirs = @(
    "storage\framework\cache\data",
    "storage\framework\sessions",
    "storage\framework\views",
    "storage\logs",
    "storage\app\public"
)
foreach ($dir in $dirs) {
    if (-not (Test-Path $dir)) {
        New-Item -ItemType Directory -Path $dir -Force | Out-Null
    }
}
Write-OK "Dossiers crees"

# Publier Spatie
Write-Step "Publication Spatie Permission..."
php artisan vendor:publish --provider="Spatie\Permission\PermissionServiceProvider" --force 2>&1 | Out-Null
Write-OK "Spatie publie"

# Migrations
Write-Step "Execution migrations..."
php artisan migrate --force 2>&1 | Out-Null
Write-OK "Migrations executees"

# Seeders
Write-Step "Creation donnees test..."
php artisan db:seed --force 2>&1 | Out-Null
Write-OK "Donnees creees"

# Lien storage
Write-Step "Creation lien storage..."
php artisan storage:link 2>&1 | Out-Null
Write-OK "Lien cree"

Write-Host ""
Write-OK "Backend configure!"
Write-Host ""

# Demarrer Laravel
Write-Step "Demarrage serveur Laravel..."
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD'; Write-Host 'Backend Laravel - http://localhost:8000' -ForegroundColor Green; php artisan serve"
Write-OK "Laravel demarre sur http://localhost:8000"

Set-Location ..

Write-Host ""
Write-Host "=== FRONTEND ANGULAR ===" -ForegroundColor Green
Write-Host ""

Set-Location frontend

# Installer npm
Write-Step "Installation npm (peut prendre du temps)..."
npm install 2>&1 | Out-Null
Write-OK "npm installe"

# Demarrer Angular
Write-Step "Demarrage serveur Angular..."
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD'; Write-Host 'Frontend Angular - http://localhost:4200' -ForegroundColor Green; ng serve --open"
Write-OK "Angular demarre sur http://localhost:4200"

Set-Location ..

Write-Host ""
Write-Host "==========================" -ForegroundColor Green
Write-Host "INSTALLATION TERMINEE!" -ForegroundColor Green
Write-Host "==========================" -ForegroundColor Green
Write-Host ""
Write-Host "Frontend: http://localhost:4200" -ForegroundColor Cyan
Write-Host "Backend:  http://localhost:8000" -ForegroundColor Cyan
Write-Host ""
Write-Host "Comptes de test:" -ForegroundColor Yellow
Write-Host "  Admin:   admin@stockflow.com / admin123"
Write-Host "  Vendeur: vendeur@stockflow.com / vendeur123"
Write-Host "  Client:  client@stockflow.com / client123"
Write-Host ""
Write-Host "Le navigateur va s'ouvrir automatiquement"
Write-Host "Les serveurs sont dans des fenetres separees"
Write-Host ""
pause
