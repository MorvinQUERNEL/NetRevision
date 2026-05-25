# NetRevision Admin + Rôles — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal :** Doter NetRevision d'une page admin sécurisée (`/admin/*`) avec hiérarchie de rôles `super_admin > admin > trainer > user`, audit log complet et sections de contrôle (users, contenu, formations, abonnements Stripe, modération, badges, stats).

**Architecture :** Backend Symfony 7 + JWT (lexik bundle) avec `role_hierarchy`, super-admin auto-injecté par email hardcodé, audit log via service explicite. Frontend React 19 + Vite + Tailwind avec route guards `RequireRole`, lazy chunk `/admin/*`, sidebar persistante.

**Tech Stack :** Symfony 7 · Doctrine ORM · lexik/jwt-authentication-bundle · symfony/rate-limiter · React 19 · React Router · Zustand (authStore) · Tailwind CSS · @uiw/react-md-editor · jwt-decode

**Spec :** `docs/superpowers/specs/2026-05-25-admin-roles-design.md`

**Workdir :** `/Users/luciennepascal/Desktop/01_Projets/NetRevision/revision-reseaux/`

---

## File Structure

### Created (backend)
```
backend/migrations/Version20260525000000.php         # users.deleted_at + admin_audit_log
backend/src/Entity/AdminAuditLog.php
backend/src/Security/SuperAdminEmails.php             # constante hardcodée
backend/src/EventSubscriber/LoginSuccessSubscriber.php # auto-injecte ROLE_SUPER_ADMIN
backend/src/EventListener/JWTCreatedListener.php       # embed roles dans JWT payload
backend/src/Service/AuditLogger.php
backend/src/Controller/Admin/StatsController.php
backend/src/Controller/Admin/UsersController.php
backend/src/Controller/Admin/ContentController.php
backend/src/Controller/Admin/FormationsController.php
backend/src/Controller/Admin/SubscriptionsController.php
backend/src/Controller/Admin/ModerationController.php
backend/src/Controller/Admin/BadgesController.php
backend/src/Controller/Admin/AuditLogController.php
backend/src/Controller/Admin/RolesController.php
backend/src/Repository/AdminAuditLogRepository.php
backend/src/Command/PurgeDeletedUsersCommand.php       # cron quotidien
backend/src/Command/ArchiveAuditLogCommand.php         # cron mensuel
backend/tests/Service/AuditLoggerTest.php
backend/tests/Controller/Admin/RolesControllerTest.php
backend/tests/Controller/Admin/UsersControllerTest.php
backend/tests/Security/SuperAdminEmailsTest.php
```

### Modified (backend)
```
backend/src/Entity/User.php                          # add deleted_at column
backend/config/packages/security.yaml                 # role_hierarchy + access_control admin
backend/config/packages/framework.yaml                # rate limiter pour /api/admin
backend/config/services.yaml                          # auto-config services Admin
```

### Created (frontend)
```
src/components/admin/AdminLayout.tsx
src/components/admin/Sidebar.tsx
src/components/admin/AdminPageHeader.tsx
src/components/admin/DataTable.tsx
src/components/admin/ConfirmDialog.tsx
src/components/admin/RoleBadge.tsx
src/components/admin/UserPicker.tsx
src/components/admin/AuditLogEntry.tsx
src/components/admin/RequireRole.tsx
src/hooks/useRequireRole.ts
src/services/adminApi.ts
src/pages/admin/StatsDashboard.tsx                    # remplace l'usage de AdminDashboard.tsx
src/pages/admin/UsersList.tsx
src/pages/admin/UserDetail.tsx
src/pages/admin/ContentHub.tsx
src/pages/admin/ContentChaptersList.tsx
src/pages/admin/ContentChapterEdit.tsx
src/pages/admin/ContentQuizzesList.tsx
src/pages/admin/ContentExamsList.tsx
src/pages/admin/ContentGlossary.tsx
src/pages/admin/ContentFlashcards.tsx
src/pages/admin/FormationsAdmin.tsx
src/pages/admin/SubscriptionsList.tsx
src/pages/admin/ModerationQueue.tsx
src/pages/admin/BadgesAdmin.tsx
src/pages/admin/AuditLogPage.tsx
src/pages/admin/RolesAdmin.tsx
src/pages/admin/index.ts                              # barrel export pour lazy
```

### Modified (frontend)
```
src/App.tsx                                           # ajoute routes /admin/* lazy
src/stores/authStore.ts                               # parse JWT, expose roles + hasRole
src/services/api.ts                                   # pas de changement, adminApi à côté
package.json                                          # ajoute @uiw/react-md-editor + jwt-decode
```

### Deleted (frontend)
```
src/pages/AdminDashboard.tsx                         # remplacé par admin/StatsDashboard.tsx
```

---

## Task 1 — Migration BDD : users.deleted_at + admin_audit_log

**Files :**
- Create : `backend/migrations/Version20260525000000.php`
- Modify : `backend/src/Entity/User.php` (add `deleted_at`)
- Create : `backend/src/Entity/AdminAuditLog.php`
- Create : `backend/src/Repository/AdminAuditLogRepository.php`

- [ ] **Step 1 : Backup BDD obligatoire**

```bash
cd /Users/luciennepascal/Desktop/01_Projets/NetRevision/revision-reseaux/
mkdir -p backups
docker exec revision-mysql mysqldump -u revision_user -prevision_pass_2024 revision_reseaux > backups/pre-admin-feature-$(date +%Y%m%d-%H%M%S).sql
ls -lah backups/ | tail -3
```

Expected : fichier .sql créé > 0 bytes.

- [ ] **Step 2 : Ajouter le champ `deletedAt` à User entity**

Éditer `backend/src/Entity/User.php`, ajouter après la ligne 76 (le dernier `ORM\Column`) :

```php
    #[ORM\Column(type: 'datetime_immutable', nullable: true)]
    private ?\DateTimeImmutable $deletedAt = null;
```

Puis ajouter à la fin de la classe (avant `}` final) :

```php
    public function getDeletedAt(): ?\DateTimeImmutable
    {
        return $this->deletedAt;
    }

    public function setDeletedAt(?\DateTimeImmutable $deletedAt): static
    {
        $this->deletedAt = $deletedAt;
        return $this;
    }

    public function isDeleted(): bool
    {
        return $this->deletedAt !== null;
    }
```

- [ ] **Step 3 : Créer l'entité `AdminAuditLog`**

`backend/src/Entity/AdminAuditLog.php` :

```php
<?php

namespace App\Entity;

use App\Repository\AdminAuditLogRepository;
use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;
use Symfony\Bridge\Doctrine\Types\UuidType;
use Symfony\Component\Uid\Uuid;

#[ORM\Entity(repositoryClass: AdminAuditLogRepository::class)]
#[ORM\Table(name: 'admin_audit_log')]
#[ORM\Index(columns: ['actor_user_id', 'created_at'], name: 'idx_actor_created')]
#[ORM\Index(columns: ['action', 'created_at'], name: 'idx_action_created')]
#[ORM\Index(columns: ['resource_type', 'resource_id'], name: 'idx_resource')]
class AdminAuditLog
{
    #[ORM\Id]
    #[ORM\Column(type: UuidType::NAME, unique: true)]
    private Uuid $id;

    #[ORM\ManyToOne(targetEntity: User::class)]
    #[ORM\JoinColumn(name: 'actor_user_id', referencedColumnName: 'id', nullable: true, onDelete: 'SET NULL')]
    private ?User $actor = null;

    #[ORM\Column(length: 64)]
    private string $action;

    #[ORM\Column(length: 32, nullable: true)]
    private ?string $resourceType = null;

    #[ORM\Column(length: 64, nullable: true)]
    private ?string $resourceId = null;

    #[ORM\Column(type: Types::JSON)]
    private array $payload = [];

    #[ORM\Column(length: 45, nullable: true)]
    private ?string $ipAddress = null;

    #[ORM\Column(type: Types::TEXT, nullable: true)]
    private ?string $userAgent = null;

    #[ORM\Column(type: 'datetime_immutable')]
    private \DateTimeImmutable $createdAt;

    public function __construct()
    {
        $this->id = Uuid::v7();
        $this->createdAt = new \DateTimeImmutable();
    }

    public function getId(): Uuid { return $this->id; }
    public function getActor(): ?User { return $this->actor; }
    public function setActor(?User $actor): static { $this->actor = $actor; return $this; }
    public function getAction(): string { return $this->action; }
    public function setAction(string $action): static { $this->action = $action; return $this; }
    public function getResourceType(): ?string { return $this->resourceType; }
    public function setResourceType(?string $t): static { $this->resourceType = $t; return $this; }
    public function getResourceId(): ?string { return $this->resourceId; }
    public function setResourceId(?string $id): static { $this->resourceId = $id; return $this; }
    public function getPayload(): array { return $this->payload; }
    public function setPayload(array $p): static { $this->payload = $p; return $this; }
    public function getIpAddress(): ?string { return $this->ipAddress; }
    public function setIpAddress(?string $ip): static { $this->ipAddress = $ip; return $this; }
    public function getUserAgent(): ?string { return $this->userAgent; }
    public function setUserAgent(?string $ua): static { $this->userAgent = $ua; return $this; }
    public function getCreatedAt(): \DateTimeImmutable { return $this->createdAt; }
}
```

- [ ] **Step 4 : Créer le repository**

`backend/src/Repository/AdminAuditLogRepository.php` :

```php
<?php

namespace App\Repository;

use App\Entity\AdminAuditLog;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<AdminAuditLog>
 */
class AdminAuditLogRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, AdminAuditLog::class);
    }

    public function findPaginated(array $filters = [], int $page = 1, int $limit = 50): array
    {
        $qb = $this->createQueryBuilder('a')
            ->orderBy('a.createdAt', 'DESC')
            ->setFirstResult(($page - 1) * $limit)
            ->setMaxResults($limit);

        if (!empty($filters['actor_id'])) {
            $qb->andWhere('a.actor = :actorId')->setParameter('actorId', $filters['actor_id']);
        }
        if (!empty($filters['action'])) {
            $qb->andWhere('a.action = :action')->setParameter('action', $filters['action']);
        }
        if (!empty($filters['resource_type'])) {
            $qb->andWhere('a.resourceType = :rt')->setParameter('rt', $filters['resource_type']);
        }
        if (!empty($filters['from'])) {
            $qb->andWhere('a.createdAt >= :from')->setParameter('from', new \DateTimeImmutable($filters['from']));
        }
        if (!empty($filters['to'])) {
            $qb->andWhere('a.createdAt <= :to')->setParameter('to', new \DateTimeImmutable($filters['to']));
        }

        return $qb->getQuery()->getResult();
    }
}
```

- [ ] **Step 5 : Générer la migration Doctrine**

```bash
cd backend
docker exec -it revision-php bin/console doctrine:migrations:diff
```

Attendre la création du fichier `Version20260525XXXXXX.php`. Le renommer en `Version20260525000000.php`. Vérifier que la migration contient :
- `ALTER TABLE user ADD deleted_at DATETIME DEFAULT NULL COMMENT '(DC2Type:datetime_immutable)'`
- `CREATE TABLE admin_audit_log (...)`

Si la migration générée a un nom différent ou contient autre chose d'inattendu, l'inspecter et corriger.

- [ ] **Step 6 : Appliquer la migration**

```bash
docker exec -it revision-php bin/console doctrine:migrations:migrate -n
```

Expected : succès, "Migrated to Version20260525000000".

- [ ] **Step 7 : Vérifier en BDD**

```bash
docker exec revision-mysql mysql -u revision_user -prevision_pass_2024 revision_reseaux -e "SHOW COLUMNS FROM user LIKE 'deleted_at'; DESCRIBE admin_audit_log;"
```

Expected : `deleted_at` présent dans `user`, table `admin_audit_log` avec colonnes attendues.

- [ ] **Step 8 : Commit**

```bash
git add backend/migrations/Version20260525000000.php backend/src/Entity/User.php backend/src/Entity/AdminAuditLog.php backend/src/Repository/AdminAuditLogRepository.php
git commit -m "$(cat <<'EOF'
feat(admin): migration users.deleted_at + table admin_audit_log

- User : champ deleted_at pour soft delete (RGPD)
- AdminAuditLog : entité + repository + 3 index pour requêtes filtrées

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

## Task 2 — SuperAdminEmails + auto-injection à la connexion

**Files :**
- Create : `backend/src/Security/SuperAdminEmails.php`
- Create : `backend/src/EventSubscriber/LoginSuccessSubscriber.php`
- Create : `backend/tests/Security/SuperAdminEmailsTest.php`

- [ ] **Step 1 : Écrire le test unitaire d'abord**

`backend/tests/Security/SuperAdminEmailsTest.php` :

```php
<?php

namespace App\Tests\Security;

use App\Security\SuperAdminEmails;
use PHPUnit\Framework\TestCase;

class SuperAdminEmailsTest extends TestCase
{
    public function testContactEmailIsSuperAdmin(): void
    {
        $this->assertTrue(SuperAdminEmails::isSuperAdmin('contact@morvin-quernel.com'));
    }

    public function testQuernelCorpEmailIsSuperAdmin(): void
    {
        $this->assertTrue(SuperAdminEmails::isSuperAdmin('quernel.corp@gmail.com'));
    }

    public function testRandomEmailIsNotSuperAdmin(): void
    {
        $this->assertFalse(SuperAdminEmails::isSuperAdmin('random@example.com'));
    }

    public function testEmailIsCaseInsensitive(): void
    {
        $this->assertTrue(SuperAdminEmails::isSuperAdmin('CONTACT@MORVIN-QUERNEL.COM'));
    }
}
```

- [ ] **Step 2 : Voir le test échouer**

```bash
docker exec -it revision-php bin/phpunit tests/Security/SuperAdminEmailsTest.php
```

Expected : FAIL (class introuvable).

- [ ] **Step 3 : Implémenter `SuperAdminEmails`**

`backend/src/Security/SuperAdminEmails.php` :

```php
<?php

namespace App\Security;

final class SuperAdminEmails
{
    /**
     * Liste des emails qui obtiennent automatiquement ROLE_SUPER_ADMIN à la connexion.
     * Pour ajouter / retirer un super-admin : modifier cette liste, commit, deploy.
     */
    public const EMAILS = [
        'contact@morvin-quernel.com',
        'quernel.corp@gmail.com',
    ];

    public static function isSuperAdmin(string $email): bool
    {
        return in_array(strtolower($email), array_map('strtolower', self::EMAILS), true);
    }
}
```

- [ ] **Step 4 : Tests passent**

```bash
docker exec -it revision-php bin/phpunit tests/Security/SuperAdminEmailsTest.php
```

Expected : 4/4 PASS.

- [ ] **Step 5 : Créer le `LoginSuccessSubscriber`**

`backend/src/EventSubscriber/LoginSuccessSubscriber.php` :

```php
<?php

namespace App\EventSubscriber;

use App\Entity\User;
use App\Security\SuperAdminEmails;
use Doctrine\ORM\EntityManagerInterface;
use Lexik\Bundle\JWTAuthenticationBundle\Event\AuthenticationSuccessEvent;
use Symfony\Component\EventDispatcher\EventSubscriberInterface;

/**
 * À chaque login JWT réussi, vérifie si l'utilisateur est super-admin et
 * lui injecte ROLE_SUPER_ADMIN (persiste en BDD si nouveau).
 */
class LoginSuccessSubscriber implements EventSubscriberInterface
{
    public function __construct(private readonly EntityManagerInterface $em)
    {
    }

    public static function getSubscribedEvents(): array
    {
        return [
            'lexik_jwt_authentication.on_authentication_success' => 'onAuthenticationSuccess',
        ];
    }

    public function onAuthenticationSuccess(AuthenticationSuccessEvent $event): void
    {
        $user = $event->getUser();
        if (!$user instanceof User) {
            return;
        }

        $shouldBeSuperAdmin = SuperAdminEmails::isSuperAdmin($user->getEmail());
        $roles = $user->getRoles();
        $hasSuperAdmin = in_array('ROLE_SUPER_ADMIN', $roles, true);

        if ($shouldBeSuperAdmin && !$hasSuperAdmin) {
            $currentRoles = array_filter($roles, fn($r) => $r !== 'ROLE_USER');
            $user->setRoles(array_unique(array_merge($currentRoles, ['ROLE_SUPER_ADMIN'])));
            $this->em->flush();
        }
    }
}
```

- [ ] **Step 6 : Vérifier que le subscriber est enregistré (autoconfiguration Symfony)**

```bash
docker exec -it revision-php bin/console debug:event-dispatcher lexik_jwt_authentication.on_authentication_success
```

Expected : `LoginSuccessSubscriber::onAuthenticationSuccess` listé.

- [ ] **Step 7 : Commit**

```bash
git add backend/src/Security/SuperAdminEmails.php backend/src/EventSubscriber/LoginSuccessSubscriber.php backend/tests/Security/SuperAdminEmailsTest.php
git commit -m "feat(admin): super-admin auto-inject sur emails hardcodés

