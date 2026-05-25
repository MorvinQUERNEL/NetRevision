# NetRevision — Page admin + système de rôles

**Date :** 2026-05-25
**Statut :** spec — prête pour plan d'implémentation
**Projet :** NetRevision (netrevision.fr)

---

## 1. Vision

Doter NetRevision d'une **page d'administration sécurisée** accessible via `/admin/*`, et d'une **hiérarchie de rôles** `super_admin > admin > trainer > user` permettant à Morvin (super-admin) de déléguer l'opérationnel à d'autres admins sans perdre le contrôle exclusif de l'attribution des rôles.

---

## 2. Hiérarchie des rôles

```
ROLE_SUPER_ADMIN  ⊃  ROLE_ADMIN  ⊃  ROLE_TRAINER  ⊃  ROLE_USER
```

Déclarée via `role_hierarchy` dans `backend/config/packages/security.yaml` :

```yaml
role_hierarchy:
    ROLE_SUPER_ADMIN: [ROLE_ADMIN]
    ROLE_ADMIN: [ROLE_TRAINER]
    ROLE_TRAINER: [ROLE_USER]
```

Un super-admin hérite automatiquement de toutes les permissions admin. `#[IsGranted('ROLE_ADMIN')]` sur un controller laisse passer admin **et** super-admin.

### Super-admin = email hardcodé

Constante `App\Security\SuperAdminEmails::EMAILS = ['contact@morvin-quernel.com', 'quernel.corp@gmail.com']`.

Un `LoginSuccessEventSubscriber` injecte `ROLE_SUPER_ADMIN` dans `user.roles[]` (persisté en BDD) à chaque login si l'email du user est dans cette liste. Garantie : impossible de dépouiller Morvin du super-admin sans modifier le code source (commit + deploy).

### Admin promotion / démotion

- **`POST /api/admin/roles/promote`** body `{ userId }` — protégé `ROLE_SUPER_ADMIN`
- **`POST /api/admin/roles/demote`** body `{ userId, reason? }` — protégé `ROLE_SUPER_ADMIN`
- Pas d'API pour s'auto-promouvoir
- Pas d'API pour créer un super-admin (uniquement via constante PHP)

### Trainer (hors scope de cette feature)

Le rôle `ROLE_TRAINER` existe déjà à l'état d'ébauche (`TrainerDashboard.tsx`, `trainerStore.ts`). **Cette spec ne touche pas au trainer** — il reste indépendant, géré séparément. La hiérarchie l'inclut pour le futur.

---

## 3. Sécurité backend

### security.yaml — access_control

```yaml
access_control:
    - { path: ^/api/(login|register|oauth|password), roles: PUBLIC_ACCESS }
    - { path: ^/api/subscription/webhook, roles: PUBLIC_ACCESS }
    - { path: ^/api/admin/roles, roles: ROLE_SUPER_ADMIN }
    - { path: ^/api/admin, roles: ROLE_ADMIN }
    - { path: ^/api, roles: IS_AUTHENTICATED_FULLY }
```

### JWT embed des rôles

`JWTCreatedEventListener` ajoute `roles` au payload JWT. Le frontend lit `roles[]` depuis le JWT décodé (jwt-decode) au login, persisté dans `authStore`. Pas besoin de re-fetch pour vérifier les rôles côté front.

### Garanties anti-escalation

- Un admin ne peut **jamais** modifier ses propres rôles (vérif backend dans `RolesController`)
- Un admin ne peut **jamais** promouvoir / déchoir un autre admin (super-admin only)
- Un super-admin ne peut **pas** se supprimer / se déchoir (vérif backend)
- La suppression d'un user qui est super-admin est **bloquée** côté backend

### Rate limiting

Symfony rate limiter sur `/api/admin/*` : **100 requêtes / minute / user**. Configurable via `framework.rate_limiter`.

### Sanitization

