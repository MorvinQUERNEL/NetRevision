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

        $data = json_decode($request->getContent(), true) ?? [];
        $before = $this->serialize($f);

        if (isset($data['isActive'])) $f->setIsActive((bool) $data['isActive']);
        if (isset($data['name'])) $f->setName($data['name']);
        if (isset($data['nameEn']) && method_exists($f, 'setNameEn')) $f->setNameEn($data['nameEn']);
        if (isset($data['description'])) $f->setDescription($data['description']);
        if (isset($data['descriptionEn']) && method_exists($f, 'setDescriptionEn')) $f->setDescriptionEn($data['descriptionEn']);

        $this->em->flush();
        $this->audit->log('formation.update', $f, ['before' => $before, 'after' => $this->serialize($f)]);

        return new JsonResponse(['formation' => $this->serialize($f)]);
    }

    private function serialize(Formation $f): array
    {
        return [
            'id' => $f->getId(),
            'name' => $f->getName(),
            'nameEn' => method_exists($f, 'getNameEn') ? $f->getNameEn() : null,
            'description' => $f->getDescription(),
            'accentColor' => method_exists($f, 'getAccentColor') ? $f->getAccentColor() : null,
            'icon' => method_exists($f, 'getIcon') ? $f->getIcon() : null,
            'isActive' => method_exists($f, 'getIsActive') ? $f->getIsActive() : true,
        ];
    }
}
