---
icon: lucide/inbox
tags:
  - Organize
  - Automation
---

# Elementos nuevos

RefWright puede poner en cola los elementos que añades, buscar sus PDF y mostrar después sugerencias de etiquetas y colecciones en una sola ventana. Está desactivado por defecto.

## Activarlo

**Zotero > Ajustes > RefWright > Elementos nuevos**:

- **Poner en cola automáticamente los elementos nuevos** activa la función.
- **Buscar PDF para los elementos en cola** ejecuta una búsqueda normal de [PDF](pdfs.md) en cada lote. Desactívalo para encolar sin buscar.

## Cómo funciona

1. Añades elementos (desde el navegador, una importación pequeña, un DOI pegado).
2. Tras 20 segundos sin actividad entran en la cola. Si la búsqueda de PDF está activa, se ejecuta.
3. Un mensaje indica cuántos hay listos.
4. Elige **Herramientas > RefWright > Revisar elementos nuevos…**. Una ventana muestra las sugerencias de todos. Las etiquetas usan tu [método](tags.md) y las colecciones tu [clasificación](collections.md).
5. Haz clic en **Aplicar**. Los elementos aplicados salen de la cola.

Nada se etiqueta ni archiva hasta que lo apliques. La búsqueda de PDF es el único paso automático y solo adjunta un PDF si supera las comprobaciones.

## Qué se encola

- Elementos normales de tu biblioteca añadidos en los últimos dos minutos. Los descargados por sincronización conservan su fecha y quedan fuera.
- No más de 100 a la vez. Un lote mayor parece una importación: RefWright lo omite y lo avisa. Usa el menú del elemento.
- La cola se guarda en tu perfil y sobrevive a reinicios. Los elementos que borras salen de ella.

!!! note

    Con sugerencias de etiquetas por IA, aplicar esta ventana envía metadatos a tu proveedor, como en [Etiquetas](tags.md). Las fuentes gratuitas y la clasificación sin conexión no envían nada más allá de lo descrito en [Privacidad](privacy.md).