LoginSuccessSubscriber vérifie l'email à chaque login JWT et injecte
ROLE_SUPER_ADMIN si email présent dans SuperAdminEmails::EMAILS.
Persisté en BDD au premier login.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>"
```

---

## Task 3 — JWT embed roles + role_hierarchy + access_control

**Files :**
- Create : `backend/src/EventListener/JWTCreatedListener.php`
- Modify : `backend/config/packages/security.yaml`
- Modify : `backend/config/packages/framework.yaml`
- Modify : `backend/config/services.yaml` (auto-config event listener)

- [ ] **Step 1 : Créer le `JWTCreatedListener`**

`backend/src/EventListener/JWTCreatedListener.php` :

```php
<?php

namespace App\EventListener;

use App\Entity\User;
use Lexik\Bundle\JWTAuthenticationBundle\Event\JWTCreatedEvent;

class JWTCreatedListener
{
    public function onJWTCreated(JWTCreatedEvent $event): void
    {
        $user = $event->getUser();
        if (!$user instanceof User) {
            return;
        }

        $payload = $event->getData();
        $payload['roles'] = $user->getRoles();
        $payload['user_id'] = (string) $user->getId();
        $payload['email'] = $user->getEmail();
        $event->setData($payload);
    }
}
```

- [ ] **Step 2 : Enregistrer le listener dans `services.yaml`**

Ajouter à `backend/config/services.yaml`, dans la section `services` :

```yaml
    App\EventListener\JWTCreatedListener:
        tags:
            - { name: kernel.event_listener, event: lexik_jwt_authentication.on_jwt_created, method: onJWTCreated }
```

- [ ] **Step 3 : Mettre à jour `security.yaml`**

Remplacer le `access_control:` actuel par :

```yaml
    role_hierarchy:
        ROLE_SUPER_ADMIN: [ROLE_ADMIN]
        ROLE_ADMIN: [ROLE_TRAINER]
        ROLE_TRAINER: [ROLE_USER]

    access_control:
        - { path: ^/api/(login|register|oauth|password), roles: PUBLIC_ACCESS }
        - { path: ^/api/subscription/webhook, roles: PUBLIC_ACCESS }
        - { path: ^/api/admin/roles, roles: ROLE_SUPER_ADMIN }
        - { path: ^/api/admin, roles: ROLE_ADMIN }
        - { path: ^/api, roles: IS_AUTHENTICATED_FULLY }
```

- [ ] **Step 4 : Configurer le rate limiter dans `framework.yaml`**

Ajouter à `backend/config/packages/framework.yaml` :

```yaml
framework:
    rate_limiter:
        admin_api:
            policy: 'sliding_window'
            limit: 100
            interval: '1 minute'
```

- [ ] **Step 5 : Vérifier que tout charge**

```bash
docker exec -it revision-php bin/console cache:clear
docker exec -it revision-php bin/console debug:container --tag=kernel.event_listener | grep -i jwt
```

Expected : `JWTCreatedListener` listé.

- [ ] **Step 6 : Test manuel login → JWT contient roles**

```bash
# Login via API
TOKEN=$(curl -s -X POST http://localhost:8000/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"contact@morvin-quernel.com","password":"YOUR_PASSWORD"}' | jq -r '.token')

# Décoder le payload JWT (sans vérification signature)
echo "$TOKEN" | cut -d. -f2 | base64 -d 2>/dev/null | jq
```

Expected : payload contient `"roles":["ROLE_SUPER_ADMIN","ROLE_USER"]`.

> Si l'utilisateur n'existe pas encore en BDD avec cet email, créer un user de test via `bin/console app:user:create` ou directement en BDD.

- [ ] **Step 7 : Commit**

```bash
git add backend/src/EventListener/JWTCreatedListener.php backend/config/packages/security.yaml backend/config/packages/framework.yaml backend/config/services.yaml
git commit -m "feat(admin): JWT embed roles + hiérarchie + access_control admin

- role_hierarchy : super_admin > admin > trainer > user
- access_control : /api/admin/roles = super_admin, /api/admin/* = admin
- JWT payload : ajoute roles[] + user_id + email pour lecture frontend
- Rate limiter admin_api : 100 req/min (sliding_window)

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>"
```

---

## Task 4 — Service AuditLogger

**Files :**
- Create : `backend/src/Service/AuditLogger.php`
- Create : `backend/tests/Service/AuditLoggerTest.php`

- [ ] **Step 1 : Écrire le test**

`backend/tests/Service/AuditLoggerTest.php` :

```php
<?php

namespace App\Tests\Service;

use App\Entity\AdminAuditLog;
use App\Entity\User;
use App\Service\AuditLogger;
use Doctrine\ORM\EntityManagerInterface;
use PHPUnit\Framework\TestCase;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\RequestStack;
use Symfony\Component\Security\Core\Authentication\Token\TokenInterface;
use Symfony\Bundle\SecurityBundle\Security;

class AuditLoggerTest extends TestCase
{
    public function testLogsActionWithActorAndPayload(): void
    {
        $user = $this->createMock(User::class);
        $user->method('getEmail')->willReturn('admin@test.com');

        $token = $this->createMock(TokenInterface::class);
        $token->method('getUser')->willReturn($user);

        $security = $this->createMock(Security::class);
        $security->method('getUser')->willReturn($user);

        $request = new Request();
        $request->server->set('REMOTE_ADDR', '1.2.3.4');
        $request->headers->set('User-Agent', 'TestUA/1.0');

        $stack = new RequestStack();
        $stack->push($request);

        $em = $this->createMock(EntityManagerInterface::class);
        $em->expects($this->once())
            ->method('persist')
            ->with($this->callback(function (AdminAuditLog $log) use ($user) {
                return $log->getAction() === 'user.suspend'
                    && $log->getActor() === $user
                    && $log->getIpAddress() === '1.2.3.4'
                    && $log->getUserAgent() === 'TestUA/1.0'
                    && $log->getPayload() === ['reason' => 'spam'];
            }));
        $em->expects($this->once())->method('flush');

        $logger = new AuditLogger($em, $security, $stack);
        $logger->log('user.suspend', null, ['reason' => 'spam']);
    }
}
```

- [ ] **Step 2 : Voir échouer**

```bash
docker exec -it revision-php bin/phpunit tests/Service/AuditLoggerTest.php
```

Expected : FAIL (class introuvable).

- [ ] **Step 3 : Implémenter `AuditLogger`**

`backend/src/Service/AuditLogger.php` :

```php
<?php

namespace App\Service;

use App\Entity\AdminAuditLog;
use App\Entity\User;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\SecurityBundle\Security;
use Symfony\Component\HttpFoundation\RequestStack;

class AuditLogger
{
    public function __construct(
        private readonly EntityManagerInterface $em,
        private readonly Security $security,
        private readonly RequestStack $requestStack,
    ) {
    }

    /**
     * Enregistre une action admin dans le journal d'audit.
     *
     * @param string  $action       ex: 'user.suspend', 'content.chapter.update', 'role.promote'
     * @param ?object $resource     ressource impactée (User, Chapter, etc.) — son ID est extrait
     * @param array   $payload      détails métier (snapshot avant/après, raison, etc.)
     */
    public function log(string $action, ?object $resource = null, array $payload = []): void
    {
        $log = new AdminAuditLog();
        $log->setAction($action);
        $log->setPayload($payload);

        $actor = $this->security->getUser();
        if ($actor instanceof User) {
            $log->setActor($actor);
        }

        if ($resource !== null) {
            $log->setResourceType($this->shortClassName($resource));
            if (method_exists($resource, 'getId')) {
                $log->setResourceId((string) $resource->getId());
            }
        }

        $request = $this->requestStack->getCurrentRequest();
        if ($request !== null) {
            $log->setIpAddress($request->getClientIp());
            $log->setUserAgent($request->headers->get('User-Agent'));
        }

        $this->em->persist($log);
        $this->em->flush();
    }

    private function shortClassName(object $obj): string
    {
        $class = get_class($obj);
        $pos = strrpos($class, '\\');
        return $pos === false ? $class : substr($class, $pos + 1);
    }
}
```

- [ ] **Step 4 : Test passe**

```bash
docker exec -it revision-php bin/phpunit tests/Service/AuditLoggerTest.php
```

Expected : PASS.

- [ ] **Step 5 : Commit**

```bash
git add backend/src/Service/AuditLogger.php backend/tests/Service/AuditLoggerTest.php
git commit -m "feat(admin): service AuditLogger (insert-only, IP + UA + actor)

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>"
```

---

## Task 5 — RolesController (promote / demote / list admins)

**Files :**
- Create : `backend/src/Controller/Admin/RolesController.php`
- Create : `backend/tests/Controller/Admin/RolesControllerTest.php`

- [ ] **Step 1 : Écrire les tests d'abord (anti-escalation critique)**

`backend/tests/Controller/Admin/RolesControllerTest.php` :

```php
<?php

namespace App\Tests\Controller\Admin;

use App\Entity\User;
use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;
use Doctrine\ORM\EntityManagerInterface;

class RolesControllerTest extends WebTestCase
{
    private function loginAs(string $email, $client): string
    {
        $client->request('POST', '/api/login', [], [], ['CONTENT_TYPE' => 'application/json'],
            json_encode(['email' => $email, 'password' => 'TestPass123!']));
        $data = json_decode($client->getResponse()->getContent(), true);
        return $data['token'];
    }

    public function testRegularUserCannotPromote(): void
    {
        $client = static::createClient();
        $token = $this->loginAs('user@test.com', $client);

        $client->request('POST', '/api/admin/roles/promote',
            [], [],
            ['HTTP_AUTHORIZATION' => 'Bearer ' . $token, 'CONTENT_TYPE' => 'application/json'],
            json_encode(['userId' => 'some-uuid']));

        $this->assertResponseStatusCodeSame(403);
    }

    public function testAdminCannotPromote(): void
    {
        $client = static::createClient();
        $token = $this->loginAs('admin@test.com', $client);

        $client->request('POST', '/api/admin/roles/promote',
            [], [],
            ['HTTP_AUTHORIZATION' => 'Bearer ' . $token, 'CONTENT_TYPE' => 'application/json'],
            json_encode(['userId' => 'some-uuid']));

        $this->assertResponseStatusCodeSame(403);
    }

    public function testSuperAdminCanPromote(): void
    {
        $client = static::createClient();
        $em = static::getContainer()->get(EntityManagerInterface::class);
        $target = $em->getRepository(User::class)->findOneBy(['email' => 'user@test.com']);
        $token = $this->loginAs('contact@morvin-quernel.com', $client);

        $client->request('POST', '/api/admin/roles/promote',
            [], [],
            ['HTTP_AUTHORIZATION' => 'Bearer ' . $token, 'CONTENT_TYPE' => 'application/json'],
            json_encode(['userId' => (string) $target->getId()]));

        $this->assertResponseIsSuccessful();
        $em->refresh($target);
        $this->assertContains('ROLE_ADMIN', $target->getRoles());
    }

    public function testCannotDemoteSelfIfSuperAdmin(): void
    {
        $client = static::createClient();
        $em = static::getContainer()->get(EntityManagerInterface::class);
        $self = $em->getRepository(User::class)->findOneBy(['email' => 'contact@morvin-quernel.com']);
        $token = $this->loginAs('contact@morvin-quernel.com', $client);

        $client->request('POST', '/api/admin/roles/demote',
            [], [],
            ['HTTP_AUTHORIZATION' => 'Bearer ' . $token, 'CONTENT_TYPE' => 'application/json'],
            json_encode(['userId' => (string) $self->getId()]));

        $this->assertResponseStatusCodeSame(400);
    }
}
```

> Note : ces tests requièrent des users de fixtures (`user@test.com`, `admin@test.com`, `contact@morvin-quernel.com`) avec mot de passe `TestPass123!`. Créer ces fixtures dans `backend/tests/Fixtures/` avant de lancer le test. Si pas le temps, marquer ces tests `@group integration` et tester manuellement à la place.

- [ ] **Step 2 : Implémenter `RolesController`**

`backend/src/Controller/Admin/RolesController.php` :

```php
<?php

namespace App\Controller\Admin;

use App\Entity\User;
use App\Security\SuperAdminEmails;
use App\Service\AuditLogger;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Bundle\SecurityBundle\Security;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;

#[Route('/api/admin/roles')]
#[IsGranted('ROLE_SUPER_ADMIN')]
class RolesController extends AbstractController
{
    public function __construct(
        private readonly EntityManagerInterface $em,
        private readonly AuditLogger $audit,
        private readonly Security $security,
    ) {
    }

    #[Route('/admins', methods: ['GET'])]
    public function listAdmins(): JsonResponse
    {
        $users = $this->em->getRepository(User::class)->createQueryBuilder('u')
            ->where('JSON_CONTAINS(u.roles, :role) = 1')
            ->setParameter('role', '"ROLE_ADMIN"')
            ->andWhere('u.deletedAt IS NULL')
            ->getQuery()
            ->getResult();

        return new JsonResponse([
            'admins' => array_map(fn(User $u) => [
                'id' => (string) $u->getId(),
                'email' => $u->getEmail(),
                'firstName' => $u->getFirstName(),
                'lastName' => $u->getLastName(),
                'roles' => $u->getRoles(),
                'createdAt' => $u->getCreatedAt()->format(\DateTimeInterface::ATOM),
            ], $users),
        ]);
    }

    #[Route('/promote', methods: ['POST'])]
    public function promote(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true);
        $userId = $data['userId'] ?? null;
        if (!$userId) {
            return new JsonResponse(['error' => 'userId requis'], 400);
        }

        $target = $this->em->getRepository(User::class)->find($userId);
        if (!$target) {
            return new JsonResponse(['error' => 'User introuvable'], 404);
        }

        if (SuperAdminEmails::isSuperAdmin($target->getEmail())) {
            return new JsonResponse(['error' => 'Cible déjà super-admin'], 400);
        }

        $roles = array_filter($target->getRoles(), fn($r) => $r !== 'ROLE_USER');
        if (in_array('ROLE_ADMIN', $roles, true)) {
            return new JsonResponse(['error' => 'Déjà admin'], 400);
        }

        $target->setRoles(array_unique(array_merge($roles, ['ROLE_ADMIN'])));
        $this->em->flush();

        $this->audit->log('role.promote', $target, [
            'newRoles' => $target->getRoles(),
        ]);

        return new JsonResponse(['ok' => true, 'userId' => $userId, 'roles' => $target->getRoles()]);
    }

    #[Route('/demote', methods: ['POST'])]
    public function demote(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true);
        $userId = $data['userId'] ?? null;
        $reason = $data['reason'] ?? null;
        if (!$userId) {
            return new JsonResponse(['error' => 'userId requis'], 400);
        }

        $target = $this->em->getRepository(User::class)->find($userId);
        if (!$target) {
            return new JsonResponse(['error' => 'User introuvable'], 404);
        }

        // Anti-escalation : on ne peut pas se déchoir soi-même
        $self = $this->security->getUser();
        if ($self instanceof User && (string) $self->getId() === (string) $target->getId()) {
            return new JsonResponse(['error' => 'Impossible de se déchoir soi-même'], 400);
        }

        // Pas possible de déchoir un super-admin
        if (SuperAdminEmails::isSuperAdmin($target->getEmail())) {
            return new JsonResponse(['error' => 'Impossible de déchoir un super-admin'], 400);
        }

        $roles = array_values(array_filter($target->getRoles(), fn($r) => $r !== 'ROLE_ADMIN' && $r !== 'ROLE_USER'));
        $target->setRoles($roles);
        $this->em->flush();

        $this->audit->log('role.demote', $target, [
            'reason' => $reason,
            'newRoles' => $target->getRoles(),
        ]);

        return new JsonResponse(['ok' => true, 'userId' => $userId, 'roles' => $target->getRoles()]);
    }
}
```

- [ ] **Step 3 : Cache clear + test manuel**

```bash
docker exec -it revision-php bin/console cache:clear
docker exec -it revision-php bin/console debug:router | grep admin/roles
```

Expected : 3 routes listées (`/api/admin/roles/admins`, `/promote`, `/demote`).

- [ ] **Step 4 : Commit**

```bash
git add backend/src/Controller/Admin/RolesController.php backend/tests/Controller/Admin/RolesControllerTest.php
git commit -m "feat(admin): RolesController (promote/demote/list) super-admin only

