---
icon: lucide/folder-input
tags:
  - Organize
  - Offline
  - AI
---

# Colecciones

Clic derecho > **RefWright > Archivar en colecciones…** para uno o muchos artículos.

## Clasificación

=== "Sin conexión (por defecto)"

    Cada colección se perfila con los títulos, resúmenes, etiquetas y revistas de sus artículos. Puntuación = similitud TF-IDF con el perfil + vecinos archivados más cercanos + coincidencia con el nombre. Sin clave; nada sale de tu equipo.

=== "Embeddings"

    Similitud del coseno entre el artículo y cada colección, con penalización por profundidad. Envía el título del artículo y, de cada colección, su nombre y los primeros 100 caracteres de títulos y resúmenes.

=== "LLM"

    Una instrucción con el título y resumen del artículo y todos los nombres de colección.

Si un método remoto falla, RefWright vuelve a la clasificación sin conexión y lo indica.

## Ajustes

- **Ignora** las colecciones cuyo nombre contenga una palabra (por defecto `inbox`): nunca se sugieren y lo archivado solo en ellas no cuenta.
- Las colecciones cajón de sastre pesan menos.
- No se sugiere una subcolección si su padre ya coincide claramente.
- Las fichas que desactivas alimentan una lista negra por elemento; **Reintentar** reclasifica.

## Ventana de revisión

Cada artículo muestra sus 5 mejores sugerencias como fichas, con la mejor preseleccionada. Al pasar el cursor se ven las palabras coincidentes y los artículos más parecidos. Con un solo artículo hay además un cuadro de búsqueda (`/`) y un control de umbral.

![Ventana de revisión con sugerencias de colección](img/shots/review-light.png#only-light)
![Ventana de revisión con sugerencias de colección](img/shots/review-dark.png#only-dark)

## Deshacer

**RefWright > Deshacer el último archivado** revierte en un paso las incorporaciones y las retiradas de la bandeja de entrada. Sobrevive a reinicios y cubre solo el último archivado.

## Sugerir colecciones nuevas

**Herramientas > RefWright > Sugerir colecciones nuevas…** propone colecciones para los artículos que no encajan en ninguna. Funciona sin conexión con título, resumen, etiquetas y revista.

1. Parte de los artículos sin colección (o solo en una ignorada).
2. Descarta los que ya encajan en una colección existente, con la misma clasificación que **Archivar en colecciones…**.
3. Agrupa el resto por tema y nombra cada grupo con la frase que comparten sus títulos o con sus palabras más fuertes.

En la ventana, marca los grupos que quieras, renómbralos si hace falta y haz clic en **Crear las seleccionadas**. Antes no se crea nada.

- Solo se muestran grupos de 4 o más artículos, los mayores primero, hasta 30.
- Si ya existe una colección principal con el mismo nombre, los artículos van a ella.
- **Deshacer el último archivado** saca los artículos, pero las colecciones permanecen.
- Si no se sugiere nada, cada artículo suelto encaja en una colección o no forma un grupo de 4. Para los primeros, usa **Archivar en colecciones…**.

### Con IA

**Herramientas > RefWright > Sugerir colecciones nuevas con IA…** hace la misma agrupación y luego pide a tu [proveedor de IA](providers.md) que nombre cada grupo.

- La agrupación sigue siendo local. La IA solo pone nombres, así que el coste es bajo: una solicitud por cada 8 grupos, con los títulos de los 6 primeros artículos y los nombres de tus colecciones.
- Los grupos que el modelo considera incoherentes se descartan.
- Si un grupo pertenece claramente a una colección existente, el modelo puede responder con su nombre y los artículos van a ella.
- Si la solicitud falla, la ventana se abre con los nombres locales y explica por qué.

Solo se envían títulos y nombres de colección, nunca resúmenes ni texto de PDF. Consulta [Privacidad](privacy.md).

![Colecciones nuevas sugeridas](img/shots/clusters-light.png#only-light)
![Colecciones nuevas sugeridas](img/shots/clusters-dark.png#only-dark)
