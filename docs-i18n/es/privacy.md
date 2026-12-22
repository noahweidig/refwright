---
icon: lucide/lock-keyhole
tags:
  - Privacy
  - Setup
---

# Privacidad

Sin cuentas, sin analíticas y sin servidor propio.

| Función                             | Qué sale de tu equipo y adónde                                                                                                                                  |
| ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| PDF                                 | DOI, PMID, ID de arXiv o título, tu correo y claves, a los servicios académicos de [PDF](pdfs.md). Los sitios que alojan PDF solo ven la URL.                    |
| Retractaciones, citas               | DOI o PMID a PubMed y Crossref                                                                                                                                   |
| Etiquetas gratuitas                 | solo el DOI, a OpenAlex, PubMed y Crossref                                                                                                                       |
| Etiquetas con IA                    | los campos marcados en _Lo que ve el modelo_, al proveedor elegido. El texto del PDF está desactivado por defecto.                                               |
| Gestor de etiquetas (análisis IA)   | solo nombres de etiquetas                                                                                                                                        |
| Gestor de etiquetas (local)         | nada                                                                                                                                                             |
| Resúmenes                           | título, autores, fecha y resumen (o texto del PDF si no hay) al proveedor elegido                                                                                |
| Columnas Citas y OA                 | DOI a OpenAlex, y tu correo y clave si están definidos                                                                                                           |
| Relacionados (IA), sin conexión     | nada                                                                                                                                                             |
| Relacionados (IA), embeddings       | título y primeros 1000 caracteres del resumen de cada elemento, a tu proveedor de embeddings                                                                     |
| Elementos nuevos (cola)             | búsquedas como en Buscar PDF; sugerencias como en Etiquetas y Colecciones                                                                                        |
| Colecciones nuevas con IA           | títulos de hasta 6 artículos por grupo y nombres de tus colecciones, al proveedor elegido                                                                        |
| Casi duplicados, colecciones nuevas | nada (ambos sin conexión)                                                                                                                                        |
| Colecciones, sin conexión           | nada                                                                                                                                                             |
| Colecciones, embeddings o LLM       | consulta [Colecciones](collections.md)                                                                                                                           |
| Ollama o servidor local             | nada sale de tu máquina                                                                                                                                          |

La clave de OpenAlex se envía en una cabecera `Authorization` y nunca se guarda en un adjunto. El historial para deshacer, las reglas aprendidas y el registro se guardan en tu perfil.
