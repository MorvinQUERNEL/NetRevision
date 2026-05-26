<?php

namespace App\Tests\Unit\Entity;

use App\Entity\Subscription;
use App\Entity\User;
use PHPUnit\Framework\TestCase;

class SubscriptionTest extends TestCase
{
    private Subscription $subscription;

    protected function setUp(): void
    {
        $this->subscription = new Subscription();
    }

    public function testDefaultValues(): void
    {
        $this->assertSame(Subscription::PLAN_FREE, $this->subscription->getPlan());
        $this->assertSame(Subscription::STATUS_ACTIVE, $this->subscription->getStatus());
        $this->assertNull($this->subscription->getStripeCustomerId());
        $this->assertNull($this->subscription->getStripeSubscriptionId());
        $this->assertNull($this->subscription->getAmount());
        $this->assertNull($this->subscription->getCurrency());
        $this->assertNull($this->subscription->getBillingInterval());
        $this->assertFalse($this->subscription->getCancelAtPeriodEnd());
        $this->assertNull($this->subscription->getCanceledAt());
    }

    public function testSetAndGetUser(): void
    {
        $user = new User();
        $this->subscription->setUser($user);
        $this->assertSame($user, $this->subscription->getUser());
    }

    public function testSetAndGetStripeCustomerId(): void
    {
        $this->subscription->setStripeCustomerId('cus_test123');
        $this->assertSame('cus_test123', $this->subscription->getStripeCustomerId());
    }

    public function testSetAndGetStripeSubscriptionId(): void
    {
        $this->subscription->setStripeSubscriptionId('sub_test456');
        $this->assertSame('sub_test456', $this->subscription->getStripeSubscriptionId());
    }

    public function testSetAndGetPlan(): void
    {
        $this->subscription->setPlan(Subscription::PLAN_PREMIUM);
        $this->assertSame('premium', $this->subscription->getPlan());
    }

    public function testSetAndGetStatus(): void
    {
        $this->subscription->setStatus(Subscription::STATUS_PAST_DUE);
        $this->assertSame('past_due', $this->subscription->getStatus());
    }

    public function testSetAndGetPeriodDates(): void
    {
        $start = new \DateTimeImmutable('2026-03-01');
        $end = new \DateTimeImmutable('2026-04-01');

        $this->subscription->setCurrentPeriodStart($start);
        $this->subscription->setCurrentPeriodEnd($end);

        $this->assertSame($start, $this->subscription->getCurrentPeriodStart());
        $this->assertSame($end, $this->subscription->getCurrentPeriodEnd());
    }

    public function testSetAndGetAmount(): void
    {
        $this->subscription->setAmount('19.99');
        $this->assertSame('19.99', $this->subscription->getAmount());
    }

    public function testSetAndGetCurrency(): void
    {
        $this->subscription->setCurrency('EUR');
        $this->assertSame('EUR', $this->subscription->getCurrency());
    }

    public function testSetAndGetBillingInterval(): void
    {
        $this->subscription->setBillingInterval(Subscription::INTERVAL_MONTH);
        $this->assertSame('month', $this->subscription->getBillingInterval());

        $this->subscription->setBillingInterval(Subscription::INTERVAL_YEAR);
        $this->assertSame('year', $this->subscription->getBillingInterval());
    }

    public function testIsPremiumWithActiveSubscription(): void
    {
        $this->subscription->setPlan(Subscription::PLAN_PREMIUM);
        $this->subscription->setStatus(Subscription::STATUS_ACTIVE);
        $this->assertTrue($this->subscription->isPremium());
    }

    public function testIsPremiumWithPastDueSubscription(): void
    {
        $this->subscription->setPlan(Subscription::PLAN_PREMIUM);
        $this->subscription->setStatus(Subscription::STATUS_PAST_DUE);
        $this->assertTrue($this->subscription->isPremium());
    }

    public function testIsPremiumReturnsFalseForFree(): void
    {
        $this->subscription->setPlan(Subscription::PLAN_FREE);
        $this->subscription->setStatus(Subscription::STATUS_ACTIVE);
        $this->assertFalse($this->subscription->isPremium());
    }

    public function testIsPremiumReturnsFalseForCanceled(): void
    {
        $this->subscription->setPlan(Subscription::PLAN_PREMIUM);
        $this->subscription->setStatus(Subscription::STATUS_CANCELED);
        $this->assertFalse($this->subscription->isPremium());
    }

    public function testIsPremiumReturnsFalseForUnpaid(): void
    {
        $this->subscription->setPlan(Subscription::PLAN_PREMIUM);
        $this->subscription->setStatus(Subscription::STATUS_UNPAID);
        $this->assertFalse($this->subscription->isPremium());
    }

    public function testIsActiveForActiveStatus(): void
    {
        $this->subscription->setStatus(Subscription::STATUS_ACTIVE);
        $this->assertTrue($this->subscription->isActive());
    }

