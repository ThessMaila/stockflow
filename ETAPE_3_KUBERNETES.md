# ☸️ ÉTAPE 3 : Déploiement Kubernetes

## 🎯 Objectif
Déployer StockFlow sur un cluster Kubernetes local (Minikube).

---

## 📋 Prérequis
- ✅ Docker Desktop installé et démarré
- ✅ Minikube installé
- ✅ kubectl installé
- ✅ Images Docker construites

---

## 🚀 Étape 3.1 : Démarrer Minikube

```powershell
# Démarrer Minikube avec Docker
minikube start --driver=docker

# Vérifier le statut
minikube status

# Vérifier kubectl
kubectl version
kubectl cluster-info
```

**Résultat attendu** :
```
✅ minikube v1.x.x on Windows
✅ Using the docker driver
✅ Kubernetes v1.x.x is now running
```

---

## 🐳 Étape 3.2 : Charger les images dans Minikube

Minikube a son propre Docker. Il faut charger vos images :

```powershell
# Option 1 : Utiliser le Docker de Minikube
minikube docker-env | Invoke-Expression

# Reconstruire les images dans Minikube
docker-compose build

# Vérifier les images
docker images | Select-String stockflow
```

**OU**

```powershell
# Option 2 : Charger les images existantes
minikube image load stockflow-backend:latest
minikube image load stockflow-frontend:latest
```

---

## 📁 Structure des fichiers Kubernetes

```
k8s/
├── namespace.yaml
├── database/
│   ├── secret.yaml
│   ├── pvc.yaml
│   ├── deployment.yaml
│   └── service.yaml
├── backend/
│   ├── configmap.yaml
│   ├── deployment.yaml
│   └── service.yaml
└── frontend/
    ├── deployment.yaml
    ├── service.yaml
    └── ingress.yaml
```

---

## 📝 Fichiers à créer

Je vais créer tous les fichiers pour vous. Voici ce que chaque fichier fait :

### 1. **namespace.yaml**
Crée un espace isolé pour l'application

### 2. **database/secret.yaml**
Stocke les mots de passe MySQL de manière sécurisée

### 3. **database/pvc.yaml**
Demande 5 Go de stockage persistant pour MySQL

### 4. **database/deployment.yaml**
Déploie MySQL avec 1 réplica

### 5. **database/service.yaml**
Expose MySQL sur le port 3306 (interne)

### 6. **backend/configmap.yaml**
Configuration Laravel (DB_HOST, DB_PORT, etc.)

### 7. **backend/deployment.yaml**
Déploie Laravel avec 2 réplicas

### 8. **backend/service.yaml**
Expose le backend sur le port 8000

### 9. **frontend/deployment.yaml**
Déploie Angular/Nginx avec 2 réplicas

### 10. **frontend/service.yaml**
Expose le frontend sur le port 80

### 11. **frontend/ingress.yaml**
Routage HTTP (/ → frontend, /api → backend)

---

## 🔧 Commandes de déploiement

### Déployer tout dans l'ordre :

```powershell
# 1. Créer le namespace
kubectl apply -f k8s/namespace.yaml

# 2. Déployer la base de données
kubectl apply -f k8s/database/secret.yaml
kubectl apply -f k8s/database/pvc.yaml
kubectl apply -f k8s/database/deployment.yaml
kubectl apply -f k8s/database/service.yaml

# 3. Attendre que MySQL soit prêt
kubectl wait --for=condition=ready pod -l app=mysql -n stockflow --timeout=120s

# 4. Déployer le backend
kubectl apply -f k8s/backend/configmap.yaml
kubectl apply -f k8s/backend/deployment.yaml
kubectl apply -f k8s/backend/service.yaml

# 5. Déployer le frontend
kubectl apply -f k8s/frontend/deployment.yaml
kubectl apply -f k8s/frontend/service.yaml
kubectl apply -f k8s/frontend/ingress.yaml
```

---

## 🔍 Commandes de vérification

```powershell
# Voir tous les pods
kubectl get pods -n stockflow

# Voir tous les services
kubectl get services -n stockflow

# Voir les déploiements
kubectl get deployments -n stockflow

# Voir tout
kubectl get all -n stockflow

# Logs d'un pod
kubectl logs <pod-name> -n stockflow

# Détails d'un pod
kubectl describe pod <pod-name> -n stockflow
```

---

## 🌐 Accéder à l'application

### Option 1 : Port-forward (Simple)

```powershell
# Frontend
kubectl port-forward -n stockflow svc/frontend-service 8080:80

# Puis ouvrir : http://localhost:8080
```

### Option 2 : Minikube Service (Recommandé)

```powershell
# Obtenir l'URL du frontend
minikube service frontend-service -n stockflow --url

# Ouvrir automatiquement dans le navigateur
minikube service frontend-service -n stockflow
```

### Option 3 : Ingress (Avancé)

```powershell
# Activer l'addon Ingress
minikube addons enable ingress

# Obtenir l'IP de Minikube
minikube ip

# Ajouter au fichier hosts (en tant qu'admin)
# C:\Windows\System32\drivers\etc\hosts
<minikube-ip> stockflow.local

# Accéder : http://stockflow.local
```

---

## 🛠️ Commandes de gestion

### Redémarrer un déploiement
```powershell
kubectl rollout restart deployment/backend -n stockflow
kubectl rollout restart deployment/frontend -n stockflow
```

### Scaler (augmenter/diminuer les réplicas)
```powershell
# Augmenter le backend à 3 réplicas
kubectl scale deployment/backend --replicas=3 -n stockflow

# Diminuer à 1
kubectl scale deployment/backend --replicas=1 -n stockflow
```

### Mettre à jour une image
```powershell
kubectl set image deployment/backend backend=stockflow-backend:v2 -n stockflow
```

### Supprimer tout
```powershell
# Supprimer le namespace (et tout dedans)
kubectl delete namespace stockflow

# Ou supprimer fichier par fichier
kubectl delete -f k8s/
```

---

## 🐛 Dépannage

### Pod en erreur
```powershell
# Voir les logs
kubectl logs <pod-name> -n stockflow

# Voir les événements
kubectl describe pod <pod-name> -n stockflow

# Entrer dans le pod
kubectl exec -it <pod-name> -n stockflow -- sh
```

### Image non trouvée
```powershell
# Vérifier les images dans Minikube
minikube ssh
docker images

# Recharger l'image
minikube image load stockflow-backend:latest
```

### Service non accessible
```powershell
# Vérifier les services
kubectl get svc -n stockflow

# Vérifier les endpoints
kubectl get endpoints -n stockflow
```

---

## 📊 Prochaine étape

Une fois Kubernetes fonctionnel, nous passerons à :

**ÉTAPE 4 : Pipeline CI/CD avec GitHub Actions** 🔄

---

## ✅ Checklist Étape 3

- [ ] Minikube démarré
- [ ] Images chargées dans Minikube
- [ ] Namespace créé
- [ ] Base de données déployée
- [ ] Backend déployé
- [ ] Frontend déployé
- [ ] Application accessible
- [ ] Tests effectués

---

**Prêt à commencer ? Je vais créer tous les fichiers YAML maintenant !** 🚀
