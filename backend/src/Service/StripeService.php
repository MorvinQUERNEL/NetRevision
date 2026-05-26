<?php

namespace App\Service;

use App\Entity\Subscription;
use App\Entity\User;
use App\Repository\SubscriptionRepository;
use App\Repository\UserRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\Uid\Uuid;
use Psr\Log\LoggerInterface;
use Stripe\Checkout\Session;
use Stripe\Customer;
use Stripe\BillingPortal\Session as PortalSession;
use Stripe\Stripe;
use Stripe\Subscription as StripeSubscription;
use Stripe\Webhook;

class StripeService
{
    public function __construct(
        private readonly string $stripeSecretKey,
        private readonly string $stripeWebhookSecret,
        private readonly string $stripePriceMonthly,
        private readonly string $stripePriceYearly,
        private readonly SubscriptionRepository $subscriptionRepository,
        private readonly UserRepository $userRepository,
        private readonly EntityManagerInterface $entityManager,
        private readonly LoggerInterface $logger,
    ) {
        Stripe::setApiKey($this->stripeSecretKey);
    }

    public function createCheckoutSession(User $user, string $interval, string $successUrl, string $cancelUrl): Session
    {
        $priceId = $interval === Subscription::INTERVAL_YEAR
            ? $this->stripePriceYearly
            : $this->stripePriceMonthly;

        $stripeCustomerId = $this->getOrCreateStripeCustomer($user);

        return Session::create([
            'customer' => $stripeCustomerId,
            'payment_method_types' => ['card'],
            'line_items' => [[
                'price' => $priceId,
                'quantity' => 1,
            ]],
            'mode' => 'subscription',
            'success_url' => $successUrl . '?session_id={CHECKOUT_SESSION_ID}',
            'cancel_url' => $cancelUrl,
            'metadata' => [
                'user_id' => $user->getId()->toRfc4122(),
            ],
            'allow_promotion_codes' => true,
        ]);
    }

    public function createPortalSession(User $user, string $returnUrl): PortalSession
    {
        $subscription = $this->subscriptionRepository->findLatestByUser($user);

        if (!$subscription || !$subscription->getStripeCustomerId()) {
            throw new \RuntimeException('No Stripe customer found for this user');
        }

        return PortalSession::create([
            'customer' => $subscription->getStripeCustomerId(),
            'return_url' => $returnUrl,
        ]);
    }

    public function cancelSubscription(Subscription $subscription, bool $atPeriodEnd = true): void
    {
        if (!$subscription->getStripeSubscriptionId()) {
            throw new \RuntimeException('No Stripe subscription ID');
        }

        $stripeSub = StripeSubscription::retrieve($subscription->getStripeSubscriptionId());

        if ($atPeriodEnd) {
            StripeSubscription::update($subscription->getStripeSubscriptionId(), [
                'cancel_at_period_end' => true,
            ]);
            $subscription->setCancelAtPeriodEnd(true);
        } else {
            $stripeSub->cancel();
            $subscription->setStatus(Subscription::STATUS_CANCELED);
            $subscription->setCanceledAt(new \DateTimeImmutable());
        }

        $this->subscriptionRepository->save($subscription, true);
    }

    public function constructWebhookEvent(string $payload, string $signature): \Stripe\Event
    {
        return Webhook::constructEvent($payload, $signature, $this->stripeWebhookSecret);
    }

    public function handleWebhookEvent(\Stripe\Event $event): void
    {
        switch ($event->type) {
            case 'customer.subscription.created':
            case 'customer.subscription.updated':
                $this->handleSubscriptionUpdated($event->data->object);
                break;
            case 'customer.subscription.deleted':
                $this->handleSubscriptionDeleted($event->data->object);
                break;
            case 'invoice.payment_succeeded':
                $this->handlePaymentSucceeded($event->data->object);
                break;
            case 'invoice.payment_failed':
                $this->handlePaymentFailed($event->data->object);
                break;
            default:
                $this->logger->debug('Unhandled Stripe event: ' . $event->type);
                break;
        }
    }

