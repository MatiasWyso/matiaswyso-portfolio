# matiaswyso.dev.ar

Portafolio estático de Matías Wysoczanski. React + TypeScript + Vite, sin librerías extra.
Diseño: Penpot, "Page 3".

## Correr en local

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # genera dist/
npm run preview    # sirve dist/
```

## Dónde se edita cada cosa

| Qué | Archivo |
| --- | --- |
| Nombre, email, links, CV, trayectoria, stack | `src/data/site.ts` |
| Proyectos y casos de estudio | `src/data/projects.ts` |
| Colores, tipografías, layout | `src/styles/global.css` |
| Imágenes y videos | `public/media/<slug>/` (ver `public/media/README.md`) |
| Currículum | `public/cv/Matias-Wysoczanski-CV.pdf` |

Rutas: `/` y `/proyectos/<slug>` (`marketplace-b2b`, `portal-proveedores`, `app-entregas`).
El router está en `src/router.tsx`; `vercel.json` redirige todas las rutas a `index.html`.

### Antes de publicar

- Completar `linkedin` y `github` en `src/data/site.ts`.
- Subir el CV a `public/cv/`.
- Revisar los textos de funcionalidades y desafíos en `projects.ts`.
- Métricas: están ocultas (`showMetrics: false`). Activarlas solo con permiso de Farmu.
- Capturas: usar datos de prueba (sin nombres de clientes, emails ni teléfonos reales).

## Deploy: Vercel + dev.ar

dev.ar admite **un solo registro DNS** (A o CNAME) y no tiene proxy, así que el TLS lo pone Vercel.

1. Subir el proyecto a GitHub e importarlo en [vercel.com](https://vercel.com) (detecta Vite solo: build `npm run build`, output `dist`).
2. En Vercel → Project → Settings → Domains → agregar `matiaswyso.dev.ar`.
3. En [home.dev.ar/dashboard](https://home.dev.ar/dashboard) cargar un **CNAME** con el valor que muestra Vercel
   (normalmente `cname.vercel-dns.com`), **sin** `https://` ni barras.
4. Si Vercel pide verificación, pegar el código en el campo que aparece en el panel de dev.ar
   (arma el TXT `_vercel` solo y lo borra a las 24 h).
5. Esperar a que Vercel marque el dominio como válido; el certificado HTTPS se emite automáticamente.

Si el espacio tenía una redirección heredada, hay que eliminarla antes de cargar el CNAME (no pueden convivir).
Recordá confirmar el espacio cada 3 meses por mail.
