import { useEffect, useState } from 'react'
import { getProducts } from '../mock/asyncMock.js'
import ItemList from './ItemList.jsx'

function ItemListContainer({ greeting, onSelect }) {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true

    async function loadProducts() {
      try {
        const products = await getProducts()
        if (active) setItems(products)
      } catch {
        if (active) setError('No se han podido cargar los productos.')
      } finally {
        if (active) setLoading(false)
      }
    }

    loadProducts()
    return () => { active = false }
  }, [])

  return (
    <main className="item-list-container">
      <div className="catalog-intro">
        <p className="eyebrow">OBJETOS PARA HABITAR MEJOR</p>
        <h1>{greeting}</h1>
        <p className="intro">Diseño cotidiano, materiales honestos y pequeños detalles que transforman tu hogar.</p>
      </div>
      <section className="catalog" aria-labelledby="catalog-title" aria-busy={loading}>
        <div className="catalog-heading">
          <h2 id="catalog-title">Nuestra colección</h2>
          {!loading && !error && <span>{items.length} productos</span>}
        </div>
        {loading ? (
          <p className="catalog-status" role="status">Cargando productos…</p>
        ) : error ? (
          <p className="catalog-status" role="alert">{error}</p>
        ) : items.length === 0 ? (
          <p className="catalog-status">No hay productos disponibles.</p>
        ) : (
          <ItemList items={items} onSelect={onSelect} />
        )}
      </section>
    </main>
  )
}

export default ItemListContainer
