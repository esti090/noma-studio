# NOMA Studio

NOMA Studio es la base de un e-commerce de decoración y objetos de diseño minimalista. En esta primera pre-entrega se configura la aplicación y se organiza su estructura inicial, sin productos, carrito ni checkout.

## Tecnologías

- React 19
- JavaScript (JSX)
- Vite 6
- Node.js y npm
- Git y GitHub

## Requisitos

Node.js 20.19+ o 22.12+ y npm.

## Instalación y ejecución

```bash
git clone https://github.com/esti090/noma-studio.git
cd noma-studio
npm install
npm run dev
```

Abre la dirección local indicada por Vite (habitualmente `http://localhost:5173`).

Para generar el proyecto de producción:

```bash
npm run build
```

## Estructura

- `public/`: recursos estáticos futuros.
- `src/main.jsx`: punto de entrada de React.
- `src/App.jsx`: componente raíz.
- `src/components/Header.jsx`: componente inicial que muestra el título de la tienda.
- `src/styles.css`: estilos propios mínimos.

Este proyecto se ampliará posteriormente con catálogo, rutas, carrito, checkout y Firebase.
