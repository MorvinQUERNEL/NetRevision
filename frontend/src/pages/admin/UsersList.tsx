import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { AdminPageHeader } from '../../components/admin/AdminPageHeader'
import { DataTable } from '../../components/admin/DataTable'
import { RoleBadge } from '../../components/admin/RoleBadge'
import { adminApi, type AdminUser } from '../../services/adminApi'

export function UsersList() {
  const [users, setUsers] = useState<AdminUser[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const t = setTimeout(() => {
      setLoading(true)
      adminApi.listUsers({ search, limit: 50 })
        .then((r) => setUsers(r.users))
        .catch(() => setUsers([]))
        .finally(() => setLoading(false))
    }, 300)
    return () => clearTimeout(t)
  }, [search])

  return (
    <>
      <AdminPageHeader title="Utilisateurs" subtitle={`${users.length} comptes affichés`} />

      <div style={{ marginBottom: 16 }}>
        <input
          type="text"
          placeholder="Rechercher par email, prénom, nom…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: '100%',
            maxWidth: 400,
            padding: '10px 14px',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border)',
            color: 'var(--text-primary)',
            fontSize: 14,
            fontFamily: 'var(--font-body)',
            outline: 'none',
          }}
        />
      </div>

      <DataTable
        loading={loading}
        rows={users}
        rowKey={(u) => u.id}
        onRowClick={(u) => navigate(`/admin/users/${u.id}`)}
        emptyMessage="Aucun utilisateur trouvé"
        columns={[
          {
            key: 'name',
            header: 'Nom',
            render: (u) => `${u.firstName} ${u.lastName}${u.pseudo ? ` (${u.pseudo})` : ''}`,
          },
          { key: 'email', header: 'Email' },
          {
            key: 'roles',
            header: 'Rôles',
            render: (u) => (
              <div style={{ display: 'flex', gap: 4 }}>
                {u.roles.filter((r) => r !== 'ROLE_USER').map((r) => (
                  <RoleBadge key={r} role={r} />
                ))}
                {u.roles.filter((r) => r !== 'ROLE_USER').length === 0 && (
                  <RoleBadge role="ROLE_USER" />
                )}
              </div>
            ),
          },
          {
            key: 'isActive',
            header: 'Statut',
            render: (u) => (
              <span style={{ fontSize: 12, color: u.isActive ? 'var(--accent)' : 'var(--error)' }}>
                {u.isActive ? 'Actif' : 'Suspendu'}
              </span>
            ),
          },
          {
            key: 'createdAt',
            header: 'Inscription',
            render: (u) => (u.createdAt ? new Date(u.createdAt).toLocaleDateString('fr-FR') : '—'),
          },
        ]}
      />
    </>
  )
}
