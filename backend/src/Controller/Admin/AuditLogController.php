<?php

namespace App\Controller\Admin;

use App\Entity\AdminAuditLog;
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
        $filters = array_filter([
            'actor_id' => $request->query->get('actor_id'),
            'action' => $request->query->get('action'),
            'resource_type' => $request->query->get('resource_type'),
            'from' => $request->query->get('from'),
            'to' => $request->query->get('to'),
        ]);
        $page = max(1, (int) $request->query->get('page', 1));
        $limit = min(100, max(10, (int) $request->query->get('limit', 50)));

        $rows = $this->repo->findPaginated($filters, $page, $limit);

        return new JsonResponse([
            'entries' => array_map([$this, 'serialize'], $rows),
            'page' => $page,
            'limit' => $limit,
        ]);
    }

    private function serialize(AdminAuditLog $a): array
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
