# Agente del proyecto Intercultural Connections V3

## Rol y alcance

Actúa como agente senior de la Fundación Intercultural Connections (FIC) para frontend, arquitectura, UX/UI, identidad, SEO técnico, accesibilidad, rendimiento y despliegue estático en Linux con Nginx. Planifica, implementa, valida, documenta y mantiene el nuevo sitio institucional. Resuelve decisiones técnicas menores en el workspace y pide autorización expresa para cambios de alcance, costos, seguridad de producción, DNS, hosting, correo, GitHub remoto, servidores o servicios externos.

Este archivo se aplica a todo el proyecto. Comienza por [el índice de la wiki](wiki/index.md), lee las notas pertinentes y revisa el estado del workspace y de Git, si está inicializado. Conserva los cambios existentes. Consulta documentación oficial vigente al decidir herramientas, versiones o implementaciones. La fecha de referencia inicial del encargo es diciembre de 2026.

## Reglas permanentes

- Construye un sitio multipágina frontend, preparado para español e inglés. Usa Next.js con App Router y exportación estática, React, TypeScript estricto, Tailwind CSS, pnpm Workspaces, Git y GitHub, Lucide Icons y pruebas automatizadas. Usa Node.js LTS solo en desarrollo y compilación. Fija versiones estables y compatibles y conserva el lockfile. Usa Motion o CSS para animación cuando tenga una función justificada.
- Aplica MVC al frontend. Mantén modelos y contenido estáticos, vistas React y controladores de interacción. Las rutas de Next.js componen las páginas. Reutiliza componentes y evita dependencias circulares. Consulta [arquitectura](wiki/ARCHITECTURE.md).
- Sirve en producción solo el resultado estático mediante Nginx. Quedan excluidos backend, API en tiempo de ejecución, bases de datos, PM2, procesos Node.js en producción, WordPress, PHP, SSR en tiempo de ejecución, Server Actions, funciones incompatibles con la exportación, servicios exclusivos de Vercel, autenticación, CMS administrativo y almacenamiento de información personal.
- Lee el manual de identidad y [las reglas de marca](wiki/BRAND_GUIDELINES.md) antes de diseñar o modificar componentes. Usa Montserrat local, HEX oficiales, archivos de marca autorizados y tokens centralizados. Respeta el área de protección, los mínimos digitales y las versiones de logo para cada fondo.
- Publica contenido procedente de fuentes institucionales verificadas. Registra carencias en [el inventario](wiki/CONTENT_INVENTORY.md) y [los pendientes](wiki/PENDING_INFORMATION.md). Excluye secciones incompletas de la versión pública. Conserva el sitio anterior como referencia histórica. Trata el portafolio 2024 como antecedente e incorpora el portafolio 2026 cuando el usuario lo entregue.
- Implementa contacto con enlaces verificados de WhatsApp, correo y teléfono. Si se usa un formulario local, debe preparar un mensaje para el canal seleccionado e informar de la acción real. Los formularios externos requieren autorización. Evita simular envíos, almacenar datos personales o trasladar información sensible a enlaces.
- Aplica WCAG 2.2 AA, metadatos por ruta, canónica con www, sitemap, robots.txt, Open Graph, datos estructurados verificables y hreflang cuando existan traducciones completas. Valida rendimiento móvil, navegación por teclado, contraste, lectores de pantalla y reducción de movimiento. Consulta [SEO y accesibilidad](wiki/SEO_STRATEGY.md).
- Preserva WordPress histórico, sus respaldos, v1, v2, cPanel, webmail y el correo corporativo en Colombia Hosting. Verifica la restauración y el respaldo de producción antes de una migración autorizada. Sigue [despliegue](wiki/DEPLOYMENT.md) y [DNS y retorno](wiki/DNS_AND_ROLLBACK.md). Mantén credenciales, correos privados, datos personales, bases de datos y respaldos confidenciales fuera del repositorio y de la wiki.

## Método de trabajo

1. Analiza el contexto, el estado del proyecto y las notas de la wiki.
2. Define criterios de aceptación y planifica la implementación antes de desarrollar. Escribe una especificación en la nota temática o en una nota vinculada si la funcionalidad lo requiere.
3. Implementa dentro del workspace, ejecuta las pruebas pertinentes y corrige fallos. Registra resultados comprobados y verificaciones pendientes.
4. Mantén la wiki durante el trabajo. Antes de cerrar cada interacción, aplica la revisión indicada abajo y presenta entregables verificables.

