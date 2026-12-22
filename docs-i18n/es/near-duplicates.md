---
icon: lucide/copy
tags:
  - Library cleanup
  - Bulk edit
---

# Elementos casi duplicados

El buscador de Zotero empareja elementos con el mismo DOI o título. **Herramientas > RefWright > Buscar elementos casi duplicados…** encuentra los que se le escapan, como un preprint y su versión publicada. Funciona sin conexión con título, resumen, primer autor y año.

## Qué se considera casi duplicado

Dos elementos se emparejan si tienen DOI y títulos distintos y además:

- sus títulos son muy parecidos (85 % o más), o
- comparten primer autor, se publicaron con 3 años o menos de diferencia y tienen títulos o resúmenes parecidos.

Los pares encadenados (A con B, B con C) forman un grupo. Cada grupo indica el motivo: *preprint y versión publicada*, *título similar* o *mismo autor, contenido similar*.

## La ventana de revisión

Cada grupo lista sus elementos con autores, año, revista, DOI, número de adjuntos y la etiqueta **Preprint**.

1. Elige cuál **conservar** en cada grupo. RefWright preselecciona la versión publicada con más adjuntos y el registro más completo.
2. Marca **Combinar** en los grupos que quieras, o usa **Seleccionar todo**. Al principio no hay nada marcado.
3. Haz clic en **Combinar selección** y confirma.

![Ventana de revisión de casi duplicados](img/shots/nearduplicates-light.png#only-light)
![Ventana de revisión de casi duplicados](img/shots/nearduplicates-dark.png#only-dark)

## Qué hace la combinación

Usa la combinación de Zotero. Notas, adjuntos, etiquetas, colecciones y relaciones pasan al elemento conservado y los demás van a la papelera. El conservado mantiene sus campos, así que comprueba que sea el de metadatos correctos. **Editar > Deshacer** puede revertirlo y lo de la papelera se puede restaurar.

!!! warning

    Parecido no es igual. Dos artículos del mismo autor con títulos relacionados pueden ser distintos. Revisa cada grupo antes de marcarlo.
