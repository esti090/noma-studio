import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import ItemCount from './ItemCount.jsx'

const currency = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' })

function ItemDetail({ product }) {
  const { cart, addItem } = useCart()
  const inCart = cart.find(item => item.id === product.id)?.quantity ?? 0
  const remaining = Math.max(0, product.stock - inCart)
  return (
    <article className="product-detail">
      <img className="detail-image" src={import.meta.env.BASE_URL + product.img.replace(/^\//, '')} alt={product.name} width="360" height="400" />
      <div className="detail-info">
        <p className="product-category">{product.category}</p>
        <h1>{product.name}</h1>
        <p className="detail-price">{currency.format(product.price)}</p>
        <p className="detail-description">{product.description}</p>
        <p className="detail-stock">{product.stock > 0 ? product.stock + ' unidades disponibles' : 'Agotado'}</p>
        <ItemCount key={product.id} stock={remaining} onAdd={quantity => addItem(product, quantity)} />
        {inCart > 0 && <p role="status">{inCart} unidades en tu carrito. <Link to="/cart">Ver carrito</Link></p>}
        {remaining === 0 && <p>No quedan unidades adicionales disponibles.</p>}
      </div>
    </article>
  )
}

export default ItemDetail
