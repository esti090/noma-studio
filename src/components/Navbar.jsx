import { NavLink } from 'react-router-dom'
import CartWidget from './CartWidget.jsx'

function Navbar({ categories }) {
  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Navegación principal">
        <NavLink to="/" end className="brand" aria-label="NOMA Studio, inicio">NOMA<span className="brand-accent">.</span><small>STUDIO</small></NavLink>
        <ul className="nav-categories">
          {categories.map((category) => (
            <li key={category.id}><NavLink to={`/category/${category.id}`}>{category.name}</NavLink></li>
          ))}
        </ul>
        <CartWidget />
      </nav>
    </header>
  )
}

export default Navbar
