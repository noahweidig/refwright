---
icon: lucide/heart-pulse
tags:
  - Library cleanup
  - Integrity
  - Bulk edit
---

# Estado de la biblioteca

**Herramientas > RefWright > Informe de estado de la biblioteca…** analiza tu biblioteca y lista lo que hay que corregir. Al principio no hay nada marcado y nada cambia hasta que pulses **Corregir selección** y confirmes.

## Qué comprueba

| Sección | Qué encuentra | Corrección |
| --- | --- | --- |
| Tipo de elemento erróneo | Documento o página web con DOI o URL de arXiv o bioRxiv, artículo sin revista, preprint o página web con DOI de editorial | Cambia el tipo. Los que perderían un campo relleno se listan sin poder corregirse, con los campos. |
| Falta el DOI | Artículos, ponencias y preprints sin DOI en el campo DOI, Extra o URL | Busca en Crossref por título, primer autor y año. Solo escribe el DOI si la coincidencia es fiable. |
| Falta el resumen | Los mismos tipos y las tesis, sin resumen | Lo obtiene de Crossref y después de OpenAlex. |
| Adjuntos rotos | Un archivo enlazado o guardado que Zotero no encuentra | Mueve el adjunto a la papelera. Se omiten los que la sincronización aún no descargó. |
| PDF sueltos | Un PDF sin elemento principal | Usa el reconocimiento de documentos de Zotero para crearlo. |
| Nombres de autor incoherentes | La misma persona como `J. Smith`, `John Smith`, `SMITH, John` o `Jose Garcia` y `José García` | Reescribe cada variante con la forma más completa y correcta. |

![Ventana de estado de la biblioteca](img/shots/health-light.png#only-light)
![Ventana de estado de la biblioteca](img/shots/health-dark.png#only-dark)

## Nombres de autor

Se agrupan por apellido e inicial, y luego por nombres compatibles: `J.` coincide con `John` y `John A.` con `John`, pero `John` no con `Jane` ni `John A.` con `John B.`. Se omiten instituciones y nombres de un solo campo. La forma preferida tiene el nombre más completo, mayúsculas normales y acentos. Revisa cada grupo: dos personas pueden compartir nombre.

## Seguridad

- Las búsquedas usan el mismo HTTP responsable y limitado que el buscador de PDF y respetan tu ajuste de espera.
- Haz clic en **Detener** para cancelar. Las filas ya corregidas se quedan así.
- Cada fila muestra su resultado, una marca o el motivo del fallo.
- Los adjuntos se restauran desde la papelera. Un cambio de tipo o de nombre no se deshace en un paso.
