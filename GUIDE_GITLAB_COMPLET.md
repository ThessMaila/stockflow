# 🚀 Guide Complet GitLab - StockFlow

## 📚 Table des matières
1. [Inscription sur GitLab](#1-inscription-sur-gitlab)
2. [Configuration initiale](#2-configuration-initiale)
3. [Création du projet](#3-création-du-projet)
4. [Configuration Git local](#4-configuration-git-local)
5. [Premier push](#5-premier-push)
6. [Fonctionnalités GitLab](#6-fonctionnalités-gitlab)
7. [Collaboration](#7-collaboration)
8. [CI/CD](#8-cicd)
9. [Déploiement](#9-déploiement)

---

## 1. Inscription sur GitLab

### Étape 1.1 : Créer un compte
1. Allez sur **https://gitlab.com**
2. Cliquez sur **"Register"** (S'inscrire) en haut à droite
3. Remplissez le formulaire :
   - **First name** : Jessica (votre prénom)
   - **Last name** : Djekompte (votre nom)
   - **Username** : `djekomptejessica` (ou celui de votre choix)
   - **Email** : Votre email
   - **Password** : Un mot de passe fort (min 8 caractères)
4. Cochez "I'm not a robot"
5. Cliquez sur **"Register"**

### Étape 1.2 : Vérifier votre email
1. Allez dans votre boîte mail
2. Ouvrez l'email de GitLab
3. Cliquez sur **"Confirm your account"**
4. Vous serez redirigé vers GitLab

### Étape 1.3 : Compléter votre profil
1. GitLab vous demandera quelques informations :
   - **Role** : Developer
   - **Who will be using GitLab** : Just me (ou votre équipe)
   - **What would you like to do** : Create a new project
2. Cliquez sur **"Get started"**

---

## 2. Configuration initiale

### Étape 2.1 : Configurer votre profil
1. Cliquez sur votre **avatar** en haut à droite
2. Sélectionnez **"Preferences"**
3. Dans **"Profile"** :
   - Ajoutez une photo de profil (optionnel)
   - Vérifiez votre nom d'utilisateur
   - Ajoutez une bio (optionnel)
4. Cliquez sur **"Update profile settings"**

### Étape 2.2 : Configurer SSH (Recommandé)
**Pourquoi SSH ?** Plus sécurisé et pas besoin de taper le mot de passe à chaque push.

#### Sur Windows :

1. **Ouvrir PowerShell** (ou Git Bash si installé)

2. **Générer une clé SSH** :
```powershell
ssh-keygen -t ed25519 -C "votre-email@example.com"
```

3. Appuyez sur **Entrée** 3 fois (accepter l'emplacement par défaut et pas de passphrase)

4. **Copier la clé publique** :
```powershell
cat ~/.ssh/id_ed25519.pub
```

5. **Ajouter la clé sur GitLab** :
   - Allez sur GitLab → Avatar → **Preferences**
   - Menu gauche → **SSH Keys**
   - Collez la clé dans le champ **"Key"**
   - Titre : `Mon PC Windows`
   - Cliquez sur **"Add key"**

6. **Tester la connexion** :
```powershell
ssh -T git@gitlab.com
```
Vous devriez voir : `Welcome to GitLab, @votre-username!`

---

## 3. Création du projet

### Étape 3.1 : Créer un nouveau projet
1. Sur la page d'accueil GitLab, cliquez sur **"New project"** (ou le bouton **+** en haut)
2. Sélectionnez **"Create blank project"**

### Étape 3.2 : Configurer le projet
Remplissez les informations :

- **Project name** : `StockFlow`
- **Project URL** : Laissez votre username, le slug sera automatiquement `stockflow`
- **Project slug** : `stockflow` (généré automatiquement)
- **Visibility Level** :
  - ✅ **Private** : Seulement vous et les personnes invitées (RECOMMANDÉ)
  - ⚠️ **Internal** : Tous les utilisateurs connectés à GitLab
  - ⚠️ **Public** : Tout le monde sur Internet
- **Project description** : 
  ```
  Application de gestion de stock avec Laravel 9 et Angular 17
  Système de commandes, gestion produits, rôles (admin/vendeur/client)
  ```
- **Initialize repository with a README** : ❌ Décochez (on a déjà du code)

3. Cliquez sur **"Create project"**

### Étape 3.3 : Page du projet créé
Vous verrez une page avec des instructions. **Ne les suivez pas encore**, on va le faire ensemble.

---

## 4. Configuration Git local

### Étape 4.1 : Vérifier Git
Ouvrez PowerShell dans le dossier du projet :

```powershell
cd c:\Users\jessi\demo-gitlab\stockflow
git --version
```

Si Git n'est pas installé, téléchargez-le sur **https://git-scm.com/download/win**

### Étape 4.2 : Configurer Git (première fois seulement)
```powershell
git config --global user.name "Jessica Djekomp"
git config --global user.email "votre-email@example.com"
```

### Étape 4.3 : Créer un fichier .gitignore
Ce fichier dit à Git quels fichiers **ne pas** envoyer sur GitLab.

Créez le fichier `.gitignore` à la racine du projet avec ce contenu :

```gitignore
# Backend Laravel
/backend/vendor/
/backend/node_modules/
/backend/.env
/backend/.env.backup
/backend/.phpunit.result.cache
/backend/Homestead.json
/backend/Homestead.yaml
/backend/npm-debug.log
/backend/yarn-error.log
/backend/.idea
/backend/.vscode
/backend/storage/*.key
/backend/storage/app/*
!/backend/storage/app/.gitignore
/backend/storage/framework/cache/*
!/backend/storage/framework/cache/.gitignore
/backend/storage/framework/sessions/*
!/backend/storage/framework/sessions/.gitignore
/backend/storage/framework/testing/*
!/backend/storage/framework/testing/.gitignore
/backend/storage/framework/views/*
!/backend/storage/framework/views/.gitignore
/backend/storage/logs/*
!/backend/storage/logs/.gitignore
/backend/public/hot
/backend/public/storage

# Frontend Angular
/frontend/node_modules/
/frontend/dist/
/frontend/.angular/
/frontend/.env
/frontend/.env.local
/frontend/.env.production
/frontend/npm-debug.log
/frontend/yarn-error.log
/frontend/.idea
/frontend/.vscode

# OS
.DS_Store
Thumbs.db
*.log

# IDE
.idea/
.vscode/
*.swp
*.swo
*~
```

### Étape 4.4 : Créer un README.md
Créez `README.md` à la racine avec ce contenu :

```markdown
# 🛒 StockFlow - Système de Gestion de Stock

Application web de gestion de stock et de commandes pour le Burkina Faso.

## 🚀 Technologies

- **Backend** : Laravel 9 (PHP 8.1)
- **Frontend** : Angular 17
- **Base de données** : MySQL
- **Authentification** : Laravel Sanctum
- **Permissions** : Spatie Laravel Permission

## 👥 Rôles

- **Admin** : Gestion complète du système
- **Vendeur** : Gestion produits, validation commandes
- **Client** : Passage de commandes

## 📦 Installation

### Backend
```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate:fresh --seed
php artisan serve
```

### Frontend
```bash
cd frontend
npm install
ng serve
```

## 🔐 Comptes de test

- Admin : admin@stockflow.com / admin123
- Vendeur : vendeur@stockflow.com / vendeur123
- Client : client@stockflow.com / client123

## 💰 Monnaie

Tous les prix sont en **Franc CFA (FCFA)**.

## 📝 Licence

Propriétaire - © 2025 Jessica Djekompte
```

---

## 5. Premier push

### Étape 5.1 : Initialiser Git
```powershell
cd c:\Users\jessi\demo-gitlab\stockflow
git init
```

### Étape 5.2 : Ajouter tous les fichiers
```powershell
git add .
```

### Étape 5.3 : Premier commit
```powershell
git commit -m "Initial commit - StockFlow v1.0"
```

### Étape 5.4 : Lier au dépôt GitLab
Remplacez `votre-username` par votre nom d'utilisateur GitLab :

```powershell
git remote add origin git@gitlab.com:votre-username/stockflow.git
```

Ou si vous n'avez pas configuré SSH :
```powershell
git remote add origin https://gitlab.com/votre-username/stockflow.git
```

### Étape 5.5 : Renommer la branche en main
```powershell
git branch -M main
```

### Étape 5.6 : Pousser le code
```powershell
git push -u origin main
```

Si on vous demande un mot de passe (HTTPS), entrez votre **Personal Access Token** (voir section suivante).

### Étape 5.7 : Créer un Personal Access Token (si HTTPS)
1. GitLab → Avatar → **Preferences**
2. Menu gauche → **Access Tokens**
3. Cliquez sur **"Add new token"**
4. Remplissez :
   - **Token name** : `Mon PC`
   - **Expiration date** : Dans 1 an
   - **Select scopes** : Cochez `api`, `read_repository`, `write_repository`
5. Cliquez sur **"Create personal access token"**
6. **COPIEZ LE TOKEN** (vous ne le reverrez plus !)
7. Utilisez ce token comme mot de passe lors du push

---

## 6. Fonctionnalités GitLab

### 6.1 : Repository (Dépôt)
**Accès** : Menu gauche → **Code** → **Repository**

#### Files (Fichiers)
- Voir tous vos fichiers
- Naviguer dans les dossiers
- Voir l'historique d'un fichier
- Éditer directement sur GitLab (bouton **Edit**)

#### Commits
- Liste de tous les commits
- Voir les changements de chaque commit
- Comparer des commits

#### Branches
- Voir toutes les branches
- Créer une nouvelle branche
- Fusionner des branches

#### Tags
- Créer des versions (v1.0, v1.1, etc.)
- Marquer des releases importantes

#### Graph
- Visualiser l'historique des commits
- Voir les branches graphiquement

### 6.2 : Issues (Tickets)
**Accès** : Menu gauche → **Plan** → **Issues**

#### Créer une Issue
1. Cliquez sur **"New issue"**
2. Remplissez :
   - **Title** : `Ajouter filtre par date dans les commandes`
   - **Description** : Détails de la fonctionnalité
   - **Assignee** : Vous-même
   - **Labels** : `enhancement`, `frontend`
   - **Milestone** : Version 1.1
3. Cliquez sur **"Create issue"**

#### Labels (Étiquettes)
Créez des labels pour organiser :
- `bug` (rouge) : Bugs
- `enhancement` (bleu) : Nouvelles fonctionnalités
- `documentation` (jaune) : Documentation
- `frontend` (vert) : Frontend
- `backend` (violet) : Backend
- `urgent` (orange) : Priorité haute

### 6.3 : Merge Requests (Pull Requests)
**Accès** : Menu gauche → **Code** → **Merge requests**

#### Workflow de développement
1. **Créer une branche** pour une fonctionnalité :
```powershell
git checkout -b feature/ajout-filtre-date
```

2. **Faire des modifications** et commiter :
```powershell
git add .
git commit -m "Ajout filtre par date"
git push origin feature/ajout-filtre-date
```

3. **Créer une Merge Request** sur GitLab :
   - Allez dans **Merge requests** → **New merge request**
   - Source : `feature/ajout-filtre-date`
   - Target : `main`
   - Titre : `Ajout filtre par date dans les commandes`
   - Description : Expliquez les changements
   - Assignee : Vous ou un collègue
   - Cliquez sur **"Create merge request"**

4. **Review** : Relire le code, commenter
5. **Merge** : Fusionner dans main

### 6.4 : Wiki
**Accès** : Menu gauche → **Plan** → **Wiki**

Créez une documentation :
- Guide d'installation
- Architecture du projet
- API documentation
- FAQ

### 6.5 : Snippets
**Accès** : Menu gauche → **Code** → **Snippets**

Partagez des bouts de code utiles :
- Fonctions réutilisables
- Configurations
- Scripts

---

## 7. Collaboration

### 7.1 : Inviter des membres
1. **Settings** → **Members**
2. Cliquez sur **"Invite members"**
3. Entrez l'email ou username
4. Choisissez le rôle :
   - **Guest** : Voir seulement
   - **Reporter** : Voir + créer issues
   - **Developer** : Tout sauf admin
   - **Maintainer** : Presque tout
   - **Owner** : Tout
5. Cliquez sur **"Invite"**

### 7.2 : Code Review
Lors d'une Merge Request :
1. Allez dans l'onglet **"Changes"**
2. Cliquez sur une ligne de code
3. Ajoutez un commentaire
4. Suggérez des modifications
5. Approuvez ou demandez des changements

### 7.3 : Discussions
- Commentez sur les issues
- Discutez dans les merge requests
- Mentionnez des personnes avec `@username`
- Référencez des issues avec `#123`

---
# 🎯 Exemples Pratiques GitLab - StockFlow

## 🌿 1. BRANCHES - Exemple Concret

### Ajouter notifications email

```powershell
# 1. Créer la branche
git checkout -b feature/email-notifications

# 2. Coder la fonctionnalité
# Créer backend/app/Services/EmailService.php

# 3. Commiter
git add .
git commit -m "feat: Ajout notifications email confirmation commande"

# 4. Pousser
git push origin feature/email-notifications

# 5. Sur GitLab : Créer Merge Request
# 6. Après merge : Revenir sur main
git checkout main
git pull origin main
```

---

## 🎫 2. ISSUES - Exemple Concret

### Bug : Total panier incorrect

**Sur GitLab** :
```markdown
Title: Bug - Total panier non mis à jour

Description:
## 🐛 Bug
Le total reste à 100000 FCFA après suppression produit

## Étapes
1. Ajouter 2 produits
2. Supprimer 1 produit
3. Total incorrect

## Attendu
Total recalculé automatiquement

Labels: bug, frontend, urgent
```

**Correction** :
```powershell
git checkout -b fix/15-bug-total-panier
# Corriger le code
git commit -m "fix: Recalcul total panier

Fixes #15"
git push origin fix/15-bug-total-panier
```

---

## 📊 3. MILESTONES - Exemple

```markdown
Version 1.1 - Notifications
Date: 01/02 - 28/02

Issues:
- #15 Bug total panier
- #20 Email notifications
- #21 Rapports PDF
```

---

## 🏷️ 4. LABELS - Organisation

```
Type:
🐛 bug (rouge)
✨ enhancement (vert)
📝 docs (jaune)

Composant:
🎨 frontend (violet)
⚙️ backend (mauve)

Priorité:
🔥 urgent (rouge vif)
⚡ high (orange)
```

---

## 💬 5. DISCUSSIONS - Exemple

**Dans une MR** :
```markdown
Dev 1: J'ai ajouté les emails. Avis ?

Dev 2: @dev1 Super ! Suggestions:
- Ajouter try-catch ligne 45
- Utiliser queue pour performance

Dev 1: @dev2 Excellent ! Je fais ça 👍
```

**Sur une ligne de code** :
```markdown
💡 Suggestion: Utiliser une constante

const TIMEOUT = 30;
```


## 8. CI/CD (Intégration Continue)

### 8.1 : Qu'est-ce que CI/CD ?
- **CI (Continuous Integration)** : Tester automatiquement le code à chaque push
- **CD (Continuous Deployment)** : Déployer automatiquement si les tests passent

### 8.2 : Créer un fichier .gitlab-ci.yml
À la racine du projet, créez `.gitlab-ci.yml` :

```yaml
# Pipeline CI/CD pour StockFlow

stages:
  - test
  - build
  - deploy

# Variables globales
variables:
  MYSQL_ROOT_PASSWORD: root
  MYSQL_DATABASE: stockflow_test
  DB_HOST: mysql
  DB_USERNAME: root

# Cache pour accélérer
cache:
  paths:
    - backend/vendor/
    - frontend/node_modules/

# ==========================================
# STAGE 1: TESTS
# ==========================================

# Tests Backend Laravel
test:backend:
  stage: test
  image: php:8.1
  services:
    - mysql:8.0
  before_script:
    - apt-get update -yqq
    - apt-get install -yqq git libzip-dev libpng-dev
    - docker-php-ext-install pdo_mysql zip gd
    - curl -sS https://getcomposer.org/installer | php
    - mv composer.phar /usr/local/bin/composer
    - cd backend
    - composer install --no-interaction --prefer-dist
    - cp .env.example .env
    - php artisan key:generate
  script:
    - php artisan test
  only:
    - main
    - merge_requests

# Tests Frontend Angular
test:frontend:
  stage: test
  image: node:18
  before_script:
    - cd frontend
    - npm install
  script:
    - npm run test -- --watch=false --browsers=ChromeHeadless
  only:
    - main
    - merge_requests

# Vérification du code (Linting)
lint:frontend:
  stage: test
  image: node:18
  before_script:
    - cd frontend
    - npm install
  script:
    - npm run lint
  allow_failure: true
  only:
    - main
    - merge_requests

# ==========================================
# STAGE 2: BUILD
# ==========================================

build:frontend:
  stage: build
  image: node:18
  before_script:
    - cd frontend
    - npm install
  script:
    - npm run build --prod
  artifacts:
    paths:
      - frontend/dist/
    expire_in: 1 hour
  only:
    - main

# ==========================================
# STAGE 3: DEPLOY (Exemple)
# ==========================================

deploy:production:
  stage: deploy
  image: alpine:latest
  before_script:
    - apk add --no-cache openssh-client
  script:
    - echo "Déploiement sur le serveur de production"
    # Commandes de déploiement ici
  only:
    - main
  when: manual  # Déploiement manuel
```
# 📘 Explication Détaillée du fichier .gitlab-ci.yml

## 🎯 Structure Générale

```yaml
stages:          # Liste des étapes
  - test         # Étape 1
  - build        # Étape 2
  - deploy       # Étape 3
```

**Explication** : Les stages s'exécutent dans l'ordre. Tous les jobs d'un stage doivent réussir avant de passer au suivant.

---

## 🔧 Variables Globales

```yaml
variables:
  MYSQL_ROOT_PASSWORD: root
  MYSQL_DATABASE: stockflow_test
```

**Explication** :
- `variables:` = Définit des variables utilisables partout
- `MYSQL_ROOT_PASSWORD` = Mot de passe MySQL pour les tests
- Accessible dans les scripts avec `$MYSQL_ROOT_PASSWORD`

---

## 💾 Cache

```yaml
cache:
  key: ${CI_COMMIT_REF_SLUG}
  paths:
    - backend/vendor/
    - frontend/node_modules/
  policy: pull-push
```

**Explication ligne par ligne** :
- `cache:` = Active le système de cache
- `key:` = Identifiant unique du cache (ici : nom de la branche)
- `${CI_COMMIT_REF_SLUG}` = Variable GitLab = nom branche (ex: "main", "feature-email")
- `paths:` = Dossiers à mettre en cache
- `backend/vendor/` = Dépendances PHP (évite de retélécharger)
- `frontend/node_modules/` = Dépendances JS
- `policy: pull-push` = Télécharge le cache au début, le met à jour à la fin

**Pourquoi ?** Accélère les builds : 10 min → 2 min

---

## 🧪 Job de Test Backend

```yaml
test:backend:
  stage: test
  image: php:8.1-cli
  services:
    - mysql:8.0
  before_script:
    - apt-get update -yqq
    - apt-get install -yqq git libzip-dev
    - docker-php-ext-install pdo_mysql zip
    - curl -sS https://getcomposer.org/installer | php
    - mv composer.phar /usr/local/bin/composer
    - cd backend
    - composer install
    - cp .env.example .env
    - php artisan key:generate
  script:
    - php artisan test
  artifacts:
    reports:
      junit: backend/test-results.xml
  only:
    - main
    - merge_requests
```

**Explication détaillée** :

### Ligne par ligne

```yaml
test:backend:
```
- **Nom du job** : `test:backend`
- Apparaît dans l'interface GitLab

```yaml
  stage: test
```
- **Stage** : Ce job appartient au stage "test"
- S'exécute en premier (car test est le 1er stage)

```yaml
  image: php:8.1-cli
```
- **Image Docker** : Conteneur PHP 8.1 officiel
- C'est l'environnement d'exécution
- Comme si vous installiez PHP 8.1 sur une machine vierge

```yaml
  services:
    - mysql:8.0
```
- **Services** : Conteneurs additionnels
- `mysql:8.0` = Démarre un serveur MySQL 8.0
- Accessible via `mysql` (hostname)
- Utilise les variables `MYSQL_ROOT_PASSWORD`, etc.

```yaml
  before_script:
```
- **Commandes préparatoires** : S'exécutent AVANT le script principal
- Si une commande échoue, le job échoue

```yaml
    - apt-get update -yqq
```
- Met à jour la liste des paquets disponibles
- `-yqq` = Oui automatique, mode silencieux

```yaml
    - apt-get install -yqq git libzip-dev libpng-dev
```
- Installe les dépendances système :
  - `git` = Pour cloner le code
  - `libzip-dev` = Pour l'extension PHP zip
  - `libpng-dev` = Pour l'extension PHP gd (images)

```yaml
    - docker-php-ext-install pdo_mysql zip gd
```
- Installe les extensions PHP :
  - `pdo_mysql` = Connexion MySQL
  - `zip` = Manipulation fichiers ZIP
  - `gd` = Manipulation images

```yaml
    - curl -sS https://getcomposer.org/installer | php
```
- Télécharge l'installeur Composer
- `curl` = Outil de téléchargement
- `-sS` = Silencieux mais affiche les erreurs
- `| php` = Exécute avec PHP

```yaml
    - mv composer.phar /usr/local/bin/composer
```
- Déplace Composer dans le PATH
- Permet d'utiliser `composer` au lieu de `php composer.phar`

```yaml
    - cd backend
```
- Entre dans le dossier backend

```yaml
    - composer install --no-interaction --prefer-dist
```
- Installe les dépendances PHP
- `--no-interaction` = Pas de questions
- `--prefer-dist` = Télécharge les versions stables

```yaml
    - cp .env.example .env
```
- Copie le fichier d'environnement exemple
- Laravel a besoin de `.env`

```yaml
    - php artisan key:generate
```
- Génère la clé de chiffrement Laravel
- Obligatoire pour Laravel

```yaml
  script:
```
- **Script principal** : Commandes du job

```yaml
    - php artisan test
```
- Exécute les tests PHPUnit
- Si un test échoue, le job échoue

```yaml
  artifacts:
```
- **Artefacts** : Fichiers à conserver après le job

```yaml
    reports:
      junit: backend/test-results.xml
```
- Rapport de tests au format JUnit
- GitLab l'affiche dans l'interface

```yaml
  only:
```
- **Conditions d'exécution** : Quand exécuter ce job

```yaml
    - main
    - merge_requests
```
- Sur la branche `main`
- Sur toutes les merge requests

---

## 🏗️ Job de Build Frontend

```yaml
build:frontend:
  stage: build
  image: node:18-alpine
  needs:
    - test:frontend
  before_script:
    - cd frontend
    - npm ci
  script:
    - npm run build -- --configuration production
  artifacts:
    paths:
      - frontend/dist/
    expire_in: 1 day
  only:
    - main
```

**Explication détaillée** :

```yaml
  image: node:18-alpine
```
- Image Node.js 18 version Alpine (légère)
- Alpine = Distribution Linux minimaliste
- Image de 50 MB au lieu de 900 MB

```yaml
  needs:
    - test:frontend
```
- **Dépendances** : Attend que `test:frontend` réussisse
- Optimisation : Ne lance pas le build si les tests échouent
- Peut s'exécuter avant la fin du stage "test" (parallélisation)

```yaml
    - npm ci
```
- `npm ci` au lieu de `npm install`
- Plus rapide et fiable en CI/CD
- Utilise `package-lock.json` exactement

```yaml
    - npm run build -- --configuration production
```
- Build de production Angular
- `--` = Passe les arguments à la commande
- `--configuration production` = Mode production (optimisé, minifié)

```yaml
  artifacts:
    paths:
      - frontend/dist/
```
- Sauvegarde le dossier `dist/` (code compilé)
- Disponible pour les jobs suivants (deploy)

```yaml
    expire_in: 1 day
```
- Garde les artefacts pendant 1 jour
- Après, ils sont supprimés automatiquement

---

## 🚀 Job de Déploiement

```yaml
deploy:production:
  stage: deploy
  image: alpine:latest
  needs:
    - build:frontend
    - build:backend
  before_script:
    - apk add --no-cache openssh-client rsync
    - eval $(ssh-agent -s)
    - echo "$SSH_PRIVATE_KEY" | tr -d '\r' | ssh-add -
    - mkdir -p ~/.ssh
    - chmod 700 ~/.ssh
    - ssh-keyscan $PROD_SERVER >> ~/.ssh/known_hosts
  script:
    - rsync -avz --delete frontend/dist/ $PROD_USER@$PROD_SERVER:/var/www/stockflow/
    - ssh $PROD_USER@$PROD_SERVER "cd /var/www/stockflow && php artisan migrate --force"
  environment:
    name: production
    url: https://stockflow.com
  only:
    - main
  when: manual
```

**Explication détaillée** :

```yaml
  image: alpine:latest
```
- Image Alpine (très légère)
- Suffisant pour SSH et rsync

```yaml
    - apk add --no-cache openssh-client rsync
```
- `apk` = Gestionnaire de paquets Alpine (comme apt-get)
- `--no-cache` = N'enregistre pas le cache (économie d'espace)
- `openssh-client` = Client SSH
- `rsync` = Outil de synchronisation de fichiers

```yaml
    - eval $(ssh-agent -s)
```
- Démarre l'agent SSH
- Gère les clés SSH en mémoire

```yaml
    - echo "$SSH_PRIVATE_KEY" | tr -d '\r' | ssh-add -
```
- `$SSH_PRIVATE_KEY` = Variable GitLab (votre clé privée)
- `tr -d '\r'` = Supprime les retours chariot Windows
- `ssh-add -` = Ajoute la clé à l'agent SSH

```yaml
    - mkdir -p ~/.ssh
    - chmod 700 ~/.ssh
```
- Crée le dossier SSH
- `chmod 700` = Permissions : seul le propriétaire peut lire/écrire/exécuter

```yaml
    - ssh-keyscan $PROD_SERVER >> ~/.ssh/known_hosts
```
- Ajoute le serveur aux hôtes connus
- Évite la question "Are you sure you want to continue connecting?"

```yaml
    - rsync -avz --delete frontend/dist/ $PROD_USER@$PROD_SERVER:/var/www/stockflow/
```
- Synchronise les fichiers vers le serveur
- `-a` = Archive (préserve permissions, dates, etc.)
- `-v` = Verbose (affiche les détails)
- `-z` = Compression
- `--delete` = Supprime les fichiers qui n'existent plus localement

```yaml
    - ssh $PROD_USER@$PROD_SERVER "cd /var/www/stockflow && php artisan migrate --force"
```
- Exécute une commande sur le serveur distant
- `cd /var/www/stockflow` = Va dans le dossier
- `php artisan migrate --force` = Exécute les migrations (sans confirmation)

```yaml
  environment:
    name: production
    url: https://stockflow.com
```
- Déclare un environnement
- Visible dans **Deployments** → **Environments**
- `url` = Lien cliquable vers l'application

```yaml
  when: manual
```
- **Déploiement manuel** : Nécessite un clic
- Sécurité : Évite les déploiements accidentels en production

---

## 🔐 Variables Secrètes

### Comment les configurer

1. **Settings** → **CI/CD** → **Variables**
2. Cliquez sur **"Add variable"**

### Exemples

```
Key: SSH_PRIVATE_KEY
Value: -----BEGIN OPENSSH PRIVATE KEY-----
       b3BlbnNzaC1rZXktdjEAAAAABG5vbmUAAAAEbm9uZQAAAAAAAAABAAABlwAAAAdzc2gtcn
       ...
       -----END OPENSSH PRIVATE KEY-----
Flags: ✅ Masked (caché dans les logs)
       ✅ Protected (seulement sur branches protégées)
```

```
Key: PROD_SERVER
Value: stockflow.com
```

```
Key: PROD_USER
Value: deploy
```

### Utilisation dans le YAML

```yaml
script:
  - echo "Serveur: $PROD_SERVER"
  - ssh $PROD_USER@$PROD_SERVER "ls"
```

---

## 📊 Mots-clés Importants

### `only` / `except`

```yaml
only:
  - main           # Seulement sur main
  - /^release-/    # Branches commençant par "release-"
  - tags           # Sur les tags
  - merge_requests # Sur les MR
```

```yaml
except:
  - develop        # Sauf sur develop
```

### `rules` (plus moderne)

```yaml
rules:
  - if: '$CI_COMMIT_BRANCH == "main"'
    when: always
  - if: '$CI_MERGE_REQUEST_ID'
    when: on_success
  - when: never
```

### `when`

```yaml
when: on_success  # Si tout réussit (défaut)
when: on_failure  # Si quelque chose échoue
when: always      # Toujours
when: manual      # Nécessite un clic
when: delayed     # Avec délai
  start_in: 30 minutes
```

### `allow_failure`

```yaml
allow_failure: true  # Le job peut échouer sans bloquer le pipeline
```

### `retry`

```yaml
retry: 2  # Réessaye 2 fois en cas d'échec
```

### `timeout`

```yaml
timeout: 1h  # Timeout après 1 heure
```

---

## 🎯 Variables GitLab Prédéfinies

```yaml
$CI_COMMIT_SHA          # Hash du commit (ex: a1b2c3d4...)
$CI_COMMIT_SHORT_SHA    # Hash court (ex: a1b2c3d)
$CI_COMMIT_BRANCH       # Nom de la branche (ex: main)
$CI_COMMIT_TAG          # Nom du tag (si c'est un tag)
$CI_COMMIT_MESSAGE      # Message du commit
$CI_COMMIT_AUTHOR       # Auteur du commit

$CI_PIPELINE_ID         # ID du pipeline
$CI_PIPELINE_URL        # URL du pipeline
$CI_JOB_ID              # ID du job
$CI_JOB_NAME            # Nom du job

$CI_PROJECT_NAME        # Nom du projet (ex: stockflow)
$CI_PROJECT_PATH        # Chemin complet (ex: djekomptejessica/stockflow)
$CI_PROJECT_URL         # URL du projet

$GITLAB_USER_NAME       # Nom de l'utilisateur
$GITLAB_USER_EMAIL      # Email de l'utilisateur
```

### Utilisation

```yaml
script:
  - echo "Déploiement du commit $CI_COMMIT_SHORT_SHA"
  - echo "Par $GITLAB_USER_NAME"
  - echo "Branche: $CI_COMMIT_BRANCH"
```

---

## 🔄 Exemple Complet Simplifié

```yaml
# Fichier .gitlab-ci.yml pour StockFlow

stages:
  - test
  - deploy

# Tests Backend
test:backend:
  stage: test
  image: php:8.1
  script:
    - cd backend
    - composer install
    - php artisan test
  only:
    - main
    - merge_requests

# Tests Frontend
test:frontend:
  stage: test
  image: node:18
  script:
    - cd frontend
    - npm install
    - npm test
  only:
    - main
    - merge_requests

# Déploiement
deploy:
  stage: deploy
  image: alpine
  before_script:
    - apk add openssh-client
  script:
    - ssh user@server "cd /var/www && git pull"
  only:
    - main
  when: manual
```

---

## 💡 Conseils Pratiques

### 1. Tester localement

Installez GitLab Runner :
```powershell
# Windows
choco install gitlab-runner

# Tester le pipeline
gitlab-runner exec docker test:backend
```

### 2. Déboguer

Ajoutez des `echo` pour voir ce qui se passe :
```yaml
script:
  - echo "Début du build"
  - npm run build
  - echo "Build terminé"
  - ls -la dist/
```

### 3. Utiliser des templates

GitLab fournit des templates :
```yaml
include:
  - template: Security/SAST.gitlab-ci.yml
  - template: Security/Dependency-Scanning.gitlab-ci.yml
```

### 4. Stages personnalisés

```yaml
stages:
  - lint
  - test
  - build
  - staging
  - production
```

---

## 🚨 Erreurs Courantes

### Erreur : "yaml invalid"
```yaml
# ❌ Mauvais (indentation)
script:
- npm install

# ✅ Bon
script:
  - npm install
```

### Erreur : "service not found"
```yaml
# ❌ Mauvais
services:
  - mysql

# ✅ Bon
services:
  - mysql:8.0
```

### Erreur : "variable not set"
```yaml
# Vérifier que la variable existe dans Settings → CI/CD → Variables
script:
  - echo $MA_VARIABLE
```

---

## 📚 Ressources

- **Documentation officielle** : https://docs.gitlab.com/ee/ci/yaml/
- **Exemples** : https://gitlab.com/gitlab-org/gitlab/-/tree/master/lib/gitlab/ci/templates
- **Validateur YAML** : https://www.yamllint.com/

---

## ✅ Checklist

- [ ] J'ai compris les stages
- [ ] Je sais créer un job
- [ ] Je comprends before_script vs script
- [ ] Je sais utiliser les variables
- [ ] Je comprends le cache
- [ ] Je sais configurer les artefacts
- [ ] Je comprends only/except/rules
- [ ] Je sais déployer manuellement
- [ ] J'ai configuré mes variables secrètes

**Vous êtes prêt à utiliser GitLab CI/CD ! 🚀**

### 8.3 : Voir les pipelines
1. Menu gauche → **Build** → **Pipelines**
2. Vous verrez l'état de chaque pipeline
3. Cliquez sur un pipeline pour voir les détails
4. Cliquez sur un job pour voir les logs

### 8.4 : Badges
Ajoutez des badges dans votre README :
1. **Settings** → **CI/CD** → **General pipelines**
2. Copiez le code du badge
3. Collez dans `README.md`

---

## 9. Déploiement

### 9.1 : Options de déploiement

#### Option A : Serveur VPS (DigitalOcean, Linode, etc.)
1. Louez un serveur VPS
2. Installez LAMP/LEMP stack
3. Configurez SSH
4. Utilisez GitLab CI/CD pour déployer automatiquement

#### Option B : Hébergement partagé (cPanel)
1. Créez un dépôt Git sur cPanel
2. Ajoutez le remote :
```powershell
git remote add cpanel ssh://user@host/~/repository.git
git push cpanel main
```

#### Option C : Heroku (Backend)
1. Créez une app Heroku
2. Ajoutez le remote :
```powershell
heroku git:remote -a votre-app
git push heroku main
```

#### Option D : Netlify/Vercel (Frontend uniquement)
1. Connectez votre dépôt GitLab
2. Configurez le build :
   - Build command : `npm run build`
   - Publish directory : `dist/frontend`
3. Déploiement automatique à chaque push

### 9.2 : Variables d'environnement
**Settings** → **CI/CD** → **Variables**

Ajoutez vos secrets :
- `DB_PASSWORD` : Mot de passe base de données
- `APP_KEY` : Clé Laravel
- `SSH_PRIVATE_KEY` : Clé SSH pour déploiement

### 9.3 : Environnements
**Deployments** → **Environments**

Créez des environnements :
- **Development** : `dev.stockflow.com`
- **Staging** : `staging.stockflow.com`
- **Production** : `stockflow.com`

---

## 10. Bonnes pratiques

### 10.1 : Commits
✅ **Bon** :
```
feat: Ajout filtre par date dans les commandes
fix: Correction bug calcul total panier
docs: Mise à jour README avec instructions FCFA
```

❌ **Mauvais** :
```
update
fix bug
changes
```

### 10.2 : Branches
- `main` : Code stable en production
- `develop` : Code en développement
- `feature/nom-fonctionnalite` : Nouvelles fonctionnalités
- `fix/nom-bug` : Corrections de bugs
- `hotfix/nom-urgence` : Corrections urgentes

### 10.3 : Merge Requests
- Titre clair et descriptif
- Description détaillée des changements
- Lier les issues concernées (`Closes #123`)
- Demander une review avant de merger
- Supprimer la branche après merge

### 10.4 : Issues
- Un titre clair
- Description détaillée avec étapes à reproduire (pour les bugs)
- Screenshots si nécessaire
- Labels appropriés
- Assigner à quelqu'un

---

## 11. Commandes Git essentielles

### Commandes de base
```powershell
# Voir l'état des fichiers
git status

# Ajouter des fichiers
git add .                    # Tous les fichiers
git add fichier.txt          # Un fichier spécifique

# Commiter
git commit -m "Message"

# Pousser vers GitLab
git push origin main

# Récupérer les changements
git pull origin main

# Voir l'historique
git log
git log --oneline           # Version courte
```

### Branches
```powershell
# Créer une branche
git branch nom-branche

# Changer de branche
git checkout nom-branche

# Créer et changer en une commande
git checkout -b nom-branche

# Lister les branches
git branch

# Supprimer une branche
git branch -d nom-branche

# Fusionner une branche dans main
git checkout main
git merge nom-branche
```

### Annuler des changements
```powershell
# Annuler les modifications non commitées
git checkout -- fichier.txt

# Annuler le dernier commit (garde les changements)
git reset --soft HEAD~1

# Annuler le dernier commit (supprime les changements)
git reset --hard HEAD~1

# Revenir à un commit spécifique
git reset --hard abc123
```

### Stash (Mettre de côté)
```powershell
# Mettre de côté les changements
git stash

# Récupérer les changements
git stash pop

# Lister les stash
git stash list
```

---

## 12. Ressources utiles

### Documentation
- **GitLab Docs** : https://docs.gitlab.com
- **Git Book** : https://git-scm.com/book/fr/v2
- **GitLab CI/CD** : https://docs.gitlab.com/ee/ci/

### Tutoriels vidéo
- GitLab Basics : https://www.youtube.com/gitlab
- Git Tutorial : https://www.youtube.com/watch?v=HVsySz-h9r4

### Communauté
- **GitLab Forum** : https://forum.gitlab.com
- **Stack Overflow** : Tag `gitlab`

---

## 🎉 Félicitations !

Vous savez maintenant :
- ✅ Créer un compte GitLab
- ✅ Créer et configurer un projet
- ✅ Pousser votre code
- ✅ Utiliser les fonctionnalités GitLab
- ✅ Collaborer avec d'autres
- ✅ Mettre en place CI/CD
- ✅ Déployer votre application

**Prochaines étapes** :
1. Poussez votre code sur GitLab
2. Créez des issues pour les prochaines fonctionnalités
3. Configurez le CI/CD
4. Invitez des collaborateurs
5. Déployez en production !

---

**Besoin d'aide ?** Consultez la documentation GitLab ou demandez sur le forum !

📧 Contact : djekomptejessica@example.com
🔗 GitLab : https://gitlab.com/djekomptejessica/stockflow
