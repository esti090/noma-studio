import { useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useCart } from '../context/CartContext.jsx'

export default function AuthPage({ registration = false }) {
  const { user, loading, login, register, error: sessionError } = useAuth()
  const location = useLocation()
  const { cart } = useCart()
  const checkout = location.state?.from === '/checkout' || (registration && cart.length > 0)
  const destination = checkout ? '/checkout' : '/'
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  async function submit(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const email = String(data.get('email')).trim()
    const password = String(data.get('password'))
    if (!email || event.currentTarget.elements.namedItem('email').validity.typeMismatch) {
      return setError('Introduce un correo válido, por ejemplo nombre@ejemplo.com.')
    }
    if (password.length < 6) return setError('La contraseña debe tener al menos seis caracteres.')
    setBusy(true)
    setError('')
    try { await (registration ? register : login)(email, password) }
    catch (e) {
      const messages = {
        'auth/network-request-failed': 'No hay conexión con Firebase. Comprueba tu conexión e inténtalo de nuevo.',
        'auth/operation-not-allowed': 'El acceso por correo está desactivado. Contacta con la tienda.',
        'auth/invalid-email': 'Revisa la dirección de correo.',
        'auth/email-already-in-use': 'Este email ya está registrado.', 'auth/invalid-credential': 'Email o contraseña incorrectos.', 'auth/weak-password': 'La contraseña debe tener al menos seis caracteres.', 'auth/too-many-requests': 'Demasiados intentos. Prueba más tarde.' }
      setError(messages[e.code] || (e.code ? 'No se pudo completar la autenticación.' : 'No se pudo iniciar la sesión. Inténtalo de nuevo.'))
    } finally { setBusy(false) }
  }
  if (loading) return <main className="form-page" role="status">Validando sesión…</main>
  if (user) return <Navigate to={destination} replace />
  return <main className="form-page"><h1>{registration ? 'Crear cuenta' : 'Iniciar sesión'}</h1>
    {checkout && <p>Al acceder podrás continuar con tu pedido.</p>}
    <form className="shop-form" noValidate onSubmit={submit} onChange={() => setError('')}>
      <label>Email<input name="email" type="email" autoComplete="email" required /></label>
      <label>Contraseña<input name="password" type="password" autoComplete={registration ? 'new-password' : 'current-password'} minLength={6} required aria-describedby="password-help" /></label>
      <small id="password-help">La contraseña debe tener al menos 6 caracteres.</small>
      {(error || sessionError) && <p role="alert">{error || sessionError}</p>}
      <button className="purchase-button" disabled={busy}>{busy ? 'Procesando…' : registration ? 'Registrarme' : 'Entrar'}</button>
    </form>
    <Link to={registration ? '/login' : '/register'} state={checkout ? { from: '/checkout' } : location.state}>{registration ? 'Ya tengo cuenta' : 'Crear una cuenta'}</Link>
  </main>
}
