import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'
import { ProtectedRoute } from '@/components/layout/ProtectedRoute'
import { PublicLayout } from '@/components/layout/PublicLayout'
import { ToastProvider } from '@/components/ui'
import { AuthProvider } from '@/lib/auth'
import Dashboard from '@/pages/Dashboard'
import Home from '@/pages/Home'
import Login from '@/pages/Login'
import NotFound from '@/pages/NotFound'
import Placeholder from '@/pages/Placeholder'

/**
 * Route map. Mirror the reference site's URLs here.
 * Also keep scripts/screenshot.mjs ROUTES in sync so submission screenshots cover every screen.
 */
export default function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<PublicLayout />}>
              <Route index element={<Home />} />
            </Route>
            <Route path="/login" element={<Login />} />
            <Route element={<ProtectedRoute />}>
              <Route path="/app" element={<AppLayout />}>
                <Route index element={<Dashboard />} />
                <Route path="projects" element={<Placeholder title="Projects" />} />
                <Route path="team" element={<Placeholder title="Team" />} />
                <Route path="reports" element={<Placeholder title="Reports" />} />
                <Route path="settings" element={<Placeholder title="Settings" />} />
              </Route>
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </AuthProvider>
  )
}
