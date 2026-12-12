import { useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import { NavLink } from 'react-router-dom'
import CartWidget from './CartWidget.jsx'

function Navbar({ categories }) {
  const { user, loading, logout } = useAuth()
  const [error, setError] = useState('')
  async function handleLogout() { try { setError(''); await logout() } catch { setError('No se pudo cerrar sesión.') } }
  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Navegación principal">
        <NavLink to="/" end className="brand" aria-label="NOMA Studio, inicio">NOMA<span className="brand-accent">.</span><small>STUDIO</small></NavLink>
        <ul className="nav-categories">
          {categories.map((category) => (
            <li key={category.id}><NavLink to={`/category/${category.id}`}>{category.name}</NavLink></li>
          ))}
        </ul>
        <div className="nav-account">
          {loading ? <span>Validando sesión…</span> : user ? <><span>{user.email}</span><button className="back-button" onClick={handleLogout}>Cerrar sesión</button></> : <NavLink to="/login">Iniciar sesión</NavLink>}
          {error && <span role="alert">{error}</span>}
          <CartWidget />
        </div>
      </nav>
    </header>
  )
}

export default Navbar
