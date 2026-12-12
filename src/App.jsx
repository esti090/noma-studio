import Navbar from './components/Navbar.jsx'
import ItemListContainer from './components/ItemListContainer.jsx'

const categories = ['Decoración', 'Iluminación', 'Textiles', 'Cerámica']

function App() {
  return (
    <>
      <Navbar categories={categories} />
      <ItemListContainer greeting="Bienvenidos a NOMA Studio" />
    </>
  )
}

export default App
