<?php

namespace App\Repository;

use App\Entity\AdminAuditLog;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<AdminAuditLog>
 */
class AdminAuditLogRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, AdminAuditLog::class);
    }

    /**
     * Retourne les entrées paginées avec filtres optionnels.
     *
     * @param array{actor_id?:string,action?:string,resource_type?:string,from?:string,to?:string} $filters
     */
    public function findPaginated(array $filters = [], int $page = 1, int $limit = 50): array
    {
        $qb = $this->createQueryBuilder('a')
            ->orderBy('a.createdAt', 'DESC')
            ->setFirstResult(($page - 1) * $limit)
            ->setMaxResults($limit);

        if (!empty($filters['actor_id'])) {
            $qb->andWhere('a.actor = :actorId')->setParameter('actorId', $filters['actor_id']);
        }
        if (!empty($filters['action'])) {
            $qb->andWhere('a.action = :action')->setParameter('action', $filters['action']);
        }
        if (!empty($filters['resource_type'])) {
            $qb->andWhere('a.resourceType = :rt')->setParameter('rt', $filters['resource_type']);
        }
        if (!empty($filters['from'])) {
            $qb->andWhere('a.createdAt >= :from')->setParameter('from', new \DateTimeImmutable($filters['from']));
        }
        if (!empty($filters['to'])) {
            $qb->andWhere('a.createdAt <= :to')->setParameter('to', new \DateTimeImmutable($filters['to']));
        }

        return $qb->getQuery()->getResult();
    }
}