- Tous les contenus HTML pédagogiques passent par DOMPurify (frontend, existant) ET `HTMLPurifier` Symfony côté backend pour les inputs admin
- Audit log : JSON payload sérialisé strict (pas de raw HTML)

---

## 4. Audit log

### Entité `AdminAuditLog`

| Colonne | Type | Description |
|---|---|---|
| `id` | UUID | clé primaire |
| `actor_user_id` | FK users (nullable) | qui a fait l'action (nullable si action système) |
| `action` | varchar(64) | ex : `user.delete`, `user.suspend`, `content.chapter.update`, `role.promote` |
| `resource_type` | varchar(32) (nullable) | ex : `User`, `Chapter`, `Subscription` |
| `resource_id` | varchar(64) (nullable) | ID de la ressource cible |
| `payload` | JSON | snapshot avant/après ou détails métier |
| `ip_address` | varchar(45) | IPv4 ou IPv6 |
| `user_agent` | text | UA browser |
| `created_at` | datetime | timestamp UTC |

**Index** : `(actor_user_id, created_at DESC)`, `(action, created_at DESC)`, `(resource_type, resource_id)`.

### Service `App\Service\AuditLogger`

```php
public function log(
    string $action,
    ?object $resource = null,
    array $payload = []
): void;
```

**Appel explicite** dans chaque controller admin après une action significative. Pas d'attribute / EventSubscriber automatique au démarrage (debug + clarté > DRY).

### Immutabilité

- Pas d'endpoint UPDATE/DELETE sur `admin_audit_log`
- Insert-only via le service `AuditLogger`
- Archivage cron : entrées > 90j déplacées dans `admin_audit_log_archive` mensuel

---

## 5. Page admin — Architecture frontend

### Routes

```
/admin                        → Stats dashboard (refactor de AdminDashboard.tsx existant)
/admin/users                  → Liste users + filtres
/admin/users/:id              → Détail user
/admin/content                → Hub contenu
/admin/content/chapters       → Liste chapitres
/admin/content/chapters/:id   → Édition chapitre
/admin/content/quizzes        → Liste quiz
/admin/content/exams          → Liste exams
/admin/content/glossary       → Glossaire
/admin/content/flashcards     → Flashcards
/admin/formations             → Activer/désactiver formations
/admin/subscriptions          → Abonnements Stripe
/admin/moderation             → File modération
/admin/badges                 → CRUD badges
/admin/audit-log              → Historique actions admin
/admin/roles                  → ★ SUPER-ADMIN ONLY : promouvoir/déchoir admins
```

### Layout `<AdminLayout>` (sidebar + outlet)

- **Sidebar** sticky 240px desktop, items lucide-react + label, section active = barre cuivre 2px à gauche + bg-elevated
- **Header** : logo NetRevision + search + profile menu
- **Mobile** : sidebar → menu burger overlay
- **Bouton "Retour au site"** en bas de sidebar
- Item "Roles" (super-admin only) séparé en bas avec divider

### Route guard

```tsx
<Route element={<RequireRole role="ROLE_ADMIN" fallback="/" />}>
  <Route path="/admin" element={<AdminLayout />}>
    <Route index element={<StatsDashboard />} />
    <Route path="users" element={<UsersList />} />
    <Route path="users/:id" element={<UserDetail />} />
    {/* ... */}
    <Route element={<RequireRole role="ROLE_SUPER_ADMIN" fallback="/admin" />}>
      <Route path="roles" element={<RolesAdmin />} />
    </Route>
  </Route>
</Route>
```

`useAuthStore` expose :
- `roles: string[]` (parsées depuis JWT au login)
- `hasRole(role: string): boolean`
- `isAdmin: boolean` (getter dérivé)
- `isSuperAdmin: boolean` (getter dérivé)

### Code splitting

`/admin/*` en lazy chunk séparé via `React.lazy` → les non-admins ne téléchargent pas le code admin.

### Composants partagés

