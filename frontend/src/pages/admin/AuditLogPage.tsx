import { useState, useEffect } from 'react'
import { AdminPageHeader } from '../../components/admin/AdminPageHeader'
import { AuditLogEntry } from '../../components/admin/AuditLogEntry'
import { adminApi, type AuditEntry } from '../../services/adminApi'

export function AuditLogPage() {
  const [entries, setEntries] = useState<AuditEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [actionFilter, setActionFilter] = useState('')

  useEffect(() => {
    setLoading(true)
    adminApi.listAudit(actionFilter ? { action: actionFilter } : {})
      .then((r) => setEntries(r.entries))
      .catch(() => setEntries([]))
      .finally(() => setLoading(false))
  }, [actionFilter])

  return (
    <>
      <AdminPageHeader title="Audit log" subtitle={`${entries.length} entrées récentes`} />

      <div style={{ marginBottom: 16 }}>
        <input
          type="text"
          placeholder="Filtrer par action (ex: user.delete, role.promote)"
          value={actionFilter}
          onChange={(e) => setActionFilter(e.target.value)}
          style={{
            width: '100%',
            maxWidth: 400,
            padding: '10px 14px',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border)',
            color: 'var(--text-primary)',
            fontSize: 14,
            fontFamily: 'var(--font-mono)',
            outline: 'none',
          }}
        />
      </div>

      {loading && <div style={{ color: 'var(--text-muted)' }}>Chargement…</div>}

      {!loading && entries.length === 0 && (
        <div style={{ color: 'var(--text-muted)', padding: 32, textAlign: 'center', background: 'var(--bg-secondary)', border: '1px solid var(--border)' }}>
          Aucune entrée dans l'audit log.
        </div>
      )}

      {!loading && entries.length > 0 && (
        <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', padding: '0 16px' }}>
          {entries.map((e) => <AuditLogEntry key={e.id} entry={e} />)}
        </div>
      )}
    </>
  )
}
