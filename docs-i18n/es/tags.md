---
icon: lucide/tags
tags:
  - Organize
  - Offline
  - AI
---

# Etiquetas

## Métodos

=== "Gratis"

    Sin IA ni clave. Los resultados pasan por la misma limpieza y revisión que las etiquetas de IA, y cada etiqueta muestra su fuente.

    1. **Su biblioteca**: similitud TF-IDF con elementos ya etiquetados; votan los 8 más cercanos y se proponen las etiquetas que tengan al menos 2. Necesita 30 o más elementos etiquetados (configurable). Sin conexión.
    2. **OpenAlex** (DOI): palabras clave por encima de una puntuación mínima y el subcampo general.
    3. **PubMed** (DOI): términos MeSH y palabras clave de autor. Solo biomedicina.
    4. **Crossref** (DOI): materias de la revista. A menudo vacío; desactivado por defecto.
    5. **Palabras clave**: frases repetidas del título y el resumen, solo si las búsquedas no hallaron nada.

=== "IA"

    Los metadatos del elemento van al proveedor que elijas. Consulta [Proveedores de IA](providers.md) y [Privacidad](privacy.md).

## Revisión

Las etiquetas aparecen en una ventana por lote. Haz clic en una ficha para activarla o desactivarla, **×** para rechazarla, o escribe para añadir. Las sugerencias de colección comparten la misma ventana.

![Ventana de revisión con sugerencias de etiquetas y colecciones](img/shots/review-light.png#only-light)
![Ventana de revisión con sugerencias de etiquetas y colecciones](img/shots/review-dark.png#only-dark)

## Orientación

Palabras clave semilla, modo solo semillas, idioma de las etiquetas, instrucción personalizada, etiqueta marcadora, etiquetas automáticas (grises), omitir elementos ya etiquetados.

## Limpieza

Quitar barras y caracteres extraños, combinar duplicados (mayúsculas, espacios, plurales), reutilizar la grafía de etiquetas existentes, mayúsculas, separador, máximo de etiquetas (8), de palabras (4), longitud máxima (40), prefijo, lista negra y reglas de reemplazo (`ML -> machine learning`).

## Aprender de tus cambios

Una etiqueta que quitas dos veces (descontando las veces que la conservaste) deja de aparecer. Un reemplazo que haces dos veces se aplica solo. Desmarcar un elemento entero no enseña nada. Se guarda en el perfil y no se sincroniza.

## Gestor de etiquetas

Duplicados, correcciones de formato, sinónimos con IA y ediciones masivas tienen su propia ventana. Consulta [Gestor de etiquetas](tag-manager.md).
