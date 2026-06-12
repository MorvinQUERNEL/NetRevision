<?php

namespace App\Entity;

use App\Repository\AppSettingRepository;
use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity(repositoryClass: AppSettingRepository::class)]
#[ORM\Table(name: 'app_settings')]
class AppSetting
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column(type: Types::BIGINT)]
    private ?string $id = null;

    #[ORM\Column(name: 'setting_key', length: 100, unique: true)]
    private string $key;

    #[ORM\Column(name: 'setting_value', type: Types::TEXT, nullable: true)]
    private ?string $value = null;

    #[ORM\Column(type: 'datetime_immutable')]
    private \DateTimeImmutable $updatedAt;

    #[ORM\ManyToOne(targetEntity: User::class)]
    #[ORM\JoinColumn(name: 'updated_by_id', referencedColumnName: 'id', nullable: true, onDelete: 'SET NULL')]
    private ?User $updatedBy = null;

    public function __construct(string $key, ?string $value = null)
    {
        $this->key = $key;
        $this->value = $value;
        $this->updatedAt = new \DateTimeImmutable();
    }

    public function getId(): ?string { return $this->id; }

    public function getKey(): string { return $this->key; }

    public function getValue(): ?string { return $this->value; }

    public function setValue(?string $value): static
    {
        $this->value = $value;
        $this->updatedAt = new \DateTimeImmutable();
        return $this;
    }

    public function getBoolValue(bool $default = false): bool
    {
        if ($this->value === null) return $default;
        return $this->value === '1' || strtolower($this->value) === 'true';
    }

    public function setBoolValue(bool $v): static
    {
        return $this->setValue($v ? '1' : '0');
    }

    public function getUpdatedAt(): \DateTimeImmutable { return $this->updatedAt; }

    public function getUpdatedBy(): ?User { return $this->updatedBy; }

    public function setUpdatedBy(?User $user): static
    {
        $this->updatedBy = $user;
        return $this;
    }
}
