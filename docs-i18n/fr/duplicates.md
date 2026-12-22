---
icon: lucide/copy-check
tags:
  - Library cleanup
  - Bulk edit
---

# Doublons

RefWright s’appuie sur le détecteur de Zotero (même DOI ou titre). Pour ce qu’il manque, voir [quasi-doublons](near-duplicates.md).

## Nouveaux documents

Avec **Rechercher les doublons parmi les nouveaux documents** (Paramètres > Doublons), les ajouts sont vérifiés quelques secondes après l’importation. Les flux sont ignorés et seul le même type compte. Action au choix :

- **Toujours demander** (par défaut) : un dialogue propose garder le nouveau, l’ancien ou tout, avec **Utiliser cette action par défaut**.
- **Garder le nouveau** : les anciens y sont fusionnés.
- **Garder l’ancien** : un document existant est conservé selon la règle.
- **Tout garder** : aucune fusion.

## Fusionner tous les doublons

**Outils > RefWright > Fusionner tous les doublons…** fusionne chaque groupe de la bibliothèque courante. Le conservé suit **Document à conserver** : le plus ancien ajout (par défaut), le plus récent, le dernier modifié ou le plus complet. Cliquez sur la fenêtre de progression pour arrêter ; vous pouvez alors garder les fusions ou restaurer la corbeille. La restauration ne redéplace pas notes, marqueurs ni pièces jointes.

## Fusion

La fusion de Zotero déplace notes, pièces jointes, marqueurs, collections et relations vers le document conservé et met les autres à la corbeille. Le **complément intelligent** (activé par défaut) copie d’abord les champs manquants.

## Non-doublons

Sélectionnez deux documents ou plus, clic droit > **RefWright > Ce ne sont pas des doublons**. Ces paires sont ignorées partout. **Ce sont des doublons** retire la marque. Stockées sur cet ordinateur, non synchronisées ; utilisez **Exporter/Importer les non-doublons…**. L’import ajoute et saute les paires dont les documents manquent.

## Limites

- Le volet des doublons de Zotero liste toujours les paires marquées.
- Les fusions s’exécutent une par une.
- Pas de compteur de doublons dans le volet des collections.
