# 📘 Guide d'installation - StockFlow

## 🎯 Prérequis

Avant de commencer, assurez-vous d'avoir installé :

- **Node.js** 18+ ([Télécharger](https://nodejs.org/))
- **PHP** 8.1+ ([Télécharger](https://www.php.net/downloads))
- **Composer** ([Télécharger](https://getcomposer.org/))
- **MySQL** 8.0+ ou **MariaDB** 10.3+
- **Angular CLI** (sera installé automatiquement)

## 🚀 Installation rapide

### Windows

```powershell
# Cloner le projet
git clone https://gitlab.com/votre-username/stockflow.git
cd stockflow

# Lancer le script de démarrage
.\start.ps1
```

### Linux / Mac

```bash
# Cloner le projet
git clone https://gitlab.com/votre-username/stockflow.git
cd stockflow

# Rendre le script exécutable
chmod +x start.sh

# Lancer le script de démarrage
./start.sh
```

## 📦 Installation manuelle

### 1. Backend Laravel

```bash
cd backend

# Installer les dépendances
composer install

# Copier le fichier d'environnement
cp .env.example .env

# Configurer la base de données dans .env
# DB_DATABASE=stockflow
# DB_USERNAME=root
# DB_PASSWORD=

# Générer la clé d'application
php artisan key:generate

# Exécuter les migrations
php artisan migrate

# Installer Spatie Permission
php artisan vendor:publish --provider="Spatie\Permission\PermissionServiceProvider"

# Créer les données de test
php artisan db:seed

# Créer le lien de stockage
php artisan storage:link

# Démarrer le serveur
php artisan serve
```

### 2. Frontend Angular

```bash
cd frontend

# Installer les dépendances
npm install

# Démarrer le serveur de développement
ng serve
```

## 🐳 Installation avec Docker

```bash
# Démarrer tous les services
docker-compose up -d

# Vérifier les logs
docker-compose logs -f

# Arrêter les services
docker-compose down
```

## 🌐 Accès à l'application

- **Frontend**: http://localhost:4200
- **Backend API**: http://localhost:8000
- **Base de données**: localhost:3306

## 👥 Comptes de test

### Administrateur
- **Email**: admin@stockflow.com
- **Mot de passe**: admin123
- **Permissions**: Accès complet

### Vendeur
- **Email**: vendeur@stockflow.com
- **Mot de passe**: vendeur123
- **Permissions**: Gestion produits et commandes

### Client
- **Email**: client@stockflow.com
- **Mot de passe**: client123
- **Permissions**: Consultation et commandes

## ⚙️ Configuration

### Backend (.env)

```env
APP_NAME=StockFlow
APP_URL=http://localhost:8000

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=stockflow
DB_USERNAME=root
DB_PASSWORD=

# Pusher (optionnel pour temps réel)
PUSHER_APP_ID=your_app_id
PUSHER_APP_KEY=your_app_key
PUSHER_APP_SECRET=your_app_secret
PUSHER_APP_CLUSTER=mt1
```

### Frontend (environment.ts)

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8000/api',
  pusher: {
    key: 'your_app_key',
    cluster: 'mt1',
    encrypted: true
  }
};
```

## 🔧 Dépannage

### Erreur: "Class 'Spatie\Permission\...' not found"

```bash
cd backend
composer require spatie/laravel-permission
php artisan vendor:publish --provider="Spatie\Permission\PermissionServiceProvider"
php artisan migrate
```

### Erreur: "CORS policy"

Vérifiez que `config/cors.php` contient :

```php
'paths' => ['api/*'],
'allowed_origins' => ['http://localhost:4200'],
```

### Erreur: "Storage link already exists"

```bash
cd backend
rm public/storage
php artisan storage:link
```

### Port déjà utilisé

```bash
# Backend sur un autre port
php artisan serve --port=8001

# Frontend sur un autre port
ng serve --port=4201
```

## 📊 Base de données

### Créer la base de données

```sql
CREATE DATABASE stockflow CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### Réinitialiser la base de données

```bash
cd backend
php artisan migrate:fresh --seed
```

## 🎨 Personnalisation

### Changer les couleurs (Frontend)

Modifiez `frontend/src/styles.scss` :

```scss
:root {
  --primary-color: #007bff;
  --secondary-color: #6c757d;
  --success-color: #28a745;
  --danger-color: #dc3545;
}
```

### Ajouter un nouveau rôle (Backend)

```php
use Spatie\Permission\Models\Role;

Role::create(['name' => 'manager']);
```

## 📚 Documentation API

Une fois le backend démarré, accédez à :
- http://localhost:8000/api

## 🔒 Sécurité en production

1. Changez `APP_DEBUG=false` dans `.env`
2. Générez une nouvelle `APP_KEY`
3. Configurez HTTPS
4. Utilisez des mots de passe forts
5. Configurez les sauvegardes de base de données

## 🆘 Support

Pour toute question ou problème :
1. Consultez la documentation
2. Vérifiez les logs : `backend/storage/logs/laravel.log`
3. Ouvrez une issue sur GitLab

## ✅ Checklist de déploiement

- [ ] Base de données créée
- [ ] Variables d'environnement configurées
- [ ] Migrations exécutées
- [ ] Seeders exécutés
- [ ] Lien de stockage créé
- [ ] Frontend build en production
- [ ] HTTPS configuré
- [ ] Sauvegardes configurées
