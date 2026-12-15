---
type: especificacion
status: implementada-con-medicion-pendiente-de-campo
updated: 2026-12-15
tags:
  - fic/seo
  - fic/accesibilidad
  - fic/rendimiento
---

# SEO, accesibilidad y rendimiento

## SEO técnico

- Exporta HTML semántico para cada ruta. Usa URLs semánticas, enlaces internos, metadatos individuales, título y descripción propios, y una canónica HTTPS con `www.interculturalconnections.org`.
- Genera `sitemap.xml` con las URLs canónicas publicadas. Entrega `robots.txt` coherente con la etapa del sitio y las URLs indexables. Ajusta Open Graph por ruta y comprueba que sus imágenes y URLs existan.
- Usa datos estructurados Schema.org válidos y respaldados por el contenido visible. Verifica cada campo institucional antes de incluirlo. Evita prometer posiciones o resultados SEO.
- Aplica `lang` al documento y `hreflang` recíproco entre traducciones completas, con URL propia, canónica coherente y retorno al equivalente. Registra el estado de cada idioma en el [[wiki/CONTENT_INVENTORY|inventario]].
- Levanta un mapa de URLs antiguas con destino equivalente, respuesta esperada y evidencia de prueba. Valida errores 404 reales, ausencia de bucles y cadenas evitables, estado del sitemap y redirecciones por ruta con el [[wiki/DNS_AND_ROLLBACK|plan de DNS y retorno]].

## Accesibilidad

Objetivo **WCAG 2.2 AA**. Usa regiones semánticas, jerarquía de encabezados, texto alternativo descriptivo para imágenes informativas y alternativas vacías para decoración. Prueba teclado, foco y orden de navegación, controles con nombre accesible, lector de pantalla, zoom, reflujo, contraste y `prefers-reduced-motion`.

Complementa la evaluación automatizada con comprobaciones manuales de rutas y flujos críticos. Documenta navegador, lector de pantalla, ruta, condiciones y resultados. Usa Lighthouse como señal adicional y comprueba la conformidad con los criterios WCAG aplicables.

## Rendimiento móvil

| Indicador | Objetivo |
| --- | --- |
| LCP | ≤ 2,5 s |
| INP | ≤ 200 ms |
| CLS | ≤ 0,1 |
| Lighthouse | ≥ 95 en Performance, Accessibility, Best Practices y SEO, cada categoría por separado |

Optimiza imágenes AVIF y WebP antes de publicar, genera tamaños adecuados para pantallas distintas y declara dimensiones. Reserva la carga diferida para imágenes secundarias. Sirve Montserrat local y reduce JavaScript del cliente. La prueba previa usa rutas representativas de la exportación y condiciones móviles reproducibles. Registra condiciones, mediciones de laboratorio y, cuando haya datos de campo suficientes, Core Web Vitals al percentil 75. Mantén explícita la disponibilidad de INP de campo.

Requisitos del [[wiki/sources/BRIEF_PROYECTO|proyecto]]. Referencias consultadas el 7 de diciembre de 2026 en [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/), [Web Vitals](https://web.dev/articles/vitals) y [Google Search Central sobre versiones localizadas](https://developers.google.com/search/docs/specialty/international/localized-versions).

## Aplicación y evidencia

La exportación revisada contiene 26 URLs canónicas, hreflang ES/EN recíproco y x-default en español. El catálogo genera sitemap y rutas, y `robots.txt` enlaza el sitemap público. El Schema.org de Organización incluye nombre, URL y marca autorizada. Open Graph usa el imagotipo sobre blanco y metadatos por página.

Consultar [[wiki/VALIDATION|laboratorio y medición de campo]] y [[wiki/LEGACY_URLS|URLs heredadas]]. [Definición y umbrales de Web Vitals](https://web.dev/articles/vitals).
