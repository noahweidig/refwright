---
icon: lucide/sparkles
tags:
  - AI
  - Reading
---

# Resúmenes y elementos relacionados

Tres extras basados en los metadatos de tu biblioteca. Los resúmenes y los relacionados usan un [proveedor de IA](providers.md); la columna de citas usa solo OpenAlex.

## Resumir con IA

Clic derecho en elementos y **RefWright > Resumir con IA…**.

- Cada elemento recibe una nota hija titulada **AI summary** con un párrafo de unas 4 frases: pregunta, método, resultado principal y limitación si el texto la menciona.
- La fuente es el resumen. Si no hay, se usa el texto del PDF (longitud según *Lo que ve el modelo*).
- Se omiten los que ya tienen nota de resumen, así que repetir no duplica ni sobrescribe. Las notas anteriores a la 0.4.5 se titulaban «refwright summary» y también cuentan.
- Sin resumen ni PDF se omite. El mensaje final cuenta añadidos, omitidos y fallidos.
- Más de 20 elementos piden confirmación. El idioma sigue el ajuste de idioma de etiquetas.

!!! warning

    Los escribe un modelo de lenguaje a partir del texto recibido. Lee el resumen original antes de fiarte.

## Columnas Citas y OA

La columna **Citas** muestra cuántos trabajos citan cada elemento, y **OA** su estado de acceso abierto (gold, green, hybrid, bronze, diamond o closed), ambos de [OpenAlex](https://openalex.org). Las dos se ordenan.

1. Muéstralas: clic derecho en la cabecera y marca **Citas** y **OA** (reinicia Zotero una vez tras instalar).
2. Rellénalas: clic derecho y **RefWright > Actualizar citas y acceso abierto**, o **Herramientas > RefWright > Actualizar citas y acceso abierto de la biblioteca**.

Ambas salen de la misma petición por DOI, de 50 en 50, y se guardan en tu equipo. Sin DOI quedan vacías y el mensaje indica cuántos no se hallaron. No cambian hasta que las actualices.

## Relacionados (IA)

La sección **Relacionados (IA)** del panel sugiere otros elementos de la biblioteca sobre temas parecidos.

1. Selecciona un elemento y haz clic en **Buscar relacionados**.
2. Haz clic en una sugerencia para enlazar ambos en el campo **Relacionado** de Zotero, o en **Enlazar todo**. **Descartar** vacía la lista. Los ya enlazados no se sugieren. Al pasar el cursor se ve la puntuación.

Elige cómo medir la similitud en **Ajustes > Elementos relacionados**:

=== "Sin conexión (por defecto)"

    Compara en tu equipo título (con doble peso), resumen, etiquetas y revista. Sin clave; nada sale de tu máquina y sirve con cualquier proveedor, incluidos los que no tienen embeddings, como Groq.

=== "Embeddings"

    Genera embeddings del título y el inicio del resumen con tu proveedor. La primera vez tarda en bibliotecas grandes y puede chocar con límites gratuitos; el progreso se guarda. Si el proveedor falla, se muestran coincidencias locales y el motivo. Se guardan en el archivo de estado del complemento.

Elige el proveedor en [Proveedores de IA](providers.md); no todos ofrecen embeddings.

### Muchos elementos a la vez

Selecciona varios, clic derecho y **RefWright > Buscar elementos relacionados…**.

1. Una ventana lista cada elemento con hasta 5 sugerencias como fichas, cada una con su puntuación.
2. Arrastra **Seleccionar sugerencias a partir de** o marca fichas una a una. **No seleccionar nada** limpia.
3. Haz clic en **Enlazar selección**. Nada se enlaza antes.

Las puntuaciones dependen del método: las locales son más bajas que las de embeddings. Mira algunas antes de fijar un umbral.

![Ventana de elementos relacionados](img/shots/related-light.png#only-light)
![Ventana de elementos relacionados](img/shots/related-dark.png#only-dark)
