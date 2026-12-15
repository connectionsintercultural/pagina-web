---
type: registro
status: verificado-localmente
updated: 2026-12-15
tags:
  - fic/seo
  - fic/accesibilidad
  - fic/rendimiento
  - fic/despliegue
---

# Validación local de Intercultural Connections V3

La [[wiki/HOME_REVISION|revisión bilingüe]] del 15 de diciembre de 2026 exporta 26 rutas canónicas, el 404, robots y sitemap. La unidad de publicación es `Landing/apps/web/out/`. El [artefacto revisado](../Landing/.technical/intercultural-connections-v3-revision.tar.gz) contiene 146 archivos comprobados byte a byte contra esa salida. [SHA-256 de la revisión](../Landing/.technical/SHA256-revision.txt).

| Comprobación | Resultado |
| --- | --- |
| Compilación | Node.js 24.24.0 LTS y pnpm 11.25.0. Tipos estrictos y exportación correctos. Lockfile de la instalación congelada sin cambios en la revisión visual. |
| Playwright y axe | 68/68 en Chrome 159, escritorio y Pixel 7 emulado, sin omisiones ni infracciones axe en los ámbitos analizados. Incluye reciprocidad de idioma, navegación por teclado, foco, Escape, reflujo sin JavaScript, pausa y reanudación del carrusel, movimiento reducido, favicon, medios, casos, redes, contacto y 404. [Informe de la revisión](../Landing/.technical/playwright-revision.json). |
| Ventana al 100 % | Se verificó que la portada y su acción principal caben completas y que el comienzo de la ficha alcanza a mostrar la oferta y su primer punto en ES/EN, a 1280 × 720, 1440 × 900 y 390 × 844. El contenido continúa en desplazamiento normal. |
| Diseño | Capturas de [Inicio escritorio](../Landing/.technical/screens/inicio-desktop.png), [Inicio móvil](../Landing/.technical/screens/inicio-mobile.png), [tarjetas de servicios](../Landing/.technical/screens/servicios-bento.png), [ficha en inglés](../Landing/.technical/screens/ficha-en.png) y [Proyectos](../Landing/.technical/screens/proyectos.png), [pie ES en escritorio](../Landing/.technical/screens/footer-es.png) y [pie EN en móvil](../Landing/.technical/screens/footer-en.png). Se recorrió el enlace de Inicio a CRECE en ambos idiomas. |
| Contacto | Correo, teléfono y enlace de WhatsApp coinciden con la web publicada. Anteriormente se verificó HTTP 200 de WhatsApp tras redirección con el número correcto. La suite intercepta el clic para evitar el envío. Se comprobaron los enlaces públicos de redes desde el pie. |
| SEO | 26 URLs canónicas HTTPS con `www`, hreflang recíproco, x-default español, Open Graph y metadatos por ruta, datos institucionales y favicon. `/proyectos/` se conserva como ruta directa. |
| Nginx | Binario oficial 1.30.9 en Windows, loopback. `nginx -t` correcto y 69 comprobaciones HTTP. Diecisiete equivalencias devuelven 302 con o sin barra, conservan parámetros y llegan a 200. Rutas, medios y 404 correctos. El ensayo con Ubuntu/TLS queda para el destino autorizado. [Informe de Nginx](../Landing/.technical/nginx-smoke.json). |
| Habilidad | `emil-design-eng` se detectó desde la raíz y guio la interacción. Revisión y MIT en [[wiki/DECISIONS|D-014]]. |

## Mediciones de laboratorio de la revisión

Lighthouse 13.8.0 con Chrome 159, Moto G Power emulado, CPU 4×, 150 ms de RTT simulado y 1.638,4 kbps. Todas las rutas se midieron por HTTP en loopback. [Informe y configuración](../Landing/.technical/lighthouse/summary.json).

| Ruta | Rendimiento | Accesibilidad | Buenas prácticas | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| [Inicio](../Landing/.technical/lighthouse/inicio.html) | 99 | 100 | 100 | 100 | 1,89 s | 0 | 4 ms |
| [Home](../Landing/.technical/lighthouse/en.html) | 99 | 100 | 100 | 100 | 1,89 s | 0 | 8 ms |
| [Servicios](../Landing/.technical/lighthouse/servicios.html) | 100 | 100 | 100 | 100 | 1,21 s | 0 | 0 ms |
| [Education, training and bilingual learning](../Landing/.technical/lighthouse/en--services--education-and-bilingual-learning.html) | 100 | 100 | 100 | 100 | 1,06 s | 0 | 0 ms |
| [Contacto](../Landing/.technical/lighthouse/contacto.html) | 100 | 100 | 100 | 100 | 1,05 s | 0 | 0 ms |
| [Proyectos](../Landing/.technical/lighthouse/proyectos.html) | 100 | 100 | 100 | 100 | 1,06 s | 0 | 0 ms |

**Interacción de laboratorio.** Chromium Event Timing en Pixel 7 emulado con CPU 4× registró siete toques de apertura y cierre del menú. El mayor fue de 136 ms. Es un flujo concreto de laboratorio. [Evidencia](../Landing/.technical/interaction-timing.json).

## Primera entrega local

La primera exportación incluyó 24 rutas canónicas. Pasaron 58 pruebas de Playwright/axe y 67 comprobaciones de Nginx. El LCP de la portada tras optimizar la carga fue 1,96 s. Se conserva el [paquete de la primera entrega](../Landing/.technical/intercultural-connections-v3.tar.gz) con su [SHA-256](../Landing/.technical/SHA256SUMS.txt).

Con Narrador de Windows activo se observó en Chrome el salto al contenido y el foco siguiente sobre la acción principal. El entorno no permitió capturar las locuciones. La revisión actual repitió las pruebas de teclado y árbol accesible con Playwright.

## Mediciones de campo

**P-012 pendiente.** V3 carece de tráfico de producción para medir LCP, INP y CLS al percentil 75. Ver [[wiki/SEO_STRATEGY|objetivos]] y la [guía de Web Vitals](https://web.dev/articles/vitals).

El [[wiki/DEPLOYMENT|procedimiento de publicación y retorno]] y el [[wiki/LEGACY_URLS|mapa de legados]] detallan las pruebas de infraestructura autorizadas.
