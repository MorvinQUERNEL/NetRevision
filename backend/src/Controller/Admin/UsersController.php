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
            $qb->andWhere('u.roles LIKE :role')->setParameter('role', '%' . $role . '%');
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
            return new JsonResponse(['error' => 'Utilisateur introuvable'], 404);
        }
        return new JsonResponse(['user' => $this->serialize($user, full: true)]);
    }

    #[Route('/{id}', methods: ['PATCH'])]
    public function update(string $id, Request $request): JsonResponse
    {
        $user = $this->em->getRepository(User::class)->find($id);
        if (!$user) return new JsonResponse(['error' => 'Utilisateur introuvable'], 404);

        $data = json_decode($request->getContent(), true) ?? [];
        $allowed = ['firstName', 'lastName', 'email', 'avatarUrl', 'pseudo'];
        $before = $this->serialize($user, full: true);

        foreach ($allowed as $field) {
            if (array_key_exists($field, $data)) {
                $setter = 'set' . ucfirst($field);
                if (method_exists($user, $setter)) {
                    $user->$setter($data[$field]);
                }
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
        if (!$user) return new JsonResponse(['error' => 'Utilisateur introuvable'], 404);

        if (SuperAdminEmails::isSuperAdmin($user->getEmail())) {
            return new JsonResponse(['error' => 'Impossible de suspendre un super-admin'], 400);
        }

        $data = json_decode($request->getContent(), true) ?? [];
        $user->setIsActive(false);
        $this->em->flush();
        $this->audit->log('user.suspend', $user, ['reason' => $data['reason'] ?? null]);

        return new JsonResponse(['ok' => true]);
    }

    #[Route('/{id}/unsuspend', methods: ['POST'])]
    public function unsuspend(string $id): JsonResponse
    {
        $user = $this->em->getRepository(User::class)->find($id);
        if (!$user) return new JsonResponse(['error' => 'Utilisateur introuvable'], 404);
        $user->setIsActive(true);
        $this->em->flush();
        $this->audit->log('user.unsuspend', $user);
        return new JsonResponse(['ok' => true]);
    }

    #[Route('/{id}', methods: ['DELETE'])]
    public function delete(string $id, Request $request): JsonResponse
    {
        $user = $this->em->getRepository(User::class)->find($id);
        if (!$user) return new JsonResponse(['error' => 'Utilisateur introuvable'], 404);

        if (SuperAdminEmails::isSuperAdmin($user->getEmail())) {
            return new JsonResponse(['error' => 'Impossible de supprimer un super-admin'], 400);
        }

        $force = $request->query->get('force') === 'true';
        if ($force && !$this->isGranted('ROLE_SUPER_ADMIN')) {
            return new JsonResponse(['error' => 'Hard delete réservé super-admin'], 403);
        }

        if ($force) {
            $email = $user->getEmail();
            $this->em->remove($user);
            $this->em->flush();
            $this->audit->log('user.hard_delete', null, ['userId' => $id, 'email' => $email]);
        } else {
            $user->setDeletedAt(new \DateTimeImmutable());
            $this->em->flush();
            $this->audit->log('user.soft_delete', $user);
        }

        return new JsonResponse(['ok' => true]);
    }

    #[Route('/{id}/grant-free-access', methods: ['POST'])]
    public function grantFreeAccess(string $id, Request $request): JsonResponse
    {
        $user = $this->em->getRepository(User::class)->find($id);
        if (!$user) return new JsonResponse(['error' => 'Utilisateur introuvable'], 404);

        $data = json_decode($request->getContent(), true) ?? [];
        $days = max(1, min(365, (int) ($data['days'] ?? 30)));

        // TODO : extension d'abonnement via Stripe — pour l'instant juste audit log
        $this->audit->log('user.grant_free_access', $user, ['days' => $days]);

        return new JsonResponse(['ok' => true, 'days' => $days]);
    }

    private function serialize(User $u, bool $full = false): array
    {
        $base = [
            'id' => (string) $u->getId(),
            'email' => $u->getEmail(),
            'firstName' => $u->getFirstName(),
            'lastName' => $u->getLastName(),
            'pseudo' => method_exists($u, 'getPseudo') ? $u->getPseudo() : null,
            'avatarUrl' => method_exists($u, 'getAvatarUrl') ? $u->getAvatarUrl() : null,
            'roles' => $u->getRoles(),
            'isActive' => method_exists($u, 'isActive') ? $u->isActive() : true,
            'createdAt' => $u->getCreatedAt()?->format(\DateTimeInterface::ATOM),
            'lastLoginAt' => method_exists($u, 'getLastLoginAt') ? $u->getLastLoginAt()?->format(\DateTimeInterface::ATOM) : null,
            'totalPoints' => method_exists($u, 'getTotalPoints') ? $u->getTotalPoints() : 0,
        ];
        return $base;
    }
}
