import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import 'bootstrap/dist/css/bootstrap.min.css'
import './index.css'
import './lab6.css'
import { App } from './App'
import { store } from './store/store'
import './lab7.css'

if (import.meta.env.MODE === 'pages') {
  const manifest = document.createElement('link')
  manifest.rel = 'manifest'
  manifest.href = `${import.meta.env.BASE_URL}app.webmanifest`
  document.head.append(manifest)

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      void navigator.serviceWorker.register(
        `${import.meta.env.BASE_URL}service-worker.js`,
      ).catch((error: unknown) => console.error('PWA service worker registration failed', error))
    })
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}><App /></Provider>
  </StrictMode>,
)
