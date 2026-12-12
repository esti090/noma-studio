import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

const money = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' })

export default function Cart() {
  const { cart, removeItem, clear, totalItems, totalPrice } = useCart()
  return (
    <main className="cart-page">
      <p className="eyebrow">TU SELECCIÓN</p>
      <h1>Tu carrito</h1>
      {cart.length === 0 ? (
        <div className="cart-empty">
          <h2>Tu carrito está vacío</h2>
          <p>Descubre pequeños detalles para transformar tu hogar.</p>
          <Link className="return-link" to="/">Explorar colección</Link>
        </div>
      ) : (
        <div className="cart-layout">
          <section aria-label="Productos seleccionados">
            {cart.map(item => (
              <article className="cart-row" key={item.id}>
                <img src={import.meta.env.BASE_URL + item.img.replace(/^\//, '')} alt={item.name} />
                <div><Link to={`/item/${item.id}`}>{item.name}</Link><p>{money.format(item.price)} / unidad · Cantidad: {item.quantity}</p><button className="back-button" onClick={() => removeItem(item.id)}>Eliminar</button></div>
                <strong>{money.format(item.price * item.quantity)}</strong>
              </article>
            ))}
            <button className="back-button" onClick={clear}>Vaciar carrito</button>
          </section>
          <aside className="cart-summary">
            <h2>Resumen de compra</h2>
            <p>{totalItems} unidades</p>
            <div className="cart-total"><span>Total</span><strong>{money.format(totalPrice)}</strong></div>
            <button className="purchase-button" disabled>Finalizar compra</button>
            <p>Checkout disponible en el próximo módulo.</p>
            <Link to="/">Seguir comprando</Link>
          </aside>
        </div>
      )}
    </main>
  )
}
