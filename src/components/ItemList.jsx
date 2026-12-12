import Item from './Item.jsx'

function ItemList({ items }) {
  return (
    <div className="product-grid">
      {items.map(product => <Item key={product.id} product={product} />)}
    </div>
  )
}

export default ItemList
