# Imágenes y videos

Una carpeta por proyecto: `marketplace-b2b/`, `portal-proveedores/`, `app-entregas/`.
Después de copiar un archivo, poné su ruta en `src` del ítem correspondiente en `src/data/projects.ts`
(por ejemplo `src: '/media/marketplace-b2b/hero.webp'`). Mientras `src` esté vacío se ve el placeholder.

Recomendado:

- Imágenes: WebP, 2× del tamaño en pantalla (portada de caso 2880 × 1620, funcionalidades 1440 × 920).
- Videos: MP4 (H.264) o WebM, 5–10 s, sin audio, < 3 MB, con `poster` (un frame en WebP).
- Datos de prueba en las capturas: nada de nombres de clientes, emails o teléfonos reales.
