# Portfolio · Pablo Manuel Mota García

Portfolio personal de desarrollador web con estética cyberpunk minimalista y una escena 3D interactiva que reacciona al cursor y al scroll.

**Demo:** https://mi-portfolio-fawn.vercel.app/

<!-- Añade una captura: ![Captura del portfolio](./public/captura.png) -->

## Tecnologías

- [Next.js](https://nextjs.org) (App Router) y React
- [Three.js](https://threejs.org), [React Three Fiber](https://r3f.docs.pmnd.rs) y [drei](https://github.com/pmndrs/drei) para la escena 3D
- [GSAP](https://gsap.com) y [Motion](https://motion.dev) para las animaciones
- [Tailwind CSS](https://tailwindcss.com) para los estilos
- [Lucide](https://lucide.dev) para los iconos

## Cómo ejecutarlo

Necesitas Node 20 o superior.

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

Para generar la versión de producción:

```bash
npm run build
npm start
```

## Cómo personalizarlo

- **Contenido** (nombre, formación, stack, experiencia, proyectos y enlaces): `src/data/portfolio.js`
- **Foto:** `public/foto.jpg`
- **Escena 3D:** `src/components/Scene.jsx`
- **Secciones e interfaz:** `src/components/Portfolio.jsx`
- **Colores y tipografías:** `src/app/globals.css` y `src/app/layout.js`

## Estructura

```
src/
├── app/            # layout, página y estilos globales
├── components/     # Portfolio (interfaz) y Scene (3D)
└── data/           # contenido del portfolio
public/             # foto y recursos estáticos
```

## Despliegue

La forma más sencilla es [Vercel](https://vercel.com/new): importa el repositorio de GitHub y se despliega sin configuración adicional.

## Contacto

- Correo: pablomotaa2005@gmail.com
- [GitHub](https://github.com/paablomotaa)
- [LinkedIn](https://www.linkedin.com/in/pablo-mota-malaga)
