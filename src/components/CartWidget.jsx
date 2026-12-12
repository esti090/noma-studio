import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

function CartWidget() {
  const { totalItems: itemCount } = useCart()

  return (
    <Link to="/cart" className="cart-widget" aria-label={`Carrito: ${itemCount} productos`}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M2 3h3l3 13h11l3-10H6" />
        <circle cx="9" cy="21" r="1" />
        <circle cx="18" cy="21" r="1" />
      </svg>
      <span className="cart-count" aria-hidden="true">{itemCount}</span>
    </Link>
  )
}

export default CartWidget
