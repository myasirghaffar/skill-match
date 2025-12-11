# 🧪 Guide de Test - SkillMatch Students

Ce guide vous permet de tester rapidement toutes les fonctionnalités du site.

---

## 🎯 Test Workflow Complet (20 min)

### Préparation: Créer 2 comptes

1. **Compte CLIENT** (Jean Client)
   - Email: `client-test@example.com`
   - Password: `TestClient123!`
   - Role: Client

2. **Compte ÉTUDIANT** (Marie Étudiante)  
   - Email: `student-test@example.com`
   - Password: `TestStudent123!`
   - Role: Student

---

## ✅ Test 1: Profil Client (5 min)

### Compte: Jean Client

1. Se connecter avec `client-test@example.com`
2. Aller dans "Mon compte" (header)
3. Compléter profil:
   - ✍️ Nom: "Jean Client"
   - ✍️ Bio: "Entrepreneur cherchant des talents"
   - ✍️ Localisation: "Paris, France"
   - ✍️ Téléphone: "+33 6 12 34 56 78"
   - 📸 Upload avatar
4. Cliquer "Enregistrer"
5. ✅ Vérifier toast "Profil mis à jour"

**Résultat attendu**: ✅ Profil sauvegardé et visible

---

## ✅ Test 2: Profil Étudiant (5 min)

### Compte: Marie Étudiante

1. Se déconnecter puis se connecter avec `student-test@example.com`
2. Aller dans "Mon compte"
3. Compléter profil:
   - ✍️ Nom: "Marie Étudiante"
   - ✍️ Bio: "Étudiante en design graphique"
   - 💰 Tarif: "25" €/h
   - 📍 Localisation: "Lyon, France"
   - 🏷️ Catégories: Sélectionner "Design Graphique"
   - ⚡ Compétences: Ajouter "Photoshop", "Illustrator", "Figma"
   - 🖼️ Portfolio: Upload 2-3 images
   - 📸 Avatar
4. Cliquer "Enregistrer"
5. ✅ Vérifier toast "Profil mis à jour"

**Résultat attendu**: ✅ Profil complet visible

---

## ✅ Test 3: Création Mission (3 min)

### Compte: Jean Client

1. Aller sur "Tableau de bord" OU "Missions"
2. Cliquer "Poster une mission"
3. Remplir formulaire:
   - ✍️ Titre: "Design de logo pour startup"
   - ✍️ Description: "Je cherche un designer créatif pour créer le logo de ma nouvelle startup tech"
   - 🏷️ Catégorie: "Design Graphique"
   - 💰 Budget: "300" €
   - 📅 Deadline: Dans 2 semaines
   - 📍 Localisation: "Paris"
   - 🏠 Télétravail: Activé
4. Cliquer "Créer la mission"
5. ✅ Vérifier redirection vers /missions
6. ✅ Vérifier mission visible dans la liste

**Résultat attendu**: ✅ Mission créée et visible

---

## ✅ Test 4: Candidature Étudiant (3 min)

### Compte: Marie Étudiante

1. Se déconnecter puis se connecter comme étudiant
2. Aller sur "Missions"
3. Trouver la mission "Design de logo"
4. Cliquer sur la card mission
5. Vérifier affichage détail complet
6. Remplir lettre de motivation (optionnel):
   ```
   "Bonjour, j'ai 3 ans d'expérience en design de logos. 
   Portfolio disponible sur mon profil."
   ```
7. Cliquer "Envoyer ma candidature"
8. ✅ Vérifier toast "Candidature envoyée"
9. ✅ Vérifier badge "Vous avez déjà postulé"

**Résultat attendu**: ✅ Candidature enregistrée

---

## ✅ Test 5: Acceptation Candidature (2 min)

### Compte: Jean Client

1. Se reconnecter comme client
2. Aller sur "Tableau de bord"
3. ✅ Vérifier badge "1 candidature en attente" sur mission
4. Cliquer "Voir les candidatures"
5. Voir candidature de Marie avec:
   - Avatar
   - Nom
   - Tarif (25€/h)
   - Lettre motivation
   - Badge "pending"
6. Cliquer "Accepter"
7. ✅ Vérifier toast "Candidature acceptée ! Procédez au paiement"
8. ✅ Vérifier statut mission passe à "in_discussion"

