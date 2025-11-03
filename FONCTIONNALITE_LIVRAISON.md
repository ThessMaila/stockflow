# 📦 Système de Livraison Locale et Internationale - StockFlow

## 🎯 Vue d'ensemble

Le système permet aux clients de choisir entre deux types de livraison lors de la confirmation de leur commande :
- **Livraison locale** : Dans le pays (Burkina Faso)
- **Expédition internationale** : Hors du pays

Le vendeur peut ensuite livrer ou expédier la commande selon le choix du client.

---

## 💰 Tarification

### Livraison locale (Burkina Faso)
- **Frais** : 5 000 FCFA
- **Icône** : 🚚 Camion
- **Délai estimé** : 2-5 jours ouvrables

### Expédition internationale
- **Frais** : 50 000 FCFA
- **Icône** : ✈️ Avion
- **Pays de destination** : À préciser par le client
- **Délai estimé** : 7-21 jours ouvrables

---

## 🔄 Workflow Complet

### 1. Client passe commande

#### Étape 1 : Ajouter des produits au panier
```
Client → Page Produits → Ajouter au panier
```

#### Étape 2 : Choisir le type de livraison
Dans le panier, le client sélectionne :
- ⚪ **Livraison locale (Burkina Faso)** - 5 000 FCFA
- ⚪ **Expédition internationale (Hors du pays)** - 50 000 FCFA

#### Étape 3 : Indiquer le pays (si international)
Si expédition internationale, le client saisit :
```
Pays de destination : [France, Côte d'Ivoire, Mali, etc.]
```

#### Étape 4 : Confirmer la commande
Le système affiche un récapitulatif :
```
Articles: 3
Sous-total: 120 000 FCFA
Livraison locale (Burkina Faso): 5 000 FCFA
Total: 125 000 FCFA
```
OU
```
Articles: 3
Sous-total: 120 000 FCFA
Expédition internationale vers France: 50 000 FCFA
Total: 170 000 FCFA
```

### 2. Vendeur traite la commande

#### Statut : `pending` (En attente)
Le vendeur voit :
- Type de livraison : 🚚 Livraison locale OU ✈️ Expédition internationale
- Pays de destination (si international)
- Bouton **Confirmer** ✅

#### Statut : `confirmed` (Confirmée)
Le vendeur voit :
- Bouton **Livrer** 🚚 (si local)
- Bouton **Expédier** ✈️ (si international)

#### Statut : `shipped` (Expédiée/En livraison)
Le vendeur voit :
- Bouton **Marquer comme livré/reçu** 📦

#### Statut : `delivered` (Livrée)
Commande terminée ✅

---

## 🗄️ Structure de la Base de Données

### Table `orders` - Nouvelles colonnes

```sql
delivery_type         ENUM('local', 'international')  DEFAULT 'local'
destination_country   VARCHAR(255)                    NULL
delivery_fee          DECIMAL(10,2)                   DEFAULT 0
```

### Exemple de données

#### Commande locale
```json
{
  "order_number": "ORD-12345",
  "delivery_type": "local",
  "destination_country": "Burkina Faso",
  "delivery_fee": 5000,
  "subtotal": 120000,
  "total": 125000
}
```

#### Commande internationale
```json
{
  "order_number": "ORD-12346",
  "delivery_type": "international",
  "destination_country": "France",
  "delivery_fee": 50000,
  "subtotal": 120000,
  "total": 170000
}
```

---

## 📡 API Backend

### Créer une commande

**Endpoint** : `POST /api/orders`

**Headers** :
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Body (Livraison locale)** :
```json
{
  "delivery_type": "local",
  "destination_country": "Burkina Faso",
  "shipping_address": "Ouagadougou, Secteur 15",
  "notes": "",
  "items": [
    {
      "product_id": 1,
      "quantity": 2,
      "price": 85000
    }
  ]
}
```

**Body (Expédition internationale)** :
```json
{
  "delivery_type": "international",
  "destination_country": "France",
  "shipping_address": "Paris, 75001",
  "notes": "Livraison express si possible",
  "items": [
    {
      "product_id": 1,
      "quantity": 2,
      "price": 85000
    }
  ]
}
```

**Validation** :
- `delivery_type` : Requis, doit être `local` ou `international`
- `destination_country` : Requis si `delivery_type` est `international`
- `items` : Requis, minimum 1 article

**Réponse (Success)** :
```json
{
  "success": true,
  "message": "Order created successfully",
  "order": {
    "id": 15,
    "order_number": "ORD-67890ABC",
    "delivery_type": "international",
    "destination_country": "France",
    "delivery_fee": 50000,
    "subtotal": 170000,
    "tax": 34000,
    "total": 204000,
    "status": "pending"
  }
}
```