Garanties anti-escalation backend :
- impossible de se déchoir soi-même
- impossible de déchoir un super-admin (email hardcodé)
- impossible de promouvoir un user déjà super-admin (no-op)
Toutes actions audit-logées (role.promote / role.demote).

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>"
```

---

## Task 6 — Frontend authStore : parsing JWT + hasRole

**Files :**
- Modify : `src/stores/authStore.ts`
- Modify : `package.json` (ajouter `jwt-decode`)

- [ ] **Step 1 : Installer jwt-decode**

```bash
cd /Users/luciennepascal/Desktop/01_Projets/NetRevision/revision-reseaux
npm i jwt-decode
```

- [ ] **Step 2 : Lire le contenu actuel de `src/stores/authStore.ts`**

Important : préserver la structure existante (Zustand store probablement). Repérer où le token JWT est stocké au login.

- [ ] **Step 3 : Étendre l'authStore avec parsing roles**

Ajouter en haut de `src/stores/authStore.ts` :

```ts
import { jwtDecode } from 'jwt-decode'

interface JwtPayload {
  roles?: string[]
  user_id?: string
  email?: string
  exp?: number
}

function parseRolesFromToken(token: string | null): string[] {
  if (!token) return []
  try {
    const decoded = jwtDecode<JwtPayload>(token)
    return decoded.roles ?? []
  } catch {
    return []
  }
}
```

Étendre l'interface du state (chercher l'interface principale du store, ex : `AuthState`) en ajoutant :

```ts
  roles: string[]
  hasRole: (role: string) => boolean
  isAdmin: boolean
  isSuperAdmin: boolean
```

Dans la définition du store (chercher `create<AuthState>(...)`) :
- Initialiser `roles: parseRolesFromToken(initialToken)` au démarrage
- Lors d'un login réussi, après avoir set le token : `set({ roles: parseRolesFromToken(token) })`
- Lors d'un logout : `set({ roles: [] })`
- Ajouter les getters dérivés :

```ts
  get isAdmin() {
    const r = get().roles
    return r.includes('ROLE_ADMIN') || r.includes('ROLE_SUPER_ADMIN')
  },
  get isSuperAdmin() {
    return get().roles.includes('ROLE_SUPER_ADMIN')
  },
  hasRole: (role: string) => {
    const r = get().roles
    if (role === 'ROLE_ADMIN') return r.includes('ROLE_ADMIN') || r.includes('ROLE_SUPER_ADMIN')
    if (role === 'ROLE_TRAINER') return r.includes('ROLE_TRAINER') || r.includes('ROLE_ADMIN') || r.includes('ROLE_SUPER_ADMIN')
    if (role === 'ROLE_USER') return r.length > 0
    return r.includes(role)
  },
```

> Note : avec Zustand 4+, les `get` getters ne fonctionnent pas comme des computed automatiques. Si le store ne supporte pas les getters, utiliser des selectors externes (`useAuthStore(s => s.roles.includes('ROLE_ADMIN'))`).

- [ ] **Step 4 : Smoke test login**

```bash
npm run dev
```

Login dans l'app avec `contact@morvin-quernel.com`. Ouvrir la console DevTools :

```js
useAuthStore.getState().roles
// Expected: ['ROLE_SUPER_ADMIN', 'ROLE_USER']
useAuthStore.getState().isSuperAdmin
// Expected: true
```

- [ ] **Step 5 : Commit**

```bash
git add src/stores/authStore.ts package.json package-lock.json
git commit -m "feat(admin): authStore parse roles depuis JWT + hasRole/isAdmin

Décode le JWT au login, expose roles[] et getters isAdmin/isSuperAdmin.
Permet aux composants RequireRole et Sidebar de gater les routes admin
sans re-fetch côté serveur.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>"
```

---

## Task 7 — Frontend foundation : RequireRole + AdminLayout + Sidebar + lazy routes

**Files :**
- Create : `src/components/admin/RequireRole.tsx`
- Create : `src/components/admin/AdminLayout.tsx`
- Create : `src/components/admin/Sidebar.tsx`
- Create : `src/components/admin/AdminPageHeader.tsx`
- Create : `src/pages/admin/index.ts` (barrel)
- Modify : `src/App.tsx` (ajout routes admin lazy)
- Delete : `src/pages/AdminDashboard.tsx` (remplacé)

- [ ] **Step 1 : Créer `RequireRole`**

`src/components/admin/RequireRole.tsx` :

```tsx
import { Navigate, Outlet } from 'react-router-dom'
import { useAuthStore } from '../../stores/authStore'

interface Props {
  role: string
  fallback?: string
}

export function RequireRole({ role, fallback = '/' }: Props) {
  const isLoading = useAuthStore((s) => s.isLoading)
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)
  const hasRole = useAuthStore((s) => s.hasRole(role))

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center text-fg-secondary">Chargement…</div>
  }
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }
  if (!hasRole) {
    return <Navigate to={fallback} replace />
  }

  return <Outlet />
}
```

- [ ] **Step 2 : Créer `Sidebar`**

`src/components/admin/Sidebar.tsx` :

```tsx
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard, Users, FileText, GraduationCap, CreditCard,
  Flag, Award, ScrollText, Shield, ArrowLeft,
} from 'lucide-react'
import { useAuthStore } from '../../stores/authStore'

const items = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/users', label: 'Utilisateurs', icon: Users },
  { to: '/admin/content', label: 'Contenu', icon: FileText },
  { to: '/admin/formations', label: 'Formations', icon: GraduationCap },
  { to: '/admin/subscriptions', label: 'Abonnements', icon: CreditCard },
  { to: '/admin/moderation', label: 'Modération', icon: Flag },
  { to: '/admin/badges', label: 'Badges', icon: Award },
  { to: '/admin/audit-log', label: 'Audit log', icon: ScrollText },
]

export function Sidebar() {
  const isSuperAdmin = useAuthStore((s) => s.isSuperAdmin)

  return (
    <aside className="w-60 shrink-0 border-r border-slate-800 bg-slate-950 flex flex-col h-screen sticky top-0">
      <div className="px-6 py-5 border-b border-slate-800">
        <div className="text-sm font-mono uppercase tracking-widest text-amber-400">Admin</div>
        <div className="mt-1 text-xs text-slate-500">NetRevision</div>
      </div>

      <nav aria-label="Navigation admin" className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-0.5">
          {items.map((it) => (
            <li key={it.to}>
              <NavLink
                to={it.to}
                end={it.end}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-6 py-2.5 text-sm transition-colors relative ${
                    isActive
                      ? 'text-amber-400 bg-slate-900'
                      : 'text-slate-300 hover:text-slate-100 hover:bg-slate-900/50'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && <span className="absolute left-0 top-0 bottom-0 w-0.5 bg-amber-400" />}
                    <it.icon size={16} />
                    <span>{it.label}</span>
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        {isSuperAdmin && (
          <>
            <div className="my-4 border-t border-slate-800" />
            <ul>
              <li>
                <NavLink
                  to="/admin/roles"
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-6 py-2.5 text-sm transition-colors relative ${
                      isActive
                        ? 'text-amber-400 bg-slate-900'
                        : 'text-slate-300 hover:text-slate-100 hover:bg-slate-900/50'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && <span className="absolute left-0 top-0 bottom-0 w-0.5 bg-amber-400" />}
                      <Shield size={16} />
                      <span>Rôles</span>
                      <span className="ml-auto text-[10px] font-mono text-amber-500/70">SUPER</span>
                    </>
                  )}
                </NavLink>
              </li>
            </ul>
          </>
        )}
      </nav>

      <div className="border-t border-slate-800 px-6 py-4">
        <a
          href="/"
          className="flex items-center gap-2 text-xs text-slate-400 hover:text-slate-200 transition-colors"
        >
          <ArrowLeft size={14} />
          Retour au site
        </a>
      </div>
    </aside>
  )
}
```

- [ ] **Step 3 : Créer `AdminPageHeader`**

`src/components/admin/AdminPageHeader.tsx` :

```tsx
import { ReactNode } from 'react'

interface Props {
  title: string
  subtitle?: string
  actions?: ReactNode
}

export function AdminPageHeader({ title, subtitle, actions }: Props) {
  return (
    <header className="flex items-end justify-between gap-4 mb-8 pb-4 border-b border-slate-800">
      <div>
        <h1 className="text-2xl font-semibold text-slate-100">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-slate-400">{subtitle}</p>}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </header>
  )
}
```

- [ ] **Step 4 : Créer `AdminLayout`**

`src/components/admin/AdminLayout.tsx` :

```tsx
import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'

export function AdminLayout() {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex">
      <Sidebar />
      <main className="flex-1 px-8 py-8 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  )
}
```

- [ ] **Step 5 : Créer le barrel `src/pages/admin/index.ts`**

```ts
export { StatsDashboard } from './StatsDashboard'
export { UsersList } from './UsersList'
export { UserDetail } from './UserDetail'
export { ContentHub } from './ContentHub'
export { ContentChaptersList } from './ContentChaptersList'
export { ContentChapterEdit } from './ContentChapterEdit'
export { ContentQuizzesList } from './ContentQuizzesList'
export { ContentExamsList } from './ContentExamsList'
export { ContentGlossary } from './ContentGlossary'
export { ContentFlashcards } from './ContentFlashcards'
export { FormationsAdmin } from './FormationsAdmin'
export { SubscriptionsList } from './SubscriptionsList'
export { ModerationQueue } from './ModerationQueue'
export { BadgesAdmin } from './BadgesAdmin'
export { AuditLogPage } from './AuditLogPage'
export { RolesAdmin } from './RolesAdmin'
```

- [ ] **Step 6 : Wirer les routes dans `App.tsx`**

Dans `src/App.tsx`, à l'intérieur des `<Routes>`, AVANT le catch-all `*`, ajouter :

```tsx
import { lazy, Suspense } from 'react'

const AdminLayout = lazy(() => import('./components/admin/AdminLayout').then(m => ({ default: m.AdminLayout })))
const RequireRole = lazy(() => import('./components/admin/RequireRole').then(m => ({ default: m.RequireRole })))
const AdminPages = {
  StatsDashboard: lazy(() => import('./pages/admin').then(m => ({ default: m.StatsDashboard }))),
  UsersList: lazy(() => import('./pages/admin').then(m => ({ default: m.UsersList }))),
  UserDetail: lazy(() => import('./pages/admin').then(m => ({ default: m.UserDetail }))),
  ContentHub: lazy(() => import('./pages/admin').then(m => ({ default: m.ContentHub }))),
  ContentChaptersList: lazy(() => import('./pages/admin').then(m => ({ default: m.ContentChaptersList }))),
  ContentChapterEdit: lazy(() => import('./pages/admin').then(m => ({ default: m.ContentChapterEdit }))),
  ContentQuizzesList: lazy(() => import('./pages/admin').then(m => ({ default: m.ContentQuizzesList }))),
  ContentExamsList: lazy(() => import('./pages/admin').then(m => ({ default: m.ContentExamsList }))),
  ContentGlossary: lazy(() => import('./pages/admin').then(m => ({ default: m.ContentGlossary }))),
  ContentFlashcards: lazy(() => import('./pages/admin').then(m => ({ default: m.ContentFlashcards }))),
  FormationsAdmin: lazy(() => import('./pages/admin').then(m => ({ default: m.FormationsAdmin }))),
  SubscriptionsList: lazy(() => import('./pages/admin').then(m => ({ default: m.SubscriptionsList }))),
  ModerationQueue: lazy(() => import('./pages/admin').then(m => ({ default: m.ModerationQueue }))),
  BadgesAdmin: lazy(() => import('./pages/admin').then(m => ({ default: m.BadgesAdmin }))),
  AuditLogPage: lazy(() => import('./pages/admin').then(m => ({ default: m.AuditLogPage }))),
  RolesAdmin: lazy(() => import('./pages/admin').then(m => ({ default: m.RolesAdmin }))),
}

// Dans <Routes> :
<Route element={<Suspense fallback={<div>Chargement…</div>}><RequireRole role="ROLE_ADMIN" fallback="/" /></Suspense>}>
  <Route path="/admin" element={<Suspense fallback={null}><AdminLayout /></Suspense>}>
    <Route index element={<Suspense fallback={null}><AdminPages.StatsDashboard /></Suspense>} />
    <Route path="users" element={<Suspense fallback={null}><AdminPages.UsersList /></Suspense>} />
    <Route path="users/:id" element={<Suspense fallback={null}><AdminPages.UserDetail /></Suspense>} />
    <Route path="content" element={<Suspense fallback={null}><AdminPages.ContentHub /></Suspense>} />
    <Route path="content/chapters" element={<Suspense fallback={null}><AdminPages.ContentChaptersList /></Suspense>} />
    <Route path="content/chapters/:id" element={<Suspense fallback={null}><AdminPages.ContentChapterEdit /></Suspense>} />
    <Route path="content/quizzes" element={<Suspense fallback={null}><AdminPages.ContentQuizzesList /></Suspense>} />
    <Route path="content/exams" element={<Suspense fallback={null}><AdminPages.ContentExamsList /></Suspense>} />
    <Route path="content/glossary" element={<Suspense fallback={null}><AdminPages.ContentGlossary /></Suspense>} />
    <Route path="content/flashcards" element={<Suspense fallback={null}><AdminPages.ContentFlashcards /></Suspense>} />
    <Route path="formations" element={<Suspense fallback={null}><AdminPages.FormationsAdmin /></Suspense>} />
    <Route path="subscriptions" element={<Suspense fallback={null}><AdminPages.SubscriptionsList /></Suspense>} />
    <Route path="moderation" element={<Suspense fallback={null}><AdminPages.ModerationQueue /></Suspense>} />
    <Route path="badges" element={<Suspense fallback={null}><AdminPages.BadgesAdmin /></Suspense>} />
    <Route path="audit-log" element={<Suspense fallback={null}><AdminPages.AuditLogPage /></Suspense>} />
    <Route element={<Suspense fallback={null}><RequireRole role="ROLE_SUPER_ADMIN" fallback="/admin" /></Suspense>}>
      <Route path="roles" element={<Suspense fallback={null}><AdminPages.RolesAdmin /></Suspense>} />
    </Route>
  </Route>
</Route>
```

> Si l'ancienne route `/admin` pointait vers `AdminDashboard.tsx`, la retirer.

- [ ] **Step 7 : Créer des stubs pour TOUTES les pages admin (avant les vraies implémentations)**

Pour que App.tsx compile, créer chaque fichier dans `src/pages/admin/` avec un stub minimal. Exemple pour chaque :

```tsx
// src/pages/admin/StatsDashboard.tsx (et tous les autres pareils, en changeant le nom)
import { AdminPageHeader } from '../../components/admin/AdminPageHeader'

export function StatsDashboard() {
  return (
    <>
      <AdminPageHeader title="Dashboard" subtitle="Stats de la plateforme" />
      <div className="text-slate-400">À implémenter dans la prochaine tâche.</div>
    </>
  )
}
```

Faire ce stub pour les 16 pages listées dans le barrel.

- [ ] **Step 8 : Supprimer l'ancien AdminDashboard.tsx**

```bash
rm src/pages/AdminDashboard.tsx
```

Supprimer aussi les imports/routes qui le référencent dans App.tsx.

- [ ] **Step 9 : Build + smoke test**

```bash
npm run build 2>&1 | tail -10
```

Expected : build OK, pas d'erreur TypeScript.

```bash
npm run dev
```

Ouvrir `http://localhost:5173` (Vite port), login avec contact@morvin-quernel.com, naviguer vers `/admin` — devrait afficher l'AdminLayout avec sidebar + "Dashboard" stub. Naviguer entre items de sidebar — chaque page stub s'affiche.

Tester aussi : `/admin/roles` doit être visible dans la sidebar (super-admin). Login avec un user non-admin, taper `/admin` → redirige vers `/`.

- [ ] **Step 10 : Commit**

```bash
git add src/components/admin/ src/pages/admin/ src/App.tsx
git rm src/pages/AdminDashboard.tsx 2>/dev/null || true
git commit -m "feat(admin): foundation frontend (RequireRole + AdminLayout + Sidebar)

- RequireRole : guard de route basé sur authStore.hasRole
- AdminLayout : sidebar 240px + outlet
- Sidebar : 8 sections + 1 super-admin only (Rôles)
- 16 stub pages admin (à étoffer dans les tâches suivantes)
- /admin/* chargé en lazy chunks séparé
- Suppression ancien AdminDashboard.tsx (remplacé)

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>"
```

---

## Task 8 — Composants partagés admin

**Files :**
- Create : `src/components/admin/DataTable.tsx`
- Create : `src/components/admin/ConfirmDialog.tsx`
- Create : `src/components/admin/RoleBadge.tsx`
- Create : `src/components/admin/UserPicker.tsx`
- Create : `src/components/admin/AuditLogEntry.tsx`

- [ ] **Step 1 : `RoleBadge`**

```tsx
// src/components/admin/RoleBadge.tsx
interface Props { role: string }

const COLORS: Record<string, string> = {
  ROLE_SUPER_ADMIN: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  ROLE_ADMIN: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30',
  ROLE_TRAINER: 'bg-violet-500/15 text-violet-400 border-violet-500/30',
  ROLE_USER: 'bg-slate-700/30 text-slate-400 border-slate-700',
}

const LABELS: Record<string, string> = {
  ROLE_SUPER_ADMIN: 'Super-admin',
  ROLE_ADMIN: 'Admin',
  ROLE_TRAINER: 'Formateur',
  ROLE_USER: 'Utilisateur',
}

export function RoleBadge({ role }: Props) {
  const classes = COLORS[role] ?? COLORS.ROLE_USER
  const label = LABELS[role] ?? role
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-mono border ${classes}`}>
      {label}
    </span>
  )
}
```

- [ ] **Step 2 : `ConfirmDialog`**

```tsx
// src/components/admin/ConfirmDialog.tsx
import { useEffect, useRef } from 'react'

