import { Navigate, Outlet } from 'react-router-dom'
import { useAuthStore } from '../../stores/authStore'
import { useLangStore } from '../../stores/langStore'

interface RequireRoleProps {
  role: string
  fallback?: string
}

export function RequireRole({ role, fallback = '/' }: RequireRoleProps) {
  const { isLoading, hasRole } = useAuthStore()
  const lang = useLangStore((s) => s.lang)

  if (isLoading) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'var(--bg-primary)',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '13px',
            color: 'var(--accent)',
            letterSpacing: '0.1em',
          }}
        >
          {lang === 'en' ? 'Loading...' : 'Chargement...'}
        </span>
      </div>
    )
  }

  if (!hasRole(role)) {
    return <Navigate to={fallback} replace />
  }

  return <Outlet />
}
