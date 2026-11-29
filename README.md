# La Barrera de Eryndor — web

Sitio estático (sin servidor, sin base de datos). Se puede abrir haciendo doble clic en `index.html`.

## Publicar gratis en GitHub Pages
1. Crea un repositorio **público** en GitHub (por ejemplo `eryndor`).
2. Sube el contenido de esta carpeta (arrastrando los archivos en "Add file → Upload files").
3. En el repositorio: Settings → Pages → Source: *Deploy from a branch* → Branch: `main` / carpeta `/ (root)` → Save.
4. En un minuto la web estará en `https://TU-USUARIO.github.io/eryndor/`.

Como el repositorio es público, **cualquiera puede leer el código y los datos**: no metas aquí nada que no quieras que vean los jugadores.

## Mapa
`data/mapa.js` contiene solo los territorios de los estados y la posición de su capital. No incluye rutas, ciudades ni nada más del archivo de Azgaar. La imagen de fondo es `img/mapa-biomas.png`.

## Vídeo de introducción
Está en `videos/intro.mp4` (con portada `videos/intro.jpg`) y se carga desde `data/videos.js`. GitHub admite hasta 25 MB por archivo al subirlo desde el navegador y 100 MB desde git.

## Añadir vídeos
Sube cada vídeo a YouTube (puede ser "no listado") y pega su ID en `data/videos.js`. Para un archivo propio, ponlo en `videos/` y escribe su ruta (por ejemplo `videos/intro.mp4`).
Claves disponibles: `inicio`, `mundo`, `religion`, `pueblos`, `naciones`, `historia`, y por ficha: `pueblo:anor`, `historia:ruptura`…

## Estructura
- `data/` contiene todo el contenido (dioses, pueblos, naciones, historia, mundo).
- `js/app.js` es la lógica; `css/style.css` el aspecto.
- `manifest.webmanifest` y `sw.js` hacen que se pueda instalar como app y leer sin conexión.
