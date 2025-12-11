# 🚀 Guide Rapide: Activer les Paiements Stripe

## Étapes pour rendre le site 100% fonctionnel

### 1. Configurer Stripe (⏱️ 10 min)

1. **Créer un compte Stripe** sur [stripe.com](https://dashboard.stripe.com/register)

2. **Obtenir les clés API** dans Stripe Dashboard > Developers > API Keys:
   - Copier la **Publishable key** (commence par `pk_test_...`)
   - Copier la **Secret key** (commence par `sk_test_...`)

3. **Ajouter la clé publique** dans Lovable:
   - Aller dans Settings > Environment Variables
   - Ajouter: `VITE_STRIPE_PUBLISHABLE_KEY` = votre clé publique

### 2. Configurer le Webhook (⏱️ 5 min)

1. **Créer le webhook** dans Stripe Dashboard > Developers > Webhooks

2. **URL de l'endpoint**:
   ```
   https://piqwbtnorcvpxaemeiki.supabase.co/functions/v1/stripe-webhook
   ```

3. **Sélectionner les événements**:
   - ✅ `payment_intent.succeeded`
   - ✅ `payment_intent.payment_failed`
   - ✅ `payment_intent.canceled`
   - ✅ `charge.refunded`

4. **Copier le Webhook Secret** (commence par `whsec_...`)

5. **L'ajouter dans Lovable Cloud**:
   - Aller dans Backend > Secrets
   - Ajouter: `STRIPE_WEBHOOK_SECRET` = votre secret

### 3. Tester le système (⏱️ 5 min)

**Cartes de test Stripe:**

✅ **Paiement réussi**: 4242 4242 4242 4242
❌ **Paiement refusé**: 4000 0000 0000 0002
🔐 **3D Secure**: 4000 0027 6000 3184

**CVV**: n'importe quel 3 chiffres  
**Date**: n'importe quelle date future  
**Code postal**: n'importe quel code

### 4. Workflow Client Complet ✅

Le workflow est maintenant **100% fonctionnel**:

```
1. 📝 Client crée une mission
   ↓
2. 👨‍🎓 Étudiant postule
   ↓
3. ✅ Client accepte candidature
   ↓ (statut: "in_discussion")
4. 💳 Client PAIE via Stripe (escrow)
   ↓
5. ▶️ Client démarre la mission
   ↓ (statut: "in_progress")
6. 🔨 Étudiant travaille
   ↓
7. ✅ Client marque "terminée"
   ↓ (statut: "completed")
8. 💰 Fonds automatiquement libérés à l'étudiant
   ↓
9. ⭐ Client laisse un avis
```

## 🎨 Interface Client - Nouvelles Fonctionnalités

### Sur la page Mission Detail:

**Quand statut = "in_discussion":**
- 💳 Bouton "Payer XXX€" visible
- Dialog sécurisé avec validation des montants

**Après paiement:**
- ▶️ Bouton "Démarrer la mission"

**Quand statut = "in_progress":**
- ✅ Bouton "Marquer comme terminée"
- ⚠️ Confirmation: "Cela libérera les fonds"

**Quand statut = "completed":**
- ⭐ Bouton "Laisser un avis" sur chaque candidature acceptée

**À tout moment (sauf completed):**
- ❌ Bouton "Annuler la mission"
- ⚠️ Si paiement effectué → remboursement automatique

## 🔐 Sécurité Implémentée

✅ Validation des montants (0.50€ min, 9,999.99€ max)  
✅ Sanitization XSS sur tous les inputs  
✅ Webhook signature verification  
✅ Idempotency keys (évite doublons)  
✅ Escrow system (protection client + étudiant)  
✅ RLS policies strictes sur `payments` table  

## 💰 Système d'Escrow

**Comment ça marche:**

1. **Paiement**: Fonds **autorisés** mais pas encore capturés
2. **Pendant mission**: Fonds **bloqués** (ni client ni étudiant ne les ont)
3. **Mission terminée**: Fonds **automatiquement capturés** et transférés à l'étudiant

**Protection double:**
- ✅ Client protégé: peut annuler avant complétion
- ✅ Étudiant protégé: paiement garanti si mission terminée

## 📊 Dashboard & Tracking

Les statuts de mission:
- `open` - Ouverte aux candidatures
- `in_discussion` - Candidature acceptée, en attente de paiement
- `in_progress` - Payée et en cours de réalisation
- `completed` - Terminée, avis possible
- `canceled` - Annulée

## 🐛 Débogage

**Voir les logs Stripe:**
```bash
# Installer Stripe CLI
stripe login

# Écouter les webhooks en local
stripe listen --forward-to https://piqwbtnorcvpxaemeiki.supabase.co/functions/v1/stripe-webhook

# Tester un événement
stripe trigger payment_intent.succeeded
```

**Logs Edge Functions:**
- Lovable Cloud > Backend > Edge Functions > Logs
- Chercher: "create-payment-intent", "stripe-webhook", "release-escrow"

**Erreurs communes:**

❌ **"No publishable key"**  
→ Ajouter `VITE_STRIPE_PUBLISHABLE_KEY` dans les variables d'environnement

❌ **"Webhook signature failed"**  
→ Vérifier que `STRIPE_WEBHOOK_SECRET` est correct

❌ **"Payment not found"**  
→ Vérifier RLS policies sur table `payments`

## 📱 Test Complet

1. **Se connecter en tant que client**
2. Créer une mission test
3. Se déconnecter / Se connecter en étudiant
4. Postuler à la mission
5. Se reconnecter en client
6. Accepter la candidature
7. **CLIQUER "Payer XXX€"** ← NOUVEAU
8. Utiliser carte test: 4242 4242 4242 4242
9. Cliquer "Démarrer la mission" ← NOUVEAU
10. Cliquer "Marquer comme terminée" ← NOUVEAU
11. Laisser un avis ← Maintenant accessible!

## ✅ Checklist Finale

Avant mise en production:

- [ ] Clés Stripe configurées (test mode)
- [ ] Webhook configuré et testé
- [ ] Test paiement réussi avec carte 4242...
- [ ] Test workflow complet client
- [ ] Vérifier logs edge functions
- [ ] Tester annulation mission
- [ ] Vérifier remboursement escrow

**Puis basculer en production:**

- [ ] Activer compte Stripe (KYC)
- [ ] Remplacer clés test par clés live (`sk_live_...`)
- [ ] Reconfigurer webhook en production
- [ ] Tester à nouveau avec vraie carte
- [ ] Activer monitoring (Sentry)

---

**Temps total d'activation: ~20 minutes** ⏱️

**Questions?** Consultez `PRODUCTION_CHECKLIST.md` pour le guide complet.
