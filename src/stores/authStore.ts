import { create } from 'zustand'
import { jwtDecode } from 'jwt-decode'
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

interface JwtPayload {
  roles?: string[]
  user_id?: string
  email?: string
  exp?: number
}

function parseRolesFromToken(token: string | null): string[] {
  if (!token) return []
  try {
    const decoded = jwtDecode<JwtPayload>(token)
    return decoded.roles ?? []
  } catch {
    return []
  }
}

interface AuthState {
  user: UserData | null
  isLoading: boolean
  isAuthenticated: boolean
  roles: string[]

  login: (email: string, password: string) => Promise<void>
  register: (email: string, password: string, firstName: string, lastName: string, pseudo?: string, newsletterOptIn?: boolean) => Promise<void>
  googleAuth: (credential: string) => Promise<void>
  logout: () => void
  loadUser: () => Promise<void>
  updatePoints: (points: number) => void
  hasRole: (role: string) => boolean
}

const initialToken = typeof window !== 'undefined' ? localStorage.getItem('jwt_token') : null

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isLoading: true,
  isAuthenticated: false,
  roles: parseRolesFromToken(initialToken),

  login: async (email, password) => {
    const { token, user } = await api.login({ email, password })
    localStorage.setItem('jwt_token', token)
    set({ user, isAuthenticated: true, roles: parseRolesFromToken(token) })

    try {
      await useSubscriptionStore.getState().fetchSubscriptionStatus()
    } catch (error) {
      console.error('Erreur lors de la récupération du statut d\'abonnement:', error)
    }
  },

  register: async (email, password, firstName, lastName, pseudo?, newsletterOptIn?) => {
    const { token, user } = await api.register({ email, password, firstName, lastName, pseudo, newsletterOptIn })
    localStorage.setItem('jwt_token', token)
    set({ user, isAuthenticated: true, roles: parseRolesFromToken(token) })

    try {
      await useSubscriptionStore.getState().fetchSubscriptionStatus()
    } catch (error) {
      console.error('Erreur lors de la récupération du statut d\'abonnement:', error)
    }
  },

  googleAuth: async (credential) => {
    const { token, user } = await api.googleAuth(credential)
    localStorage.setItem('jwt_token', token)
    set({ user, isAuthenticated: true, roles: parseRolesFromToken(token) })

    try {
      await useSubscriptionStore.getState().fetchSubscriptionStatus()
    } catch (error) {
      console.error('Erreur lors de la récupération du statut d\'abonnement:', error)
    }
  },

  logout: () => {
    localStorage.removeItem('jwt_token')
    set({ user: null, isAuthenticated: false, roles: [] })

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
      set({ user, isAuthenticated: true, isLoading: false, roles: parseRolesFromToken(token) })

      try {
        await useSubscriptionStore.getState().fetchSubscriptionStatus()
      } catch (error) {
        console.error('Erreur lors de la récupération du statut d\'abonnement:', error)
      }
    } catch {
      localStorage.removeItem('jwt_token')
      set({ isLoading: false, roles: [] })
    }
  },

  updatePoints: (points) => {
    set((state) => ({
      user: state.user ? { ...state.user, totalPoints: points } : null,
    }))
  },

  hasRole: (role: string) => {
    const r = get().roles
    if (role === 'ROLE_ADMIN') {
      return r.includes('ROLE_ADMIN') || r.includes('ROLE_SUPER_ADMIN')
    }
    if (role === 'ROLE_TRAINER') {
      return r.includes('ROLE_TRAINER') || r.includes('ROLE_ADMIN') || r.includes('ROLE_SUPER_ADMIN')
    }
    if (role === 'ROLE_USER') {
      return r.length > 0
    }
    return r.includes(role)
  },
}))

// Selectors helpers (à utiliser dans les composants pour éviter les re-renders)
export const useIsAdmin = () => useAuthStore((s) => s.roles.includes('ROLE_ADMIN') || s.roles.includes('ROLE_SUPER_ADMIN'))
export const useIsSuperAdmin = () => useAuthStore((s) => s.roles.includes('ROLE_SUPER_ADMIN'))