    private function getOrCreateStripeCustomer(User $user): string
    {
        $subscription = $this->subscriptionRepository->findLatestByUser($user);

        if ($subscription && $subscription->getStripeCustomerId()) {
            return $subscription->getStripeCustomerId();
        }

        $customer = Customer::create([
            'email' => $user->getEmail(),
            'name' => trim($user->getFirstName() . ' ' . $user->getLastName()),
            'metadata' => [
                'user_id' => $user->getId()->toRfc4122(),
            ],
        ]);

        return $customer->id;
    }

    private function handleSubscriptionUpdated(object $stripeSubscription): void
    {
        $subscription = $this->subscriptionRepository->findByStripeSubscriptionId($stripeSubscription->id);

        if (!$subscription) {
            $user = $this->resolveUserFromStripeCustomer($stripeSubscription->customer);

            if (!$user) {
                $this->logger->warning('Stripe webhook: cannot resolve user for subscription ' . $stripeSubscription->id);
                return;
            }

            $subscription = new Subscription();
            $subscription->setUser($user);
            $subscription->setStripeCustomerId($stripeSubscription->customer);
        }

        $subscription->setStripeSubscriptionId($stripeSubscription->id);
        $subscription->setPlan(Subscription::PLAN_PREMIUM);
        $subscription->setStatus($stripeSubscription->status);
        $subscription->setCurrentPeriodStart(
            new \DateTimeImmutable('@' . $stripeSubscription->current_period_start)
        );
        $subscription->setCurrentPeriodEnd(
            new \DateTimeImmutable('@' . $stripeSubscription->current_period_end)
        );
        $subscription->setCancelAtPeriodEnd($stripeSubscription->cancel_at_period_end ?? false);

        if (isset($stripeSubscription->items->data[0])) {
            $item = $stripeSubscription->items->data[0];
            $subscription->setAmount((string) ($item->price->unit_amount / 100));
            $subscription->setCurrency(strtoupper($item->price->currency));
            $subscription->setBillingInterval($item->price->recurring->interval ?? null);
        }

        $this->subscriptionRepository->save($subscription, true);
        $this->logger->info('Stripe subscription updated: ' . $stripeSubscription->id);
    }

    private function handleSubscriptionDeleted(object $stripeSubscription): void
    {
        $subscription = $this->subscriptionRepository->findByStripeSubscriptionId($stripeSubscription->id);

        if ($subscription) {
            $subscription->setStatus(Subscription::STATUS_CANCELED);
            $subscription->setCanceledAt(new \DateTimeImmutable());
            $subscription->setCancelAtPeriodEnd(false);
            $this->subscriptionRepository->save($subscription, true);
            $this->logger->info('Stripe subscription canceled: ' . $stripeSubscription->id);
        }
    }

    private function handlePaymentSucceeded(object $invoice): void
    {
        if (!$invoice->subscription) {
            return;
        }

        $subscription = $this->subscriptionRepository->findByStripeSubscriptionId($invoice->subscription);

        if ($subscription && $subscription->getStatus() !== Subscription::STATUS_ACTIVE) {
            $subscription->setStatus(Subscription::STATUS_ACTIVE);
            $this->subscriptionRepository->save($subscription, true);
            $this->logger->info('Payment succeeded, subscription reactivated: ' . $invoice->subscription);
        }
    }

    private function handlePaymentFailed(object $invoice): void
    {
        if (!$invoice->subscription) {
            return;
        }

        $subscription = $this->subscriptionRepository->findByStripeSubscriptionId($invoice->subscription);

        if ($subscription) {
            $subscription->setStatus(Subscription::STATUS_PAST_DUE);
            $this->subscriptionRepository->save($subscription, true);
            $this->logger->warning('Payment failed for subscription: ' . $invoice->subscription);
        }
    }

    private function resolveUserFromStripeCustomer(string $customerId): ?User
    {
        $existing = $this->subscriptionRepository->findByStripeCustomerId($customerId);
        if (!empty($existing)) {
            return $existing[0]->getUser();
        }

        try {
            $customer = Customer::retrieve($customerId);
            $userId = $customer->metadata->user_id ?? null;
            if ($userId) {
                return $this->userRepository->find(Uuid::fromString($userId));
            }
        } catch (\Exception $e) {
            $this->logger->error('Failed to retrieve Stripe customer: ' . $e->getMessage());
        }

        return null;
    }
}
