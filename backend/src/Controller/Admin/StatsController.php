<?php

namespace App\Controller\Admin;

use App\Entity\Subscription;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;

/**
 * T9 — Statistiques globales de la plateforme.
 * Accès : ROLE_ADMIN (gate security.yaml /api/admin).
 */
#[Route('/api/admin/stats')]
class StatsController extends AbstractController
{
    public function __construct(
        private readonly EntityManagerInterface $em,
    ) {
    }

    /**
     * GET /api/admin/stats/overview
     * Retourne les métriques clés : utilisateurs, sessions, MRR, quiz.
     */
    #[Route('/overview', methods: ['GET'])]
    public function overview(): JsonResponse
    {
        $conn = $this->em->getConnection();

        // Nombre total d'utilisateurs non-supprimés
        $totalUsers = (int) $conn->fetchOne(
            'SELECT COUNT(*) FROM `user` WHERE deleted_at IS NULL'
        );

        // Utilisateurs actifs (connexion dans les 7 derniers jours)
        $activeUsers7d = (int) $conn->fetchOne(
            'SELECT COUNT(*) FROM `user` WHERE last_login_at >= :from AND deleted_at IS NULL',
            ['from' => (new \DateTimeImmutable('-7 days'))->format('Y-m-d H:i:s')]
        );

        // Utilisateurs actifs (connexion dans les 30 derniers jours)
        $activeUsers30d = (int) $conn->fetchOne(
            'SELECT COUNT(*) FROM `user` WHERE last_login_at >= :from AND deleted_at IS NULL',
            ['from' => (new \DateTimeImmutable('-30 days'))->format('Y-m-d H:i:s')]
        );

        // MRR : somme des abonnements premium actifs (montant mensuel en centimes → euros)
        // Les abonnements annuels sont divisés par 12 pour obtenir la valeur mensuelle
        $subscriptions = $this->em->getRepository(Subscription::class)->findBy([
            'status' => Subscription::STATUS_ACTIVE,
            'plan' => Subscription::PLAN_PREMIUM,
        ]);

        $mrr = 0.0;
        foreach ($subscriptions as $sub) {
            $amount = (float) ($sub->getAmount() ?? 0);
            if ($sub->getBillingInterval() === Subscription::INTERVAL_YEAR) {
                $mrr += $amount / 12;
            } else {
                $mrr += $amount;
            }
        }

        // TODO : implémenter sessionsPerDay quand la table de sessions sera en place
        $sessionsPerDay = 0;

        // TODO : implémenter quizCompletionRate quand les stats de quiz seront agrégées
        $quizCompletionRate = 0.0;

        return new JsonResponse([
            'totalUsers' => $totalUsers,
            'activeUsers7d' => $activeUsers7d,
            'activeUsers30d' => $activeUsers30d,
            'sessionsPerDay' => $sessionsPerDay,
            'mrr' => round($mrr, 2),
            'quizCompletionRate' => $quizCompletionRate,
        ]);
    }

    /**
     * GET /api/admin/stats/activity?days=30
     * Retourne les inscriptions groupées par jour sur N jours.
     */
    #[Route('/activity', methods: ['GET'])]
    public function activity(Request $request): JsonResponse
    {
        $days = max(1, min(365, (int) ($request->query->get('days', 30))));
        $from = (new \DateTimeImmutable("-{$days} days"))->format('Y-m-d H:i:s');

        $conn = $this->em->getConnection();

        $rows = $conn->fetchAllAssociative(
            'SELECT DATE(created_at) AS day, COUNT(*) AS signups
             FROM `user`
             WHERE created_at >= :from AND deleted_at IS NULL
             GROUP BY DATE(created_at)
             ORDER BY day ASC',
            ['from' => $from]
        );

        // TODO : sessions = 0 — à implémenter quand la table de sessions sera disponible
        $points = array_map(fn(array $row) => [
            'date' => $row['day'],
            'signups' => (int) $row['signups'],
            'sessions' => 0,
        ], $rows);

        return new JsonResponse([
            'days' => $days,
            'points' => $points,
        ]);
    }
}