**Résultat attendu**: ✅ Candidature acceptée, conversation créée

---

## ✅ Test 6: Messagerie Temps Réel (5 min)

### Test Client → Étudiant:

1. **Client** (Jean): Aller dans "Messages"
2. ✅ Vérifier conversation avec Marie visible
3. Cliquer sur conversation
4. Envoyer message: "Bonjour Marie, merci d'avoir postulé !"
5. ✅ Message apparaît instantanément à droite

### Test Étudiant → Client:

6. **Étudiant** (Marie): Se connecter dans autre onglet/navigateur
7. Aller dans "Messages"
8. ✅ Vérifier conversation avec Jean visible
9. ✅ **TEMPS RÉEL**: Message de Jean visible SANS refresh
10. Répondre: "Merci ! Quand souhaitez-vous commencer ?"
11. ✅ Message apparaît instantanément

### Retour Client:

12. **Client**: Revenir sur onglet Jean
13. ✅ **TEMPS RÉEL**: Réponse Marie visible automatiquement
14. Envoyer 2-3 messages supplémentaires
15. ✅ Vérifier historique complet

**Résultat attendu**: ✅ Messagerie temps réel 100% fonctionnelle

---

## ⚠️ Test 7: Paiement Mission (10 min)

### ⚠️ Prérequis: Configuration Stripe

**Si Stripe non configuré**, suivre `QUICK_START_PAYMENTS.md` d'abord.

### Test avec carte Stripe test:

1. **Client** (Jean): Sur page mission detail
2. ✅ Vérifier card "En discussion" visible
3. ✅ Vérifier bouton "Payer 300€" affiché
4. Cliquer "Payer 300€"
5. Dialog PaymentDialog s'ouvre:
   - ✅ Montant: 300€ pré-rempli
   - ✅ Message sécurité escrow
   - ✅ Protection Stripe mentionnée
6. Modifier montant à 250€
7. Cliquer "Confirmer le paiement"
8. **OU** Utiliser Stripe Elements pour payer:
   - Carte: `4242 4242 4242 4242`
   - CVV: `123`
   - Date: `12/26`
   - Code postal: `75001`
9. ✅ Vérifier création PaymentIntent
10. ✅ Vérifier webhook Stripe reçu
11. ✅ Vérifier statut database: `payment_status: paid`
12. ✅ Vérifier bouton "Démarrer la mission" apparaît

**Résultat attendu**: ⚠️ Requiert config Stripe  
**Si configuré**: ✅ Paiement escrow fonctionnel

---

## ✅ Test 8: Démarrage & Complétion Mission (3 min)

### Démarrage:

1. **Client** (Jean): Après paiement réussi
2. Cliquer "Démarrer la mission"
3. ✅ Vérifier statut passe à "in_progress"
4. ✅ Vérifier horloge bleue animée
5. ✅ Vérifier bouton "Marquer comme terminée" visible

### Complétion:

6. Cliquer "Marquer comme terminée"
7. Dialog confirmation:
   - ⚠️ "Cela libérera les fonds vers l'étudiant"
8. Cliquer "Confirmer"
9. ✅ Vérifier statut passe à "completed"
10. ✅ Vérifier check vert affiché
11. ✅ Vérifier bouton "Laisser un avis" visible

**Résultat attendu**: ✅ Workflow complet fonctionnel

---

## ✅ Test 9: Laisser un Avis (2 min)

### Compte: Jean Client

1. Sur mission completed
2. Cliquer "Laisser un avis" (candidature Marie)
3. Dialog ReviewDialog:
   - ⭐ Sélectionner 5 étoiles (hover effect)
   - ✍️ Commentaire: "Excellent travail, très professionnelle !"
4. Cliquer "Publier l'avis"
5. ✅ Vérifier toast "Avis publié"

### Vérification étudiant:

6. Se connecter comme Marie
7. Aller sur "Mon compte" (StudentProfile)
8. Scroller vers section "Mes avis"
9. ✅ Vérifier avis de Jean visible
10. ✅ Vérifier note 5/5 affichée
11. ✅ Vérifier average_rating mis à jour

### Profil public:

12. Aller sur "Explorer"
13. Trouver Marie dans la liste
14. Cliquer sur sa card
15. ✅ Vérifier profil public complet
16. ✅ Vérifier avis visible
17. ✅ Vérifier note moyenne affichée

**Résultat attendu**: ✅ Système d'avis 100% fonctionnel

---

## ✅ Test 10: Explorer & Contact Direct (3 min)

### Compte: Jean Client (ou autre)

1. Aller sur "Explorer"
2. ✅ Vérifier liste étudiants avec:
   - Avatars
   - Noms
   - Bios (preview)
   - Catégories
   - Tarifs
   - Notes moyennes
3. Cliquer sur card Marie
4. ✅ Vérifier profil public complet
5. ✅ Vérifier email MASQUÉ
6. ✅ Vérifier téléphone MASQUÉ
7. Cliquer "Contacter"
8. ✅ Redirection vers /messages
9. ✅ Nouvelle conversation créée
10. Envoyer message
11. ✅ Message visible

**Résultat attendu**: ✅ Contact direct fonctionnel

---

## ✅ Test 11: Dashboard - Vue d'ensemble (2 min)

### Client Dashboard:

1. **Client** (Jean): Aller sur "Tableau de bord"
2. ✅ Vérifier statistiques:
   - Missions totales: 1
   - Missions actives: 0 (completed)
   - Dépenses totales: 300€
3. ✅ Vérifier liste missions avec badges
4. ✅ Cliquer "Voir la mission" → Redirection OK

### Étudiant Dashboard:

5. **Étudiant** (Marie): Se connecter
6. Aller sur "Tableau de bord"
7. ✅ Vérifier statistiques:
   - Candidatures: 1
   - Missions actives: 0
   - Gains totaux: 300€
   - Note moyenne: 5.0
8. ✅ Vérifier liste candidatures avec badges
9. ✅ Badge "Acceptée" vert visible

**Résultat attendu**: ✅ Dashboards fonctionnels

---

## 🔒 Test 12: Sécurité (5 min)

### Test RLS Policies:

1. Essayer d'accéder mission d'un autre user:
   - ✅ Doit afficher mais pas permettre modification

2. Essayer de modifier profil autre user:
   - ✅ Doit échouer (RLS)

3. Essayer d'envoyer message dans conversation non autorisée:
   - ✅ Doit échouer (RLS)

### Test Input Validation:

4. Créer mission avec montant invalide:
   - ❌ Budget: "-50" → Erreur attendue
   - ❌ Titre: "ab" (trop court) → Erreur attendue

5. Profil étudiant avec tarif invalide:
   - ❌ Tarif: "abc" → Erreur attendue

### Test XSS:

6. Essayer d'insérer script dans bio:
   - ❌ `<script>alert('XSS')</script>` → Doit être sanitisé
   - ✅ Texte affiché sans exécution

**Résultat attendu**: ✅ Toutes validations fonctionnent

---

## 📊 Matrice de Test - Résumé

| Fonctionnalité | Client | Étudiant | Statut |
|----------------|---------|----------|--------|
| **Inscription/Login** | ✅ | ✅ | 100% |
| **Profil** | ✅ | ✅ | 100% |
| **Créer mission** | ✅ | ➖ | 100% |
| **Voir missions** | ✅ | ✅ | 100% |
| **Postuler mission** | ➖ | ✅ | 100% |
| **Accepter candidature** | ✅ | ➖ | 100% |
| **Payer mission** | ⚠️ | ➖ | 90% (config Stripe) |
| **Démarrer mission** | ✅ | ➖ | 100% |
| **Terminer mission** | ✅ | ➖ | 100% |
| **Laisser avis** | ✅ | ✅ | 100% |
| **Messagerie temps réel** | ✅ | ✅ | 100% |
| **Dashboard stats** | ✅ | ✅ | 100% |
| **Explorer étudiants** | ✅ | ✅ | 100% |
| **Profil public** | ✅ | ✅ | 100% |

**Légende**:
- ✅ Fonctionnel et testé
- ⚠️ Fonctionnel mais nécessite config
- ➖ Non applicable pour ce rôle

---

## 🐛 Tests de Regression (10 min)

### Scénarios d'erreur:

#### 1. Candidature double
- [x] Postuler 2x à même mission → 2e tentative bloquée
- [x] Badge "Vous avez déjà postulé" affiché

#### 2. Actions non autorisées
- [x] Étudiant essaie accepter candidature → Impossible (pas de bouton)
- [x] Client essaie postuler à mission → Impossible (pas de bouton)

#### 3. Données manquantes
- [x] Mission sans deadline → Affiche "Non spécifiée"
- [x] Étudiant sans bio → Affiche placeholder
- [x] Étudiant sans avis → "Pas encore d'avis"

#### 4. États invalides
- [x] Essayer laisser avis sur mission non completed → Bouton caché
- [x] Essayer démarrer mission non payée → Bouton caché

---

## 🧹 Tests de Nettoyage (après tests)

### Option 1: Reset Database (DANGER)
⚠️ **NE PAS FAIRE en production!**

Via Lovable Cloud > Backend > Database > Tables:
- Supprimer rows de `applications`
- Supprimer rows de `missions`
- Supprimer rows de `messages`
- Supprimer rows de `conversations`

### Option 2: Garder les données de test
✅ Recommandé pour démo

---

## 📝 Checklist Finale

Avant de considérer le site production-ready:

### Fonctionnalités Core:
- [x] Authentification (email + Google)
- [x] Profils (client + étudiant)
- [x] Création missions
- [x] Candidatures
- [x] Acceptation candidatures
- [x] Messagerie temps réel
- [x] Système d'avis
- [x] Dashboard stats

### Fonctionnalités Avancées:
- [x] Upload avatar
- [x] Upload portfolio
- [x] Categories personnalisées
- [x] Explorer étudiants
- [x] Profils publics
- [x] Protection vie privée (email masqué)

### Paiements:
- [ ] ⚠️ Config Stripe (utilisateur)
- [x] Infrastructure PaymentIntents
- [x] Escrow system
- [x] Webhook handler
- [x] Release escrow
- [ ] ⚠️ Tests cartes Stripe

### Sécurité:
- [x] RLS policies toutes tables
- [x] Input validation Zod
- [x] XSS sanitization
- [x] Rate limiting client
- [ ] ⚠️ Leaked password protection (Supabase settings)
- [ ] ⚠️ CSP headers
- [ ] ⚠️ CSRF tokens

### Monitoring:
- [x] Error tracking basique
- [x] Logs edge functions
- [ ] ⚠️ Sentry production
- [ ] ⚠️ Uptime monitoring

---

## 🎯 Résultat Attendu Final

### ✅ Workflow Complet Fonctionnel:

```
CLIENT                        ÉTUDIANT
  |                              |
  | 1. Crée mission              |
  |----------------------------->|
  |                              | 2. Postule
  |<-----------------------------|
  | 3. Accepte candidature       |
  |----------------------------->|
  |                              | 4. Reçoit notif
  | 5. Paie (escrow) 💳          |
  |----------------------------->|
  | 6. Démarre mission           |
  |<---------------------------->| 7. Communication
  |                              | 8. Travaille
  | 9. Marque "terminée"         |
  |----------------------------->|
  |                              | 10. Reçoit paiement 💰
  | 11. Laisse avis ⭐           |
  |----------------------------->|
  |                              | 12. Voit avis sur profil
```

**Temps total workflow: ~30 minutes**  
**Taux de succès attendu: 100%** ✅

---

## 📞 Support & Debugging

### En cas de problème:

1. **Console logs**: F12 > Console
2. **Network requests**: F12 > Network
3. **Edge function logs**: Lovable Cloud > Backend > Edge Functions > Logs
4. **Database**: Lovable Cloud > Backend > Database > Tables

### Erreurs communes:

#### "User not authenticated"
→ Se reconnecter (session expirée)

#### "Permission denied"
→ Vérifier RLS policies (normal si mauvais user)

#### "Stripe key not found"
→ Ajouter `VITE_STRIPE_PUBLISHABLE_KEY` dans env

#### "Webhook signature failed"
→ Vérifier `STRIPE_WEBHOOK_SECRET` dans secrets

---

**Version**: 1.0  
**Dernière mise à jour**: 1er décembre 2025  
**Prochain test**: Après config Stripe complète