---

## 🎨 Interface Frontend

### Page Produits - Panier

#### Affichage du choix de livraison
```html
Type de livraison :
⚪ 🚚 Livraison locale (Burkina Faso) - 5 000 FCFA
⚪ ✈️ Expédition internationale (Hors du pays) - 50 000 FCFA

[Si international sélectionné]
Pays de destination :
[___________________________]
Ex: France, Côte d'Ivoire, Mali...
```

#### Récapitulatif avant validation
```
Articles: 3
Sous-total: 120 000 FCFA
Livraison locale (Burkina Faso): 5 000 FCFA
─────────────────────────────────────
Total: 125 000 FCFA

[Vider le panier]  [Valider la commande]
```

### Page Commandes - Liste

#### Colonne "Type Livraison"
```
🚚 Livraison locale
```
OU
```
✈️ Expédition internationale
   France
```

#### Boutons vendeur adaptés
- **Statut pending** : ✅ Confirmer
- **Statut confirmed (local)** : 🚚 Livrer
- **Statut confirmed (international)** : ✈️ Expédier
- **Statut shipped** : 📦 Marquer comme livré/reçu

---

## 💡 Logique Métier

### Calcul automatique des frais

**Modèle `Order.php`** :
```php
public function calculateDeliveryFee()
{
    if ($this->delivery_type === 'international') {
        return 50000; // 50 000 FCFA
    } else {
        return 5000; // 5 000 FCFA
    }
}
```

### Calcul du total
```php
public function calculateTotals()
{
    $this->subtotal = $this->items->sum('subtotal');
    $this->tax = $this->subtotal * 0.20; // 20% TVA
    $this->delivery_fee = $this->calculateDeliveryFee();
    $this->total = $this->subtotal + $this->tax + $this->delivery_fee;
    $this->save();
}
```

---

## 🔍 Cas d'usage

### Cas 1 : Client au Burkina Faso

**Scénario** :
- Client à Ouagadougou
- Achète 1 Smartphone (85 000 FCFA)
- Choisit livraison locale

**Calcul** :
```
Sous-total : 85 000 FCFA
TVA (20%)  : 17 000 FCFA
Livraison  :  5 000 FCFA
─────────────────────────
Total      : 107 000 FCFA
```

### Cas 2 : Client en France

**Scénario** :
- Client à Paris
- Achète 1 Ordinateur (350 000 FCFA)
- Choisit expédition internationale vers France

**Calcul** :
```
Sous-total : 350 000 FCFA
TVA (20%)  :  70 000 FCFA
Expédition :  50 000 FCFA
─────────────────────────
Total      : 470 000 FCFA
```

### Cas 3 : Client en Côte d'Ivoire

**Scénario** :
- Client à Abidjan
- Achète 3 Boubous (3 × 35 000 = 105 000 FCFA)
- Choisit expédition internationale vers Côte d'Ivoire

**Calcul** :
```
Sous-total : 105 000 FCFA
TVA (20%)  :  21 000 FCFA
Expédition :  50 000 FCFA
─────────────────────────
Total      : 176 000 FCFA
```

---

## ✅ Avantages du Système

### Pour les clients
- ✅ Choix clair entre local et international
- ✅ Transparence des frais de livraison
- ✅ Possibilité de commander depuis l'étranger
- ✅ Indication du pays de destination

### Pour les vendeurs
- ✅ Distinction claire entre livraison et expédition
- ✅ Boutons adaptés au type de livraison
- ✅ Visibilité du pays de destination
- ✅ Gestion simplifiée des commandes

