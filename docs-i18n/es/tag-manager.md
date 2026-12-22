---
icon: lucide/merge
tags:
  - Organize
  - Bulk edit
  - AI
---

# Gestor de etiquetas

**Herramientas > RefWright > Gestor de etiquetas.** Nada cambia hasta que combines, renombres o elimines, y **Deshacer el último cambio** revierte el último.

La ventana sigue la disposición de Zotero: vistas en el panel izquierdo, una tabla con búsqueda a la derecha y la barra de acciones abajo.

## Vistas

| Vista                             | Qué hace                                                                                                              | ¿Envía datos? |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ------------- |
| **Todas las etiquetas**           | Buscar, ordenar (más usadas, A a Z, menos usadas) y filtrar (una vez, más de una vez). Clic en filas para elegir varias. | no            |
| **Duplicados**                    | Grupos de etiquetas que difieren en mayúsculas, plurales, erratas, orden o abreviatura.                                | no            |
| **Formato**                       | Etiquetas que incumplen tus [reglas de limpieza](tags.md#cleanup), con su forma corregida.                             | no            |
| **Significado similar (IA)**      | Grupos de sinónimos hallados por tu proveedor de IA.                                                                   | nombres y recuentos |

![Gestor de etiquetas, vista Duplicados](img/shots/tagmanager-light.png#only-light)
![Gestor de etiquetas, vista Duplicados](img/shots/tagmanager-dark.png#only-dark)

## Combinar y renombrar

1. Selecciona una o más etiquetas en **Todas las etiquetas**.
2. Escribe el nombre de destino. Con una sola, empieza con su nombre.
3. Haz clic en **Cambiar nombre** (una) o **Combinar** (varias). Los elementos con alguna de ellas quedan con la de destino.

En **Duplicados** y **Significado similar**, desmarca las etiquetas que quieras excluir y elige el destino en la lista. Por defecto es la más usada; en empate, la más corta y luego por orden alfabético.

### Combinar todo

**Duplicados** y **Significado similar (IA)** tienen un botón **Combinar todo**. Combina todos los grupos listados con las etiquetas marcadas y el destino elegido en cada tarjeta, tras pedir confirmación. Desmarca etiquetas o cambia destinos antes. **Deshacer el último cambio** revierte todo de una vez.

Un grupo desaparece de la lista al combinarlo, y también cuando sus etiquetas dejan de existir.

!!! note

    Las etiquetas de estado como `fulltext:pdf-missing` nunca se listan, combinan ni eliminan.

## Seleccionar etiquetas

En Todas las etiquetas:

- **Clic** selecciona solo esa etiqueta. Otro clic borra la selección.
- **Cmd/Ctrl + clic** añade o quita una etiqueta de la selección.
- **Mayús + clic** selecciona desde la última pulsada hasta esta. Con Cmd/Ctrl se conserva lo ya seleccionado.

Luego renombra, combina o elimina en conjunto. Mayús sigue el orden mostrado, así que busca y ordena primero.

## Atajos de teclado

Usa **Cmd** en macOS y **Ctrl** en Windows y Linux. En Todas las etiquetas:

| Teclas                | Acción                                                          |
| --------------------- | --------------------------------------------------------------- |
| Cmd/Ctrl + A          | selecciona todas las etiquetas listadas, tras buscar y filtrar  |
| Cmd/Ctrl + Z          | deshace el último cambio                                        |
| Cmd/Ctrl + F          | va al cuadro de búsqueda                                        |
| Supr o Retroceso      | elimina las seleccionadas, tras confirmar                       |
| Intro                 | en el cuadro de nombre, renombra una o combina varias           |
| Esc                   | cierra la ventana                                               |

Dentro de un cuadro de texto, Cmd/Ctrl + A y Cmd/Ctrl + Z actúan como de costumbre.

## Análisis

**Duplicados** se abre al instante y muestra una barra de progreso mientras analiza, así Zotero no se bloquea ni con miles de etiquetas.

**Significado similar (IA)** muestra una estimación de tokens antes de ejecutarse y envía solo nombres de etiquetas, uno por línea, en lotes. Está pensado para gastar pocos tokens:

- Las etiquetas que el análisis local ya agrupa se envían como un único representante, y el grupo final las incluye todas.
- La respuesta es solo una lista de grupos, limitada a unos cientos de tokens, y a modelos de razonamiento como `gpt-oss` se les pide poco esfuerzo.
- Un error de límite de uso (HTTP 429 o 413) detiene el análisis sin reintentar.
- Las etiquetas ya revisadas se omiten la próxima vez; **Olvidar las etiquetas revisadas** borra esa memoria.

Para gastar menos, baja **Análisis con IA: etiquetas por solicitud** o sube **Análisis con IA: solo etiquetas usadas al menos** en [Ajustes](settings.md). Si la respuesta del modelo no es JSON válido, RefWright reintenta una vez en modo simple y muestra el inicio de la respuesta si vuelve a fallar.
