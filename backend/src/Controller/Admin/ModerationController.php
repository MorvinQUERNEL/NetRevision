<?php

namespace App\Controller\Admin;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

/**
 * STUB — modération forum + community quiz.
 * À activer quand les features forum/community-quiz seront matures.
 */
#[Route('/api/admin/moderation')]
class ModerationController extends AbstractController
{
    #[Route('/queue', methods: ['GET'])]
    public function queue(): JsonResponse
    {
        return new JsonResponse([
            'queue' => [],
            'message' => 'Aucune modération en attente — feature à activer plus tard',
        ]);
    }
}
