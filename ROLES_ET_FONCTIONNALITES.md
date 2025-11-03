# 👥 Rôles et Fonctionnalités - StockFlow

## 📋 Vue d'ensemble des rôles

L'application StockFlow dispose de **3 rôles** avec des responsabilités distinctes :

---

## 🛒 **CLIENT**

### Responsabilités
Le client est l'utilisateur final qui achète des produits.

### Fonctionnalités
✅ **S'inscrire** - Créer un compte client via `/register`  
✅ **Se connecter** - Accéder à son espace personnel  
✅ **Consulter les produits** - Voir le catalogue avec prix et disponibilité  
✅ **Passer des commandes** - Créer une commande avec panier  
✅ **Suivre ses commandes** - Voir l'historique et le statut  
✅ **Gérer son profil** - Modifier ses informations personnelles  

### Workflow typique
1. S'inscrit via la page d'inscription
2. Se connecte avec ses identifiants
3. Consulte les produits disponibles
4. Ajoute des produits au panier
5. Passe une commande avec adresse de livraison
6. Attend la validation du vendeur
7. Suit le statut de sa commande (en attente → confirmée → expédiée → livrée)

---

## 🏪 **VENDEUR**

### Responsabilités
Le vendeur gère le magasin au quotidien : stock, produits et commandes.

### Fonctionnalités
✅ **Gérer les produits**
   - Ajouter de nouveaux produits
   - Modifier les produits existants (prix, stock, description)
   - Supprimer des produits
   - Mettre à jour les quantités en stock

✅ **Valider les commandes**
   - Voir toutes les commandes clients
   - Confirmer les commandes en attente
   - Marquer les commandes comme expédiées
   - Marquer les commandes comme livrées
   - Annuler des commandes si nécessaire

✅ **Consulter le tableau de bord**
   - Voir les statistiques de ventes
   - Alertes de stock faible
   - Commandes en attente

### Workflow typique
1. Se connecte avec son compte vendeur
2. Consulte les nouvelles commandes
3. Valide ou refuse les commandes
4. Ajoute/modifie des produits selon les besoins
5. Met à jour les stocks après réception de marchandises
6. Suit l'expédition et la livraison des commandes

---

## 👨‍💼 **ADMIN**

### Responsabilités
L'admin a un rôle de **supervision et configuration** du système.

### Fonctionnalités
✅ **Toutes les fonctionnalités du vendeur** (gestion produits + commandes)  
✅ **Gérer les catégories** - Créer/modifier/supprimer des catégories de produits  
✅ **Gérer les utilisateurs** - Voir et gérer tous les comptes (clients, vendeurs)  
✅ **Accès complet au dashboard** - Toutes les statistiques et rapports  
✅ **Configuration système** - Paramètres généraux de l'application  

### Différence Admin vs Vendeur
| Fonctionnalité | Vendeur | Admin |
|----------------|---------|-------|
| Gérer produits | ✅ | ✅ |
| Valider commandes | ✅ | ✅ |
| Gérer catégories | ❌ | ✅ |
| Gérer utilisateurs | ❌ | ✅ |
| Configuration système | ❌ | ✅ |

> **Note** : Dans la plupart des cas, le **vendeur suffit** pour la gestion quotidienne. L'admin intervient surtout pour la configuration initiale et la gestion des catégories.

---

## 🔐 Comptes de test

### Client
- **Email** : client@stockflow.com
- **Mot de passe** : client123
- **Rôle** : Passer des commandes

### Vendeur
- **Email** : vendeur@stockflow.com
- **Mot de passe** : vendeur123
- **Rôle** : Gérer produits et valider commandes

### Admin
- **Email** : admin@stockflow.com
- **Mot de passe** : admin123
- **Rôle** : Accès complet + gestion catégories

---

## 🎯 Cas d'usage typiques

### Scénario 1 : Nouveau client fait un achat
1. **Client** : S'inscrit sur `/register`
2. **Client** : Consulte les produits disponibles
3. **Client** : Crée une commande avec 3 produits
4. **Vendeur** : Reçoit la notification de nouvelle commande
5. **Vendeur** : Vérifie le stock et confirme la commande
6. **Vendeur** : Prépare les produits et marque "Expédiée"
7. **Client** : Reçoit la commande et le vendeur marque "Livrée"

### Scénario 2 : Vendeur ajoute un nouveau produit
1. **Vendeur** : Va sur la page Produits
2. **Vendeur** : Clique sur "Nouveau produit"
3. **Vendeur** : Remplit le formulaire (nom, SKU, prix, stock, catégorie)
4. **Vendeur** : Sauvegarde le produit
5. **Client** : Peut maintenant voir et commander ce produit

### Scénario 3 : Admin crée une nouvelle catégorie
1. **Admin** : Va sur la page Catégories
2. **Admin** : Crée une nouvelle catégorie "Électroménager"
3. **Vendeur** : Peut maintenant ajouter des produits dans cette catégorie

---

## 📊 Résumé des permissions

```
┌─────────────────────────────────────────────────────────┐
│                    PERMISSIONS                          │
├─────────────────────────┬──────────┬──────────┬─────────┤
│ Fonctionnalité          │  Client  │ Vendeur  │  Admin  │
├─────────────────────────┼──────────┼──────────┼─────────┤
│ S'inscrire              │    ✅    │    ❌    │   ❌    │
│ Consulter produits      │    ✅    │    ✅    │   ✅    │
│ Passer commandes        │    ✅    │    ❌    │   ❌    │
│ Voir ses commandes      │    ✅    │    ✅    │   ✅    │
│ Ajouter produits        │    ❌    │    ✅    │   ✅    │
│ Modifier produits       │    ❌    │    ✅    │   ✅    │
│ Supprimer produits      │    ❌    │    ✅    │   ✅    │
│ Valider commandes       │    ❌    │    ✅    │   ✅    │
│ Gérer catégories        │    ❌    │    ❌    │   ✅    │
│ Dashboard complet       │    ❌    │    ✅    │   ✅    │
└─────────────────────────┴──────────┴──────────┴─────────┘
```

---

## 🚀 Pour démarrer

1. **Backend** : `cd backend && php artisan serve`
2. **Frontend** : `cd frontend && ng serve`
3. **Accès** : http://localhost:4200

### Première utilisation
- Utilisez le compte **vendeur** pour ajouter des produits
- Inscrivez-vous comme **client** pour tester les commandes
- Utilisez l'**admin** uniquement pour gérer les catégories

---

## 💡 Recommandations

### Pour un magasin simple
- **1 vendeur** suffit pour gérer produits et commandes
- Les **clients** s'inscrivent eux-mêmes
- L'**admin** n'intervient que pour créer de nouvelles catégories

### Pour un magasin avec plusieurs employés
- **Plusieurs vendeurs** peuvent gérer le magasin en parallèle
- **1 admin** pour la supervision et configuration
- Les **clients** passent leurs commandes en ligne

---

## 📝 Notes importantes

- ⚠️ Un client ne peut **pas** gérer les produits ou valider des commandes
- ⚠️ Un vendeur ne peut **pas** gérer les catégories (réservé à l'admin)
- ✅ Tous les rôles peuvent consulter les produits disponibles
- ✅ Le système empêche automatiquement les actions non autorisées
