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
- `Item.jsx`: presenta la imagen, nombre, categoría, descripción y precio en euros.
- `public/products/`: ilustraciones SVG locales, sin dependencias de servidores externos.

Flujo: getProducts → Promise (2 segundos) → setItems → ItemList → Item.

Para comprobarlo, ejecuta npm run dev y recarga la página: primero aparece “Cargando productos…” y después las ocho tarjetas. En desarrollo, StrictMode puede repetir el efecto para detectar problemas; la limpieza evita actualizar el estado de una ejecución descartada. No se utiliza ninguna API real ni Firebase todavía.
