<?php

namespace App\Service;

use App\Entity\AdminAuditLog;
use App\Entity\User;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\SecurityBundle\Security;
use Symfony\Component\HttpFoundation\RequestStack;

/**
 * Enregistre une action admin dans la table admin_audit_log (insert-only).
 *
 * Usage :
 *   $audit->log('user.suspend', $user, ['reason' => 'spam'])
 *   $audit->log('role.promote', $targetUser, ['newRoles' => [...]])
 *   $audit->log('content.chapter.delete', null, ['chapterId' => $id])
 */
class AuditLogger
{
    public function __construct(
        private readonly EntityManagerInterface $em,
        private readonly Security $security,
        private readonly RequestStack $requestStack,
    ) {
    }

    public function log(string $action, ?object $resource = null, array $payload = []): void
    {
        $log = new AdminAuditLog();
        $log->setAction($action);
        $log->setPayload($payload);

        $actor = $this->security->getUser();
        if ($actor instanceof User) {
            $log->setActor($actor);
        }

        if ($resource !== null) {
            $log->setResourceType($this->shortClassName($resource));
            if (method_exists($resource, 'getId')) {
                $log->setResourceId((string) $resource->getId());
            }
        }

        $request = $this->requestStack->getCurrentRequest();
        if ($request !== null) {
            $log->setIpAddress($request->getClientIp());
            $log->setUserAgent($request->headers->get('User-Agent'));
        }

        $this->em->persist($log);
        $this->em->flush();
    }

    private function shortClassName(object $obj): string
    {
        $class = get_class($obj);
        $pos = strrpos($class, '\\');
        return $pos === false ? $class : substr($class, $pos + 1);
    }
}
