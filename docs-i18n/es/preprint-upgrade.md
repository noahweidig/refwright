---
icon: lucide/arrow-up-right
tags:
  - Library cleanup
  - Find
  - Open access
---

# Actualización de preprints

Un artículo guardado desde arXiv o bioRxiv puede haberse publicado después en una revista. **Herramientas > RefWright > Buscar versiones publicadas de preprints…** revisa todos los preprints. Para revisar solo algunos, selecciónalos y usa **RefWright > Buscar versión publicada…**.

## Qué cuenta como preprint

Un elemento de tipo *Preprint*, o con DOI o URL de arXiv, bioRxiv, medRxiv, OSF, SSRN, Research Square, Preprints.org o PsyArXiv y sin revista. Los identificadores de arXiv en la URL o en Extra funcionan sin DOI.

## Cómo se halla la versión publicada

1. **Enlace de Crossref.** bioRxiv y medRxiv registran la versión de revista. Se considera fiable.
2. **OpenAlex.** Une el preprint y su versión publicada. Otro DOI que no sea de preprint solo se acepta si encajan título, primer autor y año.
3. **Título y autor.** Búsqueda en Crossref de un artículo con título cercano, mismo primer autor y año entre 0 y 4 posterior.

Cada fila muestra revista, volumen, páginas, año, DOI y qué paso la halló. Un preprint sin resultado no se vuelve a buscar en 7 días, salvo que lo selecciones.

![Versiones publicadas de preprints](img/shots/upgrade-light.png#only-light)
![Versiones publicadas de preprints](img/shots/upgrade-dark.png#only-dark)

## Qué hace la actualización

El elemento se cambia en su sitio, así que conserva notas, etiquetas, colecciones, anotaciones y adjuntos.

- El tipo pasa a *Artículo de revista* (o *Ponencia*).
- Título, revista, volumen, número, páginas, fecha, ISSN y DOI vienen del registro publicado. La URL pasa a ser el enlace DOI.
- El resumen solo se rellena si estaba vacío.
- Los autores se sustituyen si la lista publicada es al menos igual de larga y coincide el primero.
- Se añaden a Extra líneas `Preprint DOI:` y `arXiv:` para no perder el rastro.
- El elemento recibe la etiqueta `refwright:upgraded-from-preprint`.
- Con **Adjuntar también el PDF final** marcado, se busca el PDF abierto del nuevo DOI. El PDF del preprint se conserva como *Preprint PDF*.

Si la versión publicada ya está en tu biblioteca, la fila se muestra sin poder corregirse. Combina el par con [casi duplicados](near-duplicates.md).

!!! warning

    El cambio no se deshace en un paso. Lee cada fila antes de marcarla. La coincidencia por título y autor es la más débil.
