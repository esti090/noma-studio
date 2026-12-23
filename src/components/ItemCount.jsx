import { useState } from 'react'

function ItemCount({ stock, onAdd }) {
  const [quantity, setQuantity] = useState(0)
  const selected = Math.min(quantity, stock)
  return (
    <div className="quantity-selector">
      <span className="quantity-selector__label">Cantidad</span>
      <div className="quantity-selector__controls">
        <button className="quantity-selector__button" type="button" aria-label="Reducir cantidad" disabled={selected <= 0} onClick={() => setQuantity(q => Math.max(0, Math.min(q, stock) - 1))}>−</button>
        <output className="quantity-selector__value" aria-live="polite">{selected}</output>
        <button className="quantity-selector__button" type="button" aria-label="Aumentar cantidad" disabled={selected >= stock} onClick={() => setQuantity(q => Math.min(stock, q + 1))}>+</button>
      </div>
      <button className="purchase-button" type="button" disabled={selected <= 0} onClick={() => { onAdd(selected); setQuantity(0) }}>Agregar al carrito</button>
    </div>
  )
}

export default ItemCount
