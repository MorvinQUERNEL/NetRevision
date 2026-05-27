<?php

namespace App\Controller\Admin;

use App\Entity\Subscription;
use App\Service\AuditLogger;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/api/admin/subscriptions')]
class SubscriptionsController extends AbstractController
{
    public function __construct(
        private readonly EntityManagerInterface $em,
        private readonly AuditLogger $audit,
    ) {}

    #[Route('', methods: ['GET'])]
    public function list(Request $request): JsonResponse
    {
        $status = $request->query->get('status');
        $plan = $request->query->get('plan');

        $qb = $this->em->getRepository(Subscription::class)->createQueryBuilder('s')
            ->orderBy('s.createdAt', 'DESC');
        if ($status) $qb->andWhere('s.status = :st')->setParameter('st', $status);
        if ($plan) $qb->andWhere('s.plan = :pl')->setParameter('pl', $plan);

        $rows = $qb->getQuery()->getResult();
        return new JsonResponse(['subscriptions' => array_map([$this, 'serialize'], $rows)]);
    }

    #[Route('/{id}', methods: ['GET'])]
    public function get(string $id): JsonResponse
    {
        $sub = $this->em->getRepository(Subscription::class)->find($id);
        if (!$sub) return new JsonResponse(['error' => 'Abonnement introuvable'], 404);
        return new JsonResponse(['subscription' => $this->serialize($sub)]);
    }

    #[Route('/{id}/refund-last', methods: ['POST'])]
    public function refundLast(string $id): JsonResponse
    {
        $sub = $this->em->getRepository(Subscription::class)->find($id);
        if (!$sub) return new JsonResponse(['error' => 'Abonnement introuvable'], 404);

        $stripeId = $sub->getStripeSubscriptionId();
        if (!$stripeId) {
            return new JsonResponse(['error' => 'Pas de Stripe ID associé'], 400);
        }

        try {
            $stripeSub = \Stripe\Subscription::retrieve($stripeId);
            $invoiceId = $stripeSub->latest_invoice ?? null;
            if (!$invoiceId) {
                return new JsonResponse(['error' => 'Aucune facture à rembourser'], 400);
            }
            $invoice = \Stripe\Invoice::retrieve($invoiceId);
            if ($invoice->payment_intent) {
                \Stripe\Refund::create(['payment_intent' => $invoice->payment_intent]);
            }
            $this->audit->log('subscription.refund', $sub, ['invoiceId' => $invoiceId]);
            return new JsonResponse(['ok' => true]);
        } catch (\Throwable $e) {
            return new JsonResponse(['error' => $e->getMessage()], 500);
        }
    }

    #[Route('/{id}/cancel-at-end', methods: ['POST'])]
    public function cancelAtEnd(string $id): JsonResponse
    {
        $sub = $this->em->getRepository(Subscription::class)->find($id);
        if (!$sub) return new JsonResponse(['error' => 'Abonnement introuvable'], 404);

        $stripeId = $sub->getStripeSubscriptionId();
        if (!$stripeId) {
            return new JsonResponse(['error' => 'Pas de Stripe ID associé'], 400);
        }

        try {
            \Stripe\Subscription::update($stripeId, ['cancel_at_period_end' => true]);
            if (method_exists($sub, 'setCancelAtPeriodEnd')) {
                $sub->setCancelAtPeriodEnd(true);
                $this->em->flush();
            }
            $this->audit->log('subscription.cancel_at_end', $sub);
            return new JsonResponse(['ok' => true]);
        } catch (\Throwable $e) {
            return new JsonResponse(['error' => $e->getMessage()], 500);
        }
    }

    private function serialize(Subscription $s): array
    {
        $user = $s->getUser();
        return [
            'id' => (string) $s->getId(),
            'userId' => $user ? (string) $user->getId() : null,
            'userEmail' => $user?->getEmail(),
            'userName' => $user ? trim($user->getFirstName() . ' ' . $user->getLastName()) : null,
            'plan' => $s->getPlan(),
            'status' => $s->getStatus(),
            'stripeId' => $s->getStripeSubscriptionId(),
            'stripeCustomerId' => $s->getStripeCustomerId(),
            'amount' => $s->getAmount(),
            'currency' => method_exists($s, 'getCurrency') ? $s->getCurrency() : null,
            'billingInterval' => method_exists($s, 'getBillingInterval') ? $s->getBillingInterval() : null,
            'currentPeriodEnd' => $s->getCurrentPeriodEnd()?->format(\DateTimeInterface::ATOM),
            'cancelAtPeriodEnd' => method_exists($s, 'getCancelAtPeriodEnd') ? $s->getCancelAtPeriodEnd() : false,
            'createdAt' => method_exists($s, 'getCreatedAt') ? $s->getCreatedAt()?->format(\DateTimeInterface::ATOM) : null,
        ];
    }
}
