---
icon: lucide/book-open
tags:
  - Reading
  - Offline
---

# Cola de lectura

Clic derecho en elementos > **RefWright** > **Marcar como No leído / Leyendo / Leído / Borrar estado de lectura**.

## Columnas

Añádelas desde el selector de columnas (clic derecho en la cabecera).

- **Estado de lectura**: iconos de Zotero en color. Libro azul es no leído, ojo naranja leyendo, marca verde leído. Ordena leyendo, no leído, leído y sin estado. Haz clic en una celda, incluso vacía, para fijar o borrar el estado.
- **Tiempo de lectura**: estimado con el texto que Zotero indexó del PDF, o con las páginas si aún no está indexado. Vacío si no se sabe. Ajusta tu velocidad en **Ajustes > Cola de lectura** (150 palabras por minuto por defecto).
- **Relevancia**: de 0 a 100 % para los no leídos. Compara cada uno con los artículos de la colección seleccionada que estás leyendo o ya leíste (o con los sin estado si no empezaste ninguno). Selecciona la colección de tu proyecto y ordena por esta columna. Sin conexión.

## Siguiente lectura

**Seleccionar la siguiente lectura** (menú del elemento o **Herramientas > RefWright**) elige el no leído más relevante de la colección actual. En empate, el más corto.

## Dónde vive el estado

Tres etiquetas reservadas: `refwright:read:unread`, `refwright:read:reading`, `refwright:read:done`. Se sincronizan con tu biblioteca y nunca se sugieren, limpian ni combinan. Si la sincronización deja más de una, leído gana a leyendo y este a no leído.

Activa **Marcar los elementos nuevos como No leído** en los ajustes para encolar cada elemento nuevo.

## Abrir un PDF lo empieza

Al abrir en el lector el PDF de un elemento no leído, RefWright lo marca como **Leyendo**. Los sin estado, leyendo o leídos no cambian. Cada pestaña lo hace una vez. Desactívalo con **Marcar como Leyendo los elementos no leídos al abrir su PDF**. No hace nada en bibliotecas que no puedes editar.
