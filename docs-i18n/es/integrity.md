---
icon: lucide/shield-alert
tags:
  - Integrity
  - Find
---

# Retractaciones y citas

## Comprobación de retractaciones

Primero PubMed (tipo `Retracted Publication`) y después Crossref, que incluye Retraction Watch. Los elementos con solo DOI obtienen antes un PMID mediante una búsqueda en PubMed.

Etiquetas: `retraction:retracted`, `retraction:none`, `retraction:check-needed`.

![Resultados de la comprobación de retractaciones](img/shots/integrity-light.png#only-light)
![Resultados de la comprobación de retractaciones](img/shots/integrity-dark.png#only-dark)

## Comprobación de metadatos de cita

Compara título, año, revista, volumen, número, páginas y primer autor con Crossref. **Nunca cambia un campo.**

Etiquetas: `citation:ok`, `citation:incomplete` (faltan campos), `citation:mismatch` (a menudo un DOI erróneo), `citation:check-needed` (sin DOI o Crossref inaccesible).

## Notas de informe

Desactivadas por defecto. Si se activan, los elementos con problemas reciben una nota hija etiquetada `refwright:report` que nombra cada problema y su fuente.

## Comprobación completa

**RefWright > Comprobación completa** ejecuta juntas las de PDF, retractación y cita.