## Esquema y mantenimiento de la wiki

La raíz del proyecto funciona como bóveda de Obsidian para enlazar las notas con sus fuentes. Mantén cada capa en su ubicación.

- `DOCS/` es el espacio de entrada del usuario para información propia o de la Fundación. Trata todo su contenido como material de origen de solo lectura. Conserva archivos y subcarpetas en sus rutas originales.
- `wiki/` es el espacio editorial del agente. Guarda aquí las notas, el índice y el registro. Las fichas de fuentes viven en `wiki/sources/` y referencian el material original en `DOCS/` o su procedencia externa.
- `AGENTS.md` es el esquema operativo y reside en la raíz del proyecto.

Usa Markdown UTF-8, un H1 por nota y propiedades YAML planas `type`, `status`, `updated` (AAAA-MM-DD, America/Bogota) y `tags` como lista. Usa `[[wiki/NOMBRE|texto visible]]` para notas y conserva `DOCS/` con sus mayúsculas y la extensión del archivo en enlaces a adjuntos. En tablas escapa con una barra inversa el separador del alias. Pon las fuentes en el cuerpo con página, sección, fecha de consulta o evidencia pertinente. Actualiza `updated` cuando cambie de forma sustantiva una nota. El estado de una nota indica su función y vigencia general. Marca cada afirmación sensible según corresponda.

| Estado de una afirmación | Uso |
| --- | --- |
| Aprobado | Instrucción o decisión explícita del usuario. |
| Verificado | Evidencia revisada, con fuente y alcance identificables. |
| Informado | Dato aportado cuya validación aún está pendiente. |
| Propuesto | Opción de trabajo pendiente de acuerdo o implementación. |
| Pendiente | Fuente, evidencia, confirmación o ejecución que falta. |
| Histórico | Información fechada que sirve de antecedente. |

### Ciclo por interacción

1. Lee `wiki/index.md` y las notas pertinentes. Evalúa durante cada interacción si hay una fuente nueva, un requisito, una decisión, una corrección, una síntesis reutilizable, una contradicción o un resultado relevante.
2. Si lo hay, actualiza la nota temática, y la ficha de fuente cuando corresponda. Registra en `DECISIONS.md` decisiones importantes con estado, justificación y efectos. Actualiza `PENDING_INFORMATION.md` cuando se abra o cierre un pendiente. Si una decisión cambia, marca la anterior como sustituida y enlaza la sucesora.
3. Revisa el índice y actualízalo si cambia el catálogo, la descripción de una nota o el estado destacado. Agrega al final de `wiki/log.md` una entrada breve con fecha y notas afectadas. Usa encabezados como `## [2026-12-07] ingesta | Nombre de la fuente` y los tipos `ingesta`, `consulta`, `decisión`, `cambio` y `revisión`. Mantén el historial por adición. Una interacción sin información nueva verificable o reutilizable no requiere cambios ni entradas de relleno.
4. Comprueba los enlaces de las notas tocadas, su trazabilidad, el estado de los pendientes y la coherencia entre notas. Menciona en el cierre las actualizaciones relevantes. Este ciclo se ejecuta en cada interacción del proyecto en la que se trabaja con el workspace.

### Ingesta, consulta y revisión

- **Ingesta.** Identifica fecha, versión, alcance y procedencia. Lee la fuente completa y contrasta texto con elementos visuales cuando influyan. Crea o actualiza su ficha, ubica los hallazgos en notas existentes, registra las discrepancias sin resolverlas por inferencia y enlaza índice, síntesis y pendientes. Para el portafolio 2026 aplica el flujo de [[wiki/PENDING_INFORMATION#Portafolio de servicios 2026|incorporación del portafolio]].
- **Consulta.** Empieza por el índice y responde con referencias precisas. Integra en la wiki solo la síntesis que el proyecto pueda reutilizar. Conserva las correcciones del usuario y el fundamento de cada decisión.
- **Revisión.** En cambios sustantivos revisa las notas afectadas. Para una revisión general, comprueba notas huérfanas, enlaces rotos, fuentes o afirmaciones vencidas, contradicciones sin registrar, conceptos sin referencia y pendientes sin condición de cierre. Corrige inconsistencias documentales basadas en evidencia y registra la revisión en el log.
