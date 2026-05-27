<?php

namespace App\Command;

use Doctrine\DBAL\Connection;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Input\InputOption;
use Symfony\Component\Console\Output\OutputInterface;

#[AsCommand(
    name: 'app:audit-log:archive',
    description: 'Archive les entrées audit log de plus de 90 jours vers admin_audit_log_archive'
)]
class ArchiveAuditLogCommand extends Command
{
    public function __construct(private readonly Connection $conn)
    {
        parent::__construct();
    }

    protected function configure(): void
    {
        $this->addOption('days', null, InputOption::VALUE_REQUIRED, 'Jours de rétention en table active', '90');
    }

    protected function execute(InputInterface $input, OutputInterface $output): int
    {
        $days = max(7, (int) $input->getOption('days'));
        $threshold = (new \DateTimeImmutable("-{$days} days"))->format('Y-m-d H:i:s');

        // Créer la table archive si elle n'existe pas
        $this->conn->executeStatement(
            'CREATE TABLE IF NOT EXISTS admin_audit_log_archive LIKE admin_audit_log'
        );

        // Déplacer les anciennes entrées
        $moved = (int) $this->conn->executeStatement(
            'INSERT IGNORE INTO admin_audit_log_archive
             SELECT * FROM admin_audit_log
             WHERE created_at < :threshold',
            ['threshold' => $threshold]
        );

        $deleted = (int) $this->conn->executeStatement(
            'DELETE FROM admin_audit_log WHERE created_at < :threshold',
            ['threshold' => $threshold]
        );

        $output->writeln(sprintf(
            '<info>%d entries archivées, %d supprimées de la table active.</info>',
            $moved,
            $deleted
        ));

        return Command::SUCCESS;
    }
}
