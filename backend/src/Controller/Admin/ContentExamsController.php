<?php

namespace App\Controller\Admin;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

/**
 * STUB — gestion des examens côté admin (CRUD sur ExamQuestion).
 */
#[Route('/api/admin/content/exams')]
class ContentExamsController extends AbstractController
{
    #[Route('', methods: ['GET'])]
    public function list(): JsonResponse
    {
        return new JsonResponse(['exams' => [], 'message' => 'À implémenter']);
    }
}
