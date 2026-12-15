---
type: lineamientos
status: vigente
updated: 2026-12-15
tags:
  - fic/marca
---

# Lineamientos de marca

El [[DOCS/MANUAL DE IDENTIDAD CORPORATIVA FIC 2025.pdf|manual de identidad FIC 2025]] es la fuente de verdad visual. Su [[wiki/sources/MANUAL_FIC_2025|ficha]] localiza reglas, ejemplos y discrepancias. La idea de puentes y conexiones se inspira en el propio símbolo y en los aplicativos del manual.

## Paleta web y tipografía

| Color | HEX |
| --- | --- |
| Azul principal | `#0000FF` |
| Azul secundario | `#3333FF` |
| Azul profundo | `#000046` |
| Azul luminoso | `#2BAEFF` |
| Azul claro | `#3399FF` |
| Blanco | `#FFFFFF` |
| Negro | `#0A0A0A` |

La página 13 imprime `RGB 0, 0, 255` junto a `#000046`. El HEX corresponde a `RGB 0, 0, 70` y es el valor aprobado para la web. Usa Montserrat como familia institucional, con archivos locales y licencia documentada. La familia está identificada en la página 15. Usa los pesos necesarios para sostener la jerarquía y la legibilidad.

## Imagotipo y símbolo

- Usa archivos institucionales autorizados y conserva sus proporciones. El área de protección se controla desde el límite visible, siguiendo el diagrama para ambos activos de la página 6. La frase «una vez la x (2x)» es ambigua y debe aclararse si se traduce a una fórmula de espaciado.
- Ancho visible mínimo de **138 px** para el imagotipo y **34 px** para el símbolo, según la página 8. La página 11 contempla usos especiales de icono para espacios muy pequeños. Cada excepción debe corresponder al uso previsto y contar con un archivo oficial.
- Selecciona la variante oficial adecuada para el fondo y el contraste. Prioriza un fondo controlado. La página 9 muestra una variante azul sobre fotografía clara aunque el texto indica blanco o negro para fotografías y fondos no corporativos. Si un diseño requiere aplicar la excepción visual, confirma la variante y el fondo.
- Conserva color, proporciones, texto, elementos y opacidad. Evita sombras, contornos, deformaciones y reconstrucciones mediante texto, IA o recortes del imagotipo.

## Hallazgo en los archivos adjuntos

El manual muestra **«Intercultural Connections»**. Los tres PNG de la fundación muestran **«Intercultural Connection»**, en singular. El archivo blanco y su copia son idénticos. Usa el nombre institucional en plural en la documentación y el contenido de V3. El [[wiki/sources/PORTAFOLIO_2027|portafolio 2027]] aporta el imagotipo plural autorizado por el usuario para fondo claro. Las variantes adicionales siguen en [[wiki/PENDING_INFORMATION#Identidad y recursos|pendientes de marca]]. Las dimensiones y los nombres de cada archivo están en [[wiki/sources/LOGOS_FIC|el inventario de logos]].

Aplica estas reglas con [[wiki/DESIGN_SYSTEM|el sistema de diseño]] y [[wiki/SEO_STRATEGY|los criterios de accesibilidad]].

## Aplicación en Landing

**Aprobado.** El imagotipo de la portada 2027 se aplica sobre blanco en cabecera, pie y Open Graph. El arte íntegro mantiene transparencia y proporción 748 × 272. Su WebP público usa compresión sin pérdida. El ancho CSS de 158 a 210 px entrega aproximadamente 140 a 186 px visibles, con márgenes de origen y aire adicional en el contenedor. Esta implementación conserva como referencia visual el diagrama de protección de la p. 6.

Montserrat Variable en WOFF2 latino local, pesos 100–900, paquete fijado `@fontsource-variable/montserrat@5.3.1`, licencia OFL en `Landing/apps/web/public/licenses/`. Los tokens CSS conservan los siete HEX oficiales. Las superficies claras derivadas y los roles de texto están en el [[wiki/DESIGN_SYSTEM|sistema de diseño]]. Imágenes, fuente del cartel y prompt editorial en [[wiki/MEDIA_LIBRARY|biblioteca]].

**Aprobado en la revisión visual.** El símbolo aislado aportado por el usuario en la primera captura se aplica como favicon PNG de 64 × 64, con un lienzo cuadrado y sin deformación. El imagotipo plural se mantiene sobre blanco. El botón persistente utiliza el [emblema oficial servido por WhatsApp](https://static.whatsapp.net/rsrc.php/y1/r/FJbTMJqMap7.svg), alojado localmente y sobre fondo azul profundo para su lectura. Ver [[wiki/HOME_REVISION|revisión visual]].

En la revisión de transparencia, el pie usa una superficie clara continua para el imagotipo FIC sin recuadro. El símbolo del favicon y los derivados de aliados conservan canal alfa. Las versiones en tinta de El Copey y Campusland permiten leer las marcas sobre claro.
