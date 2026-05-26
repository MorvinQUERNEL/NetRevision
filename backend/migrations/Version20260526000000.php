<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Admin feature : ajout du soft delete sur user + table admin_audit_log.
 */
final class Version20260526000000 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Admin feature : user.deleted_at + admin_audit_log table';
    }

    public function up(Schema $schema): void
    {
        // Soft delete column on user
        $this->addSql("ALTER TABLE `user` ADD deleted_at DATETIME DEFAULT NULL COMMENT '(DC2Type:datetime_immutable)'");

        // Audit log table
        $this->addSql(<<<'SQL'
CREATE TABLE admin_audit_log (
    id BINARY(16) NOT NULL COMMENT '(DC2Type:uuid)',
    actor_user_id BINARY(16) DEFAULT NULL COMMENT '(DC2Type:uuid)',
    action VARCHAR(64) NOT NULL,
    resource_type VARCHAR(32) DEFAULT NULL,
    resource_id VARCHAR(64) DEFAULT NULL,
    payload JSON NOT NULL,
    ip_address VARCHAR(45) DEFAULT NULL,
    user_agent TEXT DEFAULT NULL,
    created_at DATETIME NOT NULL COMMENT '(DC2Type:datetime_immutable)',
    PRIMARY KEY (id),
    INDEX idx_actor_created (actor_user_id, created_at),
    INDEX idx_action_created (action, created_at),
    INDEX idx_resource (resource_type, resource_id),
    CONSTRAINT fk_audit_actor FOREIGN KEY (actor_user_id) REFERENCES `user` (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
SQL);
    }

    public function down(Schema $schema): void
    {
        $this->addSql('DROP TABLE admin_audit_log');
        $this->addSql('ALTER TABLE `user` DROP deleted_at');
    }
}
