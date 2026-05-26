<?php

namespace App\EventListener;

use App\Entity\User;
use Lexik\Bundle\JWTAuthenticationBundle\Event\JWTCreatedEvent;

/**
 * Injecte les rôles + user_id + email dans le payload JWT.
 * Permet au frontend de lire les rôles sans appel API supplémentaire.
 */
class JWTCreatedListener
{
    public function onJWTCreated(JWTCreatedEvent $event): void
    {
        $user = $event->getUser();
        if (!$user instanceof User) {
            return;
        }

        $payload = $event->getData();
        $payload['roles'] = $user->getRoles();
        $payload['user_id'] = (string) $user->getId();
        $payload['email'] = $user->getEmail();
        $event->setData($payload);
    }
}
