import { NavLink } from 'react-router-dom'
import { useAuth } from '../../features/auth/useAuth'
import { resources } from '../../features/resources/config'
import { icons } from './icons'

export function Sidebar() {
  const { session, signOut } = useAuth()
  const email = session?.user.email ?? ''

  return (
    <aside className="sidebar">
      <div className="brand">
        <img className="brand-mark" src="/favicon.svg" alt="" />
        <div>
          <strong>Portfolio CMS</strong>
          <small>hazielgmz.vercel.app</small>
        </div>
      </div>

      <nav>
        <NavLink to="/about">{icons.about}Sobre mí</NavLink>
        {resources.map((r) => (
          <NavLink key={r.table} to={`/${r.table}`}>{icons[r.table]}{r.title}</NavLink>
        ))}
      </nav>

      <div className="user">
        <a className="site-link" href="https://hazielgmz.vercel.app" target="_blank" rel="noreferrer">Ver portfolio ↗</a>
        <div className="user-row">
          <span className="avatar">{email[0]?.toUpperCase()}</span>
          <span className="email" title={email}>{email}</span>
          <button className="icon-btn" onClick={signOut} title="Cerrar sesión" aria-label="Cerrar sesión">{icons.logout}</button>
        </div>
      </div>
    </aside>
  )
}
