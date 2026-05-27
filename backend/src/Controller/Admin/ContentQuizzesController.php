<?php

namespace App\Controller\Admin;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

/**
 * STUB — gestion des quiz côté admin.
 * À implémenter dans une itération future (CRUD sur QuizQuestion).
 */
#[Route('/api/admin/content/quizzes')]
class ContentQuizzesController extends AbstractController
{
    #[Route('', methods: ['GET'])]
    public function list(): JsonResponse
    {
        return new JsonResponse(['quizzes' => [], 'message' => 'À implémenter']);
    }
}
