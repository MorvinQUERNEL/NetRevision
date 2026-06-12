import { useState, useEffect } from 'react'
import { Shield, UserPlus } from 'lucide-react'
import { AdminPageHeader } from '../../components/admin/AdminPageHeader'
import { DataTable } from '../../components/admin/DataTable'
import { RoleBadge } from '../../components/admin/RoleBadge'
import { ConfirmDialog } from '../../components/admin/ConfirmDialog'
import { UserPicker } from '../../components/admin/UserPicker'
import { adminApi, type AdminUser } from '../../services/adminApi'

export function RolesAdmin() {
  const [admins, setAdmins] = useState<AdminUser[]>([])
  const [loading, setLoading] = useState(true)
  const [promoting, setPromoting] = useState(false)
  const [demoteTarget, setDemoteTarget] = useState<AdminUser | null>(null)
  const [error, setError] = useState<string | null>(null)

  async function load() {
    setLoading(true)
    try {
      const r = await adminApi.listAdmins()
      setAdmins(r.admins)
    } catch (e: any) {
      setError(e.message || 'Erreur de chargement')
    } finally {
      setLoading(false)
    }
  }
  useEffect(() => { load() }, [])

  async function handlePromote(user: { id: string }) {
    try {
      await adminApi.promoteUser(user.id)
      setPromoting(false)
      await load()
    } catch (e: any) {
      setError(e.message || 'Erreur de promotion')
    }
  }

  async function handleDemote() {
    if (!demoteTarget) return
    try {
      await adminApi.demoteUser(demoteTarget.id)
      setDemoteTarget(null)
      await load()
    } catch (e: any) {
      setError(e.message || 'Erreur de démotion')
    }
  }

  return (
    <>
      <AdminPageHeader
        title="Gestion des rôles"
        subtitle="Promouvoir ou déchoir des administrateurs (super-admin uniquement)"
        actions={
          <button
            onClick={() => setPromoting(true)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '8px 14px',
              background: 'var(--accent)',
              color: 'var(--bg-primary)',
              border: 'none',
              fontFamily: 'var(--font-mono)',
              fontSize: 12,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              cursor: 'pointer',
            }}
          >
            <UserPlus size={14} /> Promouvoir un user
          </button>
        }
      />

      <div style={{
        display: 'flex', gap: 12, padding: 16, marginBottom: 24,
        background: 'rgba(0, 229, 160, 0.05)',
        border: '1px solid rgba(0, 229, 160, 0.2)',
      }}>
        <Shield size={18} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
        <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
          Cette page est <strong style={{ color: 'var(--text-primary)' }}>réservée au super-admin</strong>.
          Le super-admin (Morvin) est défini par email hardcodé dans le code source
          (<code style={{ fontFamily: 'var(--font-mono)' }}>SuperAdminEmails.php</code>) et ne peut pas être créé / déchu via l'interface.
        </div>
      </div>

      {error && (
        <div style={{ padding: 12, marginBottom: 16, background: 'rgba(239, 68, 68, 0.1)', color: 'var(--error)', border: '1px solid rgba(239, 68, 68, 0.3)' }}>
          {error}
        </div>
      )}

      <DataTable
        loading={loading}
        rows={admins}
        rowKey={(a) => a.id}
        emptyMessage="Aucun administrateur"
        columns={[
          { key: 'name', header: 'Nom', render: (a) => `${a.firstName} ${a.lastName}` },
          { key: 'email', header: 'Email' },
          {
            key: 'roles',
            header: 'Rôles',
            render: (a) => (
              <div style={{ display: 'flex', gap: 4 }}>
                {a.roles.filter((r) => r !== 'ROLE_USER').map((r) => <RoleBadge key={r} role={r} />)}
              </div>
            ),
          },
          {
            key: 'createdAt',
            header: 'Inscription',
            render: (a) => (a.createdAt ? new Date(a.createdAt).toLocaleDateString('fr-FR') : '—'),
          },
          {
            key: 'actions',
            header: '',
            render: (a) => !a.roles.includes('ROLE_SUPER_ADMIN') ? (
              <button
                onClick={(e) => { e.stopPropagation(); setDemoteTarget(a) }}
                style={{
                  padding: '6px 12px',
                  fontSize: 11,
                  fontFamily: 'var(--font-mono)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  background: 'transparent',
                  color: 'var(--error)',
                  border: '1px solid rgba(239, 68, 68, 0.3)',
                  cursor: 'pointer',
                }}
              >
                Déchoir
              </button>
            ) : (
              <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>—</span>
            ),
          },
        ]}
      />

      {promoting && (
        <div
          style={{ position: 'fixed', inset: 0, zIndex: 50, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          onClick={() => setPromoting(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', padding: 32, maxWidth: 480, width: '90%', maxHeight: '80vh', overflow: 'auto' }}
          >
            <h2 style={{ fontSize: 18, color: 'var(--text-primary)', margin: 0, marginBottom: 20, fontFamily: 'var(--font-heading)' }}>
              Promouvoir un utilisateur en admin
            </h2>
            <UserPicker onSelect={handlePromote} placeholder="Rechercher par email ou nom…" />
            <div style={{ marginTop: 20, display: 'flex', justifyContent: 'flex-end' }}>
              <button
                onClick={() => setPromoting(false)}
                style={{
                  padding: '8px 14px',
                  fontSize: 12,
                  fontFamily: 'var(--font-mono)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  background: 'transparent',
                  color: 'var(--text-secondary)',
                  border: '1px solid var(--border)',
                  cursor: 'pointer',
                }}
              >
                Annuler
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={!!demoteTarget}
        title="Déchoir cet administrateur ?"
        message={demoteTarget ? `${demoteTarget.firstName} ${demoteTarget.lastName} perdra l'accès à la page admin.` : ''}
        confirmLabel="Déchoir"
        destructive
        onConfirm={handleDemote}
        onCancel={() => setDemoteTarget(null)}
      />
    </>
  )
}
