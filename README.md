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

Los componentes se organizan dentro de src/components. Las categorías son estáticas por ahora; no hay navegación real, catálogo, carrito funcional ni Firebase. Estas funcionalidades se incorporarán en próximos módulos.

El historial conserva la primera pre-entrega de configuración inicial.
