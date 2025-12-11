# 🚀 SkillMatch Students - Checklist Production

Ce document contient tous les points critiques à vérifier avant la mise en production.

## 📋 Table des matières

1. [Infrastructure & DNS](#infrastructure--dns)
2. [Environnements & Secrets](#environnements--secrets)
3. [Paiements Stripe](#paiements-stripe)
4. [Sécurité](#sécurité)
5. [Monitoring & Logs](#monitoring--logs)
6. [Conformité légale](#conformité-légale)
7. [Tests à effectuer](#tests-à-effectuer)

---

## 1. Infrastructure & DNS

### ✅ Configuration du domaine skillmatch.store

- [ ] Vérifier les enregistrements DNS A vers Lovable
- [ ] Confirmer que le certificat SSL est actif (HTTPS)
- [ ] Tester l'accès au domaine: https://skillmatch.store
- [ ] Vérifier la redirection www → non-www (ou inverse)

**Documentation**: [Lovable Custom Domains](https://docs.lovable.dev/features/custom-domain)

### ⚙️ HSTS (HTTP Strict Transport Security)

```
⚠️ IMPORTANT: Ne pas forcer HSTS en développement
✅ Activer HSTS en production via les headers HTTP
```

---

## 2. Environnements & Secrets

### 🔐 Variables d'environnement

Les secrets suivants doivent être configurés dans Lovable Cloud:

#### Déjà configurés ✅
- `SUPABASE_SERVICE_ROLE_KEY`
- `SUPABASE_URL`
- `SUPABASE_PUBLISHABLE_KEY`
- `STRIPE_SECRET_KEY`

#### À configurer ⚠️
- [ ] `STRIPE_WEBHOOK_SECRET` (créer après configuration webhook Stripe)
- [ ] `STRIPE_PUBLISHABLE_KEY` (ajouter dans .env frontend)
- [ ] `VITE_STRIPE_PUBLISHABLE_KEY` (pour le frontend)

### 📝 Séparation DEV/PROD

**En développement:**
- Utiliser `sk_test_...` (clés Stripe test)
- Webhook endpoint: `https://[votre-url].supabase.co/functions/v1/stripe-webhook`

**En production:**
- Utiliser `sk_live_...` (clés Stripe live)
- Activer le mode live sur Stripe Dashboard
- Configurer le webhook en production

---

## 3. Paiements Stripe

### 🎯 Configuration Stripe

#### Étape 1: Activer votre compte Stripe
- [ ] Compléter le KYC (Know Your Customer) sur Stripe
- [ ] Vérifier votre identité et coordonnées bancaires
- [ ] Activer le compte pour recevoir des paiements réels

#### Étape 2: Configurer les webhooks
1. Aller sur [Stripe Dashboard > Webhooks](https://dashboard.stripe.com/webhooks)
2. Créer un endpoint:
   ```
   URL: https://piqwbtnorcvpxaemeiki.supabase.co/functions/v1/stripe-webhook
   ```
3. Sélectionner les événements:
   - `payment_intent.succeeded`
   - `payment_intent.payment_failed`
   - `payment_intent.canceled`
   - `charge.refunded`
4. Copier le **Webhook Secret** (commence par `whsec_...`)
5. Ajouter le secret dans Lovable Cloud: `STRIPE_WEBHOOK_SECRET`

#### Étape 3: Tester le webhook
```bash
# Installer Stripe CLI
stripe listen --forward-to https://piqwbtnorcvpxaemeiki.supabase.co/functions/v1/stripe-webhook

# Déclencher un test
stripe trigger payment_intent.succeeded
```

### 💰 Système d'Escrow (Fonds sécurisés)

**Architecture actuelle: Direct PaymentIntents avec capture manuelle**

1. **Création du paiement**: Fonds autorisés mais non capturés (`capture_method: manual`)
2. **Pendant la mission**: Fonds bloqués en escrow
3. **Après complétion**: Client libère les fonds via `release-escrow` edge function
4. **Sécurité**: Seul le client peut libérer les fonds, uniquement si mission = "completed"

### 🔄 Flow de paiement complet

```mermaid
graph TD
    A[Client crée paiement] --> B[create-payment-intent]
    B --> C[Fonds autorisés - escrow_status: held]
    C --> D[Étudiant travaille sur mission]
    D --> E{Mission terminée?}
    E -->|Oui| F[Client valide et libère fonds]
    E -->|Non| G[Annulation possible]
    F --> H[release-escrow]
    H --> I[Stripe capture payment]
    I --> J[Fonds transférés - escrow_status: released]
    G --> K[Remboursement]
```

### ⚠️ Tests obligatoires

- [ ] Test de paiement avec carte test: `4242 4242 4242 4242`
- [ ] Test de paiement refusé: `4000 0000 0000 0002`
- [ ] Test de carte nécessitant 3DS: `4000 0027 6000 3184`
- [ ] Test de création PaymentIntent
- [ ] Test de libération d'escrow
- [ ] Test de remboursement
- [ ] Vérifier les logs de webhook

**Cartes de test Stripe**: [Testing Cards](https://stripe.com/docs/testing#cards)

---

## 4. Sécurité

### 🛡️ Protection implémentée

#### ✅ Input Validation
- Validation Zod sur tous les formulaires
- Sanitization des strings (XSS prevention)
- Validation des montants, emails, UUIDs
- Rate limiting client-side

#### ✅ RLS (Row Level Security)
- Toutes les tables ont RLS activé
- Policies strictes par user_id
- Separation client/student dans les permissions

#### ✅ Paiements sécurisés
- PaymentIntents avec idempotency keys
- Webhook signature verification
- Escrow system pour protection client/étudiant
- Montants min/max validés

### 🔒 Stockage sécurisé des documents

**À implémenter:**
- [ ] Créer un bucket Supabase Storage privé pour documents sensibles
- [ ] Configurer RLS sur `student_verification` table
- [ ] Limiter l'accès aux documents de vérification (carte étudiante)

```sql
-- Exemple de policy pour documents privés
CREATE POLICY "Users can only view their own documents"
ON storage.objects FOR SELECT
USING (
  bucket_id = 'student-verification' 
  AND auth.uid()::text = (storage.foldername(name))[1]
);
```

### 🔐 Checklist sécurité OWASP

- [x] XSS Protection: Input sanitization
- [x] SQL Injection: Utilisation de Supabase SDK (parameterized queries)
- [ ] CSRF: Ajouter tokens CSRF sur formulaires sensibles
- [x] Rate Limiting: Implémenté côté client (à compléter côté serveur)
- [ ] Security Headers: À configurer (CSP, X-Frame-Options)
- [x] HTTPS: Activé via Lovable
- [ ] Dependency Scan: Configurer Dependabot/Snyk

### 📱 Security Headers recommandés

À ajouter dans la configuration Lovable/Netlify:

```
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' https://js.stripe.com;
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: geolocation=(), microphone=(), camera=()
```

---

## 5. Monitoring & Logs

### 📊 Error Tracking

**Implémenté:**
- ✅ Error tracking basique avec `errorTracker`
- ✅ Logs détaillés dans les edge functions
- ✅ Performance monitoring client-side

**À améliorer:**
- [ ] Intégrer Sentry pour error tracking avancé
- [ ] Configurer alertes email sur erreurs critiques
- [ ] Dashboard de monitoring temps réel

### 🔍 Configuration Sentry (recommandé)

```bash
npm install @sentry/react
```

```typescript
// src/main.tsx
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "VOTRE_DSN_SENTRY",
  integrations: [
    new Sentry.BrowserTracing(),
    new Sentry.Replay(),
  ],
  tracesSampleRate: 1.0,
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1.0,
});
```

### 📈 Uptime Monitoring

**À configurer:**
- [ ] UptimeRobot ou Pingdom
- [ ] Monitorer: `/` (homepage) et `/api/health` (si créé)
- [ ] Alertes email si downtime > 5 min
- [ ] Vérifier SSL expiration

**Services recommandés:**
- [UptimeRobot](https://uptimerobot.com) (gratuit)
- [Pingdom](https://www.pingdom.com)
- [Better Uptime](https://betteruptime.com)

### 📝 Logs centralisés

**Edge Functions logs:**
- Accessibles via Lovable Cloud > Backend > Edge Functions
- Logs automatiques pour chaque invocation
- Recherche par fonction et timestamp

**Frontend logs:**
- Console browser (dev)
- Sentry (production)

---

## 6. Conformité légale

### 📜 Documents légaux requis

- [ ] **CGU (Conditions Générales d'Utilisation)**
  - Définir services offerts
  - Responsabilités plateforme vs utilisateurs
  - Conditions d'annulation/remboursement
  - Propriété intellectuelle

- [ ] **Politique de Confidentialité (RGPD)**
  - Données collectées
  - Utilisation des données
  - Durée de conservation
  - Droits des utilisateurs (accès, rectification, suppression)
  - Cookies et tracking

- [ ] **Mentions Légales**
  - Informations société/propriétaire
  - Hébergeur (Lovable/Supabase)
  - Contact

### 🍪 Gestion des cookies

- [ ] Banner de consentement cookies
- [ ] Catégorisation: Essentiels / Analytics / Marketing
- [ ] Respect du RGPD et ePrivacy

**Solution recommandée:** [Cookie Consent](https://www.cookieconsent.com)

### 💼 KYC / Fiscalité

**Pour les étudiants recevant > seuils:**

- [ ] Système de vérification identité (carte étudiante)
- [ ] Déclaration fiscale automatique si > 3000€/an
- [ ] Contrats/factures automatiques

**Table `student_verification` déjà créée** pour stocker:
- Document de vérification
- Statut: unverified / pending / verified / rejected

---

## 7. Tests à effectuer

### ✅ Tests fonctionnels

#### Authentification
- [ ] Inscription email/password
- [ ] Connexion Google OAuth
- [ ] Déconnexion
- [ ] Reset password

#### Profils
- [ ] Création profil étudiant
- [ ] Création profil client
- [ ] Upload avatar
- [ ] Upload portfolio
- [ ] Modification informations

#### Missions
- [ ] Client crée mission
- [ ] Étudiant consulte missions
- [ ] Étudiant postule à mission
- [ ] Client accepte candidature
- [ ] Client refuse candidature
- [ ] Mission marquée "completed"

#### Paiements
- [ ] Création PaymentIntent
- [ ] Paiement réussi (webhookrecevez)
- [ ] Libération escrow après complétion
- [ ] Annulation paiement
- [ ] Remboursement

#### Messagerie
- [ ] Conversation mission-based
- [ ] Conversation directe
- [ ] Envoi messages temps réel
- [ ] Notifications

### 🔒 Tests sécurité

- [ ] Tentative accès non autorisé (RLS)
- [ ] Injection SQL dans formulaires
- [ ] XSS dans champs texte
- [ ] CSRF sur actions sensibles
- [ ] Rate limiting (spam requests)
- [ ] Upload fichiers malicieux

### ⚡ Tests performance

- [ ] Temps de chargement < 3s
- [ ] First Contentful Paint < 1.5s
- [ ] Time to Interactive < 3.5s
- [ ] Core Web Vitals (Lighthouse)

**Outils:**
- [Google Lighthouse](https://developers.google.com/web/tools/lighthouse)
- [WebPageTest](https://www.webpagetest.org)
- [GTmetrix](https://gtmetrix.com)

---

## 📞 Support & Contact

**Documentation Lovable:**
- [Docs officielles](https://docs.lovable.dev)
- [Discord community](https://discord.gg/lovable)

**Support Stripe:**
- [Documentation](https://stripe.com/docs)
- [Support](https://support.stripe.com)

**Sécurité:**
- En cas de faille détectée: security@skillmatch.store
- Bug bounty: À définir

---

## 🎯 Timeline de mise en production

### Phase 1: Préparation (1-2 semaines)
- [ ] Compléter configuration Stripe
- [ ] Activer webhooks et tester
- [ ] Rédiger documents légaux (CGU, Privacy)
- [ ] Configurer monitoring (Sentry, Uptime)

### Phase 2: Tests (1 semaine)
- [ ] Tests fonctionnels complets
- [ ] Tests sécurité (OWASP)
- [ ] Tests performance
- [ ] User acceptance testing (UAT)

### Phase 3: Production (1 jour)
- [ ] Basculer clés Stripe en live
- [ ] Vérifier DNS et SSL
- [ ] Publier via Lovable
- [ ] Monitoring actif 24h

### Phase 4: Post-lancement (1 semaine)
- [ ] Surveiller erreurs et logs
- [ ] Collecter feedback utilisateurs
- [ ] Hotfixes si nécessaire
- [ ] Communication marketing

---

## ✨ Fonctionnalités futures

- [ ] Système de notation avancé
- [ ] Badges et certifications étudiants
- [ ] Chat vidéo intégré
- [ ] App mobile (React Native)
- [ ] Notifications push
- [ ] Recherche avancée avec ElasticSearch/Algolia
- [ ] Recommandations ML-based

---

**Dernière mise à jour:** 1er décembre 2025  
**Version:** 1.0.0  
**Statut:** 🚧 En préparation production
