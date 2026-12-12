import { useState, useRef } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useCart } from '../context/CartContext.jsx'
import { createOrder } from '../services/orders.js'

export default function Checkout() {
  const { user, loading } = useAuth()
  const { cart, totalPrice, clear } = useCart()
  const [orderId, setOrderId] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const pending = useRef(false)
  async function submit(event) {
    event.preventDefault()
    if (pending.current || !user || !cart.length) return
    const data = new FormData(event.currentTarget)
    const buyer = Object.fromEntries(['name','phone','address','city'].map(key => [key, String(data.get(key) || '').trim()]))
    if (Object.values(buyer).some(v => !v) || !/^\+?[\d\s()-]{7,20}$/.test(buyer.phone) || buyer.phone.replace(/\D/g,'').length < 7) { setError('Revisa los datos de entrega.'); return }
    pending.current = true; setBusy(true); setError('')
    try { const id = await createOrder(buyer, cart); setOrderId(id); clear() }
    catch { setError('No se pudo registrar la orden. Tu carrito se conserva. Inténtalo de nuevo.') }
    finally { pending.current = false; setBusy(false) }
  }
  if (orderId) return <main className="form-page"><h1>Compra registrada</h1><p role="status">ID de tu orden: <strong>{orderId}</strong></p><Link to="/">Volver a la colección</Link></main>
  if (loading) return <main className="form-page" role="status">Validando sesión…</main>
  if (!user) return <Navigate to="/login" state={{ from: '/checkout' }} replace />
  if (!cart.length) return <Navigate to="/cart" replace />
  return <main className="form-page"><h1>Finalizar compra</h1><p>{user.email}</p>
    <ul>{cart.map(p => <li key={p.id}>{p.name} × {p.quantity}</li>)}</ul>
    <p>Total: {totalPrice.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' })}</p>
    <form className="shop-form" onSubmit={submit}>
      <label>Nombre y apellido<input name="name" required autoComplete="name" /></label>
      <label>Teléfono<input name="phone" type="tel" required autoComplete="tel" /></label>
      <label>Dirección<input name="address" required autoComplete="street-address" /></label>
      <label>Ciudad<input name="city" required autoComplete="address-level2" /></label>
      {error && <p role="alert">{error}</p>}
      <button className="purchase-button" disabled={busy}>{busy ? 'Registrando…' : 'Confirmar pedido'}</button>
      <small>Proyecto académico: no se realiza ningún cobro.</small>
    </form>
  </main>
}