interface Props {
  open: boolean
  title: string
  message: string
  confirmLabel?: string
  cancelLabel?: string
  destructive?: boolean
  onConfirm: () => void
  onCancel: () => void
}

export function ConfirmDialog({ open, title, message, confirmLabel = 'Confirmer', cancelLabel = 'Annuler', destructive = false, onConfirm, onCancel }: Props) {
  const confirmRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (open) {
      confirmRef.current?.focus()
      const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onCancel() }
      window.addEventListener('keydown', onKey)
      return () => window.removeEventListener('keydown', onKey)
    }
  }, [open, onCancel])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-title"
      aria-describedby="confirm-msg"
    >
      <div className="bg-slate-900 border border-slate-700 rounded-lg p-6 max-w-md w-full mx-4">
        <h2 id="confirm-title" className="text-lg font-semibold text-slate-100">{title}</h2>
        <p id="confirm-msg" className="mt-3 text-sm text-slate-400">{message}</p>
        <div className="mt-6 flex justify-end gap-2">
          <button
            onClick={onCancel}
            className="px-4 py-2 text-sm rounded border border-slate-700 text-slate-300 hover:bg-slate-800"
          >
            {cancelLabel}
          </button>
          <button
            ref={confirmRef}
            onClick={onConfirm}
            className={`px-4 py-2 text-sm rounded ${
              destructive
                ? 'bg-red-600 hover:bg-red-700 text-white'
                : 'bg-amber-500 hover:bg-amber-600 text-slate-950'
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}
```

- [ ] **Step 3 : `DataTable`**

```tsx
// src/components/admin/DataTable.tsx
import { ReactNode } from 'react'

interface Column<T> {
  key: string
  header: string
  render?: (row: T) => ReactNode
  sortable?: boolean
}

interface Props<T> {
  columns: Column<T>[]
  rows: T[]
  rowKey: (row: T) => string
  onRowClick?: (row: T) => void
  emptyMessage?: string
  loading?: boolean
}

export function DataTable<T>({ columns, rows, rowKey, onRowClick, emptyMessage = 'Aucun résultat', loading = false }: Props<T>) {
  if (loading) {
    return <div className="text-slate-400 py-8 text-center">Chargement…</div>
  }
  if (rows.length === 0) {
    return <div className="text-slate-500 py-8 text-center">{emptyMessage}</div>
  }
  return (
    <div className="overflow-x-auto rounded border border-slate-800">
      <table className="w-full text-sm">
        <thead className="bg-slate-900 border-b border-slate-800">
          <tr>
            {columns.map((c) => (
              <th key={c.key} scope="col" className="px-4 py-3 text-left text-slate-400 font-mono text-xs uppercase tracking-widest">
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={rowKey(row)}
              onClick={() => onRowClick?.(row)}
              className={`border-b border-slate-800/50 ${onRowClick ? 'cursor-pointer hover:bg-slate-900/50' : ''}`}
            >
              {columns.map((c) => (
                <td key={c.key} className="px-4 py-3 text-slate-200">
                  {c.render ? c.render(row) : (row as Record<string, ReactNode>)[c.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
```

- [ ] **Step 4 : `UserPicker` (combobox autocomplete)**

```tsx
// src/components/admin/UserPicker.tsx
import { useState, useEffect } from 'react'
import { adminApi } from '../../services/adminApi'

interface User {
  id: string
  email: string
  firstName: string
  lastName: string
}

interface Props {
  onSelect: (user: User) => void
  placeholder?: string
}

export function UserPicker({ onSelect, placeholder = 'Rechercher un utilisateur…' }: Props) {
  const [search, setSearch] = useState('')
  const [results, setResults] = useState<User[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (search.length < 2) {
      setResults([])
      return
    }
    setLoading(true)
    const handle = setTimeout(async () => {
      try {
        const data = await adminApi.searchUsers(search)
        setResults(data.users.slice(0, 10))
      } finally {
        setLoading(false)
      }
    }, 300)
    return () => clearTimeout(handle)
  }, [search])

  return (
    <div className="relative">
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder={placeholder}
        className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded text-sm text-slate-100 placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
      />
      {(results.length > 0 || loading) && (
        <ul className="absolute z-10 left-0 right-0 mt-1 bg-slate-900 border border-slate-700 rounded shadow-xl max-h-72 overflow-y-auto">
          {loading && <li className="px-3 py-2 text-xs text-slate-500">Recherche…</li>}
          {results.map((u) => (
            <li key={u.id}>
              <button
                type="button"
                onClick={() => { onSelect(u); setSearch(''); setResults([]) }}
                className="w-full text-left px-3 py-2 text-sm hover:bg-slate-800 text-slate-200"
              >
                <div>{u.firstName} {u.lastName}</div>
                <div className="text-xs text-slate-500">{u.email}</div>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
```

- [ ] **Step 5 : `AuditLogEntry`**

```tsx
// src/components/admin/AuditLogEntry.tsx
import { useState } from 'react'
import { ChevronDown, ChevronRight } from 'lucide-react'

interface Entry {
  id: string
  actor: { email: string; firstName: string; lastName: string } | null
  action: string
  resourceType: string | null
  resourceId: string | null
  payload: Record<string, unknown>
  ipAddress: string | null
  userAgent: string | null
  createdAt: string
}

export function AuditLogEntry({ entry }: { entry: Entry }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border-b border-slate-800/50 py-3">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-start gap-3 text-left hover:bg-slate-900/30 -mx-2 px-2 py-1 rounded"
      >
        {open ? <ChevronDown size={16} className="mt-0.5 text-slate-500" /> : <ChevronRight size={16} className="mt-0.5 text-slate-500" />}
        <div className="flex-1">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs text-amber-400">{entry.action}</span>
            <span className="text-xs text-slate-500">
              {entry.actor ? `${entry.actor.firstName} ${entry.actor.lastName}` : 'Système'}
            </span>
            <span className="ml-auto text-xs text-slate-600 font-mono">
              {new Date(entry.createdAt).toLocaleString('fr-FR')}
            </span>
          </div>
          {entry.resourceType && (
            <div className="text-xs text-slate-500 mt-1">
              {entry.resourceType} · {entry.resourceId}
            </div>
          )}
        </div>
      </button>
      {open && (
        <pre className="mt-2 ml-7 p-3 bg-slate-950 rounded text-xs text-slate-300 overflow-x-auto">
          {JSON.stringify({ payload: entry.payload, ip: entry.ipAddress, ua: entry.userAgent }, null, 2)}
        </pre>
      )}
    </div>
  )
}
```

- [ ] **Step 6 : Build OK**

```bash
npm run build 2>&1 | grep -E "error|Compiled" | head -5
```

Expected : pas d'erreur (UserPicker dépend de `adminApi.searchUsers` qui n'existe pas encore → si bloquant, créer un stub temporaire dans `adminApi.ts` qui retourne `{users: []}`).

- [ ] **Step 7 : Commit**

```bash
git add src/components/admin/
git commit -m "feat(admin): composants partagés (RoleBadge, ConfirmDialog, DataTable, UserPicker, AuditLogEntry)

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>"
```

---

## Task 9 — adminApi.ts + StatsController + StatsDashboard

**Files :**
- Create : `src/services/adminApi.ts`
- Create : `backend/src/Controller/Admin/StatsController.php`
- Rewrite : `src/pages/admin/StatsDashboard.tsx`

- [ ] **Step 1 : Créer `adminApi.ts` (stub minimal pour démarrer)**

`src/services/adminApi.ts` :

```ts
import { api } from './api'

interface OverviewStats {
  totalUsers: number
  activeUsers7d: number
  activeUsers30d: number
  sessionsPerDay: number
  mrr: number
  quizCompletionRate: number
}

interface ActivityPoint { date: string; signups: number; sessions: number }

interface RecentActivity { id: string; action: string; actor: string | null; createdAt: string }

export const adminApi = {
  // Stats
  async getOverview(): Promise<OverviewStats> {
    return api.request('/api/admin/stats/overview')
  },
  async getActivity(days: number = 30): Promise<{ points: ActivityPoint[] }> {
    return api.request(`/api/admin/stats/activity?days=${days}`)
  },
  async getRecentActivity(limit: number = 10): Promise<{ activity: RecentActivity[] }> {
    return api.request(`/api/admin/audit-log?limit=${limit}`)
  },

  // Users
  async listUsers(params: Record<string, string | number> = {}): Promise<{ users: any[]; total: number }> {
    const qs = new URLSearchParams(params as any).toString()
    return api.request(`/api/admin/users?${qs}`)
  },
  async searchUsers(q: string): Promise<{ users: any[] }> {
    return api.request(`/api/admin/users?search=${encodeURIComponent(q)}&limit=10`)
  },
  async getUser(id: string): Promise<{ user: any }> {
    return api.request(`/api/admin/users/${id}`)
  },
  async updateUser(id: string, patch: Record<string, any>): Promise<{ user: any }> {
    return api.request(`/api/admin/users/${id}`, { method: 'PATCH', body: JSON.stringify(patch) })
  },
  async suspendUser(id: string, reason: string): Promise<void> {
    return api.request(`/api/admin/users/${id}/suspend`, { method: 'POST', body: JSON.stringify({ reason }) })
  },
  async deleteUser(id: string, force = false): Promise<void> {
    return api.request(`/api/admin/users/${id}${force ? '?force=true' : ''}`, { method: 'DELETE' })
  },
  async grantFreeAccess(id: string, days: number): Promise<void> {
    return api.request(`/api/admin/users/${id}/grant-free-access`, { method: 'POST', body: JSON.stringify({ days }) })
  },

  // Roles
  async listAdmins(): Promise<{ admins: any[] }> {
    return api.request('/api/admin/roles/admins')
  },
  async promoteUser(userId: string): Promise<void> {
    return api.request('/api/admin/roles/promote', { method: 'POST', body: JSON.stringify({ userId }) })
  },
  async demoteUser(userId: string, reason?: string): Promise<void> {
    return api.request('/api/admin/roles/demote', { method: 'POST', body: JSON.stringify({ userId, reason }) })
  },

  // Audit log
  async auditLog(filters: Record<string, string | number> = {}): Promise<{ entries: any[] }> {
    const qs = new URLSearchParams(filters as any).toString()
    return api.request(`/api/admin/audit-log?${qs}`)
  },
}
```

> `api.request` doit déjà exister dans `src/services/api.ts` avec injection automatique du JWT. Si l'API existante a une autre forme (ex : `api.get`, `api.post`), adapter `adminApi` pour utiliser ces helpers.

- [ ] **Step 2 : Créer `StatsController` côté backend**

`backend/src/Controller/Admin/StatsController.php` :

```php
<?php

namespace App\Controller\Admin;

use App\Entity\AdminAuditLog;
use App\Entity\Subscription;
use App\Entity\User;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/api/admin/stats')]
class StatsController extends AbstractController
{
    public function __construct(private readonly EntityManagerInterface $em) {}

    #[Route('/overview', methods: ['GET'])]
    public function overview(): JsonResponse
    {
        $repo = $this->em->getRepository(User::class);
        $now = new \DateTimeImmutable();
        $d7 = $now->modify('-7 days');
        $d30 = $now->modify('-30 days');

        $totalUsers = $repo->count(['deletedAt' => null]);

        $activeUsers7d = (int) $repo->createQueryBuilder('u')
            ->select('COUNT(u.id)')
            ->where('u.lastLoginAt >= :d7')->setParameter('d7', $d7)
            ->andWhere('u.deletedAt IS NULL')
            ->getQuery()->getSingleScalarResult();

        $activeUsers30d = (int) $repo->createQueryBuilder('u')
            ->select('COUNT(u.id)')
            ->where('u.lastLoginAt >= :d30')->setParameter('d30', $d30)
            ->andWhere('u.deletedAt IS NULL')
            ->getQuery()->getSingleScalarResult();

        $subRepo = $this->em->getRepository(Subscription::class);
        $activeSubs = $subRepo->findBy(['status' => 'active']);
        $mrr = array_sum(array_map(fn(Subscription $s) => $s->getMonthlyPrice() ?? 0, $activeSubs));

        return new JsonResponse([
            'totalUsers' => $totalUsers,
            'activeUsers7d' => $activeUsers7d,
            'activeUsers30d' => $activeUsers30d,
            'sessionsPerDay' => 0, // TODO : computer depuis sessions table si existe, sinon 0
            'mrr' => $mrr,
            'quizCompletionRate' => 0, // TODO : computer depuis Progress
        ]);
    }

    #[Route('/activity', methods: ['GET'])]
    public function activity(Request $request): JsonResponse
    {
        $days = min(90, max(1, (int) $request->query->get('days', 30)));
        $from = (new \DateTimeImmutable())->modify("-{$days} days");

        $signups = $this->em->getConnection()->executeQuery(
            'SELECT DATE(created_at) AS day, COUNT(*) AS n FROM user
             WHERE created_at >= :from AND deleted_at IS NULL
             GROUP BY DATE(created_at) ORDER BY day',
            ['from' => $from->format('Y-m-d')]
        )->fetchAllAssociative();

        $byDay = [];
        foreach ($signups as $row) {
            $byDay[$row['day']] = ['date' => $row['day'], 'signups' => (int) $row['n'], 'sessions' => 0];
        }

        return new JsonResponse(['points' => array_values($byDay)]);
    }
}
```

> `Subscription::getMonthlyPrice()` peut ne pas exister. Si c'est le cas, retourner `0` pour MRR ou ajouter une méthode à l'entité. Note les `TODO` honnêtes en commentaire pour les valeurs non encore calculables.

- [ ] **Step 3 : Écrire `StatsDashboard.tsx` complet**

`src/pages/admin/StatsDashboard.tsx` :

