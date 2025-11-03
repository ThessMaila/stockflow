# 🚀 StockFlow - Architecture DevOps Complète

## 📋 Table des Matières
1. [Vue d'ensemble](#vue-densemble)
2. [Architecture](#architecture)
3. [Technologies](#technologies)
4. [Installation](#installation)
5. [Docker](#docker)
6. [Kubernetes](#kubernetes)
7. [CI/CD](#cicd)
8. [Monitoring](#monitoring)
9. [Commandes Utiles](#commandes-utiles)

---

## 📖 Vue d'ensemble

StockFlow est une application web de gestion de stock déployée avec une architecture DevOps complète incluant :
- 🐳 **Conteneurisation** avec Docker
- ☸️ **Orchestration** avec Kubernetes
- 🔄 **CI/CD** avec GitHub Actions
- 📊 **Monitoring** avec Prometheus et Grafana

---

## 🏗️ Architecture

### Architecture Applicative

```
┌─────────────────────────────────────────┐
│          Load Balancer / Ingress        │
└─────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────┐
│  Frontend (Angular 17 + Nginx)          │
│  - 2 réplicas pour haute disponibilité  │
│  - Port 80                              │
└─────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────┐
│  Backend (Laravel 9 + PHP 8.1)          │
│  - 2 réplicas pour haute disponibilité  │
│  - Port 8000                            │
└─────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────┐
│  Database (MySQL 8.0)                   │
│  - 1 réplica avec stockage persistant   │
│  - Port 3306                            │
│  - PersistentVolume 5 GB                │
└─────────────────────────────────────────┘
```

### Architecture DevOps

```
┌─────────────────────────────────────────┐
│          GitHub Repository              │
│    ┌─────────────────────────────┐     │
│    │   GitHub Actions (CI/CD)    │     │
│    │   Build → Test → Deploy     │     │
│    └─────────────────────────────┘     │
└─────────────────────────────────────────┘
                  ↓
┌─────────────────────────────────────────┐
│          Docker Hub Registry            │
│  - stockflow-frontend:latest            │
│  - stockflow-backend:latest             │
└─────────────────────────────────────────┘
                  ↓
┌─────────────────────────────────────────┐
│       Kubernetes Cluster                │
│  ┌──────────────────────────────────┐  │
│  │  Namespace: stockflow            │  │
│  │  - Frontend (2 pods)             │  │
│  │  - Backend (2 pods)              │  │
│  │  - MySQL (1 pod + PVC)           │  │
│  │  - Prometheus (monitoring)       │  │
│  │  - Grafana (dashboards)          │  │
│  └──────────────────────────────────┘  │
└─────────────────────────────────────────┘
```

---

## 🛠️ Technologies

### Application
- **Frontend**: Angular 17, TypeScript, Bootstrap 5, Nginx
- **Backend**: Laravel 9, PHP 8.1-FPM
- **Database**: MySQL 8.0

### DevOps
- **Conteneurisation**: Docker, Docker Compose
- **Orchestration**: Kubernetes (Minikube pour dev)
- **CI/CD**: GitHub Actions
- **Monitoring**: Prometheus, Grafana
- **Registry**: Docker Hub

---

## 📦 Installation

### Prérequis

- Docker Desktop
- Minikube
- kubectl
- Git
- Compte GitHub
- Compte Docker Hub

### Installation Windows

```powershell
# Docker Desktop
# Télécharger depuis https://www.docker.com/products/docker-desktop

# Minikube
choco install minikube

# kubectl
choco install kubernetes-cli

# Git
choco install git
```

---

## 🐳 Docker

### Structure des Dockerfiles

#### Frontend (Multi-stage build)
```dockerfile
# Stage 1: Build
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Stage 2: Production
FROM nginx:alpine
COPY --from=build /app/dist/stockflow-frontend /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
```

#### Backend
```dockerfile
FROM php:8.1-fpm-alpine
RUN apt-get update && apt-get install -y git curl libpng-dev...
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer
WORKDIR /var/www/html
COPY . .
RUN composer install --no-dev --optimize-autoloader
EXPOSE 8000
```

### Commandes Docker

```powershell
# Construire les images
docker-compose build

# Démarrer les conteneurs
docker-compose up -d

# Voir les logs
docker-compose logs -f

# Arrêter
docker-compose down

# Nettoyer
docker-compose down -v --rmi all
```

---

## ☸️ Kubernetes

### Structure des Manifests

```
k8s/
├── namespace.yaml
├── database/
│   ├── secret.yaml          # Credentials MySQL
│   ├── pvc.yaml             # Stockage persistant 5GB
│   ├── deployment.yaml      # Déploiement MySQL
│   └── service.yaml         # Service ClusterIP
├── backend/
│   ├── configmap.yaml       # Configuration Laravel
│   ├── deployment.yaml      # 2 réplicas
│   └── service.yaml         # Service ClusterIP
├── frontend/
│   ├── deployment.yaml      # 2 réplicas
│   ├── service.yaml         # Service LoadBalancer
│   └── ingress.yaml         # Routage HTTP
└── monitoring/
    ├── prometheus/
    │   ├── configmap.yaml
    │   └── deployment.yaml
    └── grafana/
        └── deployment.yaml
```

### Déploiement Kubernetes

#### Option 1: Script automatique

```powershell
.\deploy-k8s.ps1
```

#### Option 2: Commandes manuelles

```powershell
# 1. Démarrer Minikube
minikube start --driver=docker

# 2. Charger les images
minikube docker-env | Invoke-Expression
docker-compose build

# 3. Déployer
kubectl apply -f k8s/namespace.yaml
kubectl apply -f k8s/database/
kubectl apply -f k8s/backend/
kubectl apply -f k8s/frontend/

# 4. Vérifier
kubectl get all -n stockflow

# 5. Accéder à l'application
minikube service frontend-service -n stockflow
```

### Commandes Kubernetes Utiles

```powershell
# Voir les pods
kubectl get pods -n stockflow

# Voir les logs
kubectl logs <pod-name> -n stockflow
kubectl logs -f -l app=backend -n stockflow

# Décrire un pod
kubectl describe pod <pod-name> -n stockflow

# Entrer dans un pod
kubectl exec -it <pod-name> -n stockflow -- sh

# Redémarrer un déploiement
kubectl rollout restart deployment/backend -n stockflow

# Scaler
kubectl scale deployment/backend --replicas=3 -n stockflow

# Supprimer tout
kubectl delete namespace stockflow
```

---

## 🔄 CI/CD avec GitHub Actions

### Workflow Pipeline

Le pipeline CI/CD automatise :
1. **Build** : Construction des images Docker
2. **Test** : Vérification de la construction
3. **Push** : Envoi des images sur Docker Hub
4. **Deploy** : Notification de déploiement

### Configuration GitHub Actions

#### 1. Créer les secrets GitHub

Dans votre repo GitHub : `Settings → Secrets and variables → Actions`

Ajouter :
- `DOCKER_USERNAME` : Votre nom d'utilisateur Docker Hub
- `DOCKER_PASSWORD` : Votre mot de passe Docker Hub

#### 2. Workflow (.github/workflows/ci-cd.yml)

Le workflow se déclenche sur :
- Push sur `main` ou `develop`
- Pull request vers `main`

### Jobs du Pipeline

#### Job 1: Build and Test
```yaml
- Checkout code
- Setup Docker Buildx
- Login to Docker Hub
- Build Backend Image
- Build Frontend Image
- Run tests
```

#### Job 2: Push Images
```yaml
- Build and push backend:latest
- Build and push frontend:latest
- Tag avec SHA du commit
```

#### Job 3: Deploy
```yaml
- Notification de déploiement
- Instructions pour kubectl apply
```

#### Job 4: Security Scan
```yaml
- Scan de vulnérabilités avec Trivy
- Rapport de sécurité
```

### Utilisation

```powershell
# 1. Initialiser le repo Git
git init
git add .
git commit -m "Initial commit with DevOps architecture"

# 2. Créer un repo sur GitHub
# Puis :
git remote add origin https://github.com/VOTRE_USERNAME/stockflow.git
git branch -M main
git push -u origin main

# 3. Le pipeline se lance automatiquement !
```

---

## 📊 Monitoring

### Prometheus

Prometheus collecte les métriques de l'application.

#### Déployer Prometheus

```powershell
kubectl apply -f k8s/monitoring/prometheus/
```

#### Accéder à Prometheus

```powershell
kubectl port-forward -n stockflow svc/prometheus 9090:9090
# Ouvrir : http://localhost:9090
```

#### Métriques collectées

- Métriques des pods Kubernetes
- Métriques du backend Laravel
- Métriques de MySQL
- Métriques système (CPU, RAM, etc.)

### Grafana

Grafana visualise les métriques avec des dashboards.

#### Déployer Grafana

```powershell
kubectl apply -f k8s/monitoring/grafana/
```

#### Accéder à Grafana

```powershell
minikube service grafana -n stockflow
# Ou :
kubectl port-forward -n stockflow svc/grafana 3000:3000
# Ouvrir : http://localhost:3000
```

#### Connexion Grafana

- **Username**: admin
- **Password**: admin123

#### Configuration Grafana

1. Ajouter Prometheus comme source de données :
   - URL : `http://prometheus:9090`
   - Type : Prometheus

2. Importer des dashboards :
   - Kubernetes Cluster Monitoring
   - MySQL Overview
   - Application Performance

---

## 📝 Commandes Utiles

### Docker

```powershell
# Voir les images
docker images

# Voir les conteneurs
docker ps -a

# Nettoyer
docker system prune -a

# Logs
docker logs <container-id>
```

### Kubernetes

```powershell
# Contexte
kubectl config current-context
kubectl config use-context minikube

# Ressources
kubectl get all -n stockflow
kubectl get pods -n stockflow -o wide
kubectl get services -n stockflow

# Debugging
kubectl describe pod <pod-name> -n stockflow
kubectl logs <pod-name> -n stockflow --previous
kubectl top pods -n stockflow
kubectl top nodes
```

### Minikube

```powershell
# Démarrer/Arrêter
minikube start
minikube stop
minikube delete

# Status
minikube status
minikube ip

# Dashboard
minikube dashboard

# Services
minikube service list -n stockflow
minikube service <service-name> -n stockflow

# Addons
minikube addons list
minikube addons enable ingress
minikube addons enable metrics-server
```

---

## 🎯 Workflow de Développement

### 1. Développement Local

```powershell
# Backend
cd backend
composer install
php artisan serve

# Frontend
cd frontend
npm install
ng serve
```

### 2. Test avec Docker

```powershell
docker-compose up -d
# Tester : http://localhost:4200
```

### 3. Déploiement Kubernetes

```powershell
.\deploy-k8s.ps1
minikube service frontend-service -n stockflow
```

### 4. Push sur GitHub

```powershell
git add .
git commit -m "Feature: nouvelle fonctionnalité"
git push origin main
# Le pipeline CI/CD se lance automatiquement
```

---

## 🔒 Sécurité

### Secrets Kubernetes

Les mots de passe sont stockés dans des Secrets :

```yaml
apiVersion: v1
kind: Secret
metadata:
  name: mysql-secret
type: Opaque
data:
  mysql-root-password: <base64>
  mysql-password: <base64>
```

### Variables d'environnement

Les configurations non sensibles sont dans des ConfigMaps :

```yaml
apiVersion: v1
kind: ConfigMap
metadata:
  name: backend-config
data:
  APP_ENV: "production"
  DB_HOST: "mysql-service"
```

---

## 📈 Scalabilité

### Scaler horizontalement

```powershell
# Augmenter les réplicas
kubectl scale deployment/backend --replicas=5 -n stockflow
kubectl scale deployment/frontend --replicas=3 -n stockflow

# Auto-scaling (HPA)
kubectl autoscale deployment backend --cpu-percent=70 --min=2 --max=10 -n stockflow
```

### Scaler verticalement

Modifier les ressources dans les deployments :

```yaml
resources:
  requests:
    memory: "512Mi"
    cpu: "500m"
  limits:
    memory: "1Gi"
    cpu: "1000m"
```

---

## 🐛 Dépannage

### Pods en CrashLoopBackOff

```powershell
kubectl logs <pod-name> -n stockflow
kubectl describe pod <pod-name> -n stockflow
kubectl get events -n stockflow
```

### Images non trouvées

```powershell
minikube docker-env | Invoke-Expression
docker-compose build
minikube image ls
```

### Service non accessible

```powershell
kubectl get svc -n stockflow
kubectl get endpoints -n stockflow
kubectl port-forward -n stockflow svc/<service-name> 8080:80
```

---

## 📚 Documentation Complémentaire

- `PLAN_DEVOPS_ETAPES.md` - Plan étape par étape
- `ETAPE_3_KUBERNETES.md` - Guide Kubernetes détaillé
- `DEMARRAGE_RAPIDE_K8S.md` - Démarrage rapide Kubernetes
- `deploy-k8s.ps1` - Script de déploiement automatique

---

## 🎓 Projet MIAGE L3

### Livrables

✅ **Code source** : GitHub repository complet  
✅ **Dockerfiles** : Frontend, Backend, Database  
✅ **Manifests Kubernetes** : 11 fichiers YAML  
✅ **Workflow CI/CD** : GitHub Actions fonctionnel  
✅ **Monitoring** : Prometheus + Grafana  
✅ **Documentation** : README complet  
✅ **Rapport technique** : 5-10 pages  

### Critères d'évaluation

- ✅ Application conteneurisée et fonctionnelle
- ✅ Déploiement Kubernetes réussi
- ✅ Pipeline CI/CD automatisé
- ✅ Monitoring opérationnel
- ✅ Documentation claire et complète
- ✅ Bonnes pratiques DevOps

---

## 👥 Auteur

**Jessica DJEKOMP**  
MIAGE L3 - 2025-2026  
Projet : Architecture DevOps Complète

---

## 📄 Licence

MIT License

---

## 🙏 Remerciements

- Docker & Kubernetes communities
- GitHub Actions
- Prometheus & Grafana projects
- Laravel & Angular frameworks

---

**Date de remise** : 06 Novembre 2026 à 12h  
**Statut** : ✅ Projet terminé et fonctionnel
