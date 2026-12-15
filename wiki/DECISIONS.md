---
type: registro
status: vigente
updated: 2026-12-15
tags:
  - fic/decisiones
---

# Registro de decisiones

Fecha inicial de las decisiones 2026-12-07. Las aprobaciones se originan en el [[wiki/sources/BRIEF_PROYECTO|brief del usuario]]. Este registro enlaza el detalle operativo de cada acuerdo. Si un acuerdo cambia, conserva el registro anterior con el estado «Sustituido» y referencia su sucesor.

| ID | Estado | Decisión y fundamento | Efecto |
| --- | --- | --- | --- |
| D-001 | Aprobado | Frontend multipágina estático con Next.js App Router, React, TypeScript estricto, Tailwind CSS, pnpm Workspaces y MVC. La producción debe ser portable a Nginx. | [[wiki/ARCHITECTURE\|Arquitectura]] |
| D-002 | Aprobado | Usar manual FIC 2025, Montserrat y la paleta HEX. El HEX conserva el azul profundo de la muestra frente al RGB impreso. | [[wiki/BRAND_GUIDELINES\|Marca]] |
| D-003 | Sustituido por D-011 | Preparar español e inglés, utilizar fuentes institucionales verificadas y excluir contenido incompleto de la publicación. La oferta vigente se consolidará con el portafolio 2026. | [[wiki/CONTENT_INVENTORY\|Contenido]] |
| D-004 | Aprobado | Canónica con `www`, WCAG 2.2 AA y objetivos móviles especificados en el brief. | [[wiki/SEO_STRATEGY\|SEO, accesibilidad y rendimiento]] |
| D-005 | Aprobado | Contacto mediante canales autorizados y preparación local de mensajes. El sitio estático no procesa ni almacena solicitudes. | [[wiki/ARCHITECTURE#Límites y aceptación\|Límites técnicos]] |
| D-006 | Aprobado como estrategia | Servir V3 desde Ubuntu/Nginx en Impulso Empresarial. Mantener raíz y servicios heredados en Colombia Hosting. Cambiar solo el registro de `www` y pasar de 302 a 301 tras verificar. La ejecución requiere autorización expresa. | [[wiki/DNS_AND_ROLLBACK\|DNS y retorno]] |
| D-007 | Aprobado | Aplicar Spec-Driven Development, pruebas automatizadas y una wiki incremental estilo LLM Wiki en Obsidian, con revisión de conocimiento por interacción. | [[AGENTS\|Reglas y esquema]] |
| D-008 | Sustituido por D-010 | La configuración inicial usaba la raíz como bóveda y alojaba las notas dentro de `DOCS/`. | [[wiki/log\|Registro inicial]] |
| D-009 | Sustituido por D-012 | Mantener el nombre plural en textos y validar los logos antes de publicar. El arte adjunto difiere del manual por la palabra final. | [[wiki/BRAND_GUIDELINES#Hallazgo en los archivos adjuntos\|Discrepancia del imagotipo]] |
| D-010 | Aprobado y aplicado | Por instrucción del usuario del 7 de diciembre de 2026, reservar `DOCS/` para sus materiales y los de la Fundación. Mantener las notas del agente en `wiki/`, carpeta independiente en la raíz. La raíz funciona como bóveda para que Obsidian resuelva los enlaces entre las dos carpetas. | [[wiki/index\|Índice]] y [[AGENTS\|reglas del agente]] |
| D-011 | Aprobado | El portafolio 2027 rige V3. Entrega simultánea ES en raíz y EN en `/en/`, cinco páginas y siete fichas por idioma. | [[wiki/CONTENT_INVENTORY\|Contenido]] |
| D-012 | Aprobado | El arte plural de la portada 2027 se aplica sobre blanco. El CTA principal abre el WhatsApp aprobado. Las cifras y contactos históricos requieren validación. | [[wiki/BRAND_GUIDELINES\|Marca]] |
| D-013 | Implementado | Monorepo en `Landing/`, Node.js 24.24.0 LTS, pnpm 11.25.0, Next.js 16.5.1, React 19.3.1, TypeScript 5.9.3, Tailwind 4.3.5 y Lucide 1.92.0. Lockfile congelado validado. | [[wiki/ARCHITECTURE\|Arquitectura]] |
| D-014 | Aprobado y verificado | `emil-design-eng` se instaló en `.agents/skills/emil-design-eng/` con licencia MIT y revisión `8660acef2380863cd8a6f40febd208e4f396d0d2`. `skills/list` desde la raíz devolvió ámbito repo y habilitada. | [[wiki/DESIGN_SYSTEM\|Interacción]] |
| D-015 | Implementado | Se preservan originales y se preparan copias descriptivas. Portada con ilustración generada y acreditada. Taller de archivo con recorte sin rostros identificables. | [[wiki/MEDIA_LIBRARY\|Biblioteca]] |
| D-016 | Implementado | La exportación conserva HTML de App Router y mejora el menú con un script local. Se retiran los elementos generados de arranque de hidratación y se precarga Montserrat para reducir trabajo y desplazamiento al inicio. | [[wiki/ARCHITECTURE\|Arquitectura]] |
| D-017 | Aprobado e implementado | Revisión bilingüe con hero fotográfico, favicon aportado, acceso a WhatsApp fijo, tarjetas de servicios, pie con contacto y redes, proyectos y carrusel de organizaciones. La web publicada verifica los canales de contacto y sirve de referencia visual. Los casos se limitan a las actividades respaldadas. | [[wiki/HOME_REVISION\|Revisión]] y [[wiki/CONTENT_INVENTORY\|fuentes editoriales]] |

Consulta [[wiki/log|el historial]] para conocer cuándo se incorporó cada evidencia y [[wiki/PENDING_INFORMATION|los pendientes]] para ver condiciones de cierre.

Documentación técnica consultada el 15 de diciembre de 2026. [Next.js para exportación estática](https://nextjs.org/docs/app/guides/static-exports), [layouts](https://nextjs.org/docs/app/api-reference/file-conventions/layout), [Node.js LTS](https://nodejs.org/en/about/previous-releases), [pnpm Workspaces](https://pnpm.io/workspaces), [Tailwind con Next.js](https://tailwindcss.com/docs/installation/framework-guides/nextjs) y [revisión instalada de emil-design-eng](https://github.com/emilkowalski/skills/tree/8660acef2380863cd8a6f40febd208e4f396d0d2/skills/emil-design-eng).
