---
type: inventario
status: verificado-con-pendientes
updated: 2026-12-15
tags:
  - fic/seo
  - fic/despliegue
---

# Mapa de URLs heredadas

**Verificado, 15 de diciembre de 2026.** Se leyeron por HTTPS el [índice WP](https://www.interculturalconnections.org/wp-sitemap.xml) y sus seis sitemaps subordinados. Publicaban 51 entradas en total. Una entrada del sitemap indica una URL declarada en el origen, sin acreditar su respuesta individual. La raíz sin `www` y la portada con `www` terminaban en la portada histórica. La migración autorizada deberá capturar nuevamente el estado y completar las rutas fuera del índice.

## Destinos para el sitio V3

Las rutas conservadas reciben 200. El `map` de Nginx cubre cada equivalencia con y sin barra final y conserva parámetros en una sola redirección a la ruta canónica. El ensayo usa 302. El cambio a 301 requiere la validación y autorización de [[wiki/DNS_AND_ROLLBACK|DNS y retorno]].

| Ruta heredada en www | Destino V3 | Respuesta de ensayo |
| --- | --- | --- |
| `/` | `/` | 200 |
| `/nosotros/` | `/nosotros/` | 200 |
| `/proyectos/` | `/proyectos/` | 200 |
| `/contactos-2/` | `/contacto/` | 302 → 200 |
| `/programas/` | `/servicios/` | 302 → 200 |
| `/detalles-del-programa/` | `/servicios/` | 302 → 200 |
| `/apoyo-a-colegios-bilingues/` | `/servicios/educacion-y-bilinguismo/` | 302 → 200 |
| `/proyectos-de-educacion-bilingue/` | `/servicios/educacion-y-bilinguismo/` | 302 → 200 |
| `/laboratorios-de-innovacion/` | `/servicios/educacion-y-bilinguismo/` | 302 → 200 |
| `/campamentos-de-inmersion-bilingue/` | `/servicios/educacion-y-bilinguismo/` | 302 → 200 |
| `/preparacion-para-pruebas-saber-11o/` | `/servicios/educacion-y-bilinguismo/` | 302 → 200 |
| `/english-together/` | `/servicios/educacion-y-bilinguismo/` | 302 → 200 |
| `/educacion-bilingue/` | `/servicios/educacion-y-bilinguismo/` | 302 → 200 |
| `/innovacion-bilingue/` | `/servicios/educacion-y-bilinguismo/` | 302 → 200 |
| `/formacion-empresarial/` | `/servicios/desarrollo-empresarial/` | 302 → 200 |
| `/competitividad-y-productividad/` | `/servicios/desarrollo-empresarial/` | 302 → 200 |
| `/desarrollo-empresarial/` | `/servicios/desarrollo-empresarial/` | 302 → 200 |
| `/estudios-para-politicas-publicas/` | `/servicios/investigacion-aplicada/` | 302 → 200 |
| `/proyectos-de-desarrollo-comunitario/` | `/servicios/desarrollo-territorial/` | 302 → 200 |
| `/cultura-y-turismo/` | `/servicios/conexiones-e-internacionalizacion/` | 302 → 200 |

## Entradas sin equivalente publicado

| Entradas del índice WP | Respuesta V3 en el ensayo | Criterio de revisión |
| --- | --- | --- |
| `/proyectos-detallados/`, `/areas-de-impacto/`, `/area-de-impacto-detallada/` | 404 | La sección general tiene ruta directa. Evaluar equivalencias cuando existan fichas específicas para los contenidos históricos. |
| `/socioeconomia-y-cultura/`, `/medioambiente-y-deportes/` | 404 | Los contenidos transversales requieren una equivalencia editorial específica. |
| `/noticias/`, `/blog-post-2024/` y variantes `-2`, `-3`, `-4` | 404 | V3 aún no publica noticias. |
| `/equipo/`, `/detalles-equipo/` y seis fichas individuales | 404 | Mantener las rutas de personas en el inventario WP autorizado. Revisar consentimiento y roles con FIC. |
| `/donaciones/` | 404 | No se ha definido una acción equivalente. |
| `/elementor-hf/footer/`, `/category/` (3), `/tag/` (7) y `/author/admin/` | 404 | Archivos de plantilla, taxonomía y autor de WordPress. |
| `/wp-sitemap.xml` y mapas WP descendientes | 404 | El sitemap público de V3 está en `/sitemap.xml`. |

## Rutas y servicios protegidos

El origen de Colombia Hosting conserva las instalaciones y ficheros históricos, cPanel, webmail y correo. Inventariar v1, v2, ubicaciones administrativas, retos TLS, medios externos y dependencias de host antes de habilitar una redirección en el raíz. La lista de exclusiones debe reflejar las rutas reales verificadas. No convertir comodines ni errores 404 en redirecciones a la portada. Ver [[wiki/DEPLOYMENT|procedimiento]] y [[wiki/PENDING_INFORMATION|pendientes]].