| Composant | Rôle |
|---|---|
| `<AdminLayout>` | Sidebar + Header + Outlet |
| `<Sidebar>` | Navigation verticale persistante |
| `<AdminPageHeader title actions>` | H1 + breadcrumb + boutons d'action droite |
| `<DataTable columns rows>` | Tableau avec tri / pagination / filtres |
| `<UserPicker>` | Combobox autocomplete users |
| `<ConfirmDialog>` | Confirmation actions destructives |
| `<RoleBadge role>` | Badge coloré par rôle |
| `<AuditLogEntry entry>` | Card pour une ligne audit |

---

## 6. Détail des sections admin

### `/admin` — Stats dashboard

Refactor du `AdminDashboard.tsx` existant en `<StatsDashboard>`. Ajouts :
- Cards : users totaux / actifs 7j / actifs 30j / sessions/jour / MRR Stripe / % quizzes complétés
- Graph 30j (signups + sessions) — Recharts existant
- Recent activity : 10 derniers events admin (extrait audit log)

**Endpoints** : `GET /api/admin/stats/overview`, `GET /api/admin/stats/activity?days=30`.

### `/admin/users`

**Liste** : `Avatar | Nom | Email | Rôle | Plan | Inscription | Statut | Actions`. Filtres : rôle / plan / statut / search email. Tri date inscription / dernière connexion. Pagination serveur 50/page.

**Détail user** (4 sections) :
1. Infos compte (édition firstName, lastName, email, avatar)
2. Abonnement (plan, date renouv, lien Stripe, "Offrir 1 mois gratuit")
3. Activité (chapitres, points, badges, dernière session, historique sessions)
4. Actions destructives (suspendre, supprimer) — confirmation + audit-log

**Endpoints** :
```
GET    /api/admin/users?page=&limit=&search=&role=&status=
GET    /api/admin/users/:id
PATCH  /api/admin/users/:id
POST   /api/admin/users/:id/suspend            body : { reason }
POST   /api/admin/users/:id/unsuspend
DELETE /api/admin/users/:id                    soft delete (deleted_at)
DELETE /api/admin/users/:id?force=true         hard delete, SUPER-ADMIN only
POST   /api/admin/users/:id/grant-free-access  body : { days: int }
```

**Soft delete** : `User.deleted_at` ajouté. Users supprimés invisibles en liste. Cron quotidien purge `deleted_at < NOW() - 30 days` (conformité RGPD).

### `/admin/content`

5 sous-pages : `chapters` / `quizzes` / `exams` / `glossary` / `flashcards`. CRUD complet chaque :
- Liste paginée filtrable par formation + langue
- "Nouveau" → formulaire création
- Édition inline ou modal selon complexité
- "Dupliquer" pour cloner
- Soft delete + corbeille (restorable 30j)

**Éditeur chapitres** : Markdown avec preview via `@uiw/react-md-editor`. Gestion des `ChapterSection` (entité existante).

**Endpoints** : RESTful sur `/api/admin/content/{chapters|quizzes|exams|glossary|flashcards}`.

### `/admin/formations`

3 formations (Réseaux, DevOps, WebDev). Pour chaque :
- Toggle "Visible publiquement"
- Toggle "Inscriptions ouvertes"
- Stats : nb inscrits, chapitres complétés moyens
- Gestion des programmes (`Program` entité existante)

**Endpoints** :
```
GET   /api/admin/formations
PATCH /api/admin/formations/:id            { isActive?, isPublic? }
GET   /api/admin/formations/:id/programs
PATCH /api/admin/programs/:id
```

### `/admin/subscriptions`

Liste : `User | Plan | Status | Renouvellement | MRR | Stripe ID`. Filtres status / plan.

Actions :
- "Refund last invoice" → API Stripe + audit log
- "Cancel at period end"
- "Grant 1 month free" → étend `current_period_end` via coupon Stripe
- "View on Stripe" → ouverture dashboard Stripe

