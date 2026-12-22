---
icon: lucide/copy
tags:
  - Library cleanup
  - Bulk edit
---

# Quasi-doublons

Le détecteur de Zotero associe les documents de même DOI ou titre. **Outils > RefWright > Chercher les quasi-doublons…** trouve ceux qu’il manque, par exemple une prépublication et sa version publiée. Hors ligne, d’après titre, résumé, premier auteur et année.

## Définition

Deux documents sont associés si leurs DOI et titres diffèrent et :

- leurs titres sont très proches (85 % ou plus), ou
- ils ont le même premier auteur, 3 ans d’écart au plus et des titres ou résumés proches.

Les paires chaînées (A avec B, B avec C) forment un groupe. Chaque groupe indique la raison : *prépublication et version publiée*, *titre similaire* ou *même auteur, contenu similaire*.

## La fenêtre de vérification

Chaque groupe liste ses documents avec auteurs, année, revue, DOI, nombre de pièces jointes et l’étiquette **Prépublication**.

1. Choisissez lequel **garder**. RefWright présélectionne la version publiée la mieux pourvue et la plus complète.
2. Cochez **Fusionner** sur les groupes voulus, ou **Tout sélectionner**. Rien n’est coché au départ.
3. Cliquez sur **Fusionner la sélection** et confirmez.

![Fenêtre des quasi-doublons](img/shots/nearduplicates-light.png#only-light)
![Fenêtre des quasi-doublons](img/shots/nearduplicates-dark.png#only-dark)

## Effet de la fusion

C’est la fusion de Zotero. Notes, pièces jointes, marqueurs, collections et relations passent au document gardé, les autres vont à la corbeille. Ses champs sont conservés : vérifiez que c’est la bonne notice. **Édition > Annuler** revient en arrière et la corbeille permet de restaurer.

!!! warning

    Proche ne veut pas dire identique. Deux articles d’un même auteur aux titres voisins peuvent être distincts. Examinez chaque groupe.
