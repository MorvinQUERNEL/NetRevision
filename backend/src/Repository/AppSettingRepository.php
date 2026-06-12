<?php

namespace App\Repository;

use App\Entity\AppSetting;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<AppSetting>
 */
class AppSettingRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, AppSetting::class);
    }

    public function findByKey(string $key): ?AppSetting
    {
        return $this->findOneBy(['key' => $key]);
    }

    public function getBool(string $key, bool $default = false): bool
    {
        $setting = $this->findByKey($key);
        return $setting ? $setting->getBoolValue($default) : $default;
    }

    public function getString(string $key, ?string $default = null): ?string
    {
        $setting = $this->findByKey($key);
        return $setting ? $setting->getValue() : $default;
    }
}
