# 🚀 Plan DevOps StockFlow - Guide Étape par Étape

## 📋 Vue d'ensemble

Ce document vous guide pour transformer StockFlow en infrastructure DevOps complète.

---

## 🎯 Architecture Cible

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
│       Kubernetes Cluster                │
│  ┌──────┐  ┌──────┐  ┌──────┐          │
│  │Front │  │Back  │  │  DB  │          │
│  │ end  │  │ end  │  │      │          │
│  └──────┘  └──────┘  └──────┘          │
│                                         │
│  ┌──────────────────────────┐          │
│  │ Prometheus + Grafana     │          │
│  └──────────────────────────┘          │
└─────────────────────────────────────────┘
```

---

## 📝 ÉTAPE 1 : Préparation

### 1.1 - Vérifier l'existant

Votre application StockFlow a déjà :
- ✅ Frontend Angular 17
- ✅ Backend Laravel 9
- ✅ Base MySQL 8.0
- ✅ Dockerfiles existants
- ✅ docker-compose.yml

### 1.2 - Installer les outils

**Windows** :
```powershell
# Docker Desktop
# Télécharger depuis https://www.docker.com/products/docker-desktop

# Minikube (Kubernetes local)
choco install minikube

# kubectl (CLI Kubernetes)
choco install kubernetes-cli

# Git
choco install git
```

### 1.3 - Vérifier les installations

```powershell
docker --version
minikube version
kubectl version
git --version
```

---

## 🐳 ÉTAPE 2 : Docker (Déjà fait !)

Votre projet a déjà les Dockerfiles. Testez-les :

```powershell
cd c:\Users\jessi\demo-gitlab\stockflow

# Construire les images
docker-compose build

# Démarrer
docker-compose up -d

# Vérifier
docker-compose ps

# Tester
# Frontend: http://localhost
# Backend: http://localhost:8000
```

---

## ☸️ ÉTAPE 3 : Kubernetes

### 3.1 - Démarrer Minikube

```powershell
minikube start --driver=docker
minikube status
```

### 3.2 - Créer les manifests

Je vais créer tous les fichiers Kubernetes pour vous dans le dossier `k8s/`.

### 3.3 - Charger les images

```powershell
# Utiliser le Docker de Minikube
minikube docker-env | Invoke-Expression

# Reconstruire les images
docker-compose build
```

### 3.4 - Déployer

```powershell
# Namespace
kubectl apply -f k8s/namespace.yaml

# Database
kubectl apply -f k8s/database/

# Backend
kubectl apply -f k8s/backend/

# Frontend
kubectl apply -f k8s/frontend/

# Vérifier
kubectl get all -n stockflow
```

---

## 🔄 ÉTAPE 4 : CI/CD GitHub Actions

### 4.1 - Créer un repo GitHub

```powershell
cd c:\Users\jessi\demo-gitlab\stockflow
git init
git add .
git commit -m "Initial commit"

# Sur GitHub, créer un nouveau repo
# Puis :
git remote add origin https://github.com/VOTRE_USERNAME/stockflow.git
git push -u origin main
```

### 4.2 - Créer le workflow

Je vais créer `.github/workflows/ci-cd.yml` pour vous.

### 4.3 - Configurer les secrets

Sur GitHub :
1. Settings → Secrets and variables → Actions
2. Ajouter :
   - `DOCKER_USERNAME`
   - `DOCKER_PASSWORD`
   - `KUBECONFIG` (optionnel)

---

## 📊 ÉTAPE 5 : Monitoring

### 5.1 - Installer Prometheus

```powershell
kubectl apply -f k8s/monitoring/prometheus/
```

### 5.2 - Installer Grafana

```powershell
kubectl apply -f k8s/monitoring/grafana/
```

### 5.3 - Accéder aux dashboards

```powershell
# Prometheus
kubectl port-forward -n stockflow svc/prometheus 9090:9090

# Grafana
kubectl port-forward -n stockflow svc/grafana 3000:3000
```

---

## 📦 LIVRABLES

### 1. Code source GitHub
- ✅ README.md complet
- ✅ Dockerfiles
- ✅ Manifests K8s
- ✅ Workflow CI/CD

### 2. Documentation
- ✅ Architecture
- ✅ Commandes
- ✅ Captures d'écran

### 3. Rapport technique
- ✅ Choix techniques
- ✅ Difficultés
- ✅ Améliorations

---

## 📞 Prochaines étapes

Je vais maintenant créer TOUS les fichiers nécessaires :

1. ✅ Manifests Kubernetes complets
2. ✅ Workflow GitHub Actions
3. ✅ Configuration Prometheus/Grafana
4. ✅ README.md détaillé
5. ✅ Scripts de déploiement

**Voulez-vous que je commence ?**
