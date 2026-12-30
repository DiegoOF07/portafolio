# Portafolio de Diego Flores

Mi portafolio, bilingüe (español e inglés), con estética de terminal y HUD retro: un automapa como índice, una mira que enmarca los proyectos y una pantalla de resultados al final del recorrido.

**En línea:** https://diego-o-flores-portfolio.netlify.app

## Stack

Vue 3 · TypeScript · Vite · vue-router · Swiper. Sin framework de CSS. Se publica en Netlify.

## Desarrollo

Requiere Node (versión en `.nvmrc`) y pnpm.

```bash
pnpm install
pnpm dev       # servidor de desarrollo
pnpm test      # pruebas con node --test
pnpm build     # verificación de tipos y build de producción
pnpm preview   # sirve el build
```

## Estructura

```
build/            genera el HTML de /en y de cada proyecto, con su vista previa para redes
design/           fuentes SVG de las portadas para redes
public/og/        portada de cada proyecto (1200×630)
src/data/         proyectos, stack y secciones (textos en los dos idiomas)
src/i18n/         textos de la interfaz y rutas por idioma
src/lib/          lógica pura, sin Vue, cubierta por las pruebas
src/composables/  estado y eventos del navegador
src/components/   tarjetas, automapa, mira, linterna, pantalla de resultados
src/pages/        inicio y detalle de proyecto
tests/            pruebas de la lógica, los metadatos y el contraste de color
```

## Decisiones

- **El idioma sale de la URL**, no del navegador: `/` en español y `/en` en inglés.
- **Un texto sin traducir no compila:** cada campo lleva `{ es, en }`.
- **El contraste se prueba:** los tests leen los colores de `style.css` y exigen WCAG AA.
- **El progreso de la visita se queda en el navegador** (`sessionStorage`); no se envía nada.
