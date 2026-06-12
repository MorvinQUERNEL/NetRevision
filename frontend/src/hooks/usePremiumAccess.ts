import { useState, useCallback } from 'react';
import { useSubscriptionStore } from '../stores/subscriptionStore';
import { useFeatureFlagsStore } from '../stores/featureFlagsStore';

interface UsePremiumAccessReturn {
  checkAccess: (feature: string, chapterIndex?: number) => boolean;
  showPaywall: (feature: string, title?: string, description?: string) => void;
  closePaywall: () => void;
  isPaywallOpen: boolean;
  paywallFeature: string;
  paywallTitle: string;
  paywallDescription: string;
}

export const usePremiumAccess = (): UsePremiumAccessReturn => {
  const { checkPremiumAccess, hasPremiumAccess } = useSubscriptionStore();
  const paywallEnabled = useFeatureFlagsStore((s) => s.paywallEnabled);

  const [isPaywallOpen, setIsPaywallOpen] = useState(false);
  const [paywallFeature, setPaywallFeature] = useState('');
  const [paywallTitle, setPaywallTitle] = useState('');
  const [paywallDescription, setPaywallDescription] = useState('');

  const checkAccess = useCallback((feature: string, chapterIndex?: number): boolean => {
    // Mode gratuit global : tout accessible
    if (!paywallEnabled) return true;

    // If user has premium access, they can access everything
    if (hasPremiumAccess) {
      return true;
    }

    // Chapter access logic
    if (feature === 'chapter-access' && chapterIndex !== undefined) {
      // Free users can access first 3 chapters of each formation
      return chapterIndex < 3;
    }

    // Quiz access logic
    if (feature === 'quiz-access') {
      // For free users, we would need to check daily quiz count
      // For now, we'll allow some quiz access but this should be enhanced
      return true; // You might want to implement daily limits here
    }

    // CLI Simulator access logic
    if (feature === 'cli-simulator') {
      // Free users get 30 minutes per day
      // This would need to track daily usage
      return true; // Implement time tracking logic
    }

    // Premium-only features
    const premiumOnlyFeatures = [
      'unlimited-chapters',
      'unlimited-quizzes', 
      'unlimited-cli',
      'exams',
      'certificates',
      'mini-games',
      'ctf-challenges',
      'priority-support',
      'advanced-progress',
      'personal-notes',
      'download-certificates'
    ];

    return !premiumOnlyFeatures.includes(feature);
  }, [hasPremiumAccess, paywallEnabled]);

  const showPaywall = useCallback((
    feature: string,
    title?: string,
    description?: string
  ) => {
    // En mode gratuit, on n'ouvre jamais le paywall
    if (!paywallEnabled) return;
    setPaywallFeature(feature);
    setPaywallTitle(title || getDefaultTitle(feature));
    setPaywallDescription(description || getDefaultDescription(feature));
    setIsPaywallOpen(true);
  }, [paywallEnabled]);

  const closePaywall = useCallback(() => {
    setIsPaywallOpen(false);
    setPaywallFeature('');
    setPaywallTitle('');
    setPaywallDescription('');
  }, []);

  return {
    checkAccess,
    showPaywall,
    closePaywall,
    isPaywallOpen,
    paywallFeature,
    paywallTitle,
    paywallDescription,
  };
};

// Helper functions for default paywall content
const getDefaultTitle = (feature: string): string => {
  const titles: Record<string, string> = {
    'chapter-access': 'Débloquez tous les chapitres',
    'unlimited-chapters': 'Accès complet aux cours',
    'unlimited-quizzes': 'Quiz illimités',
    'unlimited-cli': 'Simulateur CLI illimité',
    'exams': 'Accès aux examens',
    'certificates': 'Certificats personnalisés',
    'mini-games': 'Mini-jeux exclusifs',
    'ctf-challenges': 'CTF Challenges',
    'priority-support': 'Support prioritaire',
    'advanced-progress': 'Suivi avancé',
    'personal-notes': 'Notes personnelles',
    'download-certificates': 'Téléchargement certificats',
  };
  
  return titles[feature] || 'Passez à Premium';
};

const getDefaultDescription = (feature: string): string => {
  const descriptions: Record<string, string> = {
    'chapter-access': 'Accédez aux 87 chapitres complets de NetRevision',
    'unlimited-chapters': 'Débloquez tout le contenu CCNA et DevOps',
    'unlimited-quizzes': 'Entraînez-vous sans limite avec nos quiz',
    'unlimited-cli': 'Pratiquez sur le simulateur CLI sans restriction',
    'exams': 'Passez les examens finaux et obtenez vos certifications',
    'certificates': 'Générez vos certificats PDF personnalisés',
    'mini-games': 'Jouez aux mini-jeux éducatifs exclusifs',
    'ctf-challenges': 'Relevez les défis CTF pour les experts',
    'priority-support': 'Bénéficiez d\'un support prioritaire',
    'advanced-progress': 'Suivez votre progression en détail',
    'personal-notes': 'Prenez des notes personnelles sur chaque chapitre',
    'download-certificates': 'Téléchargez vos certificats en PDF',
  };
  
  return descriptions[feature] || 'Débloquez tout le potentiel de NetRevision';
};

// Utility function to check specific limits
export const checkChapterLimit = (chapterIndex: number, hasPremium: boolean): boolean => {
  if (hasPremium) return true;
  return chapterIndex < 3; // Free users: first 3 chapters only
};

export const checkQuizLimit = (dailyQuizCount: number, hasPremium: boolean): boolean => {
  if (hasPremium) return true;
  return dailyQuizCount < 5; // Free users: 5 quizzes per day
};

export const checkCliSimulatorLimit = (dailyMinutes: number, hasPremium: boolean): boolean => {
  if (hasPremium) return true;
  return dailyMinutes < 30; // Free users: 30 minutes per day
};