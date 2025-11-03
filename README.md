# StockFlow - Application de Gestion de Magasin

## 📋 Vue d'ensemble

StockFlow est une application n-tiers complète pour la gestion des stocks, ventes et commandes d'un magasin. L'application permet de suivre en temps réel les produits, gérer les commandes et analyser les ventes.

## 🏗️ Architecture n-tiers

### 1. Couche Présentation (Frontend)
- **Technologie**: Angular 17+ avec TypeScript
- **Port**: 4200 (développement) / 80 (production)
- **Fonctionnalités**: Dashboard dynamique, graphiques temps réel, gestion des stocks

### 2. Couche Logique Métier (Backend)
- **Technologie**: Laravel 10+ avec PHP 8.1+
- **Port**: 8000
- **Fonctionnalités**: API REST, authentification avec rôles, vérification des stocks

### 3. Couche Données (Base de données)
- **Technologie**: MySQL 8.0
- **Port**: 3306
- **Fonctionnalités**: Stockage des produits, commandes, clients, transactions

## 🎯 Fonctionnalités

### Authentification et Rôles
- **Admin**: Accès complet (gestion produits, commandes, clients, statistiques)
- **Vendeur**: Gestion des commandes et consultation des stocks
- **Client**: Consultation des produits et passage de commandes

### Gestion des Produits
- CRUD complet (Créer, Lire, Modifier, Supprimer)
- Suivi des stocks en temps réel
- Alertes de stock faible
- Catégories de produits

### Gestion des Commandes
- Création de commandes
- Suivi du statut (en attente, confirmée, expédiée, livrée)
- Historique des commandes
- Vérification automatique des stocks

### Gestion des Clients
- CRUD clients
- Historique des achats
- Profil client détaillé

### Tableau de bord
- Graphiques des ventes journalières (Chart.js)
- Statistiques en temps réel
- Produits les plus vendus
- Chiffre d'affaires

### Temps réel
- Mises à jour automatiques via Pusher
- Notifications de nouvelles commandes
- Alertes de stock

## 🚀 Démarrage rapide

### Option 1: Script de démarrage (Recommandé)
```bash
# Windows
.\start.ps1

# Linux/Mac
chmod +x start.sh
./start.sh
```

### Option 2: Docker
```bash
docker-compose up -d
```

## 🌐 Accès aux services

- **Frontend**: http://localhost:4200
- **Backend API**: http://localhost:8000
- **Base de données**: localhost:3306

## 👥 Comptes de test

### Admin
- **Email**: admin@stockflow.com
- **Mot de passe**: admin123

### Vendeur
- **Email**: vendeur@stockflow.com
- **Mot de passe**: vendeur123

### Client
- **Email**: client@stockflow.com
- **Mot de passe**: client123

## 📊 Technologies utilisées

### Frontend
- Angular 17+
- TypeScript
- Bootstrap 5
- Chart.js
- RxJS (rechargement automatique)
- Pusher (temps réel)

### Backend
- Laravel 10+
- PHP 8.1+
- Laravel Sanctum (authentification)
- Pusher PHP Server
- Spatie Laravel Permission (rôles)

### Base de données
- MySQL 8.0
- Migrations Laravel
- Seeders pour données de test

## 📁 Structure du projet

```
stockflow/
├── backend/              # API Laravel
│   ├── app/
│   │   ├── Http/Controllers/Api/
│   │   ├── Models/
│   │   └── Policies/
│   ├── database/
│   │   ├── migrations/
│   │   └── seeders/
│   └── routes/api.php
├── frontend/            # Application Angular
│   ├── src/app/
│   │   ├── components/
│   │   ├── services/
│   │   ├── guards/
│   │   └── interceptors/
│   └── angular.json
├── docs/                # Documentation
├── docker-compose.yml   # Configuration Docker
└── start.ps1           # Script de démarrage
```

## 🔒 Sécurité

- Authentification JWT via Laravel Sanctum
- Système de rôles et permissions
- Validation des données côté serveur et client
- Protection CSRF
- CORS configuré

## 📈 Évolutions futures

- Application mobile
- Système de facturation
- Gestion des fournisseurs
- Inventaire multi-magasins
- Rapports PDF

## 📄 Licence

MIT License
