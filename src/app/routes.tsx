import { Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from '../components/layout/AppLayout'
import { ProtectedRoute } from '../features/auth/ProtectedRoute'
import { LoginPage } from '../features/auth/LoginPage'
import { AboutPage } from '../features/about/AboutPage'
import { ResourcePage } from '../features/resources/ResourcePage'
import { resources } from '../features/resources/config'

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/about" element={<AboutPage />} />
          {resources.map((r) => (
            <Route key={r.table} path={`/${r.table}`} element={<ResourcePage key={r.table} resource={r} />} />
          ))}
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/about" replace />} />
    </Routes>
  )
}
