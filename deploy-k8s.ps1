# Script de déploiement Kubernetes pour StockFlow
# Auteur: Votre nom
# Date: 02/11/2025

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Déploiement StockFlow sur Kubernetes" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Étape 1: Vérifier Minikube
Write-Host "[1/7] Vérification de Minikube..." -ForegroundColor Yellow
$minikubeStatus = minikube status 2>&1
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Minikube n'est pas démarré. Démarrage..." -ForegroundColor Red
    minikube start --driver=docker
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ Échec du démarrage de Minikube" -ForegroundColor Red
        exit 1
    }
}
Write-Host "✅ Minikube est prêt" -ForegroundColor Green
Write-Host ""

# Étape 2: Charger les images Docker
Write-Host "[2/7] Chargement des images Docker dans Minikube..." -ForegroundColor Yellow
Write-Host "Configuration de l'environnement Docker de Minikube..." -ForegroundColor Gray
minikube docker-env | Invoke-Expression

Write-Host "Construction des images..." -ForegroundColor Gray
docker-compose build
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Échec de la construction des images" -ForegroundColor Red
    exit 1
}
Write-Host "✅ Images chargées" -ForegroundColor Green
Write-Host ""

# Étape 3: Créer le namespace
Write-Host "[3/7] Création du namespace..." -ForegroundColor Yellow
kubectl apply -f k8s/namespace.yaml
Write-Host "✅ Namespace créé" -ForegroundColor Green
Write-Host ""

# Étape 4: Déployer la base de données
Write-Host "[4/7] Déploiement de la base de données..." -ForegroundColor Yellow
kubectl apply -f k8s/database/secret.yaml
kubectl apply -f k8s/database/pvc.yaml
kubectl apply -f k8s/database/deployment.yaml
kubectl apply -f k8s/database/service.yaml

Write-Host "Attente que MySQL soit prêt (max 2 minutes)..." -ForegroundColor Gray
kubectl wait --for=condition=ready pod -l app=mysql -n stockflow --timeout=120s
if ($LASTEXITCODE -ne 0) {
    Write-Host "⚠️  MySQL prend plus de temps que prévu, mais continuons..." -ForegroundColor Yellow
}
Write-Host "✅ Base de données déployée" -ForegroundColor Green
Write-Host ""

# Étape 5: Déployer le backend
Write-Host "[5/7] Déploiement du backend..." -ForegroundColor Yellow
kubectl apply -f k8s/backend/configmap.yaml
kubectl apply -f k8s/backend/deployment.yaml
kubectl apply -f k8s/backend/service.yaml
Write-Host "✅ Backend déployé" -ForegroundColor Green
Write-Host ""

# Étape 6: Déployer le frontend
Write-Host "[6/7] Déploiement du frontend..." -ForegroundColor Yellow
kubectl apply -f k8s/frontend/deployment.yaml
kubectl apply -f k8s/frontend/service.yaml
kubectl apply -f k8s/frontend/ingress.yaml
Write-Host "✅ Frontend déployé" -ForegroundColor Green
Write-Host ""

# Étape 7: Afficher le statut
Write-Host "[7/7] Vérification du déploiement..." -ForegroundColor Yellow
Start-Sleep -Seconds 5
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  État des ressources Kubernetes" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
kubectl get all -n stockflow
Write-Host ""

# Instructions d'accès
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Accès à l'application" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Option 1 - Minikube Service (Recommandé):" -ForegroundColor Yellow
Write-Host "  minikube service frontend-service -n stockflow" -ForegroundColor White
Write-Host ""
Write-Host "Option 2 - Port Forward:" -ForegroundColor Yellow
Write-Host "  kubectl port-forward -n stockflow svc/frontend-service 8080:80" -ForegroundColor White
Write-Host "  Puis ouvrir: http://localhost:8080" -ForegroundColor White
Write-Host ""
Write-Host "Option 3 - Obtenir l'URL:" -ForegroundColor Yellow
Write-Host "  minikube service frontend-service -n stockflow --url" -ForegroundColor White
Write-Host ""

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Commandes utiles" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Voir les pods:        kubectl get pods -n stockflow" -ForegroundColor White
Write-Host "Voir les logs:        kubectl logs <pod-name> -n stockflow" -ForegroundColor White
Write-Host "Supprimer tout:       kubectl delete namespace stockflow" -ForegroundColor White
Write-Host ""
Write-Host "✅ Déploiement terminé avec succès!" -ForegroundColor Green
