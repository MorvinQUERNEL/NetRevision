<?php

namespace App\Repository;

use App\Entity\Subscription;
use App\Entity\User;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\DBAL\ArrayParameterType;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<Subscription>
 */
class SubscriptionRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, Subscription::class);
    }

    public function save(Subscription $subscription, bool $flush = false): void
    {
        $this->getEntityManager()->persist($subscription);
        if ($flush) {
            $this->getEntityManager()->flush();
        }
    }

    public function remove(Subscription $subscription, bool $flush = false): void
    {
        $this->getEntityManager()->remove($subscription);
        if ($flush) {
            $this->getEntityManager()->flush();
        }
    }

    public function findActiveByUser(User $user): ?Subscription
    {
        return $this->createQueryBuilder('s')
            ->andWhere('s.user = :userId')
            ->andWhere('s.status IN (:statuses)')
            ->setParameter('userId', $user->getId(), 'uuid')
            ->setParameter('statuses', [Subscription::STATUS_ACTIVE, Subscription::STATUS_PAST_DUE], ArrayParameterType::STRING)
            ->orderBy('s.createdAt', 'DESC')
            ->setMaxResults(1)
            ->getQuery()
            ->getOneOrNullResult();
    }

    public function findActivePremiumByUser(User $user): ?Subscription
    {
        return $this->createQueryBuilder('s')
            ->andWhere('s.user = :userId')
            ->andWhere('s.plan = :plan')
            ->andWhere('s.status IN (:statuses)')
            ->setParameter('userId', $user->getId(), 'uuid')
            ->setParameter('plan', Subscription::PLAN_PREMIUM)
            ->setParameter('statuses', [Subscription::STATUS_ACTIVE, Subscription::STATUS_PAST_DUE], ArrayParameterType::STRING)
            ->orderBy('s.createdAt', 'DESC')
            ->setMaxResults(1)
            ->getQuery()
            ->getOneOrNullResult();
    }

    public function findLatestByUser(User $user): ?Subscription
    {
        return $this->createQueryBuilder('s')
            ->andWhere('s.user = :userId')
            ->setParameter('userId', $user->getId(), 'uuid')
            ->orderBy('s.createdAt', 'DESC')
            ->setMaxResults(1)
            ->getQuery()
            ->getOneOrNullResult();
    }

    public function findByStripeSubscriptionId(string $stripeSubscriptionId): ?Subscription
    {
        return $this->createQueryBuilder('s')
            ->andWhere('s.stripeSubscriptionId = :stripeSubscriptionId')
            ->setParameter('stripeSubscriptionId', $stripeSubscriptionId)
            ->getQuery()
            ->getOneOrNullResult();
    }

    public function findByStripeCustomerId(string $stripeCustomerId): array
    {
        return $this->createQueryBuilder('s')
            ->andWhere('s.stripeCustomerId = :stripeCustomerId')
            ->setParameter('stripeCustomerId', $stripeCustomerId)
            ->orderBy('s.createdAt', 'DESC')
            ->getQuery()
            ->getResult();
    }

    public function countActiveSubscriptions(): int
    {
        return $this->createQueryBuilder('s')
            ->select('COUNT(s.id)')
            ->andWhere('s.status IN (:statuses)')
            ->andWhere('s.plan = :plan')
            ->setParameter('statuses', [Subscription::STATUS_ACTIVE, Subscription::STATUS_PAST_DUE], ArrayParameterType::STRING)
            ->setParameter('plan', Subscription::PLAN_PREMIUM)
            ->getQuery()
            ->getSingleScalarResult();
    }
}
