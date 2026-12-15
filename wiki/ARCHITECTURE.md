---
type: especificacion
status: implementada
updated: 2026-12-15
tags:
  - fic/ingenieria
---

# Arquitectura del frontend

## Plataforma aprobada

Node.js LTS para desarrollo y compilación, pnpm Workspaces, React, Next.js con App Router y exportación estática, TypeScript estricto, Tailwind CSS, Lucide Icons, Git y GitHub. Usa Motion o CSS cuando la animación tenga una función. Al iniciar el código, selecciona versiones estables y compatibles a partir de documentación oficial vigente, fija las dependencias y versiona el lockfile. Registra la selección y las pruebas en [[wiki/DECISIONS|decisiones]].

| Ruta | Responsabilidad |
| --- | --- |
| `Landing/apps/web` | Rutas, layouts, páginas, secciones y controladores de presentación de la app. |
| `Landing/packages/ui` | Componentes reutilizables y primitivas visuales. |
| `Landing/packages/content` | Textos, contenidos institucionales, catálogos y traducciones estáticas. |
| `Landing/packages/content/src` | Tipos de idioma, rutas y oferta junto con sus modelos estáticos. |
| `DOCS` | Fuentes originales aportadas por el usuario y la Fundación. |
| `wiki` | Documentación técnica y memoria del proyecto mantenidas por el agente. |
| `Landing/tests` | Pruebas automatizadas del proyecto. |
| `Landing/scripts` | Automatizaciones de desarrollo, validación y compilación. |

## MVC adaptado a React

- **Modelo.** Datos y configuración estáticos, tipos institucionales, catálogos y traducciones. Mantén identificadores y estados editoriales coherentes entre idiomas.
- **Vista.** Páginas, layouts, secciones, componentes React y estilos. Las rutas componen vistas y datos de la aplicación.
- **Controlador.** Hooks, filtros, navegación interactiva, estados de UI y lógica de presentación. Limita el JavaScript del cliente a la interacción necesaria.

Los paquetes compartidos exponen interfaces acotadas y quedan libres de dependencias de la aplicación. Aprovecha el prerenderizado en compilación. Enumera las rutas dinámicas que deban exportarse, valida cada ruta con su HTML y verifica la página 404 directamente en un servidor de archivos.

## Límites y aceptación

- La compilación debe generar HTML, CSS, JavaScript y recursos estáticos para Nginx. Comprueba que todas las rutas se pueden abrir directamente y que el despliegue usa solo los archivos exportados.
- Quedan excluidos backend, runtime Node.js, API de procesamiento, SSR en tiempo de ejecución, Server Actions, PM2, WordPress, PHP, bases de datos, autenticación, CMS administrativo, almacenamiento de datos personales y dependencias de producción exclusivas de Vercel. Las integraciones externas requieren autorización.
- Usa enlaces verificados `mailto:`, `tel:` y de WhatsApp. Un formulario opcional solo prepara el mensaje para el canal elegido y describe con claridad la acción real. Los formularios institucionales externos requieren autorización.
- Verifica tipos, compilación, rutas y navegación, contenido publicado, accesibilidad y contacto. Define criterios específicos con el enfoque Spec-Driven Development antes de implementar y documenta cómo reproducir las pruebas.

Reglas de salida en [[wiki/SEO_STRATEGY|SEO, accesibilidad y rendimiento]] y [[wiki/DEPLOYMENT|despliegue]]. Alcance y procedencia en [[wiki/PROJECT_CONTEXT|contexto]] y [[wiki/sources/BRIEF_PROYECTO|brief]]. Referencia técnica consultada el 7 de diciembre de 2026 en la [guía de exportación estática de Next.js](https://nextjs.org/docs/app/guides/static-exports).

## Implementación que se entrega

Dos layouts raíz fijan `html[lang]` por idioma. Dos rutas opcionales de App Router enumeran las URLs desde el catálogo común. `generateStaticParams` incluye las rutas principales y cada ficha. `globalNotFound` habilita el 404 bilingüe con múltiples layouts. Robots y sitemap se prerenderizan con `dynamic = "force-static"`. La exportación conserva una carpeta por ruta canónica y una barra final.

Las vistas se renderizan al compilar. La navegación interna usa enlaces HTML y el menú móvil funciona con `details` cuando JavaScript está deshabilitado. El controlador local de JavaScript añade Escape, devolución de foco y animación breve al puntero. La etapa final de compilación conserva el HTML generado por React y elimina el arranque de hidratación de Next.js, que la navegación documental y el controlador no necesitan. El sistema visual combina Tailwind CSS y tokens globales.

Las versiones y la detección de la habilidad se registran en [[wiki/DECISIONS|decisiones]]. Evidencia en [[wiki/VALIDATION|validación]].
