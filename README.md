# Gustavo Copara · Project Manager

Portal profesional: página personal, galería de proyectos y una página por proyecto (empezando por **Orbit**, el tracker de portafolio que diseñé).

- Sitio estático, sin dependencias ni base de datos.
- `index.html`: página personal (perfil, cifras, proyectos destacados, trayectoria, formación y contacto).
- `proyectos/index.html`: galería de proyectos.
- `proyectos/orbit/index.html`: caso de Orbit con su demo.
- `estilos.css`: estilos compartidos por todas las páginas.
- `animaciones.js`: animaciones del inicio y la galería (respetan "reducir movimiento" del sistema).
- `ilustraciones.js`: ilustraciones isométricas de las tarjetas de servicios.
- `og/`: imágenes de vista previa para LinkedIn.

## Sumar un proyecto
1. Agrega un objeto a la lista `PROYECTOS` en `proyectos/datos.js` (con `destacado: true` también aparece en el inicio).
2. Crea su página en `proyectos/<id>/index.html` (copia la de Orbit como base) y su portada.

## Foto y CV
Sube `foto.png` (mejor sin fondo: se recorta sobre el título del afiche) y `cv.pdf` a la raíz, y escribe sus rutas en `PERFIL` dentro del `<script>` de `index.html`.

## Publicar en Vercel
1. En vercel.com → **Add New → Project** → importa este repositorio.
2. Framework Preset: **Other** → **Deploy**.
3. Cada cambio en `main` se publica solo.
