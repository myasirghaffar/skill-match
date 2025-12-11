# 🔐 SkillMatch Students - Politique de Sécurité

## Architecture de sécurité

### 1. Authentification & Autorisation

#### Supabase Auth
- ✅ Authentification email/password avec bcrypt
- ✅ OAuth Google
- ✅ JWT tokens avec refresh automatique
- ✅ Session management sécurisé
- ⚠️ **IMPORTANT**: Activer "Password Strength & Leaked Password Protection" dans Supabase Auth settings

#### Row Level Security (RLS)
Toutes les tables utilisent RLS avec policies strictes:

```sql
-- Exemple: Seul l'utilisateur peut voir ses données
CREATE POLICY "Users can view own data"
ON table_name FOR SELECT
USING (auth.uid() = user_id);
```

**Tables protégées:**
- ✅ `profiles` - Accès restreint par user_id
- ✅ `student_profiles` - Lecture publique, modification par propriétaire
- ✅ `missions` - Création par client, lecture publique
- ✅ `applications` - Accès limité client/student
- ✅ `payments` - Accès strictement limité (INSERT/UPDATE via edge functions uniquement)
- ✅ `messages` - Accès limité aux participants conversation
- ✅ `conversations` - Accès limité client/student

### 2. Validation des données

#### Client-side (src/lib/validation.ts)
```typescript
import { sanitizeString, emailSchema, amountSchema } from '@/lib/validation';

// Tous les inputs utilisateur sont validés avec Zod
const result = emailSchema.safeParse(userInput);
```

**Protections implémentées:**
- ✅ Sanitization XSS: Suppression de `<script>`, `javascript:`, event handlers
- ✅ Validation Zod sur tous les formulaires
- ✅ Rate limiting client-side
- ✅ Validation taille/type fichiers

#### Server-side (Edge Functions)
```typescript
// Tous les edge functions valident les inputs
if (!missionId || !missionId.match(/^[0-9a-f-]{36}$/)) {
  throw new Error('Invalid mission ID');
}
```

### 3. Paiements sécurisés

#### Stripe Integration
- ✅ Webhook signature verification
- ✅ Idempotency keys pour éviter doublons
- ✅ Escrow system (capture manuelle)
- ✅ Montants validés (min/max)
- ✅ HTTPS uniquement
- ✅ PCI DSS compliance via Stripe

#### Flux de paiement sécurisé

```
Client → Frontend → create-payment-intent (edge function)
                    ↓
                    Validation inputs
                    ↓
                    Vérification permissions
                    ↓
                    Stripe API (idempotency)
                    ↓
                    Database record
                    
Stripe → stripe-webhook → Signature verification
                         ↓
                         Update database
```

### 4. Protection des données sensibles

#### Secrets Management
- ✅ Tous les secrets dans Lovable Cloud (chiffrés)
- ✅ Jamais de clés dans le code source
- ✅ Variables d'environnement séparées dev/prod

#### Données personnelles (RGPD)
- ✅ Email masqué sur profils publics
- ✅ Téléphone non affiché publiquement
- ✅ Messagerie interne uniquement
- ✅ Droit à l'oubli: Suppression compte possible
- ⚠️ À implémenter: Export données utilisateur

#### Documents sensibles
```sql
-- Bucket privé pour cartes étudiantes
CREATE POLICY "Users can only view own documents"
ON storage.objects FOR SELECT
USING (
  bucket_id = 'student-verification' 
  AND auth.uid()::text = (storage.foldername(name))[1]
);
```

### 5. Protection contre les attaques

#### XSS (Cross-Site Scripting)
- ✅ Sanitization de tous les inputs
- ✅ Pas de `dangerouslySetInnerHTML`
- ⚠️ À ajouter: CSP headers

```typescript
// src/lib/validation.ts
export const sanitizeString = (input: string): string => {
  return input
    .replace(/[<>]/g, '')
    .replace(/javascript:/gi, '')
    .replace(/on\w+\s*=/gi, '')
    .trim();
};
```

#### SQL Injection
- ✅ Utilisation exclusive du SDK Supabase (parameterized queries)
- ✅ Jamais de raw SQL avec input utilisateur
- ✅ RLS policies empêchent accès non autorisé

#### CSRF (Cross-Site Request Forgery)
- ✅ JWT tokens pour toutes les requêtes authentifiées
- ⚠️ À améliorer: CSRF tokens sur formulaires sensibles

#### Rate Limiting
- ✅ Client-side rate limiter (src/lib/validation.ts)
- ⚠️ À implémenter: Server-side rate limiting (Supabase Edge Functions)

