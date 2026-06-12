<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Feature flags : table app_settings + seed paywall_enabled=0 (site gratuit).
 */
final class Version20260608000000 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Feature flags : table app_settings + seed paywall_enabled';
    }

    public function up(Schema $schema): void
    {
        $this->addSql(<<<'SQL'
CREATE TABLE app_settings (
    id BIGINT AUTO_INCREMENT NOT NULL,
    updated_by_id BINARY(16) DEFAULT NULL COMMENT '(DC2Type:uuid)',
    setting_key VARCHAR(100) NOT NULL,
    setting_value LONGTEXT DEFAULT NULL,
    updated_at DATETIME NOT NULL COMMENT '(DC2Type:datetime_immutable)',
    PRIMARY KEY (id),
    UNIQUE INDEX UNIQ_app_settings_key (setting_key),
    INDEX IDX_app_settings_updated_by (updated_by_id),
    CONSTRAINT fk_app_settings_updated_by FOREIGN KEY (updated_by_id) REFERENCES `user` (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
SQL);

        // Seed : site en mode gratuit par défaut
        $this->addSql("INSERT INTO app_settings (setting_key, setting_value, updated_at) VALUES ('paywall_enabled', '0', NOW())");
    }

    public function down(Schema $schema): void
    {
        $this->addSql('DROP TABLE app_settings');
    }
}
