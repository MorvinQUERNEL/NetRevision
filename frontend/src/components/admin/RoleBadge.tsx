interface RoleBadgeProps {
  role: string
}

function getRoleColors(role: string): { bg: string; border: string; text: string; label: string } {
  switch (role) {
    case 'ROLE_SUPER_ADMIN':
      return {
        bg: 'rgba(0, 229, 160, 0.12)',
        border: 'rgba(0, 229, 160, 0.4)',
        text: 'var(--accent)',
        label: 'Super Admin',
      }
    case 'ROLE_ADMIN':
      return {
        bg: 'rgba(59, 130, 246, 0.12)',
        border: 'rgba(59, 130, 246, 0.4)',
        text: '#3b82f6',
        label: 'Admin',
      }
    case 'ROLE_TRAINER':
      return {
        bg: 'rgba(139, 92, 246, 0.12)',
        border: 'rgba(139, 92, 246, 0.4)',
        text: '#8b5cf6',
        label: 'Formateur',
      }
    default:
      return {
        bg: 'rgba(71, 85, 105, 0.12)',
        border: 'rgba(71, 85, 105, 0.4)',
        text: 'var(--text-muted)',
        label: role.replace('ROLE_', '').toLowerCase(),
      }
  }
}

export function RoleBadge({ role }: RoleBadgeProps) {
  const colors = getRoleColors(role)

  return (
    <span
      style={{
        display: 'inline-block',
        padding: '4px 8px',
        background: colors.bg,
        border: `1px solid ${colors.border}`,
        fontFamily: 'var(--font-mono)',
        fontSize: '11px',
        color: colors.text,
        textTransform: 'uppercase',
        letterSpacing: '0.08em',
        lineHeight: 1,
      }}
    >
      {colors.label}
    </span>
  )
}