```tsx
import { useState, useEffect } from 'react'
import { Users, Activity, CreditCard, Trophy } from 'lucide-react'
import { adminApi } from '../../services/adminApi'
import { AdminPageHeader } from '../../components/admin/AdminPageHeader'

interface Stats {
  totalUsers: number
  activeUsers7d: number
  activeUsers30d: number
  mrr: number
  quizCompletionRate: number
}

export function StatsDashboard() {
  const [stats, setStats] = useState<Stats | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    adminApi.getOverview()
      .then(setStats)
      .catch((e) => setError(e.message || 'Erreur de chargement'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <>
      <AdminPageHeader title="Dashboard" subtitle="Vue d'ensemble de la plateforme" />
      {loading && <div className="text-slate-400">Chargement…</div>}
      {error && <div className="text-red-400">{error}</div>}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card icon={Users} label="Utilisateurs totaux" value={stats.totalUsers} />
          <Card icon={Activity} label="Actifs (7j)" value={stats.activeUsers7d} />
          <Card icon={Activity} label="Actifs (30j)" value={stats.activeUsers30d} />
          <Card icon={CreditCard} label="MRR" value={`${stats.mrr.toFixed(0)}€`} />
        </div>
      )}
    </>
  )
}

function Card({ icon: Icon, label, value }: { icon: any; label: string; value: string | number }) {
  return (
    <div className="p-5 bg-slate-900/50 border border-slate-800 rounded-lg">
      <div className="flex items-center gap-2 text-slate-400 text-sm">
        <Icon size={16} />
        {label}
      </div>
      <div className="mt-3 text-2xl font-semibold text-slate-100">{value}</div>
    </div>
  )
}
```

- [ ] **Step 4 : Build + test manuel `/admin`**

```bash
npm run build 2>&1 | tail -5
docker exec -it revision-php bin/console cache:clear
```

`npm run dev`, login super-admin, naviguer vers `/admin`. Expected : 4 cards stats, valeurs réelles depuis BDD.

- [ ] **Step 5 : Commit**

```bash
git add src/services/adminApi.ts src/pages/admin/StatsDashboard.tsx backend/src/Controller/Admin/StatsController.php
git commit -m "feat(admin): StatsController + StatsDashboard + adminApi service

adminApi centralise tous les endpoints admin (users, stats, roles, audit).
StatsController retourne overview (totalUsers, actifs 7j/30j, MRR).
StatsDashboard affiche 4 cards avec les métriques clés.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>"
```

---

## Task 10 — UsersController admin + UsersList + UserDetail

**Files :**
- Create : `backend/src/Controller/Admin/UsersController.php`
- Rewrite : `src/pages/admin/UsersList.tsx`
- Rewrite : `src/pages/admin/UserDetail.tsx`

- [ ] **Step 1 : Implémenter `UsersController`**

`backend/src/Controller/Admin/UsersController.php` :

```php
<?php

namespace App\Controller\Admin;

use App\Entity\User;
use App\Security\SuperAdminEmails;
use App\Service\AuditLogger;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Bundle\SecurityBundle\Security;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/api/admin/users')]
class UsersController extends AbstractController
{
    public function __construct(
        private readonly EntityManagerInterface $em,
        private readonly AuditLogger $audit,
        private readonly Security $security,
    ) {}

    #[Route('', methods: ['GET'])]
    public function list(Request $request): JsonResponse
    {
        $page = max(1, (int) $request->query->get('page', 1));
        $limit = min(100, max(10, (int) $request->query->get('limit', 50)));
        $search = trim((string) $request->query->get('search', ''));
        $role = $request->query->get('role');
        $status = $request->query->get('status');

        $qb = $this->em->getRepository(User::class)->createQueryBuilder('u')
            ->where('u.deletedAt IS NULL')
            ->orderBy('u.createdAt', 'DESC')
            ->setFirstResult(($page - 1) * $limit)
            ->setMaxResults($limit);

        if ($search !== '') {
            $qb->andWhere('LOWER(u.email) LIKE :s OR LOWER(u.firstName) LIKE :s OR LOWER(u.lastName) LIKE :s')
               ->setParameter('s', '%' . strtolower($search) . '%');
        }
        if ($role) {
            $qb->andWhere('JSON_CONTAINS(u.roles, :role) = 1')->setParameter('role', '"' . $role . '"');
        }
        if ($status === 'active') {
            $qb->andWhere('u.isActive = true');
        } elseif ($status === 'suspended') {
            $qb->andWhere('u.isActive = false');
        }

        $users = $qb->getQuery()->getResult();

        return new JsonResponse([
            'users' => array_map([$this, 'serialize'], $users),
            'page' => $page,
            'limit' => $limit,
        ]);
    }

    #[Route('/{id}', methods: ['GET'])]
    public function get(string $id): JsonResponse
    {
        $user = $this->em->getRepository(User::class)->find($id);
        if (!$user || $user->isDeleted()) {
            return new JsonResponse(['error' => 'User introuvable'], 404);
        }
        return new JsonResponse(['user' => $this->serialize($user, full: true)]);
    }

    #[Route('/{id}', methods: ['PATCH'])]
    public function update(string $id, Request $request): JsonResponse
    {
        $user = $this->em->getRepository(User::class)->find($id);
        if (!$user) return new JsonResponse(['error' => 'User introuvable'], 404);

        $data = json_decode($request->getContent(), true);
        $allowed = ['firstName', 'lastName', 'email', 'avatarUrl'];
        $before = $this->serialize($user, full: true);

        foreach ($allowed as $field) {
            if (array_key_exists($field, $data)) {
                $setter = 'set' . ucfirst($field);
                $user->$setter($data[$field]);
            }
        }
        $this->em->flush();
        $this->audit->log('user.update', $user, ['before' => $before, 'after' => $this->serialize($user, full: true)]);

        return new JsonResponse(['user' => $this->serialize($user, full: true)]);
    }

    #[Route('/{id}/suspend', methods: ['POST'])]
    public function suspend(string $id, Request $request): JsonResponse
    {
        $user = $this->em->getRepository(User::class)->find($id);
        if (!$user) return new JsonResponse(['error' => 'User introuvable'], 404);

        if (SuperAdminEmails::isSuperAdmin($user->getEmail())) {
            return new JsonResponse(['error' => 'Impossible de suspendre un super-admin'], 400);
        }

        $data = json_decode($request->getContent(), true);
        $user->setIsActive(false);
        $this->em->flush();
        $this->audit->log('user.suspend', $user, ['reason' => $data['reason'] ?? null]);

        return new JsonResponse(['ok' => true]);
    }

    #[Route('/{id}/unsuspend', methods: ['POST'])]
    public function unsuspend(string $id): JsonResponse
    {
        $user = $this->em->getRepository(User::class)->find($id);
        if (!$user) return new JsonResponse(['error' => 'User introuvable'], 404);
        $user->setIsActive(true);
        $this->em->flush();
        $this->audit->log('user.unsuspend', $user);
        return new JsonResponse(['ok' => true]);
    }

    #[Route('/{id}', methods: ['DELETE'])]
    public function delete(string $id, Request $request): JsonResponse
    {
        $user = $this->em->getRepository(User::class)->find($id);
        if (!$user) return new JsonResponse(['error' => 'User introuvable'], 404);

        if (SuperAdminEmails::isSuperAdmin($user->getEmail())) {
            return new JsonResponse(['error' => 'Impossible de supprimer un super-admin'], 400);
        }

        $force = $request->query->get('force') === 'true';
        if ($force && !$this->isGranted('ROLE_SUPER_ADMIN')) {
            return new JsonResponse(['error' => 'Hard delete réservé super-admin'], 403);
        }

        if ($force) {
            $this->em->remove($user);
            $this->audit->log('user.hard_delete', null, ['userId' => $id, 'email' => $user->getEmail()]);
        } else {
            $user->setDeletedAt(new \DateTimeImmutable());
            $this->audit->log('user.soft_delete', $user);
        }
        $this->em->flush();

        return new JsonResponse(['ok' => true]);
    }

    #[Route('/{id}/grant-free-access', methods: ['POST'])]
    public function grantFreeAccess(string $id, Request $request): JsonResponse
    {
        $user = $this->em->getRepository(User::class)->find($id);
        if (!$user) return new JsonResponse(['error' => 'User introuvable'], 404);

        $data = json_decode($request->getContent(), true);
        $days = max(1, min(365, (int) ($data['days'] ?? 30)));

        $this->audit->log('user.grant_free_access', $user, ['days' => $days]);

        // TODO : implémenter l'extension d'abonnement via Stripe ou directement en BDD
        // Pour démarrer, juste audit log + retour ok ; à compléter dans Task 13 (Subscriptions).

        return new JsonResponse(['ok' => true, 'days' => $days]);
    }

    private function serialize(User $u, bool $full = false): array
    {
        $base = [
            'id' => (string) $u->getId(),
            'email' => $u->getEmail(),
            'firstName' => $u->getFirstName(),
            'lastName' => $u->getLastName(),
            'avatarUrl' => $u->getAvatarUrl(),
            'roles' => $u->getRoles(),
            'isActive' => $u->isActive(),
            'createdAt' => $u->getCreatedAt()->format(\DateTimeInterface::ATOM),
            'lastLoginAt' => $u->getLastLoginAt()?->format(\DateTimeInterface::ATOM),
        ];
        if ($full) {
            $base['totalPoints'] = method_exists($u, 'getTotalPoints') ? $u->getTotalPoints() : 0;
        }
        return $base;
    }
}
```

> Ajuster `getAvatarUrl()`, `isActive()`, `getLastLoginAt()`, `getTotalPoints()` selon les méthodes réelles de l'entité `User`.

- [ ] **Step 2 : Implémenter `UsersList.tsx`**

```tsx
// src/pages/admin/UsersList.tsx
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { AdminPageHeader } from '../../components/admin/AdminPageHeader'
import { DataTable } from '../../components/admin/DataTable'
import { RoleBadge } from '../../components/admin/RoleBadge'
import { adminApi } from '../../services/adminApi'

export function UsersList() {
  const [users, setUsers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const t = setTimeout(() => {
      adminApi.listUsers({ search, page: 1, limit: 50 })
        .then((r) => setUsers(r.users))
        .finally(() => setLoading(false))
    }, 300)
    return () => clearTimeout(t)
  }, [search])

  return (
    <>
      <AdminPageHeader
        title="Utilisateurs"
        subtitle={`${users.length} affichés`}
      />
      <div className="mb-4">
        <input
          type="text"
          placeholder="Rechercher par email, nom…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-md px-3 py-2 bg-slate-900 border border-slate-700 rounded text-sm text-slate-100 focus:border-amber-400 focus:outline-none"
        />
      </div>
      <DataTable
        loading={loading}
        rows={users}
        rowKey={(u) => u.id}
        onRowClick={(u) => navigate(`/admin/users/${u.id}`)}
        columns={[
          { key: 'name', header: 'Nom', render: (u) => `${u.firstName} ${u.lastName}` },
          { key: 'email', header: 'Email' },
          { key: 'roles', header: 'Rôle', render: (u) => (
            <div className="flex gap-1">
              {u.roles.filter((r: string) => r !== 'ROLE_USER').map((r: string) => <RoleBadge key={r} role={r} />)}
            </div>
          )},
          { key: 'isActive', header: 'Statut', render: (u) => u.isActive
            ? <span className="text-emerald-400 text-xs">Actif</span>
            : <span className="text-red-400 text-xs">Suspendu</span> },
          { key: 'createdAt', header: 'Inscription', render: (u) => new Date(u.createdAt).toLocaleDateString('fr-FR') },
        ]}
      />
    </>
  )
}
```

- [ ] **Step 3 : Implémenter `UserDetail.tsx`**

```tsx
// src/pages/admin/UserDetail.tsx
import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { AdminPageHeader } from '../../components/admin/AdminPageHeader'
import { RoleBadge } from '../../components/admin/RoleBadge'
import { ConfirmDialog } from '../../components/admin/ConfirmDialog'
import { adminApi } from '../../services/adminApi'

export function UserDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [showSuspend, setShowSuspend] = useState(false)
  const [showDelete, setShowDelete] = useState(false)

  useEffect(() => {
    if (!id) return
    adminApi.getUser(id).then((r) => setUser(r.user)).finally(() => setLoading(false))
  }, [id])

  if (loading) return <div className="text-slate-400">Chargement…</div>
  if (!user) return <div className="text-red-400">Utilisateur introuvable</div>

  async function handleSuspend() {
    await adminApi.suspendUser(user.id, 'Action admin')
    setShowSuspend(false)
    setUser({ ...user, isActive: false })
  }
  async function handleDelete() {
    await adminApi.deleteUser(user.id, false)
    setShowDelete(false)
    navigate('/admin/users')
  }

  return (
    <>
      <AdminPageHeader
        title={`${user.firstName} ${user.lastName}`}
        subtitle={user.email}
        actions={
          <>
            <button
              onClick={() => setShowSuspend(true)}
              className="px-3 py-1.5 text-sm border border-amber-500/30 text-amber-400 rounded hover:bg-amber-500/10"
            >
              {user.isActive ? 'Suspendre' : 'Réactiver'}
            </button>
            <button
              onClick={() => setShowDelete(true)}
              className="px-3 py-1.5 text-sm border border-red-500/30 text-red-400 rounded hover:bg-red-500/10"
            >
              Supprimer
            </button>
          </>
        }
      />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Section title="Compte">
          <Row label="ID">{user.id}</Row>
          <Row label="Email">{user.email}</Row>
          <Row label="Inscription">{new Date(user.createdAt).toLocaleString('fr-FR')}</Row>
          <Row label="Dernière connexion">{user.lastLoginAt ? new Date(user.lastLoginAt).toLocaleString('fr-FR') : '—'}</Row>
          <Row label="Statut">{user.isActive ? 'Actif' : 'Suspendu'}</Row>
          <Row label="Rôles">
            <div className="flex gap-1">
              {user.roles.map((r: string) => <RoleBadge key={r} role={r} />)}
            </div>
          </Row>
        </Section>
        <Section title="Activité">
          <Row label="Points totaux">{user.totalPoints ?? 0}</Row>
        </Section>
      </div>
      <ConfirmDialog
        open={showSuspend}
        title="Suspendre cet utilisateur ?"
        message="L'utilisateur ne pourra plus se connecter. Action réversible."
        confirmLabel="Suspendre"
        destructive
        onConfirm={handleSuspend}
        onCancel={() => setShowSuspend(false)}
      />
      <ConfirmDialog
        open={showDelete}
        title="Supprimer cet utilisateur ?"
        message="Soft delete : l'utilisateur sera masqué et purgé définitivement après 30 jours."
        confirmLabel="Supprimer"
        destructive
        onConfirm={handleDelete}
        onCancel={() => setShowDelete(false)}
      />
    </>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="p-5 bg-slate-900/50 border border-slate-800 rounded-lg">
      <h2 className="text-sm font-mono uppercase tracking-widest text-slate-400 mb-4">{title}</h2>
      <dl className="space-y-2 text-sm">{children}</dl>
    </div>
  )
}
function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex justify-between gap-4 py-1.5 border-b border-slate-800/50 last:border-0">
      <dt className="text-slate-500">{label}</dt>
      <dd className="text-slate-200 text-right">{children}</dd>
    </div>
  )
}
```

- [ ] **Step 4 : Smoke test**

`npm run dev`, login super-admin, naviguer vers `/admin/users` → liste apparaît, click sur une ligne → page détail. Tester recherche.

- [ ] **Step 5 : Commit**

```bash
git add backend/src/Controller/Admin/UsersController.php src/pages/admin/UsersList.tsx src/pages/admin/UserDetail.tsx
git commit -m "feat(admin): gestion users (list + détail + suspend/delete/grant)

UsersController : 7 endpoints CRUD + actions (suspend, unsuspend, grant_free_access).
Soft delete par défaut, hard delete super-admin only via ?force=true.
Bloque suspension/suppression d'un super-admin (anti-self-destruct).
Toutes actions audit-logées.

UsersList : tableau + recherche débounced 300ms.
UserDetail : 2 sections (Compte, Activité) + actions destructives avec ConfirmDialog.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>"
```

---

## Task 11 — ContentController + pages contenu (chapters / quizzes / exams / glossary / flashcards)

**Files :**
- Create : `backend/src/Controller/Admin/ContentController.php`
- Rewrite : `src/pages/admin/ContentHub.tsx`
- Rewrite : `src/pages/admin/ContentChaptersList.tsx` + `ContentChapterEdit.tsx`
- Rewrite : `src/pages/admin/ContentQuizzesList.tsx` + autres

- [ ] **Step 1 : Implémenter `ContentController` (CRUD générique sur 5 ressources)**

Pour ne pas dupliquer 5× la même chose, créer un controller par ressource avec un trait commun, OU un controller unique avec un dispatcher.

Choix simple : **un controller par ressource**. Créer :
- `ContentChaptersController` (`/api/admin/content/chapters`)
- `ContentQuizzesController` (`/api/admin/content/quizzes`)
- `ContentExamsController` (`/api/admin/content/exams`)
- `ContentGlossaryController` (`/api/admin/content/glossary`)
- `ContentFlashcardsController` (`/api/admin/content/flashcards`)

