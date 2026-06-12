# NetRevision — Toggle gratuit/payant + page admin Paramètres

**Date** : 2026-06-08
**Auteur** : Morvin Quernel (via Claude Code)
**Statut** : Design approuvé

---

## Objectif

Passer NetRevision en 100% gratuit (désactivation du paywall) tout en conservant la possibilité de réactiver le mode payant **sans redéploiement**, via un toggle dans le mode admin.

## Contexte

- Le site applique actuellement un paywall sur les chapitres 4+ (index ≥ 3) pour les utilisateurs authentifiés non premium.
- Stripe est branché (checkout, webhook, store frontend).
- Module admin déjà en place avec `RequireRole`, `AdminLayout`, `Sidebar`, et plusieurs pages (StatsDashboard, UsersList, RolesAdmin, AuditLogPage). De nombreux stubs (FormationsAdmin, ContentHub, etc.) sont hors scope de cette session.

## Non-objectifs

- Implémenter les autres stubs admin (autre session).
- Toucher à Stripe (checkout, webhook, billing) — on désactive uniquement l'enforcement frontend.
- Gérer les abonnements existants (refunds, cancels) — à traiter manuellement via dashboard Stripe.

---

## Architecture

```
Frontend (React)                            Backend (Symfony)
─────────────────                           ─────────────────
App.tsx (boot) ──── GET /api/config ──────> ConfigController (public)
       │                                          │
       ▼                                          ▼
featureFlagsStore (Zustand)                 FeatureFlagService
       │                                          │
       ▼                                          ▼
usePremiumAccess                            AppSettingRepository
Course.tsx, Quiz.tsx, ...                         │
                                                  ▼
Admin Settings page ── PUT /api/admin/settings ─> app_settings table
                                                  │
                                                  ▼
                                            audit_log (existant)
```

## Spécifications

### Backend (Symfony)

1. **Migration Doctrine** : table `app_settings`
   ```
   id (BIGINT PK AI)
   setting_key VARCHAR(100) UNIQUE
   setting_value TEXT
   updated_at DATETIME
   updated_by_id BINARY(16) NULLABLE (FK User)
   ```

2. **Entity** : `App\Entity\AppSetting`
   - Helpers : `getBoolValue(): bool`, `setBoolValue(bool)`

3. **Repository** : `App\Repository\AppSettingRepository`
   - `findByKey(string $key): ?AppSetting`
   - `getBool(string $key, bool $default = false): bool`

4. **Service** : `App\Service\FeatureFlagService`
   - Cache mémoire (request-scoped) pour éviter requêtes multiples par requête HTTP
   - `isPaywallEnabled(): bool`

5. **Controllers** :
   - `ConfigController` (public) : `GET /api/config` → `{ "paywallEnabled": bool }`
   - `AdminSettingsController` (ROLE_ADMIN) :
     - `GET /api/admin/settings` → `{ "paywallEnabled": bool, "updatedAt": "...", "updatedBy": "..." }`
     - `PUT /api/admin/settings` body `{ "paywallEnabled": bool }` → enregistre + log audit

6. **Seed initial** : la migration insère `paywall_enabled = '0'` → site gratuit dès le déploiement.

7. **Audit log** : chaque `PUT /api/admin/settings` crée une entrée `setting.update` avec `payload = { key, oldValue, newValue }`.

### Frontend (React + TypeScript)

1. **Nouveau store** : `src/stores/featureFlagsStore.ts`
   ```ts
   interface FeatureFlagsState {
     paywallEnabled: boolean
     isLoaded: boolean
     fetch: () => Promise<void>
   }
   ```
   Charge `/api/config` au démarrage dans `App.tsx`.

2. **Hook adapté** : `usePremiumAccess`
   - Si `!paywallEnabled` → retourne `hasPremiumAccess = true` toujours, jamais de paywall ouvert.
   - Sinon : comportement actuel.

