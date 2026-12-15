---
type: especificacion
status: aplicado
updated: 2026-12-15
tags:
  - fic/ingenieria
  - fic/despliegue
---

# Plan de implementación de Intercultural Connections V3

**Aprobado** por el objetivo de Codex del 15 de diciembre de 2026. La aplicación se implementa en `Landing/`. La versión pública inicial tiene cinco páginas principales y siete fichas de servicio por idioma.

| Fase | Entregable y criterio de aceptación |
| --- | --- |
| Fuentes | Revisar portada, 24 diapositivas físicas y notas del portafolio 2027. Mantener trazabilidad de oferta, seis públicos, contacto y arte. Conservar los originales. |
| Marca y UX | Imagotipo plural con fondo blanco y protección, Montserrat local, paleta HEX del manual y diseño editorial responsive. Clasificar fotografías en copias de trabajo. Usar fotografía institucional si el encuadre y el permiso lo permiten, y una ilustración fotográfica si falta una portada adecuada. |
| Implementación | Exportar 24 rutas públicas, español raíz e inglés en `/en/`. Selector recíproco por ruta, navegación móvil, siete fichas, seis públicos y CTA de WhatsApp. Conservar el lockfile. Separar modelos bilingües, vistas y control de menú. |
| Verificación | Instalar desde lockfile, ejecutar tipos, build, rutas directas, 404, pruebas de navegación y axe. Inspeccionar teclado, contraste, movimiento reducido, reflujo y árbol accesible. Registrar el lector asistivo empleado y cualquier limitación. Medir Lighthouse móvil en páginas representativas y registrar CWV de laboratorio y el estado de campo. |
| Publicación | Entregar `Landing/apps/web/out/`, evidencia, mapa inicial de legados y procedimiento Ubuntu/Nginx con retorno y verificación bajo 302. Toda ejecución en producción requiere autorización expresa. |

La portada dirige a organizaciones que necesitan diseñar, ejecutar o articular proyectos. WhatsApp autorizado es el único canal con vigencia pública confirmada para esta versión. Las secciones ampliadas dependen de evidencia, permisos y traducción revisada. Ver [[wiki/PENDING_INFORMATION|pendientes]], [[wiki/BRAND_GUIDELINES|marca]] y [[wiki/ARCHITECTURE|arquitectura]].

El [[wiki/VALIDATION|registro de validación]] documenta la entrega local. Los casos de proyecto y las autorizaciones de publicación siguen el circuito editorial de [[wiki/PENDING_INFORMATION|pendientes]].
