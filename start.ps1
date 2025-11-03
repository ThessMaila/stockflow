# StockFlow - Script de démarrage pour Windows
# Ce script démarre tous les services nécessaires pour StockFlow

Write-Host "🚀 Démarrage de StockFlow - Application de Gestion de Magasin" -ForegroundColor Green
Write-Host "================================================================" -ForegroundColor Green
Write-Host ""

# Fonction pour afficher les messages colorés
function Write-Status {
    param([string]$Message)
    Write-Host "[INFO] $Message" -ForegroundColor Blue
}

function Write-Success {
    param([string]$Message)
    Write-Host "[SUCCESS] $Message" -ForegroundColor Green
}

function Write-Warning {
    param([string]$Message)
    Write-Host "[WARNING] $Message" -ForegroundColor Yellow
}

function Write-Error {
    param([string]$Message)
    Write-Host "[ERROR] $Message" -ForegroundColor Red
}

# Vérifier les prérequis
Write-Status "Vérification des prérequis..."

# Vérifier Node.js
try {
    $nodeVersion = node --version
    Write-Success "Node.js installé: $nodeVersion"
} catch {
    Write-Error "Node.js n'est pas installé. Veuillez l'installer depuis https://nodejs.org/"
    exit 1
}

# Vérifier PHP
try {
    $phpVersion = php --version | Select-Object -First 1
    Write-Success "PHP installé: $phpVersion"
} catch {
    Write-Error "PHP n'est pas installé. Veuillez l'installer."
    exit 1
}

# Vérifier Composer
try {
    $composerVersion = composer --version | Select-Object -First 1
    Write-Success "Composer installé: $composerVersion"
} catch {
    Write-Error "Composer n'est pas installé. Veuillez l'installer depuis https://getcomposer.org/"
    exit 1
}

# Vérifier Angular CLI
try {
    $ngVersion = ng version 2>&1 | Select-Object -First 1
    Write-Success "Angular CLI installé"
} catch {
    Write-Warning "Angular CLI n'est pas installé. Installation..."
    npm install -g @angular/cli
}

Write-Success "Tous les prérequis sont installés"
Write-Host ""

# Fonction pour démarrer le backend Laravel
function Start-Backend {
    Write-Status "Démarrage du backend Laravel..."
    
    Set-Location backend
    
    # Vérifier si .env existe
    if (-not (Test-Path .env)) {
        Write-Warning "Fichier .env manquant. Copie depuis .env.example..."
        Copy-Item .env.example .env
        Write-Warning "Veuillez configurer votre base de données dans le fichier .env"
    }
    
    # Installer les dépendances si nécessaire
    if (-not (Test-Path vendor)) {
        Write-Status "Installation des dépendances Composer..."
        composer install --no-interaction
    }
    
    # Générer la clé d'application si nécessaire
    $envContent = Get-Content .env -Raw
    if ($envContent -notmatch "APP_KEY=base64:" -or $envContent -match "APP_KEY=$") {
        Write-Status "Génération de la clé d'application..."
        php artisan key:generate
    }
    
    # Exécuter les migrations
    Write-Status "Exécution des migrations de base de données..."
    php artisan migrate --force
    
    # Installer Spatie Permission
    Write-Status "Installation de Spatie Permission..."
    php artisan vendor:publish --provider="Spatie\Permission\PermissionServiceProvider"
    
    # Exécuter les seeders
    Write-Status "Création des données de test..."
    php artisan db:seed --force
    
    # Créer le lien de stockage
    Write-Status "Création du lien de stockage..."
    php artisan storage:link
    
    # Démarrer le serveur Laravel
    Write-Status "Démarrage du serveur Laravel sur http://localhost:8000..."
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD'; php artisan serve"
    
    Set-Location ..
    Write-Success "Backend Laravel démarré"
}

# Fonction pour démarrer le frontend Angular
function Start-Frontend {
    Write-Status "Démarrage du frontend Angular..."
    
    Set-Location frontend
    
    # Installer les dépendances si nécessaire
    if (-not (Test-Path node_modules)) {
        Write-Status "Installation des dépendances npm..."
        npm install
    }
    
    # Démarrer le serveur Angular
    Write-Status "Démarrage du serveur Angular sur http://localhost:4200..."
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD'; ng serve"
    
    Set-Location ..
    Write-Success "Frontend Angular démarré"
}

# Démarrer tous les services
Start-Backend
Start-Sleep -Seconds 5
Start-Frontend

# Afficher les informations de connexion
Write-Host ""
Write-Host "🎉 StockFlow est maintenant démarré !" -ForegroundColor Green
Write-Host "======================================" -ForegroundColor Green
Write-Host ""
Write-Host "📱 Frontend Angular: http://localhost:4200" -ForegroundColor Cyan
Write-Host "🔧 Backend Laravel:  http://localhost:8000" -ForegroundColor Cyan
Write-Host "📊 API Documentation: http://localhost:8000/api" -ForegroundColor Cyan
Write-Host ""
Write-Host "👥 Comptes de test:" -ForegroundColor Yellow
Write-Host "   Admin:   admin@stockflow.com / admin123" -ForegroundColor White
Write-Host "   Vendeur: vendeur@stockflow.com / vendeur123" -ForegroundColor White
Write-Host "   Client:  client@stockflow.com / client123" -ForegroundColor White
Write-Host ""
Write-Host "💡 Les services s'exécutent dans des fenêtres séparées" -ForegroundColor Yellow
Write-Host "💡 Fermez les fenêtres PowerShell pour arrêter les services" -ForegroundColor Yellow
Write-Host ""
Write-Host "✅ Installation terminée avec succès!" -ForegroundColor Green
