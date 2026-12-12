import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import ItemListContainer from './components/ItemListContainer.jsx'
import ItemDetailContainer from './components/ItemDetailContainer.jsx'

const categories = ['Decoración', 'Iluminación', 'Textiles', 'Cerámica']

function App() {
  const [selectedId, setSelectedId] = useState(null)
  function selectProduct(id) {
    setSelectedId(id)
    window.scrollTo(0, 0)
  }

  return (
    <>
      <Navbar categories={categories} />
      {selectedId === null
        ? <ItemListContainer greeting="Bienvenidos a NOMA Studio" onSelect={selectProduct} />
        : <ItemDetailContainer key={selectedId} productId={selectedId} onBack={() => selectProduct(null)} />}
    </>
  )
}

export default App
