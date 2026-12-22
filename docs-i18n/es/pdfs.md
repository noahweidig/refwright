---
icon: lucide/file-down
tags:
  - Find
  - Open access
---

# PDF

Solo acceso abierto. Las fuentes se consultan en este orden y se detienen en el primer PDF válido:

1. Adjunto existente (se omite; se quitan las etiquetas antiguas `fulltext:pdf-missing` y `fulltext:check-needed`)
2. Unpaywall
3. PubMed Central
4. Europe PMC
5. Semantic Scholar
6. Crossref (solo enlaces con licencia abierta; sigue enlaces a preprints)
7. CORE
8. OpenAIRE (solo productos que marca como abiertos)
9. Servidores de preprints: arXiv, bioRxiv, medRxiv, familia OSF, PeerJ Preprints, Zenodo, Figshare
10. HAL, DOAJ, OSTI, Internet Archive Scholar
11. Enlaces de OpenAlex y, con clave, texto completo alojado
12. Reintento en Internet Archive para enlaces rotos
13. Páginas de editoriales de lectura gratuita con el descargador de Zotero (activado por defecto)

![Ventana de progreso de Buscar PDF](img/shots/report-light.png#only-light)
![Ventana de progreso de Buscar PDF](img/shots/report-dark.png#only-dark)

## Comprobaciones de seguridad

- Los bytes deben empezar por `%PDF-` y ocupar entre 10 KB y 100 MB.
- Si el DOI incrustado en el PDF difiere del DOI del elemento, no se adjunta y el elemento recibe `fulltext:check-needed`. Se toleran DOI de preprint dentro del PDF de un elemento publicado.
- Los elementos con solo título deben coincidir en título normalizado exacto y año con margen de 1. Nunca se aceptan coincidencias aproximadas.

## Uso responsable

3 elementos en paralelo, pausa de 400 ms por servidor, un reintento ante errores de red y 5xx, y un 429 deja descansar esa fuente un minuto. Los elementos sin copia abierta se omiten durante un día. Más de 60 elementos piden confirmación. Cancelar detiene las solicitudes en curso.

!!! tip

    **Vista previa de fuentes de PDF** muestra qué fuente daría cada PDF y no cambia nada.

Etiquetas escritas: `fulltext:pdf-found`, `fulltext:pdf-missing`, `fulltext:check-needed`. **Herramientas > RefWright > Exportar PDF faltantes** crea un CSV para préstamo interbibliotecario.
