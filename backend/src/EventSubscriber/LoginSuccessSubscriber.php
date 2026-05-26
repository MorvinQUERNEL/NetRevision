<?php

namespace App\EventSubscriber;

use App\Entity\User;
use App\Security\SuperAdminEmails;
use Doctrine\ORM\EntityManagerInterface;
use Lexik\Bundle\JWTAuthenticationBundle\Event\AuthenticationSuccessEvent;
use Symfony\Component\EventDispatcher\EventSubscriberInterface;

/**
 * À chaque login JWT réussi, vérifie si l'utilisateur est super-admin et
 * lui injecte ROLE_SUPER_ADMIN (persiste en BDD si nouveau).
 */
class LoginSuccessSubscriber implements EventSubscriberInterface
{
    public function __construct(private readonly EntityManagerInterface $em)
    {
    }

    public static function getSubscribedEvents(): array
    {
        return [
            'lexik_jwt_authentication.on_authentication_success' => 'onAuthenticationSuccess',
        ];
    }

    public function onAuthenticationSuccess(AuthenticationSuccessEvent $event): void
    {
        $user = $event->getUser();
        if (!$user instanceof User) {
            return;
        }

        if (!SuperAdminEmails::isSuperAdmin($user->getEmail())) {
            return;
        }

        $roles = $user->getRoles();
        if (in_array('ROLE_SUPER_ADMIN', $roles, true)) {
            return;
        }

        // Ajouter ROLE_SUPER_ADMIN, retirer ROLE_USER doublon (ajouté automatiquement par getRoles)
        $currentRoles = array_filter($roles, fn($r) => $r !== 'ROLE_USER');
        $user->setRoles(array_values(array_unique(array_merge($currentRoles, ['ROLE_SUPER_ADMIN']))));
        $this->em->flush();

        // Mettre à jour le payload de la réponse pour refléter immédiatement le nouveau rôle
        $data = $event->getData();
        if (isset($data['user']) && is_array($data['user'])) {
            $data['user']['roles'] = $user->getRoles();
            $event->setData($data);
        }
    }
}
