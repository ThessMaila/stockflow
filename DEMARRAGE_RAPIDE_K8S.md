# 🚀 Démarrage Rapide - Kubernetes

## ✅ Ce qui a été créé

Tous les fichiers Kubernetes sont prêts dans le dossier `k8s/` :

```
k8s/
├── namespace.yaml                    ✅ Créé
├── database/
│   ├── secret.yaml                   ✅ Créé
│   ├── pvc.yaml                      ✅ Créé
│   ├── deployment.yaml               ✅ Créé
│   └── service.yaml                  ✅ Créé
├── backend/
│   ├── configmap.yaml                ✅ Créé
│   ├── deployment.yaml               ✅ Créé
│   └── service.yaml                  ✅ Créé
└── frontend/
    ├── deployment.yaml               ✅ Créé
    ├── service.yaml                  ✅ Créé
    └── ingress.yaml                  ✅ Créé
```

---

## 🎯 Déploiement en 3 étapes

### Méthode 1 : Script automatique (RECOMMANDÉ)

```powershell
# Exécuter le script de déploiement
.\deploy-k8s.ps1
```

**C'est tout !** Le script fait tout automatiquement :
- ✅ Démarre Minikube
- ✅ Charge les images Docker
- ✅ Déploie tous les composants
- ✅ Affiche les instructions d'accès

---

### Méthode 2 : Commandes manuelles

Si vous préférez comprendre chaque étape :

#### Étape 1 : Démarrer Minikube
```powershell
minikube start --driver=docker
minikube status
```

#### Étape 2 : Charger les images
```powershell
# Utiliser le Docker de Minikube
minikube docker-env | Invoke-Expression

# Reconstruire les images
docker-compose build
```

#### Étape 3 : Déployer sur Kubernetes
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

## 🌐 Accéder à l'application

### Option 1 : Minikube Service (Le plus simple)

```powershell
# Ouvrir automatiquement dans le navigateur
minikube service frontend-service -n stockflow
```

### Option 2 : Port Forward

```powershell
# Terminal 1 : Port forward
kubectl port-forward -n stockflow svc/frontend-service 8080:80

# Puis ouvrir : http://localhost:8080
```

### Option 3 : Obtenir l'URL

```powershell
# Obtenir l'URL
minikube service frontend-service -n stockflow --url

# Copier l'URL affichée et l'ouvrir dans le navigateur
```

---

## 🔍 Vérifier le déploiement

```powershell
# Voir tous les pods
kubectl get pods -n stockflow

# Résultat attendu :
# NAME                        READY   STATUS    RESTARTS   AGE
# mysql-xxx                   1/1     Running   0          2m
# backend-xxx                 1/1     Running   0          1m
# backend-yyy                 1/1     Running   0          1m
# frontend-xxx                1/1     Running   0          1m
# frontend-yyy                1/1     Running   0          1m

# Voir les services
kubectl get svc -n stockflow

# Voir tout
kubectl get all -n stockflow
```

---

## 📝 Commandes utiles

### Voir les logs
```powershell
# Logs d'un pod spécifique
kubectl logs <pod-name> -n stockflow

# Logs du backend (tous les pods)
kubectl logs -l app=backend -n stockflow

# Suivre les logs en temps réel
kubectl logs -f <pod-name> -n stockflow
```

### Redémarrer un service
```powershell
kubectl rollout restart deployment/backend -n stockflow
kubectl rollout restart deployment/frontend -n stockflow
```

### Scaler (augmenter/diminuer)
```powershell
# Augmenter le backend à 3 réplicas
kubectl scale deployment/backend --replicas=3 -n stockflow

# Diminuer à 1
kubectl scale deployment/backend --replicas=1 -n stockflow
```

### Entrer dans un pod
```powershell
# Lister les pods
kubectl get pods -n stockflow

# Entrer dans un pod
kubectl exec -it <pod-name> -n stockflow -- sh
```

### Supprimer tout
```powershell
# Supprimer le namespace (et tout dedans)
kubectl delete namespace stockflow

# Ou supprimer fichier par fichier
kubectl delete -f k8s/frontend/
kubectl delete -f k8s/backend/
kubectl delete -f k8s/database/
kubectl delete -f k8s/namespace.yaml
```

---

## 🐛 Dépannage

