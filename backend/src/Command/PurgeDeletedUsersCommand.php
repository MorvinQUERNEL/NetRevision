<?php

namespace App\Command;

use App\Entity\User;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Input\InputOption;
use Symfony\Component\Console\Output\OutputInterface;

#[AsCommand(
    name: 'app:users:purge-deleted',
    description: 'Hard delete des utilisateurs soft-deleted depuis plus de 30 jours (RGPD)'
)]
class PurgeDeletedUsersCommand extends Command
{
    public function __construct(private readonly EntityManagerInterface $em)
    {
        parent::__construct();
    }

    protected function configure(): void
    {
        $this
            ->addOption('dry-run', null, InputOption::VALUE_NONE, 'Affiche ce qui serait supprimé sans rien supprimer')
            ->addOption('days', null, InputOption::VALUE_REQUIRED, 'Jours de rétention', '30');
    }

    protected function execute(InputInterface $input, OutputInterface $output): int
    {
        $dryRun = $input->getOption('dry-run');
        $days = max(1, (int) $input->getOption('days'));
        $threshold = new \DateTimeImmutable("-{$days} days");

        $users = $this->em->getRepository(User::class)->createQueryBuilder('u')
            ->where('u.deletedAt IS NOT NULL')
            ->andWhere('u.deletedAt < :threshold')->setParameter('threshold', $threshold)
            ->getQuery()->getResult();

        if (count($users) === 0) {
            $output->writeln('<info>Aucun utilisateur à purger.</info>');
            return Command::SUCCESS;
        }

        foreach ($users as $u) {
            $output->writeln(sprintf(
                '%s %s (%s) — soft-deleted le %s',
                $dryRun ? '[DRY-RUN]' : 'PURGE',
                $u->getEmail(),
                $u->getId(),
                $u->getDeletedAt()?->format('Y-m-d H:i')
            ));
            if (!$dryRun) {
                $this->em->remove($u);
            }
        }

        if (!$dryRun) {
            $this->em->flush();
            $output->writeln(sprintf('<info>%d utilisateurs hard-deleted.</info>', count($users)));
        } else {
            $output->writeln(sprintf('<comment>DRY-RUN : %d utilisateurs seraient purgés.</comment>', count($users)));
        }

        return Command::SUCCESS;
    }
}
