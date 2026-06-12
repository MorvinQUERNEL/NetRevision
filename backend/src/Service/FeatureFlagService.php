<?php

namespace App\Service;

use App\Repository\AppSettingRepository;

class FeatureFlagService
{
    public const KEY_PAYWALL_ENABLED = 'paywall_enabled';

    private array $cache = [];

    public function __construct(
        private readonly AppSettingRepository $repository,
    ) {
    }

    public function isPaywallEnabled(): bool
    {
        return $this->getBool(self::KEY_PAYWALL_ENABLED, false);
    }

    public function getBool(string $key, bool $default = false): bool
    {
        if (!array_key_exists($key, $this->cache)) {
            $this->cache[$key] = $this->repository->getBool($key, $default);
        }
        return $this->cache[$key];
    }

    public function invalidate(): void
    {
        $this->cache = [];
    }
}
