import { create } from 'zustand'
import { api } from '../services/api'
import { useSubscriptionStore } from './subscriptionStore'

export interface UserData {
  id: string
  email: string
  firstName: string
  lastName: string
  pseudo: string | null
  avatarUrl: string | null
  authProvider: string
  totalPoints: number
  loginStreak: number
  createdAt: string
  lastLoginAt: string | null
  newsletterOptIn?: boolean
}

interface AuthState {
  user: UserData | null
  isLoading: boolean
  isAuthenticated: boolean

  login: (email: string, password: string) => Promise<void>
  register: (email: string, password: string, firstName: string, lastName: string, pseudo?: string, newsletterOptIn?: boolean) => Promise<void>
  googleAuth: (credential: string) => Promise<void>
  logout: () => void
  loadUser: () => Promise<void>
  updatePoints: (points: number) => void
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: true,
  isAuthenticated: false,

  login: async (email, password) => {
    const { token, user } = await api.login({ email, password })
    localStorage.setItem('jwt_token', token)
    set({ user, isAuthenticated: true })
    
    // Fetch subscription status after login
    try {
      await useSubscriptionStore.getState().fetchSubscriptionStatus()
    } catch (error) {
      console.error('Erreur lors de la récupération du statut d\'abonnement:', error)
    }
  },

  register: async (email, password, firstName, lastName, pseudo?, newsletterOptIn?) => {
    const { token, user } = await api.register({ email, password, firstName, lastName, pseudo, newsletterOptIn })
    localStorage.setItem('jwt_token', token)
    set({ user, isAuthenticated: true })
    
    // Fetch subscription status after registration
    try {
      await useSubscriptionStore.getState().fetchSubscriptionStatus()
    } catch (error) {
      console.error('Erreur lors de la récupération du statut d\'abonnement:', error)
    }
  },

  googleAuth: async (credential) => {
    const { token, user } = await api.googleAuth(credential)
    localStorage.setItem('jwt_token', token)
    set({ user, isAuthenticated: true })
    
    // Fetch subscription status after Google auth
    try {
      await useSubscriptionStore.getState().fetchSubscriptionStatus()
    } catch (error) {
      console.error('Erreur lors de la récupération du statut d\'abonnement:', error)
    }
  },

  logout: () => {
    localStorage.removeItem('jwt_token')
    set({ user: null, isAuthenticated: false })
    
    // Clear subscription data on logout
    useSubscriptionStore.setState({ subscription: null, hasPremiumAccess: false })
  },

  loadUser: async () => {
    const token = localStorage.getItem('jwt_token')
    if (!token) {
      set({ isLoading: false })
      return
    }
    try {
      const { user } = await api.getMe()
      set({ user, isAuthenticated: true, isLoading: false })
      
      // Fetch subscription status after loading user
      try {
        await useSubscriptionStore.getState().fetchSubscriptionStatus()
      } catch (error) {
        console.error('Erreur lors de la récupération du statut d\'abonnement:', error)
      }
    } catch {
      localStorage.removeItem('jwt_token')
      set({ isLoading: false })
    }
  },

  updatePoints: (points) => {
    set((state) => ({
      user: state.user ? { ...state.user, totalPoints: points } : null,
    }))
  },
}))
