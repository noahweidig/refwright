---
icon: lucide/shield-alert
tags:
  - Integrity
  - Find
---

# Rétractations et citations

## Vérification des rétractations

PubMed (type `Retracted Publication`) d’abord, puis Crossref, qui inclut Retraction Watch. Les documents avec seulement un DOI obtiennent d’abord un PMID par une recherche PubMed.

Marqueurs : `retraction:retracted`, `retraction:none`, `retraction:check-needed`.

![Résultats de la vérification des rétractations](img/shots/integrity-light.png#only-light)
![Résultats de la vérification des rétractations](img/shots/integrity-dark.png#only-dark)

## Vérification des métadonnées de citation

Compare titre, année, revue, volume, numéro, pages et premier auteur avec Crossref. **Aucun champ n’est jamais modifié.**

Marqueurs : `citation:ok`, `citation:incomplete` (champs manquants), `citation:mismatch` (souvent un mauvais DOI), `citation:check-needed` (pas de DOI ou Crossref injoignable).

## Notes de rapport

Désactivées par défaut. Activées, les documents à problèmes reçoivent une note enfant marquée `refwright:report` qui nomme chaque problème et sa source.

## Vérification complète

**RefWright > Vérification complète** lance ensemble les contrôles PDF, rétractation et citation.
