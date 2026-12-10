import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'

export function AppLayout() {
  return (
    <div className="shell">
      <Sidebar />
      <main className="content"><Outlet /></main>
    </div>
  )
}
