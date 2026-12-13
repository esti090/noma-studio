import { AuthProvider } from './context/AuthContext.jsx'
import { CartProvider } from './context/CartContext.jsx'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles.css'
import { configured } from './firebase/config.js'

// Keep old Pages bookmarks working when that build has no Firebase settings.
const base = '/noma-studio/'
if (!configured && window.location.hostname === 'esti090.github.io' &&
    window.location.pathname.startsWith(base)) {
  const route = window.location.pathname.slice(base.length)
  const target = new URL('https://noma-studio-pi.vercel.app/')
  target.pathname = '/' + route
  window.location.replace(target.href)
} else {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <AuthProvider><CartProvider><App /></CartProvider></AuthProvider>
    </StrictMode>,
  )
}