### Pour l'entreprise
- ✅ Expansion internationale facilitée
- ✅ Revenus supplémentaires (frais d'expédition)
- ✅ Traçabilité complète
- ✅ Statistiques par type de livraison

---

## 📊 Statistiques Possibles

### Rapports à générer
- Nombre de livraisons locales vs internationales
- Pays de destination les plus fréquents
- Revenus générés par les frais de livraison
- Délai moyen de livraison par type
- Taux de satisfaction par type de livraison

### Exemple de requête
```php
// Commandes internationales par pays
Order::where('delivery_type', 'international')
     ->select('destination_country', DB::raw('count(*) as total'))
     ->groupBy('destination_country')
     ->orderBy('total', 'desc')
     ->get();
```

---

## 🚀 Évolutions Futures

### Court terme
- [ ] Calcul dynamique des frais selon le poids
- [ ] Calcul selon la distance (pour local)
- [ ] Suivi de colis avec numéro de tracking

### Moyen terme
- [ ] Intégration avec transporteurs (DHL, FedEx)
- [ ] Estimation des délais de livraison
- [ ] Notifications SMS/Email à chaque étape

### Long terme
- [ ] Points de retrait (Click & Collect)
- [ ] Livraison express (même jour)
- [ ] Assurance colis
- [ ] Retours et échanges

---

## 🧪 Tests à Effectuer

### Tests fonctionnels

#### Test 1 : Livraison locale
1. Se connecter en tant que client
2. Ajouter des produits au panier
3. Sélectionner "Livraison locale"
4. Valider la commande
5. Vérifier que `delivery_fee = 5000`
6. Vérifier que `destination_country = "Burkina Faso"`

#### Test 2 : Expédition internationale
1. Se connecter en tant que client
2. Ajouter des produits au panier
3. Sélectionner "Expédition internationale"
4. Saisir "France" comme pays
5. Valider la commande
6. Vérifier que `delivery_fee = 50000`
7. Vérifier que `destination_country = "France"`

#### Test 3 : Validation pays obligatoire
1. Se connecter en tant que client
2. Ajouter des produits au panier
3. Sélectionner "Expédition internationale"
4. Ne pas saisir de pays
5. Cliquer sur "Valider la commande"
6. Vérifier l'affichage du message d'erreur

#### Test 4 : Vendeur - Livraison locale
1. Se connecter en tant que vendeur
2. Aller sur la page Commandes
3. Trouver une commande locale confirmée
4. Vérifier l'icône 🚚
5. Cliquer sur le bouton "Livrer"
6. Vérifier le changement de statut

#### Test 5 : Vendeur - Expédition internationale
1. Se connecter en tant que vendeur
2. Aller sur la page Commandes
3. Trouver une commande internationale confirmée
4. Vérifier l'icône ✈️ et le pays
5. Cliquer sur le bouton "Expédier"
6. Vérifier le changement de statut

---

## 📝 Checklist d'Implémentation

### Backend ✅
- [x] Migration ajoutée (`delivery_type`, `destination_country`, `delivery_fee`)
- [x] Modèle `Order` mis à jour (fillable, casts)
- [x] Méthode `calculateDeliveryFee()` ajoutée
- [x] Validation dans `OrderController`
- [x] Création de commande avec delivery_type

### Frontend ✅
- [x] Choix de livraison dans le panier (radio buttons)
- [x] Champ pays de destination (conditionnel)
- [x] Calcul des frais de livraison
- [x] Affichage du total avec frais
- [x] Envoi des données à l'API
- [x] Affichage du type dans la liste des commandes
- [x] Badges visuels (🚚 local, ✈️ international)
- [x] Boutons vendeur adaptés

### Base de données ✅
- [x] Migration exécutée
- [x] Colonnes créées dans `orders`

---

## 🎓 Formation Utilisateurs

### Pour les clients
```
1. Ajoutez vos produits au panier
2. Choisissez votre type de livraison :
   - Livraison locale : 5 000 FCFA (Burkina Faso)
   - Expédition internationale : 50 000 FCFA (Hors du pays)
3. Si international, indiquez votre pays
4. Validez votre commande
5. Attendez la confirmation du vendeur
```

### Pour les vendeurs
```
1. Consultez les nouvelles commandes
2. Vérifiez le type de livraison (🚚 ou ✈️)
3. Confirmez la commande
4. Préparez le colis
5. Cliquez sur "Livrer" (local) ou "Expédier" (international)
6. Marquez comme livré une fois reçu par le client
```

---

## 📞 Support

### Questions fréquentes

**Q : Puis-je changer le type de livraison après validation ?**
R : Non, le type de livraison est défini lors de la création de la commande. Contactez le vendeur pour annuler et recréer la commande.

**Q : Les frais de livraison sont-ils négociables ?**
R : Les frais sont fixes : 5 000 FCFA (local) et 50 000 FCFA (international).

**Q : Quels pays sont disponibles pour l'expédition internationale ?**
R : Tous les pays sont acceptés. Indiquez simplement le nom du pays lors de la commande.

**Q : Quel est le délai de livraison ?**
R : 
- Local : 2-5 jours ouvrables
- International : 7-21 jours ouvrables (selon le pays)

---

## 🎉 Conclusion

Le système de livraison locale et internationale est maintenant **opérationnel** !

Les clients peuvent choisir leur mode de livraison, et les vendeurs peuvent gérer efficacement les livraisons locales et les expéditions internationales.

**Fonctionnalité prête pour la production ! 🚀**
