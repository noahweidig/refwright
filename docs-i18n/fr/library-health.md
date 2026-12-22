---
icon: lucide/heart-pulse
tags:
  - Library cleanup
  - Integrity
  - Bulk edit
---

# État de la bibliothèque

**Outils > RefWright > Rapport sur l’état de la bibliothèque…** analyse votre bibliothèque et liste ce qui est à corriger. Rien n’est coché au départ et rien ne change avant **Corriger la sélection** et confirmation.

## Ce qui est vérifié

| Section | Ce qui est trouvé | Correction |
| --- | --- | --- |
| Mauvais type | Document ou page web avec DOI ou URL arXiv ou bioRxiv, article sans revue, prépublication ou page web avec DOI d’éditeur | Change le type. Ceux qui perdraient un champ rempli sont listés sans correction, champs nommés. |
| DOI manquant | Articles, communications et prépublications sans DOI dans le champ DOI, Extra ou URL | Recherche Crossref par titre, premier auteur et année. N’écrit le DOI que si la correspondance est fiable. |
| Résumé manquant | Les mêmes types et les thèses, sans résumé | Récupéré depuis Crossref puis OpenAlex. |
| Pièces jointes cassées | Un fichier lié ou stocké introuvable | Met la pièce jointe à la corbeille. Les fichiers pas encore synchronisés sont ignorés. |
| PDF isolés | Un PDF sans document parent | Lance la reconnaissance de Zotero pour créer le parent. |
| Noms d’auteurs incohérents | La même personne écrite `J. Smith`, `John Smith`, `SMITH, John` ou `Jose Garcia` et `José García` | Réécrit chaque variante avec la forme la plus complète. |

![Fenêtre État de la bibliothèque](img/shots/health-light.png#only-light)
![Fenêtre État de la bibliothèque](img/shots/health-dark.png#only-dark)

## Noms d’auteurs

Groupés par nom et initiale, puis par prénoms compatibles : `J.` correspond à `John` et `John A.` à `John`, mais pas `John` à `Jane` ni `John A.` à `John B.`. Institutions et champs uniques sont ignorés. La forme retenue a le prénom le plus complet, la casse normale et les accents. Vérifiez chaque groupe : deux personnes peuvent porter le même nom.

## Sécurité

- Les recherches utilisent le même HTTP poli et limité que la recherche de PDF et respectent votre délai.
- **Arrêter** interrompt une correction. Les lignes déjà corrigées le restent.
- Chaque ligne affiche son résultat, une coche ou la raison de l’échec.
- Les pièces jointes se restaurent depuis la corbeille. Un changement de type ou de nom ne s’annule pas en une étape.
