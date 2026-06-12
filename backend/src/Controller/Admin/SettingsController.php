<?php

namespace App\Controller\Admin;

use App\Entity\AppSetting;
use App\Entity\User;
use App\Repository\AppSettingRepository;
use App\Service\AuditLogger;
use App\Service\FeatureFlagService;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Bundle\SecurityBundle\Security;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;

#[Route('/api/admin/settings')]
#[IsGranted('ROLE_ADMIN')]
class SettingsController extends AbstractController
{
    public function __construct(
        private readonly EntityManagerInterface $em,
        private readonly AppSettingRepository $repo,
        private readonly FeatureFlagService $featureFlags,
        private readonly AuditLogger $audit,
        private readonly Security $security,
    ) {}

    #[Route('', methods: ['GET'])]
    public function get(): JsonResponse
    {
        $setting = $this->repo->findByKey(FeatureFlagService::KEY_PAYWALL_ENABLED);

        return new JsonResponse([
            'paywallEnabled' => $setting ? $setting->getBoolValue() : false,
            'updatedAt' => $setting?->getUpdatedAt()?->format(\DateTimeInterface::ATOM),
            'updatedBy' => $setting?->getUpdatedBy() ? [
                'id' => (string) $setting->getUpdatedBy()->getId(),
                'email' => $setting->getUpdatedBy()->getEmail(),
                'firstName' => $setting->getUpdatedBy()->getFirstName(),
                'lastName' => $setting->getUpdatedBy()->getLastName(),
            ] : null,
        ]);
    }

    #[Route('', methods: ['PUT'])]
    public function update(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true) ?? [];

        if (!array_key_exists('paywallEnabled', $data) || !is_bool($data['paywallEnabled'])) {
            return new JsonResponse(['error' => 'paywallEnabled (bool) requis'], 400);
        }

        $key = FeatureFlagService::KEY_PAYWALL_ENABLED;
        $setting = $this->repo->findByKey($key);
        $oldValue = $setting ? $setting->getBoolValue() : false;

        if (!$setting) {
            $setting = new AppSetting($key);
            $this->em->persist($setting);
        }

        $setting->setBoolValue($data['paywallEnabled']);

        $actor = $this->security->getUser();
        if ($actor instanceof User) {
            $setting->setUpdatedBy($actor);
        }

        $this->em->flush();
        $this->featureFlags->invalidate();

        $this->audit->log('setting.update', $setting, [
            'key' => $key,
            'oldValue' => $oldValue,
            'newValue' => $data['paywallEnabled'],
        ]);

        return new JsonResponse([
            'ok' => true,
            'paywallEnabled' => $setting->getBoolValue(),
            'updatedAt' => $setting->getUpdatedAt()->format(\DateTimeInterface::ATOM),
        ]);
    }
}