**Endpoints** :
```
GET    /api/admin/subscriptions?status=&plan=
GET    /api/admin/subscriptions/:id
POST   /api/admin/subscriptions/:id/refund-last
POST   /api/admin/subscriptions/:id/cancel-at-end
POST   /api/admin/subscriptions/:id/grant-free?days=30
POST   /api/admin/subscriptions/:id/resync-from-stripe
```

### `/admin/moderation`

Onglets :
- Posts/comments forum signalés
- Community quizzes signalés ou non-validés

Actions par entrée : `Approuver` / `Cacher` / `Supprimer` / `Bannir auteur`.

Si la feature forum n'est pas suffisamment mature au moment du dev, stub avec vue "Aucune modération en attente" + endpoint qui retourne une liste vide. À étoffer dans une feature dédiée plus tard.

**Endpoints** (stubs initiaux) :
```
GET  /api/admin/moderation/queue
POST /api/admin/moderation/posts/:id/hide
POST /api/admin/moderation/posts/:id/delete
POST /api/admin/moderation/users/:id/ban
```

### `/admin/badges`

CRUD sur `Badge` (entité existante) :
- Création : icône (emoji ou SVG), nom, description (FR/EN), condition obtention (texte libre)
- Liste avec preview
- Attribution manuelle à un user spécifique
- Voir holders d'un badge

**Endpoints** :
```
GET    /api/admin/badges
POST   /api/admin/badges
PATCH  /api/admin/badges/:id
DELETE /api/admin/badges/:id
POST   /api/admin/badges/:id/award       body : { userId }
GET    /api/admin/badges/:id/holders
```

### `/admin/audit-log`

Tableau paginé chronologique inverse. Filtres : actor (UserPicker), action (multi-select), resource type, période. Chaque ligne expansible pour voir le payload JSON détaillé.

**Endpoint** : `GET /api/admin/audit-log?actor_id=&action=&resource_type=&from=&to=&page=&limit=50`.

### `/admin/roles` ★ SUPER-ADMIN ONLY

- Liste des admins actuels (users avec `ROLE_ADMIN`)
- "Promouvoir un user" → UserPicker modal → confirm
- Pour chaque admin : "Déchoir" (confirmation + raison optionnelle)
- Toutes actions audit-logées (`role.promote` / `role.demote`)

**Endpoints** :
```
GET    /api/admin/roles/admins              super-admin only
POST   /api/admin/roles/promote             super-admin only
POST   /api/admin/roles/demote              super-admin only
```

---

## 7. Stack technique

### Backend (Symfony 7 existant)

**Ajouts** :
- Entité `AdminAuditLog`
- Migration BDD : `users.deleted_at`, table `admin_audit_log`, FK
- Dossier `backend/src/Controller/Admin/` (UsersController, ContentController, FormationsController, SubscriptionsController, ModerationController, BadgesController, AuditLogController, RolesController, StatsController)
- Service `App\Service\AuditLogger`
- EventListener `LoginSuccessEventSubscriber` (super-admin auto-injection)
- EventListener `JWTCreatedEventListener` (embed roles dans JWT)
- Constante `App\Security\SuperAdminEmails`
- Configuration `framework.rate_limiter` pour `/api/admin/*`

### Frontend (React 19 + Vite + Tailwind existant)

**Ajouts** :
- Dossier `src/pages/admin/` (toutes les sous-pages admin)
- Dossier `src/components/admin/` (AdminLayout, Sidebar, DataTable, ConfirmDialog, RoleBadge, AuditLogEntry, UserPicker)
- `src/services/adminApi.ts` (centralise tous les appels admin)
- `src/hooks/useRequireRole.ts`
- `src/stores/authStore.ts` : ajout `roles[]`, `hasRole`, `isAdmin`, `isSuperAdmin` (parsing JWT)
- Lazy load `/admin/*` via `React.lazy`

