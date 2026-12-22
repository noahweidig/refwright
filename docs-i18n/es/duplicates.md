---
icon: lucide/copy-check
tags:
  - Library cleanup
  - Bulk edit
---

# Duplicados

RefWright trabaja con el buscador de duplicados de Zotero (mismo DOI o título). Para lo que se le escapa, consulta [elementos casi duplicados](near-duplicates.md).

## Elementos nuevos

Con **Comprobar si los elementos nuevos están duplicados** activado (Ajustes > Duplicados), se comprueban unos segundos después de la importación. Se ignoran los feeds y solo cuentan elementos del mismo tipo. La acción es una de:

- **Preguntar siempre** (por defecto): un diálogo ofrece conservar el nuevo, el antiguo o todos, con **Usar esta acción por defecto**.
- **Conservar el nuevo**: se conserva y los antiguos se combinan en él.
- **Conservar el antiguo**: se conserva uno existente según la regla.
- **Conservar todos**: no se combina nada.

## Combinar todos los duplicados

**Herramientas > RefWright > Combinar todos los duplicados…** combina todos los grupos de la biblioteca actual. El conservado depende de **Elemento que conservar**: el añadido primero (por defecto), el añadido más tarde, el modificado más recientemente o el más completo. Haz clic en la ventana de progreso para detener; luego puedes mantener lo combinado o restaurar los elementos de la papelera. Restaurar no devuelve notas, etiquetas ni adjuntos movidos.

## Combinación

La combinación de Zotero mueve notas, adjuntos, etiquetas, colecciones y relaciones al elemento conservado y envía los demás a la papelera. El **relleno inteligente** (activado por defecto) copia antes los campos que le faltan.

## No son duplicados

Selecciona dos o más elementos, clic derecho > **RefWright > No son duplicados**. Esos pares se omiten en las comprobaciones, en Combinar todos y en los análisis de casi duplicados. **Son duplicados** quita la marca. Se guardan en este equipo y no se sincronizan; usa **Exportar/Importar no duplicados…** en Ajustes. La importación es aditiva y omite pares cuyos elementos faltan.

## Límites

- El panel de duplicados de Zotero sigue mostrando los pares marcados; RefWright no puede filtrarlo.
- Las combinaciones se hacen de una en una.
- No hay recuento de duplicados en el panel de colecciones.
