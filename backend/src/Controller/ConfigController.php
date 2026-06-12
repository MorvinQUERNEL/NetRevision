<?php

namespace App\Controller;

use App\Service\FeatureFlagService;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ConfigController extends AbstractController
{
    public function __construct(
        private readonly FeatureFlagService $featureFlags,
    ) {}

    #[Route('/api/config', methods: ['GET'])]
    public function get(): JsonResponse
    {
        return $this->json([
            'paywallEnabled' => $this->featureFlags->isPaywallEnabled(),
        ]);
    }
}
