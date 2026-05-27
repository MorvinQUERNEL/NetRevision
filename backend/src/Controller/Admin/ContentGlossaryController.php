<?php

namespace App\Controller\Admin;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

/**
 * STUB — gestion du glossaire côté admin (CRUD sur GlossaryTerm).
 */
#[Route('/api/admin/content/glossary')]
class ContentGlossaryController extends AbstractController
{
    #[Route('', methods: ['GET'])]
    public function list(): JsonResponse
    {
        return new JsonResponse(['terms' => [], 'message' => 'À implémenter']);
    }
}