Chacun expose : `GET`, `GET :id`, `POST`, `PATCH :id`, `DELETE :id`. Tous loggent via `AuditLogger`.

Pour gagner du temps, **commencer par `ContentChaptersController` complet** comme template, et stuber les 4 autres avec un message "À implémenter" (retourner liste vide). Le scope contenu est lourd et peut être livré en plusieurs itérations.

```php
<?php

namespace App\Controller\Admin;

use App\Entity\Chapter;
use App\Service\AuditLogger;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/api/admin/content/chapters')]
class ContentChaptersController extends AbstractController
{
    public function __construct(
        private readonly EntityManagerInterface $em,
        private readonly AuditLogger $audit,
    ) {}

    #[Route('', methods: ['GET'])]
    public function list(Request $request): JsonResponse
    {
        $formationId = $request->query->get('formationId');
        $qb = $this->em->getRepository(Chapter::class)->createQueryBuilder('c')->orderBy('c.position', 'ASC');
        if ($formationId) {
            $qb->andWhere('c.formationId = :fid')->setParameter('fid', $formationId);
        }
        $rows = $qb->getQuery()->getResult();
        return new JsonResponse([
            'chapters' => array_map([$this, 'serialize'], $rows),
        ]);
    }

    #[Route('/{id}', methods: ['GET'])]
    public function get(string $id): JsonResponse
    {
        $c = $this->em->getRepository(Chapter::class)->find($id);
        if (!$c) return new JsonResponse(['error' => 'Chapitre introuvable'], 404);
        return new JsonResponse(['chapter' => $this->serialize($c)]);
    }

    #[Route('', methods: ['POST'])]
    public function create(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true);
        $c = new Chapter();
        $this->applyData($c, $data);
        $this->em->persist($c);
        $this->em->flush();
        $this->audit->log('content.chapter.create', $c, ['data' => $data]);
        return new JsonResponse(['chapter' => $this->serialize($c)], 201);
    }

    #[Route('/{id}', methods: ['PATCH'])]
    public function update(string $id, Request $request): JsonResponse
    {
        $c = $this->em->getRepository(Chapter::class)->find($id);
        if (!$c) return new JsonResponse(['error' => 'Chapitre introuvable'], 404);

        $before = $this->serialize($c);
        $data = json_decode($request->getContent(), true);
        $this->applyData($c, $data);
        $this->em->flush();
        $this->audit->log('content.chapter.update', $c, ['before' => $before, 'after' => $this->serialize($c)]);

        return new JsonResponse(['chapter' => $this->serialize($c)]);
    }

    #[Route('/{id}', methods: ['DELETE'])]
    public function delete(string $id): JsonResponse
    {
        $c = $this->em->getRepository(Chapter::class)->find($id);
        if (!$c) return new JsonResponse(['error' => 'Chapitre introuvable'], 404);
        $this->em->remove($c);
        $this->em->flush();
        $this->audit->log('content.chapter.delete', null, ['chapterId' => $id]);
        return new JsonResponse(['ok' => true]);
    }

    private function applyData(Chapter $c, array $data): void
    {
        if (isset($data['title'])) $c->setTitle($data['title']);
        if (isset($data['titleEn'])) $c->setTitleEn($data['titleEn']);
        if (isset($data['content'])) $c->setContent($data['content']);
        if (isset($data['contentEn'])) $c->setContentEn($data['contentEn']);
        if (isset($data['position'])) $c->setPosition((int) $data['position']);
        if (isset($data['formationId'])) $c->setFormationId($data['formationId']);
    }

    private function serialize(Chapter $c): array
    {
        return [
            'id' => (string) $c->getId(),
            'title' => $c->getTitle(),
            'titleEn' => method_exists($c, 'getTitleEn') ? $c->getTitleEn() : null,
            'content' => $c->getContent(),
            'contentEn' => method_exists($c, 'getContentEn') ? $c->getContentEn() : null,
            'position' => $c->getPosition(),
            'formationId' => method_exists($c, 'getFormationId') ? $c->getFormationId() : null,
        ];
    }
}
```

> Adapter les setters/getters selon l'entité `Chapter` réelle. Inspecter `backend/src/Entity/Chapter.php` avant.

- [ ] **Step 2 : Stubs pour les 4 autres ressources contenu**

Créer 4 controllers minimalistes qui retournent juste une liste vide (à étoffer plus tard). Exemple :

```php
// backend/src/Controller/Admin/ContentQuizzesController.php
<?php
namespace App\Controller\Admin;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/api/admin/content/quizzes')]
class ContentQuizzesController extends AbstractController
{
    #[Route('', methods: ['GET'])]
    public function list(): JsonResponse {
        return new JsonResponse(['quizzes' => [], 'message' => 'À implémenter']);
    }
}
```

Idem pour `ContentExamsController`, `ContentGlossaryController`, `ContentFlashcardsController`.

- [ ] **Step 3 : Installer l'éditeur Markdown frontend**

```bash
npm i @uiw/react-md-editor
```

- [ ] **Step 4 : `ContentHub.tsx`** (hub avec 5 cards vers sous-pages)

```tsx
// src/pages/admin/ContentHub.tsx
import { Link } from 'react-router-dom'
import { FileText, HelpCircle, ClipboardCheck, BookOpen, CreditCard } from 'lucide-react'
import { AdminPageHeader } from '../../components/admin/AdminPageHeader'

const sections = [
  { to: '/admin/content/chapters', label: 'Chapitres', icon: FileText, count: '~132' },
  { to: '/admin/content/quizzes', label: 'Quiz', icon: HelpCircle, count: '~450' },
  { to: '/admin/content/exams', label: 'Examens', icon: ClipboardCheck, count: '~300' },
  { to: '/admin/content/glossary', label: 'Glossaire', icon: BookOpen, count: '~102' },
  { to: '/admin/content/flashcards', label: 'Flashcards', icon: CreditCard, count: '~120' },
]

export function ContentHub() {
  return (
    <>
      <AdminPageHeader title="Contenu pédagogique" subtitle="5 catégories — gérer chapitres, quiz, examens, glossaire, flashcards" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sections.map((s) => (
          <Link
            key={s.to}
            to={s.to}
            className="p-5 bg-slate-900/50 border border-slate-800 rounded-lg hover:border-amber-500/40 hover:bg-slate-900 transition-colors"
          >
            <s.icon size={20} className="text-amber-400" />
            <div className="mt-3 text-lg text-slate-100">{s.label}</div>
            <div className="text-xs text-slate-500 mt-1 font-mono">{s.count} entrées</div>
          </Link>
        ))}
      </div>
    </>
  )
}
```

- [ ] **Step 5 : `ContentChaptersList.tsx`** (liste + bouton "Nouveau")

```tsx
// src/pages/admin/ContentChaptersList.tsx
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { AdminPageHeader } from '../../components/admin/AdminPageHeader'
import { DataTable } from '../../components/admin/DataTable'
import { api } from '../../services/api'

export function ContentChaptersList() {
  const [chapters, setChapters] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    api.request('/api/admin/content/chapters')
      .then((r: any) => setChapters(r.chapters))
      .finally(() => setLoading(false))
  }, [])

  return (
    <>
      <AdminPageHeader
        title="Chapitres"
        subtitle={`${chapters.length} chapitres`}
        actions={
          <button
            onClick={() => navigate('/admin/content/chapters/new')}
            className="inline-flex items-center gap-2 px-3 py-1.5 text-sm bg-amber-500 text-slate-950 rounded hover:bg-amber-600"
          >
            <Plus size={14} /> Nouveau
          </button>
        }
      />
      <DataTable
        loading={loading}
        rows={chapters}
        rowKey={(c) => c.id}
        onRowClick={(c) => navigate(`/admin/content/chapters/${c.id}`)}
        columns={[
          { key: 'position', header: '#', render: (c) => c.position },
          { key: 'title', header: 'Titre' },
          { key: 'formationId', header: 'Formation' },
        ]}
      />
    </>
  )
}
```

- [ ] **Step 6 : `ContentChapterEdit.tsx`** (avec @uiw/react-md-editor)

```tsx
// src/pages/admin/ContentChapterEdit.tsx
import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import MDEditor from '@uiw/react-md-editor'
import { AdminPageHeader } from '../../components/admin/AdminPageHeader'
import { api } from '../../services/api'

export function ContentChapterEdit() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const isNew = id === 'new'
  const [chapter, setChapter] = useState<any>({ title: '', content: '', position: 1, formationId: '' })
  const [loading, setLoading] = useState(!isNew)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!isNew && id) {
      api.request(`/api/admin/content/chapters/${id}`)
        .then((r: any) => setChapter(r.chapter))
        .finally(() => setLoading(false))
    }
  }, [id, isNew])

  async function save() {
    setSaving(true)
    try {
      if (isNew) {
        const r: any = await api.request('/api/admin/content/chapters', { method: 'POST', body: JSON.stringify(chapter) })
        navigate(`/admin/content/chapters/${r.chapter.id}`)
      } else {
        await api.request(`/api/admin/content/chapters/${id}`, { method: 'PATCH', body: JSON.stringify(chapter) })
      }
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <div className="text-slate-400">Chargement…</div>

  return (
    <>
      <AdminPageHeader
        title={isNew ? 'Nouveau chapitre' : `Édition : ${chapter.title}`}
        actions={
          <button
            onClick={save}
            disabled={saving}
            className="px-3 py-1.5 text-sm bg-amber-500 text-slate-950 rounded hover:bg-amber-600 disabled:opacity-60"
          >
            {saving ? 'Sauvegarde…' : 'Sauvegarder'}
          </button>
        }
      />
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-mono uppercase text-slate-400 mb-1">Titre</label>
          <input
            type="text"
            value={chapter.title}
            onChange={(e) => setChapter({ ...chapter, title: e.target.value })}
            className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded text-slate-100 focus:border-amber-400 focus:outline-none"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-mono uppercase text-slate-400 mb-1">Position</label>
            <input
              type="number"
              value={chapter.position}
              onChange={(e) => setChapter({ ...chapter, position: parseInt(e.target.value) || 0 })}
              className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded text-slate-100"
            />
          </div>
          <div>
            <label className="block text-xs font-mono uppercase text-slate-400 mb-1">Formation ID</label>
            <input
              type="text"
              value={chapter.formationId || ''}
              onChange={(e) => setChapter({ ...chapter, formationId: e.target.value })}
              className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded text-slate-100"
            />
          </div>
        </div>
        <div data-color-mode="dark">
          <label className="block text-xs font-mono uppercase text-slate-400 mb-1">Contenu (Markdown)</label>
          <MDEditor value={chapter.content || ''} onChange={(v) => setChapter({ ...chapter, content: v || '' })} height={500} />
        </div>
      </div>
    </>
  )
}
```

- [ ] **Step 7 : Stubs simples pour les 4 autres pages contenu**

```tsx
// src/pages/admin/ContentQuizzesList.tsx
import { AdminPageHeader } from '../../components/admin/AdminPageHeader'
export function ContentQuizzesList() {
  return <><AdminPageHeader title="Quiz" subtitle="Bientôt disponible" /><div className="text-slate-500">À implémenter dans une prochaine itération.</div></>
}
```

Idem `ContentExamsList`, `ContentGlossary`, `ContentFlashcards`.

- [ ] **Step 8 : Build + commit**

```bash
npm run build 2>&1 | tail -5
git add backend/src/Controller/Admin/Content*.php src/pages/admin/Content*.tsx package.json package-lock.json
git commit -m "feat(admin): contenu pédagogique — Chapters CRUD complet, autres ressources stubs

Implémenté complètement :
- ContentChaptersController (CRUD + audit log)
- ContentHub (hub avec 5 cards)
- ContentChaptersList + ContentChapterEdit (avec @uiw/react-md-editor)

Stubs pour Quizzes, Exams, Glossary, Flashcards (controllers retournent
liste vide, pages affichent 'Bientôt disponible'). À étoffer en suivantes
itérations selon priorité.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>"
```

---

## Task 12 — FormationsController + FormationsAdmin page

**Files :**
- Create : `backend/src/Controller/Admin/FormationsController.php`
- Rewrite : `src/pages/admin/FormationsAdmin.tsx`

- [ ] **Step 1 : `FormationsController` backend**

```php
<?php
namespace App\Controller\Admin;

use App\Entity\Formation;
use App\Service\AuditLogger;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/api/admin/formations')]
class FormationsController extends AbstractController
{
    public function __construct(
        private readonly EntityManagerInterface $em,
        private readonly AuditLogger $audit,
    ) {}

    #[Route('', methods: ['GET'])]
    public function list(): JsonResponse
    {
        $rows = $this->em->getRepository(Formation::class)->findAll();
        return new JsonResponse(['formations' => array_map([$this, 'serialize'], $rows)]);
    }

    #[Route('/{id}', methods: ['PATCH'])]
    public function update(string $id, Request $request): JsonResponse
    {
        $f = $this->em->getRepository(Formation::class)->find($id);
        if (!$f) return new JsonResponse(['error' => 'Formation introuvable'], 404);

        $data = json_decode($request->getContent(), true);
        $before = $this->serialize($f);
        if (isset($data['isActive'])) $f->setIsActive((bool) $data['isActive']);
        if (isset($data['isPublic'])) $f->setIsPublic((bool) $data['isPublic']);
        if (isset($data['name'])) $f->setName($data['name']);
        if (isset($data['description'])) $f->setDescription($data['description']);
        $this->em->flush();
        $this->audit->log('formation.update', $f, ['before' => $before, 'after' => $this->serialize($f)]);

        return new JsonResponse(['formation' => $this->serialize($f)]);
    }

    private function serialize(Formation $f): array
    {
        return [
            'id' => (string) $f->getId(),
            'name' => $f->getName(),
            'description' => method_exists($f, 'getDescription') ? $f->getDescription() : null,
            'isActive' => method_exists($f, 'isActive') ? $f->isActive() : true,
            'isPublic' => method_exists($f, 'isPublic') ? $f->isPublic() : true,
        ];
    }
}
```

> Adapter selon les méthodes réelles de l'entité `Formation`. Si `isActive`/`isPublic` n'existent pas comme champs, ajouter une migration et l'entité avant.

- [ ] **Step 2 : Si l'entité Formation n'a pas `isActive`/`isPublic`, ajouter migration**

Vérifier dans `backend/src/Entity/Formation.php`. Si absents :

```bash
# Ajouter les champs à Formation.php :
#   #[ORM\Column(options: ['default' => true])]
#   private bool $isActive = true;
#   #[ORM\Column(options: ['default' => true])]
#   private bool $isPublic = true;
# + getters/setters

docker exec -it revision-php bin/console doctrine:migrations:diff
docker exec -it revision-php bin/console doctrine:migrations:migrate -n
```

- [ ] **Step 3 : `FormationsAdmin.tsx`**

```tsx
// src/pages/admin/FormationsAdmin.tsx
import { useState, useEffect } from 'react'
import { AdminPageHeader } from '../../components/admin/AdminPageHeader'
import { api } from '../../services/api'

export function FormationsAdmin() {
  const [formations, setFormations] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  async function load() {
    const r: any = await api.request('/api/admin/formations')
    setFormations(r.formations)
    setLoading(false)
  }
  useEffect(() => { load() }, [])

  async function toggle(f: any, field: 'isActive' | 'isPublic') {
    await api.request(`/api/admin/formations/${f.id}`, {
      method: 'PATCH',
      body: JSON.stringify({ [field]: !f[field] }),
    })
    load()
  }

  if (loading) return <div className="text-slate-400">Chargement…</div>

  return (
    <>
      <AdminPageHeader title="Formations" subtitle={`${formations.length} formations gérées`} />
      <div className="space-y-3">
        {formations.map((f) => (
          <div key={f.id} className="p-5 bg-slate-900/50 border border-slate-800 rounded-lg flex items-center justify-between">
            <div>
              <div className="text-lg text-slate-100">{f.name}</div>
              {f.description && <div className="text-sm text-slate-500 mt-1">{f.description}</div>}
            </div>
            <div className="flex items-center gap-3">
              <Toggle label="Active" value={f.isActive} onChange={() => toggle(f, 'isActive')} />
              <Toggle label="Publique" value={f.isPublic} onChange={() => toggle(f, 'isPublic')} />
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

function Toggle({ label, value, onChange }: { label: string; value: boolean; onChange: () => void }) {
  return (
    <button
      onClick={onChange}
      className={`px-3 py-1.5 text-xs font-mono uppercase rounded border ${
        value
          ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
          : 'bg-slate-800 text-slate-500 border-slate-700'
      }`}
    >
      {label} : {value ? 'ON' : 'OFF'}
    </button>
  )
}
```

