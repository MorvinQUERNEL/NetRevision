<?php

namespace App\Controller;

use App\Entity\Subscription;
use App\Entity\User;
use App\Repository\SubscriptionRepository;
use App\Service\StripeService;
use Psr\Log\LoggerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;

#[Route('/api/subscription')]
class SubscriptionController extends AbstractController
{
    public function __construct(
        private readonly StripeService $stripeService,
        private readonly SubscriptionRepository $subscriptionRepository,
        private readonly LoggerInterface $logger,
    ) {}

    #[Route('/status', name: 'subscription_status', methods: ['GET'])]
    #[IsGranted('ROLE_USER')]
    public function getStatus(): JsonResponse
    {
        /** @var User $user */
        $user = $this->getUser();

        $subscription = $this->subscriptionRepository->findActiveByUser($user);

        if (!$subscription) {
            return $this->json([
                'success' => true,
                'subscription' => [
                    'plan' => Subscription::PLAN_FREE,
                    'status' => Subscription::STATUS_ACTIVE,
                ],
                'hasPremiumAccess' => false,
            ]);
        }

        return $this->json([
            'success' => true,
            'subscription' => $subscription->toArray(),
            'hasPremiumAccess' => $subscription->isPremium(),
        ]);
    }

    #[Route('/create-checkout', name: 'create_checkout_session', methods: ['POST'])]
    #[IsGranted('ROLE_USER')]
    public function createCheckout(Request $request): JsonResponse
    {
        /** @var User $user */
        $user = $this->getUser();
        $data = json_decode($request->getContent(), true);

        $interval = $data['interval'] ?? null;
        if (!in_array($interval, [Subscription::INTERVAL_MONTH, Subscription::INTERVAL_YEAR], true)) {
            return $this->json([
                'success' => false,
                'error' => 'Invalid interval. Must be "month" or "year".',
            ], Response::HTTP_BAD_REQUEST);
        }

        $existingActive = $this->subscriptionRepository->findActivePremiumByUser($user);
        if ($existingActive) {
            return $this->json([
                'success' => false,
                'error' => 'You already have an active premium subscription.',
            ], Response::HTTP_CONFLICT);
        }

        try {
            $baseUrl = $request->getSchemeAndHttpHost();
            $formation = $data['formation'] ?? 'reseaux';
            if (!in_array($formation, ['reseaux', 'devops'], true)) {
                $formation = 'reseaux';
            }
            // Updated URLs to point to the new payment pages
            $successUrl = $baseUrl . '/payment/success?session_id={CHECKOUT_SESSION_ID}';
            $cancelUrl = $baseUrl . '/payment/cancel';

            $session = $this->stripeService->createCheckoutSession($user, $interval, $successUrl, $cancelUrl);

            return $this->json([
                'success' => true,
                'checkout_url' => $session->url,
                'session_id' => $session->id,
            ]);
        } catch (\Exception $e) {
            $this->logger->error('Stripe checkout creation failed: ' . $e->getMessage());
            return $this->json([
                'success' => false,
                'error' => 'Unable to create checkout session. Please try again.',
            ], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }

    #[Route('/cancel', name: 'cancel_subscription', methods: ['POST'])]
    #[IsGranted('ROLE_USER')]
    public function cancel(Request $request): JsonResponse
    {
        /** @var User $user */
        $user = $this->getUser();
        $subscription = $this->subscriptionRepository->findActivePremiumByUser($user);

        if (!$subscription || !$subscription->getStripeSubscriptionId()) {
            return $this->json([
                'success' => false,
                'error' => 'No active premium subscription found.',
            ], Response::HTTP_NOT_FOUND);
        }

        $data = json_decode($request->getContent(), true);
        $immediate = ($data['immediate'] ?? false) === true;

        try {
            $this->stripeService->cancelSubscription($subscription, !$immediate);

            $message = $immediate
                ? 'Subscription canceled immediately.'
                : 'Subscription will be canceled at the end of the billing period.';

            return $this->json([
                'success' => true,
                'message' => $message,
                'subscription' => $subscription->toArray(),
            ]);
        } catch (\Exception $e) {
            $this->logger->error('Stripe cancel failed: ' . $e->getMessage());
            return $this->json([
                'success' => false,
                'error' => 'Unable to cancel subscription. Please try again.',
            ], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }

    #[Route('/portal', name: 'create_portal_session', methods: ['POST'])]
    #[IsGranted('ROLE_USER')]
    public function portal(Request $request): JsonResponse
    {
        /** @var User $user */
        $user = $this->getUser();

        $data = json_decode($request->getContent(), true);
        $formation = $data['formation'] ?? 'reseaux';
        if (!in_array($formation, ['reseaux', 'devops'], true)) {
            $formation = 'reseaux';
        }
        $returnUrl = $request->getSchemeAndHttpHost() . '/' . $formation . '/dashboard';

        try {
            $session = $this->stripeService->createPortalSession($user, $returnUrl);

            return $this->json([
                'success' => true,
                'portal_url' => $session->url,
            ]);
        } catch (\RuntimeException $e) {
            return $this->json([
                'success' => false,
                'error' => $e->getMessage(),
            ], Response::HTTP_NOT_FOUND);
        } catch (\Exception $e) {
            $this->logger->error('Stripe portal creation failed: ' . $e->getMessage());
            return $this->json([
                'success' => false,
                'error' => 'Unable to open billing portal. Please try again.',
            ], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }

    #[Route('/webhook', name: 'stripe_webhook', methods: ['POST'])]
    public function webhook(Request $request): JsonResponse
    {
        $payload = $request->getContent();
        $signature = $request->headers->get('stripe-signature');

        if (!$signature) {
            return $this->json(['error' => 'Missing signature'], Response::HTTP_BAD_REQUEST);
        }

        try {
            $event = $this->stripeService->constructWebhookEvent($payload, $signature);
        } catch (\UnexpectedValueException $e) {
            $this->logger->warning('Stripe webhook: invalid payload');
            return $this->json(['error' => 'Invalid payload'], Response::HTTP_BAD_REQUEST);
        } catch (\Stripe\Exception\SignatureVerificationException $e) {
            $this->logger->warning('Stripe webhook: invalid signature');
            return $this->json(['error' => 'Invalid signature'], Response::HTTP_BAD_REQUEST);
        }

        try {
            $this->stripeService->handleWebhookEvent($event);
        } catch (\Exception $e) {
            $this->logger->error('Stripe webhook processing error: ' . $e->getMessage());
            return $this->json(['error' => 'Webhook processing failed'], Response::HTTP_INTERNAL_SERVER_ERROR);
        }

        return $this->json(['received' => true]);
    }
}
