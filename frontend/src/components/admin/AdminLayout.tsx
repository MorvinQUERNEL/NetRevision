import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'

export function AdminLayout() {
  return (
    <div
      style={{
        display: 'flex',
        minHeight: '100vh',
        background: 'var(--bg-primary)',
      }}
    >
      <Sidebar />
      <main
        style={{
          flex: 1,
          padding: '32px 40px',
          overflowY: 'auto',
          minWidth: 0,
        }}
      >
        <Outlet />
      </main>
    </div>
  )
}