- [ ] **Step 4 : Commit**

```bash
git add backend/src/Controller/Admin/FormationsController.php src/pages/admin/FormationsAdmin.tsx backend/src/Entity/Formation.php backend/migrations/Version*.php
git commit -m "feat(admin): gestion formations (activate/désactiver/public toggle)

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>"
```

---

## Task 13 — SubscriptionsController + SubscriptionsList (Stripe)

**Files :**
- Create : `backend/src/Controller/Admin/SubscriptionsController.php`
- Rewrite : `src/pages/admin/SubscriptionsList.tsx`

- [ ] **Step 1 : `SubscriptionsController` (intégration Stripe via `StripeService` existant)**

```php
<?php
namespace App\Controller\Admin;

use App\Entity\Subscription;
use App\Service\AuditLogger;
use App\Service\StripeService;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/api/admin/subscriptions')]
class SubscriptionsController extends AbstractController
{
    public function __construct(
        private readonly EntityManagerInterface $em,
        private readonly AuditLogger $audit,
        private readonly StripeService $stripe,
    ) {}

    #[Route('', methods: ['GET'])]
    public function list(Request $request): JsonResponse
    {
        $status = $request->query->get('status');
        $qb = $this->em->getRepository(Subscription::class)->createQueryBuilder('s')
            ->orderBy('s.createdAt', 'DESC');
        if ($status) $qb->andWhere('s.status = :st')->setParameter('st', $status);
        $rows = $qb->getQuery()->getResult();
        return new JsonResponse(['subscriptions' => array_map([$this, 'serialize'], $rows)]);
    }

    #[Route('/{id}/refund-last', methods: ['POST'])]
    public function refundLast(string $id): JsonResponse
    {
        $sub = $this->em->getRepository(Subscription::class)->find($id);
        if (!$sub) return new JsonResponse(['error' => 'Subscription introuvable'], 404);

        try {
            $this->stripe->refundLastInvoice($sub->getStripeSubscriptionId());
            $this->audit->log('subscription.refund', $sub);
            return new JsonResponse(['ok' => true]);
        } catch (\Throwable $e) {
            return new JsonResponse(['error' => $e->getMessage()], 500);
        }
    }

    #[Route('/{id}/cancel-at-end', methods: ['POST'])]
    public function cancelAtEnd(string $id): JsonResponse
    {
        $sub = $this->em->getRepository(Subscription::class)->find($id);
        if (!$sub) return new JsonResponse(['error' => 'Subscription introuvable'], 404);

        try {
            $this->stripe->cancelAtPeriodEnd($sub->getStripeSubscriptionId());
            $sub->setCancelAtPeriodEnd(true);
            $this->em->flush();
            $this->audit->log('subscription.cancel_at_end', $sub);
            return new JsonResponse(['ok' => true]);
        } catch (\Throwable $e) {
            return new JsonResponse(['error' => $e->getMessage()], 500);
        }
    }

    private function serialize(Subscription $s): array
    {
        return [
            'id' => (string) $s->getId(),
            'userId' => $s->getUser() ? (string) $s->getUser()->getId() : null,
            'userEmail' => $s->getUser()?->getEmail(),
            'plan' => method_exists($s, 'getPlan') ? $s->getPlan() : null,
            'status' => $s->getStatus(),
            'stripeId' => method_exists($s, 'getStripeSubscriptionId') ? $s->getStripeSubscriptionId() : null,
            'currentPeriodEnd' => method_exists($s, 'getCurrentPeriodEnd') ? $s->getCurrentPeriodEnd()?->format(\DateTimeInterface::ATOM) : null,
            'cancelAtPeriodEnd' => method_exists($s, 'getCancelAtPeriodEnd') ? $s->getCancelAtPeriodEnd() : false,
        ];
    }
}
```

> Si `StripeService::refundLastInvoice` ou `cancelAtPeriodEnd` n'existent pas, les ajouter au service (wrappers minimalistes autour de l'API Stripe SDK déjà installée).

- [ ] **Step 2 : Ajouter les méthodes manquantes à `StripeService`**

Lire `backend/src/Service/StripeService.php` et ajouter :

```php
public function refundLastInvoice(string $stripeSubscriptionId): void
{
    $sub = \Stripe\Subscription::retrieve($stripeSubscriptionId);
    $invoiceId = $sub->latest_invoice;
    if ($invoiceId) {
        $invoice = \Stripe\Invoice::retrieve($invoiceId);
        if ($invoice->payment_intent) {
            \Stripe\Refund::create(['payment_intent' => $invoice->payment_intent]);
        }
    }
}

public function cancelAtPeriodEnd(string $stripeSubscriptionId): void
{
    \Stripe\Subscription::update($stripeSubscriptionId, ['cancel_at_period_end' => true]);
}
```

> Vérifier que `STRIPE_SECRET_KEY` est bien chargé via `Stripe::setApiKey` au démarrage du service.

- [ ] **Step 3 : `SubscriptionsList.tsx`**

```tsx
// src/pages/admin/SubscriptionsList.tsx
import { useState, useEffect } from 'react'
import { ExternalLink } from 'lucide-react'
import { AdminPageHeader } from '../../components/admin/AdminPageHeader'
import { DataTable } from '../../components/admin/DataTable'
import { ConfirmDialog } from '../../components/admin/ConfirmDialog'
import { api } from '../../services/api'

export function SubscriptionsList() {
  const [subs, setSubs] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [refunding, setRefunding] = useState<string | null>(null)
  const [cancelling, setCancelling] = useState<string | null>(null)

  async function load() {
    const r: any = await api.request('/api/admin/subscriptions')
    setSubs(r.subscriptions)
    setLoading(false)
  }
  useEffect(() => { load() }, [])

  async function handleRefund() {
    if (!refunding) return
    await api.request(`/api/admin/subscriptions/${refunding}/refund-last`, { method: 'POST' })
    setRefunding(null)
    load()
  }
  async function handleCancel() {
    if (!cancelling) return
    await api.request(`/api/admin/subscriptions/${cancelling}/cancel-at-end`, { method: 'POST' })
    setCancelling(null)
    load()
  }

  return (
    <>
      <AdminPageHeader title="Abonnements" subtitle={`${subs.length} abonnements`} />
      <DataTable
        loading={loading}
        rows={subs}
        rowKey={(s) => s.id}
        columns={[
          { key: 'userEmail', header: 'Utilisateur' },
          { key: 'plan', header: 'Plan' },
          { key: 'status', header: 'Statut', render: (s) => (
            <span className={`text-xs ${s.status === 'active' ? 'text-emerald-400' : 'text-slate-500'}`}>{s.status}</span>
          )},
          { key: 'currentPeriodEnd', header: 'Fin période', render: (s) => s.currentPeriodEnd ? new Date(s.currentPeriodEnd).toLocaleDateString('fr-FR') : '—' },
          { key: 'actions', header: 'Actions', render: (s) => (
            <div className="flex gap-1">
              <button onClick={(e) => { e.stopPropagation(); setRefunding(s.id) }} className="text-xs px-2 py-1 border border-amber-500/30 text-amber-400 rounded hover:bg-amber-500/10">Refund</button>
              <button onClick={(e) => { e.stopPropagation(); setCancelling(s.id) }} className="text-xs px-2 py-1 border border-red-500/30 text-red-400 rounded hover:bg-red-500/10">Cancel</button>
              {s.stripeId && (
                <a href={`https://dashboard.stripe.com/subscriptions/${s.stripeId}`} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} className="text-xs px-2 py-1 text-slate-400 hover:text-amber-400">
                  <ExternalLink size={12} />
                </a>
              )}
            </div>
          )},
        ]}
      />
      <ConfirmDialog
        open={!!refunding}
        title="Rembourser la dernière facture ?"
        message="Cette action est définitive côté Stripe."
        destructive
        onConfirm={handleRefund}
        onCancel={() => setRefunding(null)}
      />
      <ConfirmDialog
        open={!!cancelling}
        title="Annuler en fin de période ?"
        message="L'abonnement restera actif jusqu'à la fin de la période en cours puis sera annulé."
        destructive
        onConfirm={handleCancel}
        onCancel={() => setCancelling(null)}
      />
    </>
  )
}
```

- [ ] **Step 4 : Commit**

```bash
git add backend/src/Controller/Admin/SubscriptionsController.php backend/src/Service/StripeService.php src/pages/admin/SubscriptionsList.tsx
git commit -m "feat(admin): gestion abonnements Stripe (refund + cancel + view)

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>"
```

---

## Task 14 — BadgesController + BadgesAdmin

**Files :**
- Create : `backend/src/Controller/Admin/BadgesController.php`
- Rewrite : `src/pages/admin/BadgesAdmin.tsx`

- [ ] **Step 1 : Backend (CRUD + award)**

```php
<?php
namespace App\Controller\Admin;

use App\Entity\Badge;
use App\Entity\User;
use App\Entity\UserBadge;
use App\Service\AuditLogger;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/api/admin/badges')]
class BadgesController extends AbstractController
{
    public function __construct(
        private readonly EntityManagerInterface $em,
        private readonly AuditLogger $audit,
    ) {}

    #[Route('', methods: ['GET'])]
    public function list(): JsonResponse
    {
        $rows = $this->em->getRepository(Badge::class)->findAll();
        return new JsonResponse(['badges' => array_map([$this, 'serialize'], $rows)]);
    }

    #[Route('', methods: ['POST'])]
    public function create(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true);
        $b = new Badge();
        $this->apply($b, $data);
        $this->em->persist($b);
        $this->em->flush();
        $this->audit->log('badge.create', $b, $data);
        return new JsonResponse(['badge' => $this->serialize($b)], 201);
    }

    #[Route('/{id}', methods: ['PATCH'])]
    public function update(string $id, Request $request): JsonResponse
    {
        $b = $this->em->getRepository(Badge::class)->find($id);
        if (!$b) return new JsonResponse(['error' => 'Badge introuvable'], 404);
        $before = $this->serialize($b);
        $this->apply($b, json_decode($request->getContent(), true));
        $this->em->flush();
        $this->audit->log('badge.update', $b, ['before' => $before, 'after' => $this->serialize($b)]);
        return new JsonResponse(['badge' => $this->serialize($b)]);
    }

    #[Route('/{id}', methods: ['DELETE'])]
    public function delete(string $id): JsonResponse
    {
        $b = $this->em->getRepository(Badge::class)->find($id);
        if (!$b) return new JsonResponse(['error' => 'Badge introuvable'], 404);
        $this->em->remove($b);
        $this->em->flush();
        $this->audit->log('badge.delete', null, ['badgeId' => $id]);
        return new JsonResponse(['ok' => true]);
    }

    #[Route('/{id}/award', methods: ['POST'])]
    public function award(string $id, Request $request): JsonResponse
    {
        $badge = $this->em->getRepository(Badge::class)->find($id);
        if (!$badge) return new JsonResponse(['error' => 'Badge introuvable'], 404);
        $data = json_decode($request->getContent(), true);
        $user = $this->em->getRepository(User::class)->find($data['userId'] ?? '');
        if (!$user) return new JsonResponse(['error' => 'User introuvable'], 404);

        $ub = new UserBadge();
        $ub->setUser($user);
        $ub->setBadge($badge);
        $this->em->persist($ub);
        $this->em->flush();
        $this->audit->log('badge.award', $badge, ['userId' => $data['userId']]);
        return new JsonResponse(['ok' => true]);
    }

    private function apply(Badge $b, array $data): void
    {
        if (isset($data['name'])) $b->setName($data['name']);
        if (isset($data['description'])) $b->setDescription($data['description']);
        if (isset($data['icon'])) $b->setIcon($data['icon']);
    }

    private function serialize(Badge $b): array
    {
        return [
            'id' => (string) $b->getId(),
            'name' => $b->getName(),
            'description' => $b->getDescription(),
            'icon' => method_exists($b, 'getIcon') ? $b->getIcon() : null,
        ];
    }
}
```

- [ ] **Step 2 : `BadgesAdmin.tsx` (list + create modal)**

```tsx
// src/pages/admin/BadgesAdmin.tsx
import { useState, useEffect } from 'react'
import { Plus } from 'lucide-react'
import { AdminPageHeader } from '../../components/admin/AdminPageHeader'
import { DataTable } from '../../components/admin/DataTable'
import { api } from '../../services/api'

