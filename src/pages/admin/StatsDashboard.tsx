import { useState, useEffect } from 'react'
import { Users, Activity, CreditCard, BookOpen } from 'lucide-react'
import { AdminPageHeader } from '../../components/admin/AdminPageHeader'
import { adminApi, type OverviewStats } from '../../services/adminApi'

export function StatsDashboard() {
  const [stats, setStats] = useState<OverviewStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    adminApi.getOverview()
      .then(setStats)
      .catch((e) => setError(e.message || 'Erreur de chargement'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <>
      <AdminPageHeader title="Dashboard" subtitle="Vue d'ensemble de la plateforme" />

      {loading && <div style={{ color: 'var(--text-muted)' }}>Chargement…</div>}
      {error && <div style={{ color: 'var(--error)' }}>{error}</div>}

      {stats && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
          <Card icon={Users} label="Utilisateurs totaux" value={stats.totalUsers} />
          <Card icon={Activity} label="Actifs (7 jours)" value={stats.activeUsers7d} />
          <Card icon={Activity} label="Actifs (30 jours)" value={stats.activeUsers30d} />
          <Card icon={CreditCard} label="MRR" value={`${stats.mrr.toFixed(0)} €`} />
          {stats.quizCompletionRate > 0 && (
            <Card icon={BookOpen} label="Quiz complétés" value={`${stats.quizCompletionRate}%`} />
          )}
        </div>
      )}
    </>
  )
}

function Card({ icon: Icon, label, value }: { icon: typeof Users; label: string; value: string | number }) {
  return (
    <div
      style={{
        padding: 20,
        background: 'var(--bg-secondary)',
        border: '1px solid var(--border)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--text-secondary)', fontSize: 13 }}>
        <Icon size={16} />
        {label}
      </div>
      <div style={{ marginTop: 12, fontSize: 28, fontWeight: 600, color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>
        {value}
      </div>
    </div>
  )
}
