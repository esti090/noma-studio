const currency = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' })

function Item({ product }) {
  return (
    <article className="product-card">
      <img src={import.meta.env.BASE_URL + product.img.replace(/^\//, '')} alt={product.name} width="360" height="400" loading="lazy" />
      <div className="product-info">
        <p className="product-category">{product.category}</p>
        <h3>{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <p className="product-price">{currency.format(product.price)}</p>
      </div>
    </article>
  )
}

export default Item