### Problème : Pod en erreur

```powershell
# Voir les détails
kubectl describe pod <pod-name> -n stockflow

# Voir les logs
kubectl logs <pod-name> -n stockflow
```

### Problème : Image non trouvée

```powershell
# Vérifier les images dans Minikube
minikube ssh
docker images | grep stockflow
exit

# Si les images ne sont pas là, les recharger
minikube docker-env | Invoke-Expression
docker-compose build
```

### Problème : MySQL ne démarre pas

```powershell
# Voir les logs MySQL
kubectl logs -l app=mysql -n stockflow

# Vérifier le PVC
kubectl get pvc -n stockflow

# Redémarrer MySQL
kubectl rollout restart deployment/mysql -n stockflow
```

### Problème : Backend ne se connecte pas à MySQL

```powershell
# Vérifier que MySQL est prêt
kubectl get pods -l app=mysql -n stockflow

# Vérifier les variables d'environnement du backend
kubectl describe pod <backend-pod> -n stockflow | Select-String -Pattern "Environment"

# Tester la connexion depuis le backend
kubectl exec -it <backend-pod> -n stockflow -- ping mysql-service
```

---

## 📊 Architecture déployée

```
┌─────────────────────────────────────────┐
│       Kubernetes Cluster (Minikube)     │
│                                         │
│  ┌──────────────────────────────────┐  │
│  │  Namespace: stockflow            │  │
│  │                                  │  │
│  │  ┌────────┐  ┌────────┐         │  │
│  │  │Frontend│  │Frontend│         │  │
│  │  │ Pod 1  │  │ Pod 2  │         │  │
│  │  └────────┘  └────────┘         │  │
│  │       ↓           ↓              │  │
│  │  ┌──────────────────┐           │  │
│  │  │ Frontend Service │           │  │
│  │  │  LoadBalancer    │           │  │
│  │  └──────────────────┘           │  │
│  │                                  │  │
│  │  ┌────────┐  ┌────────┐         │  │
│  │  │Backend │  │Backend │         │  │
│  │  │ Pod 1  │  │ Pod 2  │         │  │
│  │  └────────┘  └────────┘         │  │
│  │       ↓           ↓              │  │
│  │  ┌──────────────────┐           │  │
│  │  │ Backend Service  │           │  │
│  │  │   ClusterIP      │           │  │
│  │  └──────────────────┘           │  │
│  │           ↓                      │  │
│  │  ┌────────────────┐             │  │
│  │  │  MySQL Pod     │             │  │
│  │  └────────────────┘             │  │
│  │           ↓                      │  │
│  │  ┌────────────────┐             │  │
│  │  │ MySQL Service  │             │  │
│  │  │   ClusterIP    │             │  │
│  │  └────────────────┘             │  │
│  │           ↓                      │  │
│  │  ┌────────────────┐             │  │
│  │  │      PVC       │             │  │
│  │  │    (5 GB)      │             │  │
│  │  └────────────────┘             │  │
│  └──────────────────────────────────┘  │
└─────────────────────────────────────────┘
```

---

## ✅ Checklist de déploiement

- [ ] Minikube démarré (`minikube start`)
- [ ] Images Docker construites (`docker-compose build`)
- [ ] Namespace créé (`kubectl apply -f k8s/namespace.yaml`)
- [ ] Base de données déployée (Secret, PVC, Deployment, Service)
- [ ] Backend déployé (ConfigMap, Deployment, Service)
- [ ] Frontend déployé (Deployment, Service, Ingress)
- [ ] Tous les pods sont "Running" (`kubectl get pods -n stockflow`)
- [ ] Application accessible via navigateur

---

## 🎉 Prochaine étape

Une fois Kubernetes fonctionnel, passez à :

**ÉTAPE 4 : Pipeline CI/CD avec GitHub Actions** 🔄

Consultez le fichier `ETAPE_4_CICD.md` (à venir)

---

## 📞 Besoin d'aide ?

Si vous rencontrez des problèmes :

1. Vérifiez les logs : `kubectl logs <pod-name> -n stockflow`
2. Vérifiez les événements : `kubectl describe pod <pod-name> -n stockflow`
3. Vérifiez le statut : `kubectl get all -n stockflow`

**Bonne chance ! 🚀**
