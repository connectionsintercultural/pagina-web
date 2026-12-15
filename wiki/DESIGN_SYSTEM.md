---
type: especificacion
status: implementada
updated: 2026-12-15
tags:
  - fic/diseno
---

# Sistema de diseño

## Dirección aprobada

Diseño editorial contemporáneo, composición asimétrica equilibrada, fotografía institucional protagonista, blancos amplios, jerarquía tipográfica y estructuras modulares. Usa formas geométricas curvas y el concepto de conexión de [[wiki/BRAND_GUIDELINES|la marca]]. Transmite profesionalismo, innovación, educación, cooperación intercultural, desarrollo empresarial, impacto social, confianza, cercanía y proyección internacional.

Prioriza composiciones específicas del contenido. Evita la apariencia genérica, la proliferación de tarjetas redondeadas, las animaciones invasivas, los degradados arbitrarios y los adornos que compitan con el contenido. Las fotografías institucionales requieren procedencia y autorización de publicación.

## Tokens y componentes

Centraliza tokens de paleta, tipografía, espaciado, bordes, elevaciones y comportamiento responsive. Deriva roles semánticos para superficies, texto, interacción, foco y estados, y comprueba sus combinaciones de contraste. La implementación usa un máximo de 76 rem, márgenes fluidos de 1,25 a 4,5 rem y encabezados de escala adaptable.

Las primeras familias a especificar son contenedores y rejillas, navegación, encabezados editoriales, enlaces y llamadas a la acción, componentes de medios, secciones reutilizables y pie de página. Usa Lucide Icons donde facilite reconocer una acción o entender un contenido. Los iconos decorativos deben quedar fuera del árbol accesible. Conserva una indicación visible de foco y controla la reducción de movimiento en animaciones CSS o Motion.

## Validación de una vista

- Comprueba proporciones y área de protección del logo, Montserrat, paleta y uso de activos autorizados.
- Revisa móviles y pantallas amplias, zoom, contraste, foco y teclado en los estados de cada componente.
- Prueba que el contenido esencial se conserva con movimiento reducido y menor conectividad. Reserva espacio para las imágenes y entrega variantes optimizadas.

La dirección proviene del [[wiki/sources/BRIEF_PROYECTO|brief del proyecto]] y del [[wiki/sources/MANUAL_FIC_2025|manual FIC, pp. 5–15 y 17–29]]. Consulta [[wiki/CONTENT_INVENTORY|el inventario]] y [[wiki/SEO_STRATEGY|los objetivos móviles]].

## Aplicación en Landing

La portada usa fotografía a sangre y capa azul profundo para sostener el contraste. Las tarjetas de servicios forman una cuadrícula de seis columnas que se adapta a dos y a una. El carrusel repite el conjunto visual y tiene una pausa explícita que muestra el grupo en estático. Los fondos blanco y azul profundo distinguen acciones y bloques de lectura. Las fichas usan listas y enlaces de salida consistentes. La versión pública identifica el origen ilustrativo de la portada e incluye la marca autorizada sobre superficies blancas.

| Revisión con emil-design-eng | Aplicación | Motivo |
| --- | --- | --- |
| Apertura del menú | 160 ms con salida rápida, solo tras interacción de puntero. | El menú aparece desde el control y responde de inmediato con teclado. |
| Pulsación | 130 ms y escala 0,975, con desactivación mediante `prefers-reduced-motion`. | Confirma la interacción sin desplazar el diseño. |
| Elementos interactivos | Foco de 2 px desplazado 4 px y color ajustado en superficies oscuras. | Permite ubicar la interacción con teclado. |
| Selector y enlace superior | Texto visible «English»/«Español» y «WhatsApp» como nombre accesible. | Las órdenes de voz coinciden con los controles visibles. |

Ver [[wiki/MEDIA_LIBRARY|recursos]] y [[wiki/VALIDATION|resultados de revisión]].

La [[wiki/HOME_REVISION|revisión visual bilingüe]] reduce el alto de los encabezados interiores y verifica la portada y el inicio del contenido de fichas a 100 %. La etiqueta de IA de la foto pertenece al propio hero. Las animaciones se emplean para mover el carrusel y dar respuesta breve en controles. El carrusel vuelve a una cuadrícula con JavaScript deshabilitado o movimiento reducido.
