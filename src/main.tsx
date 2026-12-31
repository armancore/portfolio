import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App'
import DeferredVercelTelemetry from './components/analytics/DeferredVercelTelemetry'
import { SITE_ORIGIN } from './routes'

const rootElement = document.getElementById('root')
if (!rootElement) throw new Error('Root element #root is missing from index.html')

const tree = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
    <DeferredVercelTelemetry />
  </StrictMode>
)

if (rootElement.hasChildNodes()) {
  hydrateRoot(rootElement, tree)
} else {
  createRoot(rootElement).render(tree)
}

// Cloudflare Web Analytics, on the live site only. The token is public.
if (window.location.origin === SITE_ORIGIN) {
  const beacon = document.createElement('script')
  beacon.type = 'module'
  beacon.src = 'https://static.cloudflareinsights.com/beacon.min.js'
  beacon.dataset.cfBeacon = JSON.stringify({ token: 'f086b0ba12284a7fb5c7af0f7a8e05e1' })
  document.head.append(beacon)
}