```typescript
// Client-side rate limiting
const rateLimiter = new RateLimiter(5, 60000); // 5 requests per minute

if (!rateLimiter.canMakeRequest('payment-create')) {
  throw new Error('Trop de tentatives, réessayez dans 1 minute');
}
```

#### DDoS Protection
- ✅ Cloudflare/Netlify CDN protection automatique
- ⚠️ À configurer: Rate limits sur edge functions

### 6. Monitoring & Incident Response

#### Error Tracking
```typescript
// src/lib/errorTracking.ts
errorTracker.logError(error, {
  userId: user.id,
  page: window.location.pathname,
  action: 'payment-creation',
});
```

#### Logs sécurisés
- ✅ Logs détaillés dans edge functions
- ✅ Pas de données sensibles dans les logs (no passwords, no tokens)
- ✅ Timestamps précis pour audit

#### Alertes
- ⚠️ À configurer: Sentry pour erreurs critiques
- ⚠️ À configurer: Alertes email si tentatives d'attaque
- ⚠️ À configurer: Monitoring uptime

### 7. Checklist sécurité pré-production

#### Authentication & Authorization
- [x] Supabase Auth activé et configuré
- [ ] **CRITIQUE**: Activer "Leaked Password Protection" dans Supabase settings
- [x] RLS activé sur toutes les tables
- [x] Policies testées

#### Input Validation
- [x] Validation Zod sur tous les formulaires
- [x] Sanitization XSS
- [x] Validation montants/emails/UUIDs
- [ ] CSRF tokens sur formulaires paiement

#### Payments
- [x] Webhook signature verification
- [x] Idempotency keys
- [x] Montants validés
- [ ] Tests complets avec cartes Stripe

#### Data Protection
- [x] Secrets dans environment variables
- [x] Email masqué sur profils publics
- [ ] Bucket storage privé pour documents sensibles
- [ ] Export données RGPD

#### Monitoring
- [ ] Sentry configuré
- [ ] Uptime monitoring (UptimeRobot)
- [ ] Logs centralisés
- [ ] Alertes erreurs critiques

#### Headers & Configuration
- [ ] CSP headers
- [ ] HSTS activé
- [ ] X-Frame-Options: DENY
- [ ] X-Content-Type-Options: nosniff

#### Testing
- [ ] Tests pénétration basiques
- [ ] Scan dépendances (Snyk/Dependabot)
- [ ] Tests injection SQL
- [ ] Tests XSS
- [ ] Tests CSRF

### 8. Procédure en cas de faille

#### 1. Détection
- Monitoring automatique (Sentry)
- Rapport utilisateur: security@skillmatch.store
- Audit régulier

#### 2. Évaluation
- Criticité: LOW / MEDIUM / HIGH / CRITICAL
- Impact: Nombre d'utilisateurs affectés
- Type: XSS / SQL Injection / Data Leak / etc.

#### 3. Mitigation
- CRITICAL: Fix immédiat + déploiement d'urgence
- HIGH: Fix dans les 24h
- MEDIUM: Fix dans les 7 jours
- LOW: Fix dans la prochaine release

#### 4. Communication
- Notification utilisateurs si données compromises
- Rapport détaillé aux autorités si requis (RGPD)
- Post-mortem interne

#### 5. Prevention
- Mise à jour checklist sécurité
- Tests supplémentaires
- Documentation

### 9. Ressources & Standards

#### Références OWASP
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [OWASP Cheat Sheets](https://cheatsheetseries.owasp.org/)
- [OWASP Testing Guide](https://owasp.org/www-project-web-security-testing-guide/)

#### Standards appliqués
- ✅ OWASP Top 10 Web Security
- ✅ PCI DSS (via Stripe)
- ⚠️ RGPD (partiellement - à compléter)
- ⚠️ ISO 27001 (best practices)

#### Tools recommandés
- **Dependency Scanning**: Snyk, Dependabot
- **SAST**: SonarQube, CodeQL
- **DAST**: OWASP ZAP, Burp Suite
- **Secrets Scanning**: GitGuardian, TruffleHog

### 10. Contact

**Rapporter une faille de sécurité:**
📧 security@skillmatch.store

**PGP Key (si disponible):**
```
À générer et publier
```

**Bug Bounty:**
- ⚠️ À définir si programme de bug bounty

**Délai de réponse:**
- Faille critique: < 4h
- Faille importante: < 24h
- Autres: < 7 jours

---

**Dernière révision:** 1er décembre 2025  
**Version:** 1.0.0  
**Statut:** 🚧 En cours de renforcement