    public function testIsActiveForPastDueStatus(): void
    {
        $this->subscription->setStatus(Subscription::STATUS_PAST_DUE);
        $this->assertTrue($this->subscription->isActive());
    }

    public function testIsActiveReturnsFalseForCanceled(): void
    {
        $this->subscription->setStatus(Subscription::STATUS_CANCELED);
        $this->assertFalse($this->subscription->isActive());
    }

    public function testIsActiveReturnsFalseForUnpaid(): void
    {
        $this->subscription->setStatus(Subscription::STATUS_UNPAID);
        $this->assertFalse($this->subscription->isActive());
    }

    public function testCancelAtPeriodEnd(): void
    {
        $this->assertFalse($this->subscription->getCancelAtPeriodEnd());
        $this->subscription->setCancelAtPeriodEnd(true);
        $this->assertTrue($this->subscription->getCancelAtPeriodEnd());
    }

    public function testCanceledAt(): void
    {
        $date = new \DateTimeImmutable();
        $this->subscription->setCanceledAt($date);
        $this->assertSame($date, $this->subscription->getCanceledAt());
    }

    public function testLifecycleCallbackPrePersist(): void
    {
        $this->assertNull($this->subscription->getCreatedAt());
        $this->assertNull($this->subscription->getUpdatedAt());

        $this->subscription->onPrePersist();

        $this->assertInstanceOf(\DateTimeImmutable::class, $this->subscription->getCreatedAt());
        $this->assertInstanceOf(\DateTimeImmutable::class, $this->subscription->getUpdatedAt());
    }

    public function testLifecycleCallbackPreUpdate(): void
    {
        $this->subscription->onPrePersist();
        $originalUpdatedAt = $this->subscription->getUpdatedAt();

        usleep(1000); // Ensure time difference
        $this->subscription->onPreUpdate();

        $this->assertGreaterThanOrEqual(
            $originalUpdatedAt,
            $this->subscription->getUpdatedAt()
        );
    }

    public function testToArrayFreePlan(): void
    {
        $this->subscription->onPrePersist();
        $array = $this->subscription->toArray();

        $this->assertArrayHasKey('plan', $array);
        $this->assertArrayHasKey('status', $array);
        $this->assertArrayHasKey('currentPeriodStart', $array);
        $this->assertArrayHasKey('currentPeriodEnd', $array);
        $this->assertArrayHasKey('amount', $array);
        $this->assertArrayHasKey('currency', $array);
        $this->assertArrayHasKey('interval', $array);
        $this->assertArrayHasKey('cancelAtPeriodEnd', $array);
        $this->assertArrayHasKey('canceledAt', $array);
        $this->assertArrayHasKey('createdAt', $array);

        $this->assertSame('free', $array['plan']);
        $this->assertSame('active', $array['status']);
        $this->assertNull($array['amount']);
        $this->assertFalse($array['cancelAtPeriodEnd']);
    }

    public function testToArrayPremiumPlan(): void
    {
        $this->subscription->setPlan(Subscription::PLAN_PREMIUM);
        $this->subscription->setStatus(Subscription::STATUS_ACTIVE);
        $this->subscription->setAmount('19.99');
        $this->subscription->setCurrency('EUR');
        $this->subscription->setBillingInterval('month');
        $this->subscription->setCurrentPeriodStart(new \DateTimeImmutable('2026-03-01'));
        $this->subscription->setCurrentPeriodEnd(new \DateTimeImmutable('2026-04-01'));
        $this->subscription->onPrePersist();

        $array = $this->subscription->toArray();

        $this->assertSame('premium', $array['plan']);
        $this->assertSame('active', $array['status']);
        $this->assertSame(19.99, $array['amount']);
        $this->assertSame('EUR', $array['currency']);
        $this->assertSame('month', $array['interval']);
        $this->assertNotNull($array['currentPeriodStart']);
        $this->assertNotNull($array['currentPeriodEnd']);
    }

    public function testConstants(): void
    {
        $this->assertSame('free', Subscription::PLAN_FREE);
        $this->assertSame('premium', Subscription::PLAN_PREMIUM);
        $this->assertSame('active', Subscription::STATUS_ACTIVE);
        $this->assertSame('canceled', Subscription::STATUS_CANCELED);
        $this->assertSame('past_due', Subscription::STATUS_PAST_DUE);
        $this->assertSame('unpaid', Subscription::STATUS_UNPAID);
        $this->assertSame('month', Subscription::INTERVAL_MONTH);
        $this->assertSame('year', Subscription::INTERVAL_YEAR);
    }

    public function testFluentInterface(): void
    {
        $result = $this->subscription
            ->setPlan(Subscription::PLAN_PREMIUM)
            ->setStatus(Subscription::STATUS_ACTIVE)
            ->setAmount('19.99')
            ->setCurrency('EUR')
            ->setBillingInterval('month')
            ->setStripeCustomerId('cus_123')
            ->setStripeSubscriptionId('sub_456')
            ->setCancelAtPeriodEnd(false);

        $this->assertSame($this->subscription, $result);
    }
}
