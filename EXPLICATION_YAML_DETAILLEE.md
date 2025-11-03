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
