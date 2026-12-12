import ItemCount from './ItemCount.jsx'

const currency = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' })

function ItemDetail({ product }) {
  return (
    <article className="product-detail">
      <img className="detail-image" src={import.meta.env.BASE_URL + product.img.replace(/^\//, '')} alt={product.name} width="360" height="400" />
      <div className="detail-info">
        <p className="product-category">{product.category}</p>
        <h1>{product.name}</h1>
        <p className="detail-price">{currency.format(product.price)}</p>
        <p className="detail-description">{product.description}</p>
        <p className="detail-stock">{product.stock > 0 ? product.stock + ' unidades disponibles' : 'Agotado'}</p>
        <ItemCount key={product.id} stock={product.stock} />
      </div>
    </article>
  )
}

export default ItemDetail
