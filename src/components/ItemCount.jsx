import { useState } from 'react'

function ItemCount({ stock }) {
  const [quantity, setQuantity] = useState(0)
  return (
    <div className="quantity-selector">
      <span>Cantidad</span>
      <div className="quantity-controls">
        <button type="button" aria-label="Reducir cantidad" disabled={quantity <= 0} onClick={() => setQuantity(q => Math.max(0, q - 1))}>−</button>
        <output aria-live="polite">{quantity}</output>
        <button type="button" aria-label="Aumentar cantidad" disabled={quantity >= stock} onClick={() => setQuantity(q => Math.min(stock, q + 1))}>+</button>
      </div>
    </div>
  )
}

export default ItemCount
