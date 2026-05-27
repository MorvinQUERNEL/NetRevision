import { useNavigate } from 'react-router-dom'
import { Network, Container, Code2, icons } from 'lucide-react'
import { useFormationStore, getAllFormations, type FormationType } from '../stores/formationStore'
import { useLangStore } from '../stores/langStore'

interface Props {
  compact?: boolean
}

const iconMap: Record<string, typeof Network> = { Network, Container, Code2 }

function getIcon(name: string) {
  return iconMap[name] || (icons as Record<string, typeof Network>)[name] || Code2
}

export default function FormationSwitcher({ compact }: Props) {
  const current = useFormationStore((s) => s.currentFormation)
  const setFormation = useFormationStore((s) => s.setFormation)
  const lang = useLangStore((s) => s.lang)
  const navigate = useNavigate()
  const allFormations = getAllFormations()

  const handleSwitch = (f: FormationType) => {
    if (f === current) return
    setFormation(f)
    document.documentElement.setAttribute('data-formation', f)
    navigate(`/${f}/dashboard`)
  }

  return (
    <div style={{
      display: 'flex',
      gap: 0,
      border: '1px solid var(--border)',
      background: 'var(--bg-primary)',
      flexWrap: 'wrap',
    }}>
      {allFormations.map((f) => {
        const active = current === f.id
        const label = lang === 'en' ? f.nameEn : f.name
        const Icon = getIcon(f.icon)
        return (
          <button
            key={f.id}
            onClick={() => handleSwitch(f.id as FormationType)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: compact ? 0 : 8,
              padding: compact ? '6px 10px' : '8px 16px',
              fontFamily: 'var(--font-mono)',
              fontSize: compact ? 11 : 12,
              fontWeight: 600,
              letterSpacing: '0.5px',
              border: 'none',
              borderRadius: 0,
              cursor: active ? 'default' : 'pointer',
              background: active ? f.accent : 'transparent',
              color: active ? '#080b1a' : 'var(--text-secondary)',
              transition: 'all 0.15s',
              textTransform: 'uppercase',
            }}
          >
            <Icon size={14} />
            {!compact && label}
          </button>
        )
      })}
    </div>
  )
}
