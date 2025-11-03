# 🛒 Workflow des Commandes - StockFlow

## 📋 Processus complet d'une commande

### 1️⃣ **CLIENT - Passer une commande**

#### Option A : Via la page Produits (Recommandé - Style E-shop)
1. Le client se connecte
2. Va sur **"Produits"**
3. Pour chaque produit souhaité :
   - Saisit la **quantité** dans le champ
   - Clique sur **"Commander"**
   - Le produit est ajouté au **panier** (visible en haut de la page)
4. Quand le panier est prêt :
   - Vérifie le **total**
   - Clique sur **"Valider la commande"**
   - Confirme l'envoi
5. ✅ **Commande créée** avec statut `En attente`

#### Option B : Via page dédiée
1. Le client va sur **"Commandes"** → **"Nouvelle commande"**
2. Sélectionne les produits et quantités
3. Valide la commande

> **Important** : À ce stade, le **stock n'est PAS encore décrémenté**. La commande attend la validation du vendeur.

---

### 2️⃣ **VENDEUR - Valider la commande**

1. Le vendeur se connecte
2. Va sur **"Commandes"**
3. Voit les commandes avec statut **"En attente"** (badge jaune)
4. Pour chaque commande :
   - Vérifie les produits et quantités
   - Vérifie la disponibilité du stock
   - **Deux options** :
     - ✅ **Confirmer** : Accepte la commande
     - ❌ **Annuler** : Refuse la commande

#### Si le vendeur CONFIRME :
- Le statut passe à **"Confirmée"** (badge bleu)
- 📉 **Le stock est automatiquement décrémenté**
- Une vente est enregistrée dans le système
- Le client peut maintenant procéder au paiement

#### Si le vendeur ANNULE :
- Le statut passe à **"Annulée"** (badge rouge)
- Aucun stock n'est touché
- Le client est notifié

---

### 3️⃣ **CLIENT - Paiement** (Après confirmation)

