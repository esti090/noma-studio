import Item from './Item.jsx'

function ItemList({ items, onSelect }) {
  return (
    <div className="product-grid">
      {items.map(product => <Item key={product.id} product={product} onSelect={onSelect} />)}
    </div>
  )
}

export default ItemList