### Dépendances à ajouter

```bash
# Frontend
npm i @uiw/react-md-editor jwt-decode

# Backend
# (rien — tout est déjà en place)
```

---

## 8. Sécurité — checklist

- [ ] Toutes les routes `/api/admin/*` exigent `ROLE_ADMIN` minimum via `access_control`
- [ ] Toutes les routes `/api/admin/roles/*` exigent `ROLE_SUPER_ADMIN`
- [ ] Aucun endpoint ne permet de modifier ses propres rôles
- [ ] Suppression d'un super-admin = bloquée backend
- [ ] Rate limit 100 req/min/user sur `/api/admin/*`
- [ ] Audit log immuable (insert-only)
- [ ] Inputs admin HTML purifiés (DOMPurify front + HTMLPurifier back)
- [ ] JWT signé (déjà en place avec lexik bundle)
- [ ] Pas de stack trace en réponse `Symfony` en production (déjà configuré)
- [ ] Headers de sécurité Nginx (CSP, X-Frame-Options, etc.) — vérifier existant

---

## 9. Accessibilité

- `<nav aria-label="Navigation admin">` sur sidebar, item actif `aria-current="page"`
- DataTable : `<table>` sémantique, `<th scope="col">`, `aria-sort` colonnes triables
- ConfirmDialog : focus trap, Esc ferme, `aria-labelledby` + `aria-describedby`
- Form fields : labels associés, `aria-invalid` / `aria-describedby` sur erreurs
- Contraste WCAG AA sur tous badges de rôles
- `prefers-reduced-motion` respecté (transitions admin)

---

## 10. Performance

- Pagination serveur 50 items/page max sur toutes les listes admin
- Recherche débounced 300ms
- Index DB sur `admin_audit_log` : `(actor_user_id, created_at DESC)`, `(action, created_at DESC)`, `(resource_type, resource_id)`
- Endpoints admin : pas de cache HTTP (données toujours fraîches)
- Code splitting `/admin/*` en chunk lazy → pas téléchargé pour non-admins
- Lighthouse admin desktop ≥ 90 (non bloquant — UI privée)

---

## 11. Risques & mitigations

| Risque | Mitigation |
|---|---|
| Admin malveillant cause dégâts massifs | Audit log + rate limit + pas de bulk actions au début |
| Perte super-admin (change d'email) | Email hardcodé constante PHP, change = commit + deploy |
| Sync Stripe désync | Endpoint admin "Resync from Stripe" manuel |
| Données users RGPD | Soft delete + purge 30j + droit à l'oubli respecté via hard delete |
| Audit log explose volume | Cron mensuel archive > 90j vers `admin_audit_log_archive` |
| Privilege escalation | Tests unitaires backend obligatoires sur RolesController |

---

## 12. Déploiement

Aucune modification du pipeline existant :

```bash
# 1. Backup BDD obligatoire (règle CLAUDE.md)
docker exec revision-mysql mysqldump -u revision_user -prevision_pass_2024 revision_reseaux > backups/pre-admin-feature.sql

# 2. Pipeline normal
./deploy.sh
# Inclut déjà : npm build, php composer install, doctrine:migrations:migrate, services restart
```

---

## 13. Hors scope (YAGNI)

À voir plus tard, **pas dans cette feature** :
- 2FA / TOTP sur super-admin
- Trainer role management depuis admin
- Email notifications aux users sur actions admin (suspension, suppression, promotion)
- Bulk actions (multi-sélection delete/suspend)
- Export CSV des listes
- Préférences admin (thème, langue)
- Multi-langue interface admin (FR uniquement au démarrage)
- Forum modération complète (stub initial si feature pas mature)
- Webhook Stripe avancé pour sync auto
- Interface i18n complète (i18next)
- Dashboards stats avancés (cohortes, rétention, funnel)
- Recherche full-text Elasticsearch sur audit log
