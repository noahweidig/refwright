---
icon: lucide/arrow-up-right
tags:
  - Library cleanup
  - Find
  - Open access
---

# Mise à niveau des prépublications

Un article enregistré depuis arXiv ou bioRxiv a pu paraître depuis. **Outils > RefWright > Chercher les versions publiées des prépublications…** vérifie toutes les prépublications. Pour quelques-unes, sélectionnez-les puis **RefWright > Chercher la version publiée…**.

## Ce qui compte comme prépublication

Un document de type *Prépublication*, ou avec un DOI ou une URL d’arXiv, bioRxiv, medRxiv, OSF, SSRN, Research Square, Preprints.org ou PsyArXiv et sans revue. Les identifiants arXiv dans l’URL ou Extra fonctionnent sans DOI.

## Comment la version publiée est trouvée

1. **Lien Crossref.** bioRxiv et medRxiv enregistrent la version en revue. C’est fiable.
2. **OpenAlex.** Il réunit prépublication et version en revue. Un autre DOI n’est accepté que si titre, premier auteur et année concordent.
3. **Titre et auteur.** Recherche Crossref d’un article au titre proche, même premier auteur, paru 0 à 4 ans plus tard.

Chaque ligne montre revue, volume, pages, année, DOI et l’étape utilisée. Sans résultat, pas de nouvelle recherche pendant 7 jours, sauf sélection manuelle.

![Versions publiées des prépublications](img/shots/upgrade-light.png#only-light)
![Versions publiées des prépublications](img/shots/upgrade-dark.png#only-dark)

## Effet de la mise à niveau

Le document est modifié sur place : notes, marqueurs, collections, annotations et pièces jointes restent.

- Le type devient *Article de revue* (ou *Communication*).
- Titre, revue, volume, numéro, pages, date, ISSN et DOI viennent de la notice publiée. L’URL devient le lien DOI.
- Le résumé n’est rempli que s’il était vide.
- Les auteurs sont remplacés si la liste publiée est au moins aussi longue et le premier identique.
- Des lignes `Preprint DOI:` et `arXiv:` sont ajoutées à Extra.
- Le document reçoit le marqueur `refwright:upgraded-from-preprint`.
- Avec **Joindre aussi le PDF final**, le PDF libre du nouveau DOI est recherché. Celui de la prépublication est gardé sous *Preprint PDF*.

Si la version publiée est déjà dans la bibliothèque, la ligne n’est pas corrigeable. Fusionnez la paire avec les [quasi-doublons](near-duplicates.md).

!!! warning

    Le changement ne s’annule pas en une étape. Lisez chaque ligne avant de cocher. La correspondance titre et auteur est la plus faible.
