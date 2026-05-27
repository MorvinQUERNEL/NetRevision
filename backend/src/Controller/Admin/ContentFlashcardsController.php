<?php

namespace App\Controller\Admin;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

/**
 * STUB — gestion des flashcards côté admin (CRUD sur Flashcard).
 */
#[Route('/api/admin/content/flashcards')]
class ContentFlashcardsController extends AbstractController
{
    #[Route('', methods: ['GET'])]
    public function list(): JsonResponse
    {
        return new JsonResponse(['flashcards' => [], 'message' => 'À implémenter']);
    }
}
