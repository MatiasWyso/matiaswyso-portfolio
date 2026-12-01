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

## Deploy: GitHub Pages + dev.ar

dev.ar admite un solo registro DNS (A o CNAME) y no tiene proxy: el certificado HTTPS lo emite GitHub Pages.

1. El repo tiene que ser **público** (GitHub Pages gratis no publica repos privados).
2. GitHub → repo → **Settings → Pages** → Source: **GitHub Actions**.
3. Cada push a `main` corre `.github/workflows/deploy.yml` (build + publicación). Se puede ver en la pestaña **Actions**.
4. En **Settings → Pages → Custom domain** poner `matiaswyso.dev.ar` y guardar.
5. En [home.dev.ar/dashboard](https://home.dev.ar/dashboard) cargar el CNAME `matiaswyso.github.io` (sin `https://` ni barras).
6. Cuando GitHub termine de emitir el certificado, activar **Enforce HTTPS** y tocar "Verificar ahora" en dev.ar.

`scripts/spa-routes.mjs` copia `index.html` a cada ruta de caso y a `404.html`, para que `/proyectos/<slug>` funcione al entrar directo.
`vercel.json` queda por si en algún momento se vuelve a Vercel.

Recordá confirmar el espacio de dev.ar cada 3 meses por mail.
