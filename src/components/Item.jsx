import { Link } from 'react-router-dom'
const currency = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' })

// BEM: bloque .product-card, elementos .product-card__* y modificador .product-card--agotado
function Item({ product }) {
  const cardClass = product.stock === 0 ? 'product-card product-card--agotado' : 'product-card'
  return (
    <article className={cardClass}>
      <img className="product-card__image" src={import.meta.env.BASE_URL + product.img.replace(/^\//, '')} alt={product.name} width="360" height="400" loading="lazy" />
      <div className="product-card__body">
        <p className="product-card__category">{product.category}</p>
        <h3 className="product-card__title">{product.name}</h3>
        <p className="product-card__price">{currency.format(product.price)}</p>
        <Link className="product-card__link" to={`/item/${product.id}`} aria-label={`Ver detalle de ${product.name}`}>Ver detalle →</Link>
      </div>
    </article>
  )
}

export default Item
