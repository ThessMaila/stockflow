# ========================================
# StockFlow - Installation Automatique
# ========================================

Write-Host "🚀 Installation automatique de StockFlow" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

$ErrorActionPreference = "Stop"

# Fonction pour afficher les messages
function Write-Step {
    param([string]$Message)
    Write-Host "▶ $Message" -ForegroundColor Cyan
}

function Write-Success {
    param([string]$Message)
    Write-Host "✓ $Message" -ForegroundColor Green
}

function Write-Error {
    param([string]$Message)
    Write-Host "✗ $Message" -ForegroundColor Red
}

# Vérifier PHP
Write-Step "Vérification de PHP..."
try {
    $phpVersion = php -v 2>&1 | Select-Object -First 1
    Write-Success "PHP trouvé: $phpVersion"
} catch {
    Write-Error "PHP n'est pas installé ou n'est pas dans le PATH"
    exit 1
}

# Vérifier Composer
Write-Step "Vérification de Composer..."
try {
    $composerVersion = composer --version 2>&1 | Select-Object -First 1
    Write-Success "Composer trouvé: $composerVersion"
} catch {
    Write-Error "Composer n'est pas installé"
    exit 1
}

# Vérifier Node.js
Write-Step "Vérification de Node.js..."
try {
    $nodeVersion = node --version
    Write-Success "Node.js trouvé: $nodeVersion"
} catch {
    Write-Error "Node.js n'est pas installé"
    exit 1
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "📦 Installation du Backend Laravel" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

Set-Location backend

# Installer les dépendances Composer
Write-Step "Installation des dépendances PHP..."
composer install --no-interaction --prefer-dist 2>&1 | Out-Null
Write-Success "Dépendances PHP installées"

# Créer le fichier .env
Write-Step "Configuration de l'environnement..."
if (-not (Test-Path .env)) {
    Copy-Item .env.example .env -ErrorAction SilentlyContinue
}

# Configuration .env pour SQLite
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

PUSHER_APP_ID=
PUSHER_APP_KEY=
PUSHER_APP_SECRET=
PUSHER_APP_CLUSTER=mt1
"@

$envContent | Out-File -FilePath .env -Encoding UTF8
Write-Success "Fichier .env configuré avec SQLite"

# Créer le fichier de base de données SQLite
Write-Step "Création de la base de données SQLite..."
$dbPath = "database\database.sqlite"
if (-not (Test-Path database)) {
    New-Item -ItemType Directory -Path database -Force | Out-Null
}
if (-not (Test-Path $dbPath)) {
    New-Item -ItemType File -Path $dbPath -Force | Out-Null
}
Write-Success "Base de données SQLite créée"

# Générer la clé d'application
Write-Step "Génération de la clé d'application..."
php artisan key:generate --force 2>&1 | Out-Null
Write-Success "Clé d'application générée"

# Créer les dossiers de storage
Write-Step "Création des dossiers de stockage..."
$storageDirs = @(
    "storage\framework\cache\data",
    "storage\framework\sessions",
    "storage\framework\views",
    "storage\logs",
    "storage\app\public"
)
foreach ($dir in $storageDirs) {
    if (-not (Test-Path $dir)) {
        New-Item -ItemType Directory -Path $dir -Force | Out-Null
    }
}
Write-Success "Dossiers de stockage créés"

# Publier les fichiers de Spatie Permission
Write-Step "Publication des fichiers Spatie Permission..."
php artisan vendor:publish --provider="Spatie\Permission\PermissionServiceProvider" --force 2>&1 | Out-Null
Write-Success "Fichiers Spatie Permission publiés"

# Exécuter les migrations
Write-Step "Exécution des migrations..."
php artisan migrate --force 2>&1 | Out-Null
Write-Success "Migrations exécutées"

# Exécuter les seeders
Write-Step "Création des données de test..."
php artisan db:seed --force 2>&1 | Out-Null
Write-Success "Données de test créées"

# Créer le lien de stockage
Write-Step "Création du lien de stockage..."
php artisan storage:link 2>&1 | Out-Null
Write-Success "Lien de stockage créé"

# Optimiser l'application
Write-Step "Optimisation de l'application..."
php artisan config:cache 2>&1 | Out-Null
php artisan route:cache 2>&1 | Out-Null
Write-Success "Application optimisée"

Write-Host ""
Write-Success "✅ Backend Laravel configuré avec succès!"
Write-Host ""

# Démarrer le serveur Laravel en arrière-plan
Write-Step "Démarrage du serveur Laravel..."
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD'; Write-Host '🔧 Backend Laravel - http://localhost:8000' -ForegroundColor Green; php artisan serve"
Write-Success "Serveur Laravel démarré sur http://localhost:8000"

Set-Location ..

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "🎨 Installation du Frontend Angular" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

Set-Location frontend

# Installer les dépendances npm
Write-Step "Installation des dépendances npm (cela peut prendre quelques minutes)..."
npm install --silent 2>&1 | Out-Null
Write-Success "Dépendances npm installées"

# Démarrer le serveur Angular en arrière-plan
Write-Step "Démarrage du serveur Angular..."
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD'; Write-Host '🎨 Frontend Angular - http://localhost:4200' -ForegroundColor Green; ng serve --open"
Write-Success "Serveur Angular démarré sur http://localhost:4200"

Set-Location ..

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "🎉 Installation terminée avec succès!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "📱 Frontend: http://localhost:4200" -ForegroundColor Cyan
Write-Host "🔧 Backend:  http://localhost:8000" -ForegroundColor Cyan
Write-Host ""
Write-Host "👥 Comptes de test:" -ForegroundColor Yellow
Write-Host "   Admin:   admin@stockflow.com / admin123" -ForegroundColor White
Write-Host "   Vendeur: vendeur@stockflow.com / vendeur123" -ForegroundColor White
Write-Host "   Client:  client@stockflow.com / client123" -ForegroundColor White
Write-Host ""
Write-Host "💡 Le navigateur va s'ouvrir automatiquement" -ForegroundColor Yellow
Write-Host "💡 Les serveurs s'exécutent dans des fenêtres séparées" -ForegroundColor Yellow
Write-Host ""
Write-Host "Appuyez sur une touche pour fermer cette fenêtre..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey('NoEcho,IncludeKeyDown')