3. **Patches** (gating conditionnel) :
   - `Course.tsx` : `isPremiumChapter = paywallEnabled && chapterIndex >= 3`
   - `Quiz.tsx` : idem si gating premium présent
   - `Paywall.tsx` : si `!paywallEnabled`, ne s'affiche jamais
   - `FormationCatalog.tsx` : masquer badges/CTA Premium si `!paywallEnabled`
   - `Navbar.tsx` : masquer bouton "Passer Premium" si `!paywallEnabled`

4. **Nouvelle page admin** : `src/pages/admin/SettingsAdmin.tsx`
   - Toggle switch `paywallEnabled`
   - Affiche dernière modif (date + utilisateur)
   - Confirmation modale avant changement
   - Bouton d'enregistrement avec feedback succès/erreur

5. **Sidebar admin** : ajouter "Paramètres" (icône Settings de lucide-react), pointe vers `/admin/parametres`.

6. **Dashboard résumé** : étendre `StatsDashboard.tsx`
   - Statut actuel du paywall (badge "Mode gratuit" ou "Mode payant")
   - Compteur abonnements actifs
   - Lien direct vers Paramètres

### Routes ajoutées (App.tsx)

```tsx
<Route path="parametres" element={<SettingsAdmin />} />
```
(à l'intérieur du groupe `<Route path="/admin" element={<RequireRole role="ROLE_ADMIN" />}>`)

### Flag clé

| key | values | meaning |
|---|---|---|
| `paywall_enabled` | `'0'` ou `'1'` | `'0'` = tout gratuit (état initial post-migration) / `'1'` = paywall actif (chapitres 4+ premium) |

---

## Comportements attendus

### `paywall_enabled = '0'` (mode gratuit, par défaut après migration)
- Aucun chapitre verrouillé
- Aucun paywall modal ne s'ouvre jamais
- Badges "Premium" masqués dans le catalogue et le dashboard
- Bouton "Passer Premium" masqué dans la Navbar
- Le checkout Stripe reste accessible techniquement (route `/checkout`) mais aucun CTA n'y mène

### `paywall_enabled = '1'` (mode payant, réactivable)
- Comportement actuel restauré à l'identique
- Chapitres 4+ verrouillés pour les non-premium
- Paywall modal fonctionne
- CTAs Premium réapparaissent

### Toggle live
- Un admin connecté sur `/admin/parametres` peut toggler en un clic + confirmation
- Le changement est immédiat côté backend
- Côté frontend, les utilisateurs déjà en session récupèrent le nouveau flag au prochain refresh de la page (acceptable pour ce cas d'usage)

---

## Tests à effectuer après implémentation

1. **Mode gratuit (état initial)** : se connecter en utilisateur free, naviguer sur tous les chapitres devops/webdev/reseaux → aucun verrou
2. **Toggle ON via admin** : login admin → `/admin/parametres` → activer paywall → refresh page user free → chapitres 4+ doivent être verrouillés
3. **Toggle OFF** : remettre à OFF → user retrouve l'accès complet
4. **Audit log** : vérifier que les changements sont loggés
5. **Cas non-authentifié** : `/api/config` doit fonctionner sans token

---

## Risques et mitigations

| Risque | Mitigation |
|---|---|
| Cache CDN (Cloudflare) qui sert un vieux JS après toggle | Toggle change uniquement le payload `/api/config`, le JS n'est pas affecté. Vite hash les bundles donc pas de cache stale. |
| User en session active qui ne voit pas le toggle immédiatement | Acceptable : refresh page = nouveau fetch `/api/config`. Pas de WebSocket nécessaire. |
| Migration BDD échoue en prod | Backup mysqldump avant déploiement (règle CLAUDE.md projet). |
| Pages admin stubs cassent | Hors scope, mais on ajoute seulement, on ne touche pas aux stubs. |

---

## Hors scope explicite

- Gestion des abonnements existants (refunds, cancels) — manuel via dashboard Stripe
- Implémentation des autres stubs admin (FormationsAdmin, ContentHub, etc.) — autre session
- Multi-tenant / per-formation toggle — flag global only
