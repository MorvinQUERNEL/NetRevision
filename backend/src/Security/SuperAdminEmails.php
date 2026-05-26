<?php

namespace App\Security;

/**
 * Liste hardcodée des emails qui obtiennent automatiquement ROLE_SUPER_ADMIN
 * à la connexion.
 *
 * Pour ajouter / retirer un super-admin : modifier la constante EMAILS,
 * commit, et déployer. Aucun endpoint API ne permet de modifier cette liste.
 */
final class SuperAdminEmails
{
    public const EMAILS = [
        'contact@morvin-quernel.com',
        'quernel.corp@gmail.com',
    ];

    public static function isSuperAdmin(string $email): bool
    {
        $normalized = strtolower(trim($email));
        foreach (self::EMAILS as $allowed) {
            if (strtolower($allowed) === $normalized) {
                return true;
            }
        }
        return false;
    }
}
