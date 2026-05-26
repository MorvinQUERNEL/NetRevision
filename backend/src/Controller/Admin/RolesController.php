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
        // Récupère tous les users qui ont ROLE_ADMIN ou ROLE_SUPER_ADMIN
        $users = $this->em->createQuery(
            "SELECT u FROM App\\Entity\\User u
             WHERE (u.roles LIKE '%ROLE_ADMIN%' OR u.roles LIKE '%ROLE_SUPER_ADMIN%')
               AND u.deletedAt IS NULL
             ORDER BY u.createdAt DESC"
        )->getResult();

        return new JsonResponse([
            'admins' => array_map(fn(User $u) => [
                'id' => (string) $u->getId(),
                'email' => $u->getEmail(),
                'firstName' => $u->getFirstName(),
                'lastName' => $u->getLastName(),
                'roles' => $u->getRoles(),
                'createdAt' => $u->getCreatedAt()?->format(\DateTimeInterface::ATOM),
            ], $users),
        ]);
    }

    #[Route('/promote', methods: ['POST'])]
    public function promote(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true) ?? [];
        $userId = $data['userId'] ?? null;
        if (!$userId) {
            return new JsonResponse(['error' => 'userId requis'], 400);
        }

        $target = $this->em->getRepository(User::class)->find($userId);
        if (!$target) {
            return new JsonResponse(['error' => 'Utilisateur introuvable'], 404);
        }

        if (SuperAdminEmails::isSuperAdmin($target->getEmail())) {
            return new JsonResponse(['error' => 'Cet utilisateur est déjà super-admin'], 400);
        }

        $roles = array_filter($target->getRoles(), fn($r) => $r !== 'ROLE_USER');
        if (in_array('ROLE_ADMIN', $roles, true)) {
            return new JsonResponse(['error' => 'Déjà admin'], 400);
        }

        $newRoles = array_values(array_unique(array_merge($roles, ['ROLE_ADMIN'])));
        $target->setRoles($newRoles);
        $this->em->flush();

        $this->audit->log('role.promote', $target, [
            'newRoles' => $target->getRoles(),
        ]);

        return new JsonResponse([
            'ok' => true,
            'userId' => $userId,
            'roles' => $target->getRoles(),
        ]);
    }

    #[Route('/demote', methods: ['POST'])]
    public function demote(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true) ?? [];
        $userId = $data['userId'] ?? null;
        $reason = $data['reason'] ?? null;
        if (!$userId) {
            return new JsonResponse(['error' => 'userId requis'], 400);
        }

        $target = $this->em->getRepository(User::class)->find($userId);
        if (!$target) {
            return new JsonResponse(['error' => 'Utilisateur introuvable'], 404);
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

        $newRoles = array_values(array_filter(
            $target->getRoles(),
            fn($r) => $r !== 'ROLE_ADMIN' && $r !== 'ROLE_USER'
        ));
        $target->setRoles($newRoles);
        $this->em->flush();

        $this->audit->log('role.demote', $target, [
            'reason' => $reason,
            'newRoles' => $target->getRoles(),
        ]);

        return new JsonResponse([
            'ok' => true,
            'userId' => $userId,
            'roles' => $target->getRoles(),
        ]);
    }
}
