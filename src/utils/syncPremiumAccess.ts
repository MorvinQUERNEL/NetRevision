import { useSubscriptionStore } from '../stores/subscriptionStore'

/**
 * Quand le paywall est désactivé globalement (mode gratuit),
 * on force hasPremiumAccess à true sur le subscriptionStore pour que
 * toutes les pages existantes (CTF, AddressingPlan, ProtocolComparator, etc.)
 * qui lisent hasPremiumAccess directement passent les checks d'accès.
 *
 * Quand le paywall est réactivé, on rafraîchit le statut réel depuis le backend
 * pour restaurer la vraie valeur (premium si abonné, free sinon).
 */
export function syncPremiumWithPaywall(paywallEnabled: boolean): void {
  if (!paywallEnabled) {
    useSubscriptionStore.setState({ hasPremiumAccess: true })
    return
  }
  // Paywall activé : on demande au backend la vraie valeur
  void useSubscriptionStore.getState().fetchSubscriptionStatus()
}