export function BadgesAdmin() {
  const [badges, setBadges] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [creating, setCreating] = useState(false)
  const [draft, setDraft] = useState({ name: '', description: '', icon: '⭐' })

  async function load() {
    const r: any = await api.request('/api/admin/badges')
    setBadges(r.badges)
    setLoading(false)
  }
  useEffect(() => { load() }, [])

  async function create() {
    await api.request('/api/admin/badges', { method: 'POST', body: JSON.stringify(draft) })
    setDraft({ name: '', description: '', icon: '⭐' })
    setCreating(false)
    load()
  }

  return (
    <>
      <AdminPageHeader
        title="Badges"
        subtitle={`${badges.length} badges configurés`}
        actions={
          <button
            onClick={() => setCreating(true)}
            className="inline-flex items-center gap-2 px-3 py-1.5 text-sm bg-amber-500 text-slate-950 rounded hover:bg-amber-600"
          >
            <Plus size={14} /> Nouveau badge
          </button>
        }
      />
      <DataTable
        loading={loading}
        rows={badges}
        rowKey={(b) => b.id}
        columns={[
          { key: 'icon', header: '', render: (b) => <span className="text-2xl">{b.icon}</span> },
          { key: 'name', header: 'Nom' },
          { key: 'description', header: 'Description' },
        ]}
      />
      {creating && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70" onClick={() => setCreating(false)}>
          <div className="bg-slate-900 border border-slate-700 rounded-lg p-6 max-w-md w-full mx-4" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-lg text-slate-100 mb-4">Nouveau badge</h2>
            <div className="space-y-3">
              <input
                placeholder="Icône (emoji)"
                value={draft.icon}
                onChange={(e) => setDraft({ ...draft, icon: e.target.value })}
                className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded text-slate-100"
              />
              <input
                placeholder="Nom"
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded text-slate-100"
              />
              <textarea
                placeholder="Description"
                value={draft.description}
                onChange={(e) => setDraft({ ...draft, description: e.target.value })}
                className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded text-slate-100"
                rows={3}
              />
            </div>
            <div className="flex justify-end gap-2 mt-4">
              <button onClick={() => setCreating(false)} className="px-3 py-1.5 text-sm border border-slate-700 text-slate-300 rounded">Annuler</button>
              <button onClick={create} className="px-3 py-1.5 text-sm bg-amber-500 text-slate-950 rounded">Créer</button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
```

- [ ] **Step 3 : Commit**

```bash
git add backend/src/Controller/Admin/BadgesController.php src/pages/admin/BadgesAdmin.tsx
git commit -m "feat(admin): CRUD badges + attribution manuelle

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>"
```

---

## Task 15 — ModerationController (stub) + ModerationQueue (stub)

**Files :**
- Create : `backend/src/Controller/Admin/ModerationController.php`
- Rewrite : `src/pages/admin/ModerationQueue.tsx`

- [ ] **Step 1 : Backend stub**

```php
<?php
namespace App\Controller\Admin;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/api/admin/moderation')]
class ModerationController extends AbstractController
{
    #[Route('/queue', methods: ['GET'])]
    public function queue(): JsonResponse
    {
        return new JsonResponse(['queue' => [], 'message' => 'Modération à implémenter quand forum/community quiz mature']);
    }
}
```

- [ ] **Step 2 : `ModerationQueue.tsx` stub**

```tsx
// src/pages/admin/ModerationQueue.tsx
import { AdminPageHeader } from '../../components/admin/AdminPageHeader'

export function ModerationQueue() {
  return (
    <>
      <AdminPageHeader title="Modération" subtitle="File de modération forum + community quiz" />
      <div className="p-8 text-center bg-slate-900/50 border border-slate-800 rounded-lg">
        <div className="text-slate-400">Aucune modération en attente.</div>
        <div className="text-xs text-slate-600 mt-2">Cette section sera activée quand les fonctionnalités forum et community quiz seront matures.</div>
      </div>
    </>
  )
}
```

- [ ] **Step 3 : Commit**

```bash
git add backend/src/Controller/Admin/ModerationController.php src/pages/admin/ModerationQueue.tsx
git commit -m "feat(admin): stub modération (à activer plus tard)

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>"
```

---

## Task 16 — AuditLogController + AuditLogPage

**Files :**
- Create : `backend/src/Controller/Admin/AuditLogController.php`
- Rewrite : `src/pages/admin/AuditLogPage.tsx`

- [ ] **Step 1 : Backend**

```php
<?php
namespace App\Controller\Admin;

use App\Repository\AdminAuditLogRepository;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/api/admin/audit-log')]
class AuditLogController extends AbstractController
{
    public function __construct(private readonly AdminAuditLogRepository $repo) {}

    #[Route('', methods: ['GET'])]
    public function list(Request $request): JsonResponse
    {
        $filters = [
            'actor_id' => $request->query->get('actor_id'),
            'action' => $request->query->get('action'),
            'resource_type' => $request->query->get('resource_type'),
            'from' => $request->query->get('from'),
            'to' => $request->query->get('to'),
        ];
        $page = max(1, (int) $request->query->get('page', 1));
        $limit = min(100, max(10, (int) $request->query->get('limit', 50)));

        $rows = $this->repo->findPaginated($filters, $page, $limit);
        return new JsonResponse([
            'entries' => array_map([$this, 'serialize'], $rows),
            'page' => $page,
            'limit' => $limit,
        ]);
    }

    private function serialize(\App\Entity\AdminAuditLog $a): array
    {
        $actor = $a->getActor();
        return [
            'id' => (string) $a->getId(),
            'actor' => $actor ? [
                'id' => (string) $actor->getId(),
                'email' => $actor->getEmail(),
                'firstName' => $actor->getFirstName(),
                'lastName' => $actor->getLastName(),
            ] : null,
            'action' => $a->getAction(),
            'resourceType' => $a->getResourceType(),
            'resourceId' => $a->getResourceId(),
            'payload' => $a->getPayload(),
            'ipAddress' => $a->getIpAddress(),
            'userAgent' => $a->getUserAgent(),
            'createdAt' => $a->getCreatedAt()->format(\DateTimeInterface::ATOM),
        ];
    }
}
```

- [ ] **Step 2 : `AuditLogPage.tsx`**

```tsx
// src/pages/admin/AuditLogPage.tsx
import { useState, useEffect } from 'react'
import { AdminPageHeader } from '../../components/admin/AdminPageHeader'
import { AuditLogEntry } from '../../components/admin/AuditLogEntry'
import { api } from '../../services/api'

export function AuditLogPage() {
  const [entries, setEntries] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [actionFilter, setActionFilter] = useState('')

  useEffect(() => {
    const qs = new URLSearchParams()
    if (actionFilter) qs.set('action', actionFilter)
    api.request(`/api/admin/audit-log?${qs.toString()}`)
      .then((r: any) => setEntries(r.entries))
      .finally(() => setLoading(false))
  }, [actionFilter])

  return (
    <>
      <AdminPageHeader title="Audit log" subtitle={`${entries.length} entrées`} />
      <div className="mb-4 flex gap-3">
        <input
          type="text"
          placeholder="Filtrer par action (ex: user.delete)"
          value={actionFilter}
          onChange={(e) => setActionFilter(e.target.value)}
          className="px-3 py-2 bg-slate-900 border border-slate-700 rounded text-sm text-slate-100 w-64"
        />
      </div>
      {loading && <div className="text-slate-400">Chargement…</div>}
      <div className="bg-slate-900/30 rounded-lg border border-slate-800 px-4">
        {entries.map((e) => <AuditLogEntry key={e.id} entry={e} />)}
      </div>
    </>
  )
}
```

- [ ] **Step 3 : Commit**

```bash
git add backend/src/Controller/Admin/AuditLogController.php src/pages/admin/AuditLogPage.tsx
git commit -m "feat(admin): audit log page + endpoint paginé filtrable

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>"
```

---

## Task 17 — RolesAdmin page (super-admin only)

**Files :**
- Rewrite : `src/pages/admin/RolesAdmin.tsx`

- [ ] **Step 1 : Implémenter**

```tsx
// src/pages/admin/RolesAdmin.tsx
import { useState, useEffect } from 'react'
import { Shield, UserPlus } from 'lucide-react'
import { AdminPageHeader } from '../../components/admin/AdminPageHeader'
import { DataTable } from '../../components/admin/DataTable'
import { RoleBadge } from '../../components/admin/RoleBadge'
import { ConfirmDialog } from '../../components/admin/ConfirmDialog'
import { UserPicker } from '../../components/admin/UserPicker'
import { adminApi } from '../../services/adminApi'

export function RolesAdmin() {
  const [admins, setAdmins] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [promoting, setPromoting] = useState(false)
  const [demoteTarget, setDemoteTarget] = useState<any>(null)

  async function load() {
    const r = await adminApi.listAdmins()
    setAdmins(r.admins)
    setLoading(false)
  }
  useEffect(() => { load() }, [])

  async function handlePromote(user: any) {
    await adminApi.promoteUser(user.id)
    setPromoting(false)
    load()
  }
  async function handleDemote() {
    if (!demoteTarget) return
    await adminApi.demoteUser(demoteTarget.id)
    setDemoteTarget(null)
    load()
  }

  return (
    <>
      <AdminPageHeader
        title="Gestion des rôles"
        subtitle="Promouvoir ou déchoir des administrateurs"
        actions={
          <button
            onClick={() => setPromoting(true)}
            className="inline-flex items-center gap-2 px-3 py-1.5 text-sm bg-amber-500 text-slate-950 rounded hover:bg-amber-600"
          >
            <UserPlus size={14} /> Promouvoir un user
          </button>
        }
      />
      <div className="flex items-start gap-2 p-4 bg-amber-500/5 border border-amber-500/20 rounded-lg mb-6">
        <Shield size={16} className="text-amber-400 mt-0.5" />
        <div className="text-sm text-amber-100/80">
          Cette section est <strong>réservée au super-admin</strong>. Le super-admin (Morvin) est défini par email hardcodé dans le code source et ne peut pas être créé/supprimé via l'interface.
        </div>
      </div>

      <DataTable
        loading={loading}
        rows={admins}
        rowKey={(a) => a.id}
        columns={[
          { key: 'name', header: 'Nom', render: (a) => `${a.firstName} ${a.lastName}` },
          { key: 'email', header: 'Email' },
          { key: 'roles', header: 'Rôles', render: (a) => (
            <div className="flex gap-1">
              {a.roles.filter((r: string) => r !== 'ROLE_USER').map((r: string) => <RoleBadge key={r} role={r} />)}
            </div>
          )},
          { key: 'createdAt', header: 'Inscription', render: (a) => new Date(a.createdAt).toLocaleDateString('fr-FR') },
          { key: 'actions', header: '', render: (a) => (
            !a.roles.includes('ROLE_SUPER_ADMIN') ? (
              <button
                onClick={() => setDemoteTarget(a)}
                className="text-xs px-2 py-1 border border-red-500/30 text-red-400 rounded hover:bg-red-500/10"
              >
                Déchoir
              </button>
            ) : (
              <span className="text-xs text-slate-500">—</span>
            )
          )},
        ]}
      />

      {promoting && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70" onClick={() => setPromoting(false)}>
          <div className="bg-slate-900 border border-slate-700 rounded-lg p-6 max-w-md w-full mx-4" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-lg text-slate-100 mb-4">Promouvoir en admin</h2>
            <UserPicker onSelect={handlePromote} placeholder="Rechercher un utilisateur à promouvoir…" />
            <div className="mt-4 flex justify-end">
              <button onClick={() => setPromoting(false)} className="px-3 py-1.5 text-sm border border-slate-700 text-slate-300 rounded">Annuler</button>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={!!demoteTarget}
        title="Déchoir cet admin ?"
        message={`${demoteTarget?.firstName} ${demoteTarget?.lastName} perdra l'accès à la page admin.`}
        confirmLabel="Déchoir"
        destructive
        onConfirm={handleDemote}
        onCancel={() => setDemoteTarget(null)}
      />
    </>
  )
}
```

- [ ] **Step 2 : Tester le flux complet**

```bash
npm run dev
```

Login super-admin (`contact@morvin-quernel.com`). Naviguer `/admin/roles`. Promouvoir un user. Vérifier qu'il apparaît dans la liste. Le déchoir. Vérifier qu'il disparaît. Vérifier dans `/admin/audit-log` que les events `role.promote` et `role.demote` sont présents.

Login avec un user non super-admin → `/admin/roles` redirige vers `/admin`.

- [ ] **Step 3 : Commit**

```bash
git add src/pages/admin/RolesAdmin.tsx
git commit -m "feat(admin): page gestion des rôles (super-admin only)

Liste admins actuels, promouvoir via UserPicker, déchoir avec confirmation.
Super-admin badge non-déchouvrable.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>"
```

---

## Task 18 — Commands cron : purge users supprimés + archive audit log

**Files :**
- Create : `backend/src/Command/PurgeDeletedUsersCommand.php`
- Create : `backend/src/Command/ArchiveAuditLogCommand.php`

- [ ] **Step 1 : `PurgeDeletedUsersCommand`**

```php
<?php
namespace App\Command;

use App\Entity\User;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Output\OutputInterface;

#[AsCommand(name: 'app:users:purge-deleted', description: 'Hard delete users soft-deleted depuis plus de 30 jours')]
class PurgeDeletedUsersCommand extends Command
{
    public function __construct(private readonly EntityManagerInterface $em)
    {
        parent::__construct();
    }

    protected function execute(InputInterface $input, OutputInterface $output): int
    {
        $threshold = new \DateTimeImmutable('-30 days');
        $users = $this->em->getRepository(User::class)->createQueryBuilder('u')
            ->where('u.deletedAt IS NOT NULL')
            ->andWhere('u.deletedAt < :threshold')->setParameter('threshold', $threshold)
            ->getQuery()->getResult();

        foreach ($users as $u) {
            $output->writeln(sprintf('Purging %s (%s)', $u->getEmail(), $u->getId()));
            $this->em->remove($u);
        }
        $this->em->flush();

        $output->writeln(sprintf('<info>%d users purgés</info>', count($users)));
        return Command::SUCCESS;
    }
}
```

- [ ] **Step 2 : `ArchiveAuditLogCommand`**

```php
<?php
namespace App\Command;

use Doctrine\DBAL\Connection;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Output\OutputInterface;

#[AsCommand(name: 'app:audit-log:archive', description: 'Archive les entries audit log > 90 jours vers admin_audit_log_archive')]
class ArchiveAuditLogCommand extends Command
{
    public function __construct(private readonly Connection $conn)
    {
        parent::__construct();
    }

    protected function execute(InputInterface $input, OutputInterface $output): int
    {
        $threshold = (new \DateTimeImmutable('-90 days'))->format('Y-m-d H:i:s');

        $this->conn->executeStatement('CREATE TABLE IF NOT EXISTS admin_audit_log_archive LIKE admin_audit_log');

        $moved = (int) $this->conn->executeStatement(
            'INSERT INTO admin_audit_log_archive SELECT * FROM admin_audit_log WHERE created_at < :threshold',
            ['threshold' => $threshold]
        );

        $deleted = (int) $this->conn->executeStatement(
            'DELETE FROM admin_audit_log WHERE created_at < :threshold',
            ['threshold' => $threshold]
        );

        $output->writeln(sprintf('<info>%d entries archivées, %d supprimées de la table active</info>', $moved, $deleted));
        return Command::SUCCESS;
    }
}
```

- [ ] **Step 3 : Tester en local**

```bash
docker exec -it revision-php bin/console app:users:purge-deleted --dry-run
docker exec -it revision-php bin/console app:audit-log:archive
```

- [ ] **Step 4 : Setup cron sur VPS**

Ajouter au crontab serveur (via ssh) :

```cron
# Purge users soft-deleted depuis > 30j (quotidien 3h)
0 3 * * * cd /home/openclaw/netrevision && docker exec revision-php bin/console app:users:purge-deleted >> var/log/cron.log 2>&1

# Archive audit log > 90j (mensuel le 1er à 4h)
0 4 1 * * cd /home/openclaw/netrevision && docker exec revision-php bin/console app:audit-log:archive >> var/log/cron.log 2>&1
```

- [ ] **Step 5 : Commit**

```bash
git add backend/src/Command/PurgeDeletedUsersCommand.php backend/src/Command/ArchiveAuditLogCommand.php
git commit -m "feat(admin): commands cron purge users soft-deleted + archive audit log

- app:users:purge-deleted : hard delete users avec deletedAt < -30j (quotidien)
- app:audit-log:archive : déplace entries > 90j vers table archive (mensuel)

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>"
```

---

## Task 19 — Backup BDD + déploiement production

**Files :** aucun nouveau, juste vérifications + script

- [ ] **Step 1 : Backup BDD prod via SSH VPS**

```bash
ssh openclaw@46.202.168.181
cd /home/openclaw/netrevision
docker exec revision-mysql mysqldump -u revision_user -prevision_pass_2024 revision_reseaux > backups/pre-admin-prod-$(date +%Y%m%d-%H%M%S).sql
ls -lah backups/ | tail -3
```

- [ ] **Step 2 : Tester le build prod en local**

```bash
cd /Users/luciennepascal/Desktop/01_Projets/NetRevision/revision-reseaux/
npm run build 2>&1 | tail -10
```

Expected : pas d'erreurs TypeScript / Vite.

- [ ] **Step 3 : Pull + migration + rebuild prod**

Via SSH :

```bash
ssh openclaw@46.202.168.181
cd /home/openclaw/netrevision
git pull origin main
docker compose exec php composer install --no-dev --optimize-autoloader
docker compose exec php bin/console doctrine:migrations:migrate -n
docker compose exec php bin/console cache:clear --env=prod
# Rebuild frontend
npm ci
npm run build
# Restart services
docker compose restart php nginx
```

- [ ] **Step 4 : Smoke test prod**

- Ouvrir `https://netrevision.fr/admin` en incognito (déconnecté) → redirige vers `/login` ou `/`
- Login avec `contact@morvin-quernel.com` → naviguer vers `/admin`
- Vérifier que tu vois la sidebar + la page Stats
- Vérifier `/admin/roles` visible (super-admin)
- Login avec un user normal → `/admin` redirige vers `/`

- [ ] **Step 5 : Commit final (vide si rien à add)**

```bash
git tag -a admin-v1.0.0 -m "Admin feature v1.0 — page admin + rôles super_admin/admin + audit log"
git push origin main --tags
```

---

## Récapitulatif

**19 tasks, ~14-18 commits attendus.**

| # | Task | Surface |
|---|------|---------|
| 1 | Migration BDD : users.deleted_at + admin_audit_log | Backend |
| 2 | SuperAdminEmails + LoginSuccessSubscriber | Backend |
| 3 | JWT embed roles + security.yaml + rate limiter | Backend |
| 4 | Service AuditLogger + tests | Backend |
| 5 | RolesController promote/demote (super-admin only) | Backend |
| 6 | authStore frontend parse JWT + hasRole | Frontend |
| 7 | RequireRole + AdminLayout + Sidebar + lazy routes | Frontend |
| 8 | Composants partagés (DataTable, ConfirmDialog, RoleBadge, etc.) | Frontend |
| 9 | adminApi + StatsController + StatsDashboard | Both |
| 10 | UsersController + UsersList + UserDetail | Both |
| 11 | ContentController(s) + ContentHub + ChaptersList + ChapterEdit | Both |
| 12 | FormationsController + FormationsAdmin | Both |
| 13 | SubscriptionsController + SubscriptionsList (Stripe) | Both |
| 14 | BadgesController + BadgesAdmin (CRUD + award) | Both |
| 15 | ModerationController + ModerationQueue (stubs) | Both |
| 16 | AuditLogController + AuditLogPage | Both |
| 17 | RolesAdmin page (super-admin only) | Frontend |
| 18 | Commands cron : purge users + archive audit log | Backend |
| 19 | Backup BDD + déploiement prod | Ops |

**Branches recommandées :** travailler sur `feat/admin-roles` puis merger en `main` après validation manuelle complète.

**Rollback :** backup BDD `backups/pre-admin-prod-*.sql`, branche feat conservée, possible revert via `git revert <merge-commit>`.
