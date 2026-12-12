import { useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function AuthPage({ registration = false }) {
  const { user, loading, login, register, error: sessionError } = useAuth()
  const location = useLocation()
  const destination = location.state?.from === '/checkout' ? '/checkout' : '/'
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  async function submit(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setBusy(true); setError('')
    try { await (registration ? register : login)(String(data.get('email')).trim(), String(data.get('password'))) }
    catch (e) {
      const messages = { 'auth/email-already-in-use': 'Este email ya está registrado.', 'auth/invalid-credential': 'Email o contraseña incorrectos.', 'auth/weak-password': 'La contraseña debe tener al menos seis caracteres.', 'auth/too-many-requests': 'Demasiados intentos. Prueba más tarde.' }
      setError(messages[e.code] || (e.code ? 'No se pudo completar la autenticación.' : e.message))
    } finally { setBusy(false) }
  }
  if (loading) return <main className="form-page" role="status">Validando sesión…</main>
  if (user) return <Navigate to={destination} replace />
  return <main className="form-page"><h1>{registration ? 'Crear cuenta' : 'Iniciar sesión'}</h1>
    <form className="shop-form" onSubmit={submit}>
      <label>Email<input name="email" type="email" autoComplete="email" required /></label>
      <label>Contraseña<input name="password" type="password" autoComplete={registration ? 'new-password' : 'current-password'} minLength={6} required /></label>
      {(error || sessionError) && <p role="alert">{error || sessionError}</p>}
      <button className="purchase-button" disabled={busy}>{busy ? 'Procesando…' : registration ? 'Registrarme' : 'Entrar'}</button>
    </form>
    <Link to={registration ? '/login' : '/register'} state={location.state}>{registration ? 'Ya tengo cuenta' : 'Crear una cuenta'}</Link>
  </main>
}
