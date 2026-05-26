<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20260310000000 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Create subscription table for Stripe integration';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('CREATE TABLE subscription (
            id BINARY(16) NOT NULL COMMENT \'(DC2Type:uuid)\',
            user_id BINARY(16) NOT NULL COMMENT \'(DC2Type:uuid)\',
            stripe_customer_id VARCHAR(255) DEFAULT NULL,
            stripe_subscription_id VARCHAR(255) DEFAULT NULL,
            plan VARCHAR(50) NOT NULL DEFAULT \'free\',
            status VARCHAR(50) NOT NULL DEFAULT \'active\',
            current_period_start DATETIME DEFAULT NULL COMMENT \'(DC2Type:datetime_immutable)\',
            current_period_end DATETIME DEFAULT NULL COMMENT \'(DC2Type:datetime_immutable)\',
            amount NUMERIC(10, 2) DEFAULT NULL,
            currency VARCHAR(10) DEFAULT NULL,
            `interval` VARCHAR(20) DEFAULT NULL,
            cancel_at_period_end TINYINT(1) NOT NULL DEFAULT 0,
            canceled_at DATETIME DEFAULT NULL COMMENT \'(DC2Type:datetime_immutable)\',
            created_at DATETIME NOT NULL COMMENT \'(DC2Type:datetime_immutable)\',
            updated_at DATETIME NOT NULL COMMENT \'(DC2Type:datetime_immutable)\',
            PRIMARY KEY (id),
            INDEX idx_subscription_user (user_id),
            INDEX idx_subscription_stripe_customer (stripe_customer_id),
            INDEX idx_subscription_stripe_sub (stripe_subscription_id),
            INDEX idx_subscription_user_status (user_id, status),
            CONSTRAINT fk_subscription_user FOREIGN KEY (user_id) REFERENCES `user` (id) ON DELETE CASCADE
        ) DEFAULT CHARACTER SET utf8mb4 COLLATE `utf8mb4_unicode_ci` ENGINE = InnoDB');
    }

    public function down(Schema $schema): void
    {
        $this->addSql('DROP TABLE subscription');
    }
}
