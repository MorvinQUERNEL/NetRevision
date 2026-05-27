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
        $data = json_decode($request->getContent(), true) ?? [];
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
        $this->apply($b, json_decode($request->getContent(), true) ?? []);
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

        $data = json_decode($request->getContent(), true) ?? [];
        $user = $this->em->getRepository(User::class)->find($data['userId'] ?? '');
        if (!$user) return new JsonResponse(['error' => 'Utilisateur introuvable'], 404);

        $ub = new UserBadge();
        $ub->setUser($user);
        $ub->setBadge($badge);
        if (method_exists($ub, 'setUnlockedAt')) {
            $ub->setUnlockedAt(new \DateTimeImmutable());
        }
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
        if (isset($data['slug']) && method_exists($b, 'setSlug')) $b->setSlug($data['slug']);
        if (isset($data['category']) && method_exists($b, 'setCategory')) $b->setCategory($data['category']);
    }

    private function serialize(Badge $b): array
    {
        return [
            'id' => $b->getId(),
            'slug' => method_exists($b, 'getSlug') ? $b->getSlug() : null,
            'name' => $b->getName(),
            'description' => $b->getDescription(),
            'icon' => $b->getIcon(),
            'category' => method_exists($b, 'getCategory') ? $b->getCategory() : null,
        ];
    }
}
