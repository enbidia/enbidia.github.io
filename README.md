# Sitio web de ENBIDIA

Sitio informativo del laboratorio ENBIDIA (FCV, ESPOL). Es estático (HTML, CSS y JavaScript, sin dependencias ni compilación) y está pensado para GitHub Pages. No ejecuta análisis: cada herramienta enlaza a su repositorio.

## Publicar en GitHub Pages

1. En la organización `ENBIDIA-ESPOL`, crea un repositorio **público** llamado `enbidia-espol.github.io`.
2. Sube el **contenido** de esta carpeta a la raíz del repositorio, de modo que `index.html` quede en el primer nivel.
3. En **Settings → Pages**, elige *Deploy from a branch*, rama `main`, carpeta `/ (root)`.
4. En unos minutos el sitio estará en `https://enbidia-espol.github.io`.

Con otro nombre de repositorio también funciona, porque las rutas son relativas. La dirección sería `https://enbidia-espol.github.io/NOMBRE/`.

## Verlo en tu equipo

Abre `index.html` con doble clic. No necesita servidor.

## Cambios frecuentes

| Qué | Dónde |
|---|---|
| Enlaces a los repositorios | `REPOS` en `assets/js/site.js` |
| Publicar IMAP-Calc | escribe su enlace en `REPOS.imap`; "Próximamente" cambia solo a "Ver en GitHub" |
| Menú, cabecera y pie | `assets/js/site.js` |
| Servicios, equipo y contacto | `index.html` |
| Mostrar publicaciones | sección comentada en `index.html` |
| Colores | variables al inicio de `assets/css/site.css` |

## Reportes de ejemplo

`ejemplos/` contiene reportes generados por HPV-PipeSeq y PrimerCheck v0.24.1 a partir de **datos simulados**. No incluyas ahí datos de pacientes ni secuencias de GISAID.
