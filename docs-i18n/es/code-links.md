---
icon: lucide/git-branch
tags:
  - Find
  - Integrity
  - Offline
---

# Enlaces de código y datos

Clic derecho en elementos > **RefWright** > **Buscar enlaces de código y datos**, o **Herramientas > RefWright** para toda la biblioteca.

Busca en el resumen, Extra, URL y texto indexado enlaces de GitHub, GitLab, Bitbucket, Hugging Face, Zenodo, OSF, figshare y Dryad (incluidos sus DOI). Cada uno nuevo se convierte en un adjunto de enlace, hasta 6 por elemento, y el elemento se etiqueta `code:available` (repositorios) o `data:available` (datos).

El texto completo tiene ruido, porque las referencias y las herramientas citadas también llevan enlaces. Un enlace del texto solo cuenta si justo antes hay palabras como «available», «deposited» o «source code», y no se lee nada tras la lista de referencias. Los del resumen, Extra o URL cuentan siempre.

Funciona sin conexión. Repetirlo no duplica adjuntos. Las etiquetas `code:` y `data:` están reservadas: el etiquetado y la limpieza no las tocan.
