import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="site-footer">
      <Link to="/" className="footer-brand">NOMA Studio</Link>
      <span>Objetos para habitar mejor.</span>
      <span>Proyecto académico · {new Date().getFullYear()}</span>
    </footer>
  )
}
