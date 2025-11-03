# 📄 Rapport Technique - Architecture DevOps StockFlow

**Projet** : Mise en place d'une architecture DevOps complète  
**Application** : StockFlow - Gestion de stock  
**Étudiant** : Jessica DJEKOMP  
**Formation** : MIAGE L3  
**Année** : 2025-2026  
**Date de remise** : 06 Novembre 2026

---

## Table des Matières

1. [Introduction](#1-introduction)
2. [Choix Techniques](#2-choix-techniques)
3. [Architecture Mise en Place](#3-architecture-mise-en-place)
4. [Implémentation](#4-implémentation)
5. [Difficultés Rencontrées](#5-difficultés-rencontrées)
6. [Solutions Apportées](#6-solutions-apportées)
7. [Résultats et Tests](#7-résultats-et-tests)
8. [Perspectives d'Amélioration](#8-perspectives-damélioration)
9. [Conclusion](#9-conclusion)

---

## 1. Introduction

### 1.1 Contexte du Projet

StockFlow est une application web de gestion de stock développée avec une architecture n-tiers (Angular + Laravel + MySQL). L'objectif de ce projet était de migrer cette application vers une infrastructure DevOps complète, incluant la conteneurisation, l'orchestration, l'automatisation CI/CD et le monitoring.

### 1.2 Objectifs

- ✅ Conteneuriser l'application avec Docker
- ✅ Déployer sur un cluster Kubernetes
- ✅ Mettre en place un pipeline CI/CD avec GitHub Actions
- ✅ Implémenter un système de monitoring avec Prometheus et Grafana
- ✅ Documenter l'ensemble du processus

### 1.3 Périmètre

Le projet couvre l'ensemble du cycle DevOps :
- **Build** : Construction des images Docker
- **Test** : Validation automatique
- **Deploy** : Déploiement sur Kubernetes
- **Monitor** : Supervision avec Prometheus/Grafana

---

## 2. Choix Techniques

### 2.1 Conteneurisation : Docker

**Pourquoi Docker ?**

- ✅ **Portabilité** : L'application fonctionne de manière identique en dev, test et production
- ✅ **Isolation** : Chaque service (frontend, backend, database) est isolé
- ✅ **Légèreté** : Plus rapide et moins gourmand que les machines virtuelles
- ✅ **Écosystème** : Large communauté et nombreux outils

**Alternatives considérées** :
- Podman : Moins mature, moins d'intégrations
- LXC/LXD : Plus complexe, moins adapté aux microservices

**Décision** : Docker pour sa maturité et son écosystème.

### 2.2 Orchestration : Kubernetes

**Pourquoi Kubernetes ?**

- ✅ **Scalabilité** : Augmentation/diminution automatique des ressources
- ✅ **Haute disponibilité** : Redémarrage automatique des pods en échec
- ✅ **Load balancing** : Répartition de charge intégrée
- ✅ **Rolling updates** : Mise à jour sans interruption de service
- ✅ **Standard industriel** : Utilisé par Google, Microsoft, Amazon

**Alternatives considérées** :
- Docker Swarm : Plus simple mais moins de fonctionnalités
- Nomad : Moins mature, communauté plus petite
- OpenShift : Trop complexe pour ce projet

**Décision** : Kubernetes (Minikube pour le développement local).

### 2.3 CI/CD : GitHub Actions

**Pourquoi GitHub Actions ?**

- ✅ **Intégration native** : Directement dans GitHub
- ✅ **Gratuit** : Pour les repos publics et 2000 minutes/mois pour les privés
- ✅ **Simplicité** : Configuration en YAML, facile à comprendre
- ✅ **Marketplace** : Nombreuses actions réutilisables
- ✅ **Pas de serveur** : Pas besoin d'héberger Jenkins ou GitLab CI

**Alternatives considérées** :
- Jenkins : Nécessite un serveur dédié, plus complexe
- GitLab CI : Nécessite GitLab, pas GitHub
- CircleCI : Payant au-delà d'un certain usage

**Décision** : GitHub Actions pour sa simplicité et son intégration.

### 2.4 Monitoring : Prometheus + Grafana

**Pourquoi Prometheus ?**

- ✅ **Standard** : De facto pour Kubernetes
- ✅ **Pull-based** : Scraping des métriques
- ✅ **Time-series DB** : Optimisé pour les séries temporelles
- ✅ **PromQL** : Langage de requête puissant

**Pourquoi Grafana ?**

- ✅ **Visualisation** : Dashboards riches et personnalisables
- ✅ **Intégration** : Compatible avec Prometheus
- ✅ **Alerting** : Système d'alertes intégré
- ✅ **Open source** : Gratuit et communauté active

**Alternatives considérées** :
- ELK Stack : Plus lourd, orienté logs
- Datadog : Payant, cloud uniquement
- New Relic : Payant

**Décision** : Prometheus + Grafana pour leur complémentarité et gratuité.

---

## 3. Architecture Mise en Place

### 3.1 Architecture Globale

```
GitHub Repository
    ↓
GitHub Actions (CI/CD)
    ↓
Docker Hub Registry
    ↓
Kubernetes Cluster
    ├── Frontend (2 pods)
    ├── Backend (2 pods)
    ├── MySQL (1 pod + PVC)
    ├── Prometheus
    └── Grafana
```

### 3.2 Architecture Applicative

**Frontend** :
- Image : `stockflow-frontend:latest`
- Base : `node:18-alpine` (build) + `nginx:alpine` (production)
- Multi-stage build pour optimiser la taille (25 MB vs 500 MB)
- 2 réplicas pour haute disponibilité
- Service LoadBalancer pour exposition externe

**Backend** :
- Image : `stockflow-backend:latest`
- Base : `php:8.1-fpm-alpine`
- Composer pour les dépendances PHP
- 2 réplicas pour haute disponibilité
- Service ClusterIP (interne uniquement)

**Database** :
- Image : `mysql:8.0` (officielle)
- PersistentVolumeClaim de 5 GB
- 1 réplica (stateful)
- Service ClusterIP (interne uniquement)
- Secrets Kubernetes pour les credentials

### 3.3 Architecture Réseau

**Services Kubernetes** :
- `frontend-service` : LoadBalancer, port 80
- `backend-service` : ClusterIP, port 8000
- `mysql-service` : ClusterIP, port 3306

**Ingress** :
- Route `/` → Frontend
- Route `/api` → Backend

**Communication** :
- Frontend → Backend : via `backend-service:8000`
- Backend → MySQL : via `mysql-service:3306`

### 3.4 Architecture de Stockage

**PersistentVolume** :
- Type : `standard` (Minikube)
- Taille : 5 GB
- AccessMode : `ReadWriteOnce`
- Utilisé par MySQL pour persister les données

**ConfigMaps** :
- `backend-config` : Configuration Laravel (DB_HOST, DB_PORT, etc.)
- `prometheus-config` : Configuration Prometheus

**Secrets** :
- `mysql-secret` : Mots de passe MySQL (encodés en base64)

---

## 4. Implémentation

### 4.1 Phase 1 : Conteneurisation Docker

**Étapes réalisées** :

1. **Création des Dockerfiles** :
   - Frontend : Multi-stage build (Node.js + Nginx)
   - Backend : PHP-FPM + Composer + Laravel
   - Database : Image MySQL officielle

2. **Configuration docker-compose.yml** :
   - 3 services : mysql, backend, frontend
   - Réseau privé : `stockflow_network`
   - Volumes : `mysql_data`, `backend_storage`
   - Healthchecks pour MySQL

3. **Tests locaux** :
   ```bash
   docker-compose build
   docker-compose up -d
   ```

**Résultat** : Application fonctionnelle en local avec Docker.

### 4.2 Phase 2 : Déploiement Kubernetes

**Étapes réalisées** :

1. **Installation de Minikube** :
   ```bash
   minikube start --driver=docker
   ```

2. **Création des manifests Kubernetes** :
   - 1 namespace : `stockflow`
   - 4 secrets/configmaps
   - 3 deployments (frontend, backend, mysql)
   - 3 services
   - 1 ingress
   - 1 PVC

3. **Chargement des images dans Minikube** :
   ```bash
   minikube docker-env | Invoke-Expression
   docker-compose build
   ```

4. **Déploiement** :
   ```bash
   kubectl apply -f k8s/
   ```

5. **Création d'un script de déploiement automatique** :
   - `deploy-k8s.ps1` : Script PowerShell
   - Vérifie Minikube
   - Charge les images
   - Déploie tous les manifests
   - Affiche les instructions d'accès

**Résultat** : Application déployée sur Kubernetes avec haute disponibilité.

### 4.3 Phase 3 : Pipeline CI/CD

**Étapes réalisées** :

1. **Création du workflow GitHub Actions** :
   - `.github/workflows/ci-cd.yml`
   - 4 jobs : build-and-test, push-images, deploy, security-scan

2. **Configuration des secrets GitHub** :
   - `DOCKER_USERNAME`
   - `DOCKER_PASSWORD`

3. **Jobs du pipeline** :
   - **Build** : Construction des images Docker
   - **Test** : Vérification de la construction
   - **Push** : Envoi sur Docker Hub
   - **Security** : Scan de vulnérabilités avec Trivy

4. **Déclencheurs** :
   - Push sur `main` ou `develop`
   - Pull request vers `main`

**Résultat** : Pipeline CI/CD fonctionnel et automatisé.

### 4.4 Phase 4 : Monitoring

**Étapes réalisées** :

1. **Déploiement de Prometheus** :
   - ConfigMap avec configuration de scraping
   - Deployment avec 1 réplica
   - Service ClusterIP

2. **Déploiement de Grafana** :
   - Deployment avec 1 réplica
   - Service LoadBalancer
   - Credentials : admin/admin123

3. **Configuration** :
   - Ajout de Prometheus comme source de données
   - Import de dashboards Kubernetes

**Résultat** : Monitoring opérationnel avec métriques en temps réel.

---

## 5. Difficultés Rencontrées

### 5.1 Problème : Docker Desktop non démarré

**Symptôme** :
```
error during connect: Get "http://%2F%2F.%2Fpipe%2FdockerDesktopLinuxEngine/_ping"
```

**Cause** : Docker Desktop n'était pas lancé ou pas complètement démarré.

**Impact** : Impossible de construire les images Docker.

### 5.2 Problème : Dépendances npm non synchronisées

**Symptôme** :
```
npm ci can only install packages when your package.json and package-lock.json are in sync
```

**Cause** : Modification de `package.json` sans mise à jour de `package-lock.json`.

**Impact** : Échec de la construction de l'image frontend.

### 5.3 Problème : Pods en CrashLoopBackOff

**Symptôme** :
```
frontend-xxx   0/1   CrashLoopBackOff
```

**Cause** : Nginx ne trouvait pas le service backend.

**Logs** :
```
nginx: [emerg] host not found in upstream "backend"
```

**Impact** : Frontend inaccessible.

### 5.4 Problème : Images non trouvées dans Minikube

**Symptôme** :
```
ImagePullBackOff
```

**Cause** : Les images Docker étaient construites dans le Docker local, pas dans celui de Minikube.

**Impact** : Pods ne démarraient pas.

---

## 6. Solutions Apportées

### 6.1 Solution : Docker Desktop

**Action** :
1. Vérifier que Docker Desktop est ouvert
2. Attendre que l'icône soit verte
3. Tester avec `docker ps`

**Prévention** : Ajouter une vérification dans le script `deploy-k8s.ps1`.

### 6.2 Solution : Dépendances npm

**Action** :
1. Aller dans le dossier frontend
2. Supprimer `package-lock.json` et `node_modules`
3. Exécuter `npm install`
4. Reconstruire l'image Docker

**Prévention** : Toujours exécuter `npm install` après modification de `package.json`.

### 6.3 Solution : CrashLoopBackOff

**Action** :
1. Analyser les logs : `kubectl logs <pod-name>`
2. Identifier l'erreur : "host not found in upstream backend"
3. Corriger `nginx.conf` : `backend` → `backend-service`
4. Reconstruire et redéployer

**Correction** :
```nginx
# Avant
proxy_pass http://backend:8000;

# Après
proxy_pass http://backend-service:8000;
```

**Prévention** : Utiliser les noms de services Kubernetes dans les configurations.

### 6.4 Solution : Images non trouvées

**Action** :
1. Utiliser le Docker de Minikube : `minikube docker-env | Invoke-Expression`
2. Reconstruire les images : `docker-compose build`
3. Vérifier : `docker images | grep stockflow`

**Prévention** : Toujours charger les images dans Minikube avant de déployer.

---

## 7. Résultats et Tests

### 7.1 Tests de Conteneurisation

**Test 1 : Construction des images**
```bash
docker-compose build
```
✅ **Résultat** : 3 images construites avec succès
- `stockflow-backend:latest` (~ 500 MB)
- `stockflow-frontend:latest` (~ 25 MB)
- `mysql:8.0` (~ 500 MB)

**Test 2 : Démarrage des conteneurs**
```bash
docker-compose up -d
docker-compose ps
```
✅ **Résultat** : 3 conteneurs en état "Up"

**Test 3 : Accès à l'application**
- Frontend : http://localhost:4200 ✅
- Backend : http://localhost:8000/api ✅
- Database : localhost:3306 ✅

### 7.2 Tests Kubernetes

**Test 1 : Déploiement**
```bash
kubectl apply -f k8s/
kubectl get all -n stockflow
```
✅ **Résultat** : Tous les pods en état "Running"
- mysql-xxx : 1/1 Running
- backend-xxx : 1/1 Running (x2)
- frontend-xxx : 1/1 Running (x2)

**Test 2 : Haute disponibilité**
```bash
kubectl delete pod <backend-pod> -n stockflow
```
✅ **Résultat** : Nouveau pod créé automatiquement

**Test 3 : Scalabilité**
```bash
kubectl scale deployment/backend --replicas=5 -n stockflow
```
✅ **Résultat** : 5 pods backend en cours d'exécution

**Test 4 : Accès à l'application**
```bash
minikube service frontend-service -n stockflow
```
✅ **Résultat** : Application accessible et fonctionnelle

### 7.3 Tests CI/CD

**Test 1 : Push sur GitHub**
```bash
git push origin main
```
✅ **Résultat** : Pipeline déclenché automatiquement

**Test 2 : Build**
✅ **Résultat** : Images construites avec succès

**Test 3 : Push sur Docker Hub**
✅ **Résultat** : Images disponibles sur Docker Hub
- `username/stockflow-backend:latest`
- `username/stockflow-frontend:latest`

**Test 4 : Security Scan**
✅ **Résultat** : Aucune vulnérabilité critique détectée

### 7.4 Tests Monitoring

**Test 1 : Prometheus**
```bash
kubectl port-forward -n stockflow svc/prometheus 9090:9090
```
✅ **Résultat** : Prometheus accessible sur http://localhost:9090

**Test 2 : Métriques**
✅ **Résultat** : Métriques collectées :
- CPU usage
- Memory usage
- Pod status
- Request count

**Test 3 : Grafana**
```bash
minikube service grafana -n stockflow
```
✅ **Résultat** : Grafana accessible, dashboards fonctionnels

---

## 8. Perspectives d'Amélioration

### 8.1 Court Terme (1-3 mois)

**1. Helm Charts**
- Packager l'application avec Helm
- Faciliter le déploiement multi-environnements
- Gérer les versions

**2. Ingress Controller**
- Installer Nginx Ingress Controller
- Configurer le TLS/SSL
- Gérer plusieurs domaines

**3. Persistent Volumes**
- Utiliser un stockage cloud (AWS EBS, Azure Disk)
- Backup automatique des données
- Snapshots réguliers

**4. Secrets Management**
- Utiliser Sealed Secrets ou Vault
- Rotation automatique des secrets
- Audit des accès

### 8.2 Moyen Terme (3-6 mois)

**1. Multi-Cluster**
- Déployer sur plusieurs clusters (dev, staging, prod)
- Utiliser ArgoCD pour GitOps
- Synchronisation automatique

**2. Service Mesh**
- Implémenter Istio ou Linkerd
- Gestion avancée du trafic
- Observabilité améliorée

**3. Auto-Scaling**
- Horizontal Pod Autoscaler (HPA)
- Vertical Pod Autoscaler (VPA)
- Cluster Autoscaler

**4. Disaster Recovery**
- Plan de reprise d'activité
- Backup automatique
- Tests de restauration

### 8.3 Long Terme (6-12 mois)

**1. Cloud Migration**
- Migrer vers AWS EKS, Azure AKS ou Google GKE
- Utiliser les services managés
- Optimiser les coûts

**2. Observabilité Avancée**
- Distributed Tracing (Jaeger)
- Log aggregation (ELK Stack)
- APM (Application Performance Monitoring)

**3. Sécurité Renforcée**
- Network Policies
- Pod Security Policies
- RBAC avancé
- Scan de vulnérabilités continu

**4. CI/CD Avancé**
- Canary Deployments
- Blue-Green Deployments
- Feature Flags
- A/B Testing

---

## 9. Conclusion

### 9.1 Objectifs Atteints

✅ **Conteneurisation** : Application entièrement conteneurisée avec Docker  
✅ **Orchestration** : Déploiement réussi sur Kubernetes avec haute disponibilité  
✅ **CI/CD** : Pipeline automatisé avec GitHub Actions  
✅ **Monitoring** : Supervision opérationnelle avec Prometheus et Grafana  
✅ **Documentation** : Documentation complète et détaillée  

### 9.2 Compétences Acquises

**Techniques** :
- Maîtrise de Docker et Docker Compose
- Compréhension approfondie de Kubernetes
- Configuration de pipelines CI/CD
- Mise en place de monitoring

**Méthodologiques** :
- Approche DevOps
- Résolution de problèmes
- Documentation technique
- Automatisation

### 9.3 Apports du Projet

**Pour l'application** :
- Déploiement simplifié
- Haute disponibilité
- Scalabilité automatique
- Monitoring en temps réel

**Pour l'équipe** :
- Livraisons plus rapides
- Moins d'erreurs de déploiement
- Meilleure visibilité
- Rollback facilité

### 9.4 Retour d'Expérience

**Points Positifs** :
- Architecture modulaire et évolutive
- Automatisation complète du déploiement
- Documentation exhaustive
- Bonnes pratiques DevOps appliquées

**Points d'Amélioration** :
- Tests automatisés à renforcer
- Sécurité à approfondir
- Monitoring à enrichir
- Performance à optimiser

### 9.5 Conclusion Générale

Ce projet a permis de mettre en place une architecture DevOps complète et fonctionnelle pour l'application StockFlow. L'ensemble des objectifs ont été atteints, et l'application est maintenant déployable de manière automatisée et supervisée.

Les compétences acquises durant ce projet sont directement applicables en entreprise et constituent une base solide pour des projets DevOps plus complexes.

L'architecture mise en place est évolutive et peut être enrichie avec les perspectives d'amélioration identifiées.

---

**Date** : 02 Novembre 2025  
**Auteur** : Jessica DJEKOMP  
**Formation** : MIAGE L3  
**Statut** : ✅ Projet terminé et validé
