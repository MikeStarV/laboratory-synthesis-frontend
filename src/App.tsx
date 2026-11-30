import { HashRouter, Link, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { TabBar } from './components/TabBar'
import { AddPage } from './pages/AddPage'
import { AuthPage } from './pages/AuthPage'
import { CatalogPage } from './pages/CatalogPage'
import { FeedPage } from './pages/FeedPage'

export function App() {
  return (
    <HashRouter>
      <SynthesisPages />
    </HashRouter>
  )
}

function SynthesisPages() {
  const { pathname } = useLocation()
  return (
      <div className="phone-frame">
        {pathname !== '/settings' && (
          <Link className="lab-settings-link" to="/settings" aria-label="Настройки" title="Настройки">⚙</Link>
        )}
        <Routes>
          <Route path="/" element={<CatalogPage />} />
          <Route path="/feed" element={<FeedPage />} />
          <Route path="/feed/:synthesisId" element={<FeedPage />} />
          <Route path="/add" element={<AddPage />} />
          <Route path="/auth" element={import.meta.env.MODE === 'pages' ? <Navigate to="/" replace /> : <AuthPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <TabBar />
      </div>
  )
}

function SettingsPage() {
  return (
    <main className="catalog-screen">
      <header className="catalog-heading"><h1>Настройки</h1></header>
      <div className="settings-actions">
        <Link className="btn theme-button" to="/">Вернуться в каталог</Link>
        {import.meta.env.MODE !== 'pages' &&
          <Link className="btn btn-outline-light" to="/auth?mode=register">Регистрация</Link>}
      </div>
    </main>
  )
}
