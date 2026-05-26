import { AdminPageHeader } from '../../components/admin/AdminPageHeader'

export function ModerationQueue() {
  return (
    <>
      <AdminPageHeader
        title="Modération"
        subtitle="File des contenus signalés"
      />
      <div style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-body)', fontSize: '14px' }}>
        Aucune modération en attente.
      </div>
    </>
  )
}
