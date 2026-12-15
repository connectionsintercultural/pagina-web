---
type: inventario
status: vigente
updated: 2026-12-15
tags:
  - fic/marca
  - fic/fuentes
---

# Biblioteca fotográfica de V3

**Verificado.** Se inspeccionaron las 22 fotos de `DOCS/FOTOS/` y se copiaron con nombres descriptivos a `Landing/asset-library/`. El archivo local `Landing/asset-library/catalogo.csv` enlaza nombres originales, copias, SHA-256 y uso. El script `Landing/scripts/catalog-photos.ps1` reproduce la biblioteca a partir de los originales de solo lectura y comprueba el hash de las copias existentes. Las categorías son inmersión exterior, talleres, encuentros, retratos y auditorio. Los nombres describen la escena visible. La fecha incluida en el nombre original no acredita la fecha, sede ni programa de la actividad.

| Uso | Procedencia y alcance |
| --- | --- |
| Portada inicial, antecedente | Ilustración editorial generada con ImageGen integrado, 15 de diciembre de 2026. Máster local en `Landing/asset-library/diseno-de-proyectos-editorial-ia.png`. La revisión de portada usa un encuadre horizontal nuevo. |
| Inicio y Nosotros | [[DOCS/FOTOS/IMG-20241031-WA0009 (7).jpg\|Detalle de un taller aportado por la Fundación]]. El objetivo autoriza usar fotos adecuadas. Se publica el recorte de las manos dibujando que evita rostros y otros datos identificables. Derivados WebP de 480 y 720 px con metadatos de origen eliminados. |
| Marca y Open Graph | Imagotipo de la portada de la edición 2027 con transparencia conservada en WebP sin pérdida y una composición sobre blanco para la vista social. Véase la [[wiki/sources/PORTAFOLIO_2027|ficha de fuente]]. |
| Fotografías restantes | Archivo local para futuras revisiones. La publicación exige comprobar contexto y permisos de participantes, especialmente en actividades con menores. |

Los materiales de `DOCS/IMAGENES/` incluyen una presentación educativa, notas de prensa y el folleto Camp Calcio Italiano. Los siete archivos en `DOCS/VIDEOS/` son insumos históricos. El portafolio contiene fotografías adicionales de educación y experiencias internacionales (diapositivas físicas 10–11, 14–20). Quedan como fuentes de consulta. La exportación pública incluye exclusivamente los derivados aprobados o ilustrativos aquí detallados.

## Prompt del recurso de portada

> Use case: photorealistic-natural. Single portrait 4:5 editorial hero photo for a Colombian foundation's website, depicting the concept of collaborative project design. In a bright, understated workshop space in the Colombian Caribbean, three fictional adult Colombian professionals around a light wood table work together on a printed map and simple project notes. Candid, mid-conversation, engaged and understated, different ages, charcoal and cream clothing with one muted cobalt shirt. Foreground participant seen from behind at the lower left, coworkers mid-frame, favor natural hand gestures, documentary editorial photography, soft afternoon daylight through tall windows, subtle background foliage, warm wood and deep indigo palette, high-end institutional annual-report visual. Subjects centered and slightly high for mobile cropping; preserve the lower-left portion for a small overlay on the website. No typography, logos, legible text, watermarks, corporate stock-photo posing or dramatic effects.

## Revisión de portada

La imagen anterior es un antecedente de diseño. El hero revisado usa una ilustración editorial horizontal nueva, generada con ImageGen integrado y acreditada en pantalla. Máster `Landing/asset-library/alianzas-territoriales-editorial-ia.png`. Salida local en AVIF y WebP, encuadre horizontal de 960/1536 px y encuadre móvil de 540/800 px. La primera imagen adjunta a la revisión se conserva como `Landing/asset-library/simbolo-fic-favicon.png` y genera el PNG cuadrado del sitio. Los recursos se reproducen con `Landing/scripts/prepare-revision-media.mjs`.

> Generate a wide horizontal 3:2 photograph for a full bleed homepage hero for Fundación Intercultural Connections of Valledupar, Colombia. Photorealistic, high-end documentary editorial photograph, not a web mockup. Capture a collaborative project workshop in a contemporary Colombian Caribbean community venue with warm natural window light, olive foliage through the windows, and a dark architectural interior in deep blue-grey. Frame a woman with naturally curly hair in a light linen shirt mid-conversation, a man in a cobalt shirt and an older woman with short hair leaning into the work, all adults, natural expressions, candid gestures, papers and a topographic printed map on the right side of the table. People and active storytelling entirely in the RIGHT 55 percent of the image, strongest face around x=72%, y=40%, ample breathing room at top, foreground and window light, with darker soft-focus empty space at LEFT for white text added later. Lower contrast at far left, rich shadows, realistic warm skin tones and muted blue hues at right. Sharp focal subjects, cinematic but credible. Do not include legible words, any lettering, flags, brands, logos, overlays, watermarks or design elements. A documentary-style concept image, no implication that it documents an actual named project. Envision a widescreen 1440×640 crop centered on the adults’ faces and the work surface.
