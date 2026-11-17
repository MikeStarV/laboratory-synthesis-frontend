import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { TabBar } from './components/TabBar'
import { AddPage } from './pages/AddPage'
import { AuthPage } from './pages/AuthPage'
import { CatalogPage } from './pages/CatalogPage'
import { FeedPage } from './pages/FeedPage'

export function App() {
  return (
    <HashRouter>
      <div className="phone-frame">
        <Routes>
          <Route path="/" element={<CatalogPage />} />
          <Route path="/feed" element={<FeedPage />} />
          <Route path="/feed/:synthesisId" element={<FeedPage />} />
          <Route path="/add" element={<AddPage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <TabBar />
      </div>
    </HashRouter>
  )
}
