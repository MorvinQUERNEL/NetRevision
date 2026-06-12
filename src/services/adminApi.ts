/**
 * Client API admin centralisé.
 *
 * Note : `api.ts` n'expose pas `request` directement, donc on duplique
 * la logique de fetch ici avec JWT auto + gestion 401 + 429.
 */

const API_BASE = '/api'

function getToken(): string | null {
  return localStorage.getItem('jwt_token')
}

async function adminRequest<T = any>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken()
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) || {}),
  }
  if (token) headers['Authorization'] = `Bearer ${token}`

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers })

  if (res.status === 401) {
    localStorage.removeItem('jwt_token')
    window.location.href = '/login'
    throw new Error('Non authentifié')
  }
  if (res.status === 403) {
    throw new Error('Accès refusé — rôle insuffisant')
  }

  const data = await res.json().catch(() => ({}))

  if (!res.ok) {
    throw new Error(data.error || data.message || `Erreur ${res.status}`)
  }

  return data as T
}

// ============================================================================
// Stats
// ============================================================================

export interface OverviewStats {
  totalUsers: number
  activeUsers7d: number
  activeUsers30d: number
  sessionsPerDay: number
  mrr: number
  quizCompletionRate: number
}

export interface ActivityPoint {
  date: string
  signups: number
  sessions: number
}

// ============================================================================
// Users
// ============================================================================

export interface AdminUser {
  id: string
  email: string
  firstName: string
  lastName: string
  pseudo: string | null
  avatarUrl: string | null
  roles: string[]
  isActive: boolean
  createdAt: string | null
  lastLoginAt: string | null
  totalPoints: number
}

// ============================================================================
// Audit log
// ============================================================================

export interface AuditEntry {
  id: string
  actor: { id: string; email: string; firstName: string; lastName: string } | null
  action: string
  resourceType: string | null
  resourceId: string | null
  payload: Record<string, unknown>
  ipAddress: string | null
  userAgent: string | null
  createdAt: string
}

// ============================================================================
// Subscription
// ============================================================================

export interface AdminSubscription {
  id: string
  userId: string | null
  userEmail: string | null
  userName: string | null
  plan: string
  status: string
  stripeId: string | null
  amount: string | null
  currency: string | null
  billingInterval: string | null
  currentPeriodEnd: string | null
  cancelAtPeriodEnd: boolean
  createdAt: string | null
}

// ============================================================================
// API
// ============================================================================

export const adminApi = {
  // Stats
  getOverview: () => adminRequest<OverviewStats>('/admin/stats/overview'),
  getActivity: (days: number = 30) =>
    adminRequest<{ points: ActivityPoint[] }>(`/admin/stats/activity?days=${days}`),

  // Users
  listUsers: (params: Record<string, string | number | undefined> = {}) => {
    const qs = new URLSearchParams(
      Object.entries(params)
        .filter(([, v]) => v !== undefined && v !== '')
        .map(([k, v]) => [k, String(v)])
    ).toString()
    return adminRequest<{ users: AdminUser[]; page: number; limit: number }>(
      `/admin/users${qs ? '?' + qs : ''}`
    )
  },
  searchUsers: (q: string) =>
    adminRequest<{ users: AdminUser[] }>(`/admin/users?search=${encodeURIComponent(q)}&limit=10`),
  getUser: (id: string) => adminRequest<{ user: AdminUser & { totalPoints: number } }>(`/admin/users/${id}`),
  updateUser: (id: string, patch: Partial<AdminUser>) =>
    adminRequest(`/admin/users/${id}`, { method: 'PATCH', body: JSON.stringify(patch) }),
  suspendUser: (id: string, reason: string) =>
    adminRequest(`/admin/users/${id}/suspend`, { method: 'POST', body: JSON.stringify({ reason }) }),
  unsuspendUser: (id: string) => adminRequest(`/admin/users/${id}/unsuspend`, { method: 'POST' }),
  deleteUser: (id: string, force = false) =>
    adminRequest(`/admin/users/${id}${force ? '?force=true' : ''}`, { method: 'DELETE' }),
  grantFreeAccess: (id: string, days: number) =>
    adminRequest(`/admin/users/${id}/grant-free-access`, { method: 'POST', body: JSON.stringify({ days }) }),

  // Roles
  listAdmins: () => adminRequest<{ admins: AdminUser[] }>('/admin/roles/admins'),
  promoteUser: (userId: string) =>
    adminRequest('/admin/roles/promote', { method: 'POST', body: JSON.stringify({ userId }) }),
  demoteUser: (userId: string, reason?: string) =>
    adminRequest('/admin/roles/demote', { method: 'POST', body: JSON.stringify({ userId, reason }) }),

  // Audit log
  listAudit: (filters: Record<string, string | undefined> = {}) => {
    const qs = new URLSearchParams(
      Object.entries(filters)
        .filter(([, v]) => v !== undefined && v !== '')
        .map(([k, v]) => [k, String(v)])
    ).toString()
    return adminRequest<{ entries: AuditEntry[]; page: number; limit: number }>(
      `/admin/audit-log${qs ? '?' + qs : ''}`
    )
  },

  // Content - chapters
  listChapters: (formation?: string) =>
    adminRequest<{ chapters: any[] }>(`/admin/content/chapters${formation ? '?formation=' + formation : ''}`),
  getChapter: (id: number) => adminRequest<{ chapter: any }>(`/admin/content/chapters/${id}`),
  createChapter: (data: Record<string, any>) =>
    adminRequest(`/admin/content/chapters`, { method: 'POST', body: JSON.stringify(data) }),
  updateChapter: (id: number, data: Record<string, any>) =>
    adminRequest(`/admin/content/chapters/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
  deleteChapter: (id: number) =>
    adminRequest(`/admin/content/chapters/${id}`, { method: 'DELETE' }),

  // Formations
  listFormations: () => adminRequest<{ formations: any[] }>('/admin/formations'),
  updateFormation: (id: string, data: Record<string, any>) =>
    adminRequest(`/admin/formations/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),

  // Subscriptions
  listSubscriptions: (status?: string) =>
    adminRequest<{ subscriptions: AdminSubscription[] }>(
      `/admin/subscriptions${status ? '?status=' + status : ''}`
    ),
  refundLast: (id: string) =>
    adminRequest(`/admin/subscriptions/${id}/refund-last`, { method: 'POST' }),
  cancelAtEnd: (id: string) =>
    adminRequest(`/admin/subscriptions/${id}/cancel-at-end`, { method: 'POST' }),

  // Badges
  listBadges: () => adminRequest<{ badges: any[] }>('/admin/badges'),
  createBadge: (data: Record<string, any>) =>
    adminRequest('/admin/badges', { method: 'POST', body: JSON.stringify(data) }),
  updateBadge: (id: number, data: Record<string, any>) =>
    adminRequest(`/admin/badges/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
  deleteBadge: (id: number) =>
    adminRequest(`/admin/badges/${id}`, { method: 'DELETE' }),
  awardBadge: (id: number, userId: string) =>
    adminRequest(`/admin/badges/${id}/award`, { method: 'POST', body: JSON.stringify({ userId }) }),

  // Settings (feature flags)
  getSettings: () => adminRequest<{
    paywallEnabled: boolean
    updatedAt: string | null
    updatedBy: { id: string; email: string; firstName: string; lastName: string } | null
  }>('/admin/settings'),
  updateSettings: (data: { paywallEnabled: boolean }) =>
    adminRequest<{ ok: true; paywallEnabled: boolean; updatedAt: string }>(
      '/admin/settings',
      { method: 'PUT', body: JSON.stringify(data) }
    ),
}