1. Le client voit que sa commande est **"Confirmée"**
2. Il procède au **paiement** (hors système pour l'instant)
3. Attend l'expédition

---

### 4️⃣ **VENDEUR - Expédition**

1. Après réception du paiement
2. Le vendeur prépare les produits
3. Clique sur **🚚 "Expédier"**
4. Le statut passe à **"Expédiée"** (badge bleu foncé)

---

### 5️⃣ **VENDEUR - Livraison**

1. Une fois le colis livré
2. Le vendeur clique sur **📦 "Livrer"**
3. Le statut passe à **"Livrée"** (badge vert)
4. ✅ **Transaction terminée**

---

### 6️⃣ **CLIENT - Historique**

Le client peut consulter l'**historique** de toutes ses commandes dans l'onglet **"Commandes"** avec :
- Numéro de commande
- Date
- Montant total
- Statut actuel
- Détails des produits

---

## 📊 Cycle de vie d'une commande

```
┌─────────────────────────────────────────────────────────────┐
│                    CYCLE DE VIE                             │
└─────────────────────────────────────────────────────────────┘

1. CLIENT crée commande
   ↓
   [EN ATTENTE] 🟡 (Stock NON décrémenté)
   ↓
   ┌─────────────────────┐
   │ VENDEUR décide      │
   └─────────────────────┘
   ↓                    ↓
   ✅ CONFIRME         ❌ ANNULE
   ↓                    ↓
   [CONFIRMÉE] 🔵      [ANNULÉE] 🔴
   📉 Stock -X         (Fin)
   ↓
   CLIENT paie
   ↓
   VENDEUR expédie
   ↓
   [EXPÉDIÉE] 🔵
   ↓
   VENDEUR livre
   ↓
   [LIVRÉE] 🟢
   ✅ TERMINÉ
```

---

## 🔄 Gestion automatique du stock

### Quand le stock DIMINUE :
- ✅ Lors de la **confirmation** par le vendeur
- ✅ Automatiquement pour chaque produit de la commande

### Quand le stock AUGMENTE :
- ✅ Si une commande **confirmée** est annulée
- ✅ Si le vendeur **modifie manuellement** le stock dans "Produits"

### Quand le stock NE CHANGE PAS :
- ❌ À la création de la commande (en attente)
- ❌ Si une commande **en attente** est annulée (stock jamais touché)

---

## 🎯 Exemple concret

### Scénario : Client commande 3 produits

**État initial du stock :**
- Produit A : 10 unités
- Produit B : 5 unités
- Produit C : 20 unités

**1. Client crée commande**
- Commande : 2x Produit A, 1x Produit B, 3x Produit C
- Statut : **En attente** 🟡
- Stock : **10, 5, 20** (inchangé)

**2. Vendeur confirme**
- Statut : **Confirmée** 🔵
- Stock : **8, 4, 17** ✅ (décrémenté)

**3. Client paie**
- Paiement effectué (hors système)

**4. Vendeur expédie**
- Statut : **Expédiée** 🔵
- Stock : **8, 4, 17** (inchangé)

**5. Vendeur livre**
- Statut : **Livrée** 🟢
- Stock : **8, 4, 17** (inchangé)
- ✅ **Transaction terminée**

---

## 🛠️ Fonctionnalités Vendeur

### Gestion des produits
Le vendeur peut à tout moment :
- ➕ **Ajouter** un nouveau produit
- ✏️ **Modifier** un produit existant (prix, description, stock)
- 🔢 **Augmenter** le stock (après réception de marchandises)
- 📉 **Diminuer** le stock (inventaire, casse, etc.)
- 🗑️ **Supprimer** un produit

### Actions sur les commandes
- ✅ **Confirmer** : Valide la commande et décrémente le stock
- 🚚 **Expédier** : Marque comme expédiée
- 📦 **Livrer** : Marque comme livrée
- ❌ **Annuler** : Annule et restaure le stock si nécessaire

---

## 📱 Interface Client vs Vendeur

### Client voit :
- ✅ Liste des produits avec bouton "Commander"
- ✅ Panier en temps réel
- ✅ Historique de ses commandes
- ✅ Statut de chaque commande
- ❌ Ne peut PAS gérer les produits
- ❌ Ne peut PAS valider les commandes

### Vendeur voit :
- ✅ Toutes les commandes de tous les clients
- ✅ Boutons de validation (Confirmer, Expédier, Livrer, Annuler)
- ✅ Formulaire d'ajout/modification de produits
- ✅ Gestion complète du stock
- ❌ Ne peut PAS passer de commandes

---

## ⚠️ Règles importantes

1. **Stock réservé** : Une commande en attente ne réserve PAS le stock. Si 2 clients commandent le même produit, c'est le premier confirmé qui l'obtient.

2. **Annulation** :
   - Client peut annuler seulement si statut = "En attente"
   - Vendeur peut annuler à tout moment
   - Stock restauré uniquement si commande était confirmée

3. **Modification stock** :
   - Vendeur peut toujours modifier manuellement
   - Système décrémente automatiquement à la confirmation
   - Système incrémente automatiquement à l'annulation (si confirmée)

4. **Inscription** :
   - Tout nouveau compte créé via `/register` est automatiquement un **CLIENT**
   - Seul l'admin peut créer des comptes vendeurs

---

## 🚀 Pour tester

### Test complet du workflow :

1. **Créer un compte client**
   - Aller sur `/register`
   - Remplir le formulaire
   - Se connecter

2. **Commander des produits**
   - Aller sur "Produits"
   - Ajouter 2-3 produits au panier
   - Valider la commande

3. **Se connecter en vendeur**
   - Email : `vendeur@stockflow.com`
   - Password : `vendeur123`

4. **Valider la commande**
   - Aller sur "Commandes"
   - Cliquer sur ✅ "Confirmer"
   - Vérifier que le stock a diminué dans "Produits"

5. **Suivre l'expédition**
   - Cliquer sur 🚚 "Expédier"
   - Puis 📦 "Livrer"

6. **Vérifier côté client**
   - Se reconnecter en client
   - Voir l'historique dans "Commandes"

---

## 💡 Améliorations futures possibles

- 🔔 Notifications en temps réel (Pusher)
- 💳 Intégration paiement (Stripe, PayPal)
- 📧 Emails automatiques (confirmation, expédition)
- 📦 Suivi de colis (numéro de tracking)
- ⭐ Système d'avis clients
- 📊 Rapports de ventes détaillés
- 🎁 Codes promo et réductions
- 📱 Application mobile
