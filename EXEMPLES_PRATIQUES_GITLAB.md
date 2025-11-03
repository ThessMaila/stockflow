# 🎯 Exemples Pratiques GitLab - StockFlow

## 🌿 1. BRANCHES - Exemple Concret

### Ajouter notifications email

```powershell
# 1. Créer la branche
git checkout -b feature/email-notifications

# 2. Coder la fonctionnalité
# Créer backend/app/Services/EmailService.php

# 3. Commiter
git add .
git commit -m "feat: Ajout notifications email confirmation commande"

# 4. Pousser
git push origin feature/email-notifications

# 5. Sur GitLab : Créer Merge Request
# 6. Après merge : Revenir sur main
git checkout main
git pull origin main
```

---

## 🎫 2. ISSUES - Exemple Concret

### Bug : Total panier incorrect

**Sur GitLab** :
```markdown
Title: Bug - Total panier non mis à jour

Description:
## 🐛 Bug
Le total reste à 100000 FCFA après suppression produit

## Étapes
1. Ajouter 2 produits
2. Supprimer 1 produit
3. Total incorrect

## Attendu
Total recalculé automatiquement

Labels: bug, frontend, urgent
```

**Correction** :
```powershell
git checkout -b fix/15-bug-total-panier
# Corriger le code
git commit -m "fix: Recalcul total panier

Fixes #15"
git push origin fix/15-bug-total-panier
```

---

## 📊 3. MILESTONES - Exemple

```markdown
Version 1.1 - Notifications
Date: 01/02 - 28/02

Issues:
- #15 Bug total panier
- #20 Email notifications
- #21 Rapports PDF
```

---

## 🏷️ 4. LABELS - Organisation

```
Type:
🐛 bug (rouge)
✨ enhancement (vert)
📝 docs (jaune)

Composant:
🎨 frontend (violet)
⚙️ backend (mauve)

Priorité:
🔥 urgent (rouge vif)
⚡ high (orange)
```

---

## 💬 5. DISCUSSIONS - Exemple

**Dans une MR** :
```markdown
Dev 1: J'ai ajouté les emails. Avis ?

Dev 2: @dev1 Super ! Suggestions:
- Ajouter try-catch ligne 45
- Utiliser queue pour performance

Dev 1: @dev2 Excellent ! Je fais ça 👍
```

**Sur une ligne de code** :
```markdown
💡 Suggestion: Utiliser une constante

const TIMEOUT = 30;
```

