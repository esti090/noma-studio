# NOMA Studio

E-commerce de decoración y objetos de diseño minimalista desarrollado con React 19 y Vite.

## Tecnologías

- React 19 y JavaScript (JSX)
- Vite 6
- CSS tradicional (Flexbox y media queries)
- Node.js, npm, Git y GitHub

## Instalación y ejecución

Recomendado: Node.js 20.19+ o 22.12+ y npm.

```bash
git clone https://github.com/esti090/noma-studio.git
cd noma-studio
npm install
npm run dev
```

Abre la dirección indicada por Vite (habitualmente http://localhost:5173).
Para compilar: `npm run build`.

## Checkpoint 2: estructura y layout

- **App.jsx**: compone la interfaz y pasa las props categories y greeting.
- **Navbar.jsx**: muestra el branding y las categorías de productos recibidas por props, e integra CartWidget.
- **CartWidget.jsx**: muestra un icono SVG y un contador estático de 0 productos.
- **ItemListContainer.jsx**: recibe greeting y lo renderiza en un h1 centrado.
- **styles.css**: define los estilos propios y el layout adaptable.
- **main.jsx**: punto de entrada de React.

Los componentes se organizan dentro de src/components. Las categorías son estáticas por ahora; no hay navegación real, carrito funcional ni Firebase. Estas funcionalidades se incorporarán en próximos módulos.

El historial conserva la primera pre-entrega de configuración inicial.

## Checkpoint 3: listado dinámico y flujo asíncrono

- `src/mock/products.js`: ocho productos con id, name, title, price, category, img, image, stock y description.
- `src/mock/asyncMock.js`: exporta getProducts(), una Promise local que resuelve una copia del catálogo mediante setTimeout tras 2000 ms.
- `ItemListContainer.jsx`: inicializa items con useState([]), llama a getProducts con async/await dentro de useEffect con dependencias vacías y actualiza items mediante setItems. Gestiona carga, error y catálogo vacío.
- `ItemList.jsx`: recibe items por props y usa map con key={product.id}.
- `Item.jsx`: presenta la imagen, nombre, categoría y precio en euros (la descripción pasa al detalle en el checkpoint 4).
- `public/products/`: ilustraciones SVG locales, sin dependencias de servidores externos.

Flujo: getProducts → Promise (2 segundos) → setItems → ItemList → Item.

Para comprobarlo, ejecuta npm run dev y recarga la página: primero aparece “Cargando productos…” y después las ocho tarjetas. En desarrollo, StrictMode puede repetir el efecto para detectar problemas; la limpieza evita actualizar el estado de una ejecución descartada. No se utiliza ninguna API real ni Firebase todavía.

## Checkpoint 4: detalle de producto

- `src/services/getProductById.js`: busca por ID con find y devuelve una Promise que resuelve tras 500 ms o rechaza si no existe.
- `ItemDetailContainer.jsx`: administra carga, error y producto con useEffect y useState; delega la presentación.
- `ItemDetail.jsx`: muestra imagen, nombre, categoría, precio, descripción y stock.
- `ItemCount.jsx`: componente independiente que recibe stock por props y limita la cantidad entre cero y el stock disponible.
- `App.jsx`: selecciona temporalmente el ID mediante estado; el botón Ver detalle abre cada producto y Volver a la colección regresa al catálogo. React Router queda para el siguiente módulo.

El contador no existía en el repositorio anterior, por lo que se incorpora como componente independiente en este checkpoint y se utiliza desde ItemDetail. El carrito sigue siendo estático.

GitHub Pages: https://esti090.github.io/noma-studio/ (requiere activar GitHub Actions en Settings > Pages).

## Checkpoint 5: navegación completa

React Router DOM 7 con BrowserRouter y basename de Vite. Layout compartido con Navbar, CartWidget, Footer y Outlet. Rutas: /, /category/:id, /item/:id y * (NotFound). Las categorías usan identificadores decoracion, iluminacion, textiles y ceramica. El listado filtra los datos asíncronos cuando cambia el parámetro; el detalle usa useParams y getProductById. NavLink y Link evitan recargas completas; useNavigate permite volver al catálogo. Los IDs desconocidos muestran NotFound.

GitHub Pages copia index.html a 404.html durante el despliegue para permitir recargas y accesos directos a rutas SPA (el servidor puede responder HTTP 404 aunque React renderice la vista correcta). El carrito global y Firebase quedan pendientes.

## Checkpoint 6: carrito funcional

CartContext y CartProvider mantienen el estado global en memoria. useCart expone addItem, removeItem, clear, isInCart, totalItems y totalPrice. Las actualizaciones son inmutables y las cantidades acumuladas no superan el stock. ItemCount envía la cantidad a ItemDetail; CartWidget enlaza a /cart y muestra la suma de unidades. Cart presenta subtotales, total, eliminación, vaciado y estado vacío. Finalizar compra es un placeholder deshabilitado. El estado se conserva entre rutas, no al recargar. Firebase y checkout real quedan pendientes.

## Checkpoint 7: Firebase

SDK Firebase 11, Cloud Firestore y Authentication email/contraseña. Copia .env.example a .env y rellena las seis variables VITE_FIREBASE_* con la configuración de tu aplicación web de Firebase. Ejecuta npm install y npm run dev. Habilita Firestore y Email/Password en Firebase Console, publica firestore.rules y autoriza esti090.github.io y localhost (para desarrollo) en Authentication. Para GitHub Pages, añade las seis variables con sus nombres exactos en Settings > Secrets and variables > Actions > Variables y ejecuta Deploy NOMA Studio. No publiques .env ni claves de cuentas de servicio.

Colección products: documentos con ID estable (por ejemplo jarron), campos name, title, description, price (number), category (string), img, image, stock (number). El archivo seed/products.json contiene los ocho documentos para carga manual desde consola. No se usa el mock en tiempo de ejecución. Colección orders: { userId, email, buyer: { name, phone, address, city }, items: [{ id, name, price, quantity }], total, createdAt: serverTimestamp() }. Las reglas permiten lectura pública de productos, escritura de órdenes autenticadas propias y lectura exclusiva del propietario. El checkout registra pedidos académicos, sin cobro ni descuento de stock en servidor. Para producción real se necesita validación de precios y stock en backend.

AuthContext observa onAuthStateChanged; /login y /register gestionan cuentas, /checkout requiere sesión y carrito no vacío. La confirmación muestra el ID de Firestore y limpia el carrito solo tras addDoc exitoso. Configuración de proyecto Firebase, publicación de reglas, carga inicial y pruebas reales pendientes hasta disponer del proyecto activo.
