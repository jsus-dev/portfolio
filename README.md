# jsus.dev — Portfolio

Portafolio personal de Jesus Urcia, hecho con React + Vite, Tailwind CSS v4, HeroUI y Motion.

## Correr el proyecto

```bash
npm install
npm run dev      # desarrollo en http://localhost:5173
npm run build    # versión final en /dist
```

## Dónde se edita cada cosa

| Qué | Dónde |
|---|---|
| Nombre, roles del texto animado, links, email, WhatsApp | `src/data/profile.js` → `profile`, `links` |
| Texto de About, datos personales y estadísticas | `src/data/profile.js` → `about` |
| Experiencia y estudios | `src/data/profile.js` → `experience`, `education` |
| Servicios | `src/data/profile.js` → `services` |
| Tecnologías del carrusel | `src/data/profile.js` → `technologies` (IDs de skillicons.dev) |
| Cuentas de GitHub y textos de proyectos | `src/data/profile.js` → `github` |
| Foto del hero | `src/assets/profile.webp` |
| CV | `public/cv.pdf` |
| Imagen al compartir el link | `public/og-image.png` (1200 × 630 px) |

## Proyectos desde GitHub

La sección de proyectos lee los repos públicos de **jsus-dev** y **jsusurcia** y muestra
solo los que tienen el topic `portfolio`.

En cada repo que quieras mostrar (engranaje ⚙️ de *About* en GitHub):

1. **Topics**: `portfolio` + una categoría (`web`, `mobile`, `backend`, `data` o `academic`)
   + las tecnologías (`react`, `flask`, `java`…). Estas últimas se muestran como etiquetas.
2. **Description**: la descripción de la tarjeta (en inglés).
3. **Website**: si el proyecto está desplegado, aparece el botón "Live demo".
4. **Imagen**: sube una captura llamada `preview.png` a la raíz del repo (ideal 1280 × 720).

Si quieres otro título o descripción sin tocar el repo, usa `github.overrides` en `profile.js`.
La respuesta de GitHub se guarda 1 hora en el navegador para no pasar el límite de la API.

## Formulario de contacto

1. Crea una clave gratis en https://web3forms.com con tu correo.
2. Copia `.env.example` como `.env` y pega la clave en `VITE_WEB3FORMS_KEY`.
3. En Vercel o Netlify agrega la misma variable en *Environment Variables*.

Sin la clave, el formulario abre el correo del visitante con el mensaje ya escrito.
