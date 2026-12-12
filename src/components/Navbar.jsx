import CartWidget from './CartWidget.jsx'

function Navbar({ categories }) {
  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Navegación principal">
        <span className="brand">NOMA<span className="brand-accent">.</span><small>STUDIO</small></span>
        <ul className="nav-categories">
          {categories.map((category) => (
            <li key={category}><span>{category}</span></li>
          ))}
        </ul>
        <CartWidget />
      </nav>
    </header>
  )
}

export default Navbar
