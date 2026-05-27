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
        $formation = $request->query->get('formation');
        $qb = $this->em->getRepository(Chapter::class)->createQueryBuilder('c')->orderBy('c.orderIndex', 'ASC');
        if ($formation) {
            $qb->andWhere('c.formation = :f')->setParameter('f', $formation);
        }
        $rows = $qb->getQuery()->getResult();
        return new JsonResponse(['chapters' => array_map([$this, 'serialize'], $rows)]);
    }

    #[Route('/{id}', methods: ['GET'])]
    public function get(int $id): JsonResponse
    {
        $c = $this->em->getRepository(Chapter::class)->find($id);
        if (!$c) return new JsonResponse(['error' => 'Chapitre introuvable'], 404);
        return new JsonResponse(['chapter' => $this->serialize($c)]);
    }

    #[Route('', methods: ['POST'])]
    public function create(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true) ?? [];
        $c = new Chapter();
        $this->apply($c, $data);
        $this->em->persist($c);
        $this->em->flush();
        $this->audit->log('content.chapter.create', $c, $data);
        return new JsonResponse(['chapter' => $this->serialize($c)], 201);
    }

    #[Route('/{id}', methods: ['PATCH'])]
    public function update(int $id, Request $request): JsonResponse
    {
        $c = $this->em->getRepository(Chapter::class)->find($id);
        if (!$c) return new JsonResponse(['error' => 'Chapitre introuvable'], 404);

        $before = $this->serialize($c);
        $this->apply($c, json_decode($request->getContent(), true) ?? []);
        $this->em->flush();
        $this->audit->log('content.chapter.update', $c, ['before' => $before, 'after' => $this->serialize($c)]);

        return new JsonResponse(['chapter' => $this->serialize($c)]);
    }

    #[Route('/{id}', methods: ['DELETE'])]
    public function delete(int $id): JsonResponse
    {
        $c = $this->em->getRepository(Chapter::class)->find($id);
        if (!$c) return new JsonResponse(['error' => 'Chapitre introuvable'], 404);
        $this->em->remove($c);
        $this->em->flush();
        $this->audit->log('content.chapter.delete', null, ['chapterId' => $id]);
        return new JsonResponse(['ok' => true]);
    }

    private function apply(Chapter $c, array $data): void
    {
        if (isset($data['slug'])) $c->setSlug($data['slug']);
        if (isset($data['title'])) $c->setTitle($data['title']);
        if (isset($data['subtitle'])) $c->setSubtitle($data['subtitle']);
        if (isset($data['description'])) $c->setDescription($data['description']);
        if (isset($data['icon'])) $c->setIcon($data['icon']);
        if (isset($data['color'])) $c->setColor($data['color']);
        if (isset($data['duration'])) $c->setDuration($data['duration']);
        if (isset($data['level'])) $c->setLevel($data['level']);
        if (isset($data['videoId'])) $c->setVideoId($data['videoId']);
        if (isset($data['videoIdEn'])) $c->setVideoIdEn($data['videoIdEn']);
        if (isset($data['orderIndex'])) $c->setOrderIndex((int) $data['orderIndex']);
        if (isset($data['program'])) $c->setProgram($data['program']);
        if (isset($data['formation']) && method_exists($c, 'setFormation')) $c->setFormation($data['formation']);
    }

    private function serialize(Chapter $c): array
    {
        return [
            'id' => $c->getId(),
            'slug' => $c->getSlug(),
            'title' => $c->getTitle(),
            'subtitle' => $c->getSubtitle(),
            'description' => $c->getDescription(),
            'icon' => $c->getIcon(),
            'color' => $c->getColor(),
            'duration' => $c->getDuration(),
            'level' => $c->getLevel(),
            'videoId' => $c->getVideoId(),
            'videoIdEn' => $c->getVideoIdEn(),
            'orderIndex' => $c->getOrderIndex(),
            'program' => $c->getProgram(),
            'formation' => method_exists($c, 'getFormation') ? $c->getFormation() : null,
        ];
    }
}
