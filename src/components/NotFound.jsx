import { Link } from 'react-router-dom'

export default function NotFound({ message = 'No encontramos la página que buscas.' }) {
  return (
    <main className="not-found">
      <p className="eyebrow">ERROR 404</p>
      <h1>Página no encontrada</h1>
      <p>{message}</p>
      <Link className="return-link" to="/">Volver a la colección</Link>
    </main>
  )
}
