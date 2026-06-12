import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  Users,
  FileText,
  GraduationCap,
  CreditCard,
  Flag,
  Award,
  ScrollText,
  Shield,
  Settings,
  ArrowLeft,
} from 'lucide-react'
import { useIsSuperAdmin } from '../../stores/authStore'

interface NavItem {
  to: string
  icon: React.ReactNode
  label: string
}

const NAV_ITEMS: NavItem[] = [
  { to: '/admin', icon: <LayoutDashboard size={16} />, label: 'Dashboard' },
  { to: '/admin/users', icon: <Users size={16} />, label: 'Utilisateurs' },
  { to: '/admin/content', icon: <FileText size={16} />, label: 'Contenu' },
  { to: '/admin/formations', icon: <GraduationCap size={16} />, label: 'Formations' },
  { to: '/admin/subscriptions', icon: <CreditCard size={16} />, label: 'Abonnements' },
  { to: '/admin/moderation', icon: <Flag size={16} />, label: 'Modération' },
  { to: '/admin/badges', icon: <Award size={16} />, label: 'Badges' },
  { to: '/admin/audit-log', icon: <ScrollText size={16} />, label: 'Audit log' },
  { to: '/admin/parametres', icon: <Settings size={16} />, label: 'Paramètres' },
]

export function Sidebar() {
  const isSuperAdmin = useIsSuperAdmin()
  const navigate = useNavigate()

  const itemStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '10px 20px',
    cursor: 'pointer',
    textDecoration: 'none',
    fontFamily: 'var(--font-body)',
    fontSize: '14px',
    color: 'var(--text-secondary)',
    transition: 'background 0.15s, color 0.15s',
    position: 'relative' as const,
    borderLeft: '2px solid transparent',
  }

  const activeStyle = {
    ...itemStyle,
    color: 'var(--accent)',
    background: 'var(--bg-tertiary)',
    borderLeft: '2px solid var(--accent)',
  }

  return (
    <aside
      style={{
        width: '240px',
        minWidth: '240px',
        background: 'var(--bg-secondary)',
        borderRight: '1px solid var(--border)',
        display: 'flex',
        flexDirection: 'column',
        position: 'sticky',
        top: 0,
        height: '100vh',
        overflowY: 'auto',
      }}
      aria-label="Navigation admin"
    >
      {/* Logo / titre */}
      <div
        style={{
          padding: '24px 20px 20px',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '11px',
            color: 'var(--accent)',
            textTransform: 'uppercase',
            letterSpacing: '0.15em',
          }}
        >
          NetRevision
        </span>
        <p
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '16px',
            color: 'var(--text-primary)',
            margin: '4px 0 0',
          }}
        >
          Administration
        </p>
      </div>

      {/* Navigation principale */}
      <nav style={{ flex: 1, paddingTop: '8px' }}>
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/admin'}
            style={({ isActive }) => (isActive ? activeStyle : itemStyle)}
            aria-current={undefined}
          >
            {({ isActive }) => (
              <>
                <span style={{ color: isActive ? 'var(--accent)' : 'var(--text-muted)' }}>
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </>
            )}
          </NavLink>
        ))}

        {/* Divider */}
        <div
          style={{
            height: '1px',
            background: 'var(--border)',
            margin: '12px 20px',
          }}
        />

        {/* Rôles — super-admin uniquement */}
        {isSuperAdmin && (
          <NavLink
            to="/admin/roles"
            style={({ isActive }) => (isActive ? activeStyle : itemStyle)}
          >
            {({ isActive }) => (
              <>
                <span style={{ color: isActive ? 'var(--accent)' : 'var(--text-muted)' }}>
                  <Shield size={16} />
                </span>
                <span>Rôles</span>
              </>
            )}
          </NavLink>
        )}
      </nav>

      {/* Bouton retour au site */}
      <div style={{ padding: '16px 20px', borderTop: '1px solid var(--border)' }}>
        <button
          onClick={() => navigate('/')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'none',
            border: '1px solid var(--border)',
            padding: '8px 14px',
            cursor: 'pointer',
            fontFamily: 'var(--font-body)',
            fontSize: '13px',
            color: 'var(--text-secondary)',
            width: '100%',
            transition: 'border-color 0.15s, color 0.15s',
          }}
          onMouseEnter={(e) => {
            ;(e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--accent)'
            ;(e.currentTarget as HTMLButtonElement).style.color = 'var(--accent)'
          }}
          onMouseLeave={(e) => {
            ;(e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--border)'
            ;(e.currentTarget as HTMLButtonElement).style.color = 'var(--text-secondary)'
          }}
        >
          <ArrowLeft size={14} />
          Retour au site
        </button>
      </div>
    </aside>
  )
}
