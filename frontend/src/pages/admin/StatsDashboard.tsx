import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Users, Activity, CreditCard, BookOpen, Settings, Gift, Lock } from 'lucide-react'
import { AdminPageHeader } from '../../components/admin/AdminPageHeader'
import { adminApi, type OverviewStats } from '../../services/adminApi'

export function StatsDashboard() {
  const [stats, setStats] = useState<OverviewStats | null>(null)
  const [paywallEnabled, setPaywallEnabled] = useState<boolean | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    Promise.all([
      adminApi.getOverview().then(setStats).catch((e) => setError(e.message || 'Erreur')),
      adminApi.getSettings().then((s) => setPaywallEnabled(s.paywallEnabled)).catch(() => {}),
    ]).finally(() => setLoading(false))
  }, [])

  return (
    <>
      <AdminPageHeader title="Dashboard" subtitle="Vue d'ensemble de la plateforme" />

      {paywallEnabled !== null && (
        <Link
          to="/admin/parametres"
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '16px 20px', marginBottom: 20,
            background: paywallEnabled ? 'var(--bg-secondary)' : 'rgba(0, 229, 160, 0.08)',
            border: `1px solid ${paywallEnabled ? 'var(--border)' : 'var(--accent)'}`,
            textDecoration: 'none',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {paywallEnabled ? <Lock size={18} color="var(--text-secondary)" /> : <Gift size={18} color="var(--accent)" />}
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>
                {paywallEnabled ? 'Mode payant actif' : 'Mode 100% gratuit actif'}
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>
                {paywallEnabled
                  ? 'Les chapitres 4+ sont verrouillés pour les utilisateurs non premium'
                  : 'Tous les chapitres sont accessibles sans abonnement'}
              </div>
            </div>
          </div>
          <Settings size={16} color="var(--text-muted)" />
        </Link>
      )}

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
