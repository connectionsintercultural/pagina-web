# Intercultural Connections V3

Sitio institucional de la Fundación Intercultural Connections. Español en `/` e inglés en `/en/`. Proyectos se conserva en `/proyectos/` y su equivalente está en `/en/projects/`. Requiere Node.js 24.24.0 y pnpm 11.25.0 para trabajar localmente.

```sh
pnpm install --frozen-lockfile
pnpm typecheck
pnpm build
pnpm preview
```

La previsualización escucha en [127.0.0.1:4173](http://127.0.0.1:4173/). Publica el contenido de `apps/web/out/` en el servidor de archivos. Las reglas de Nginx están en [deploy/nginx](deploy/nginx/) y el [procedimiento autorizado](../wiki/DEPLOYMENT.md) incluye respaldo, 302, 301 y retorno.

## Pruebas

```sh
pnpm exec playwright install chromium
pnpm test
pnpm audit:mobile
```

`FIC_CHROME_CHANNEL=chrome` permite ejecutar Playwright con Chrome instalado. `FIC_BASE_URL` permite apuntar Playwright y Lighthouse a una copia estática ya servida. Los informes se escriben en `.technical/`.

## Estructura

- `packages/content/` contiene modelos, traducciones y la tabla de rutas.
- `packages/ui/` contiene los componentes visuales compartidos.
- `apps/web/src/app/` define rutas, idiomas y exportación SEO. `views/` implementa las vistas y `apps/web/public/scripts/navigation.js` mejora el menú con Escape y devolución de foco.
- `asset-library/` es la biblioteca local de trabajo. La [ficha de medios](../wiki/MEDIA_LIBRARY.md) documenta los originales en `DOCS/`, el catálogo y los derivados públicos.
