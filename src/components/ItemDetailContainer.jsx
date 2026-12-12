import { useEffect, useState } from 'react'
import { getProductById } from '../services/getProductById.js'
import ItemDetail from './ItemDetail.jsx'

function ItemDetailContainer({ productId, onBack }) {
  const [product, setProduct] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    setLoading(true)
    setError(null)
    setProduct(null)
    getProductById(productId)
      .then(data => { if (active) setProduct(data) })
      .catch(err => { if (active) setError(err.message) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [productId])

  return (
    <main className="detail-container">
      <button className="back-button" type="button" onClick={onBack}>← Volver a la colección</button>
      {loading ? <p role="status">Cargando producto…</p> :
        error ? <p role="alert">{error}</p> :
        product && <ItemDetail product={product} />}
    </main>
  )
}

export default ItemDetailContainer
