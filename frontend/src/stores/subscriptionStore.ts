import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { api } from '../services/api';

export interface Subscription {
  id: string;
  plan: 'free' | 'premium';
  status: 'active' | 'canceled' | 'past_due' | 'unpaid';
  currentPeriodStart: string | null;
  currentPeriodEnd: string | null;
  amount: number | null;
  currency: string | null;
  interval: 'month' | 'year' | null;
  cancelAtPeriodEnd?: boolean;
  canceledAt: string | null;
  createdAt: string;
}

interface SubscriptionState {
  subscription: Subscription | null;
  hasPremiumAccess: boolean;
  isLoading: boolean;
  error: string | null;

  // Actions
  fetchSubscriptionStatus: () => Promise<void>;
  createCheckoutSession: (interval: 'month' | 'year') => Promise<string>;
  cancelSubscription: (immediate?: boolean) => Promise<void>;
  openPortal: () => Promise<void>;
  checkPremiumAccess: (feature: string) => boolean;
  clearError: () => void;
}

// Free tier limits
export const FREE_LIMITS = {
  chaptersPerFormation: 3,
  quizzesPerDay: 5,
  cliSimulatorMinutesPerDay: 30,
  examAccess: false,
  certificateAccess: false,
  supportPriority: false,
  progressTracking: 'basic',
};

export const PREMIUM_FEATURES = {
  allChapters: true,
  unlimitedQuizzes: true,
  unlimitedCliSimulator: true,
  examAccess: true,
  certificateAccess: true,
  supportPriority: true,
  progressTracking: 'advanced',
  miniGamesAccess: true,
  ctfChallenges: true,
  personalNotes: true,
};

export const useSubscriptionStore = create<SubscriptionState>()(
  persist(
    (set, get) => ({
      subscription: null,
      hasPremiumAccess: false,
      isLoading: false,
      error: null,

      fetchSubscriptionStatus: async () => {
        set({ isLoading: true, error: null });
        try {
          const data = await api.getSubscriptionStatus();
          set({
            subscription: data.subscription,
            hasPremiumAccess: data.hasPremiumAccess,
            isLoading: false,
          });
        } catch (error: any) {
          set({
            error: error.message || 'Erreur lors de la récupération du statut',
            isLoading: false,
          });
        }
      },

      createCheckoutSession: async (interval: 'month' | 'year') => {
        set({ isLoading: true, error: null });
        try {
          const formation = localStorage.getItem('currentFormation') || 'reseaux';
          
          // Déterminer les URLs de redirection basées sur le domaine
          const baseUrl = window.location.origin;
          const successUrl = `${baseUrl}/payment/success`;
          const cancelUrl = `${baseUrl}/payment/cancel`;
          
          const data = await api.createCheckoutSession({ 
            interval, 
            formation,
            success_url: successUrl,
            cancel_url: cancelUrl,
          });

          set({ isLoading: false });
          return data.checkout_url;
        } catch (error: any) {
          set({
            error: error.message || 'Erreur lors de la création de la session',
            isLoading: false,
          });
          throw error;
        }
      },

      cancelSubscription: async (immediate = false) => {
        set({ isLoading: true, error: null });
        try {
          await api.cancelSubscription({ immediate });
          await get().fetchSubscriptionStatus();
        } catch (error: any) {
          set({
            error: error.message || 'Erreur lors de l\'annulation',
            isLoading: false,
          });
        }
      },

      openPortal: async () => {
        set({ isLoading: true, error: null });
        try {
          const formation = localStorage.getItem('currentFormation') || 'reseaux';
          const data = await api.createPortalSession({ formation });
          set({ isLoading: false });
          window.location.href = data.portal_url;
        } catch (error: any) {
          set({
            error: error.message || 'Erreur lors de l\'ouverture du portail',
            isLoading: false,
          });
        }
      },

      checkPremiumAccess: (feature: string) => {
        const { hasPremiumAccess } = get();

        if (hasPremiumAccess) {
          return true;
        }

        const premiumFeatures = [
          'unlimited-chapters',
          'unlimited-quizzes',
          'unlimited-cli',
          'exams',
          'certificates',
          'mini-games',
          'ctf-challenges',
          'priority-support',
          'advanced-progress',
        ];

        return !premiumFeatures.includes(feature);
      },

      clearError: () => set({ error: null }),
    }),
    {
      name: 'subscription-storage',
      partialize: (state) => ({
        subscription: state.subscription,
      }),
      onRehydrateStorage: () => (state) => {
        if (state?.subscription) {
          const sub = state.subscription;
          state.hasPremiumAccess = sub.plan === 'premium' && ['active', 'past_due'].includes(sub.status);
        }
      },
    }
  )
);
