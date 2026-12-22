---
icon: lucide/merge
tags:
  - Organize
  - Bulk edit
  - AI
---

# Gestionnaire de marqueurs

**Outils > RefWright > Gestionnaire de marqueurs.** Rien ne change tant que vous n’avez pas fusionné, renommé ou supprimé, et **Annuler la dernière modification** revient sur la dernière.

La fenêtre suit la disposition de Zotero : vues à gauche, tableau avec recherche à droite, barre d’actions en bas.

## Vues

| Vue                       | Rôle                                                                                                                 | Envoie des données ? |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------- | -------------------- |
| **Tous les marqueurs**    | Chercher, trier (plus utilisés, A à Z, moins utilisés) et filtrer (une fois, plusieurs). Cliquez pour en choisir plusieurs. | non            |
| **Doublons**              | Groupes différant par la casse, le pluriel, une coquille, l’ordre des mots ou une abréviation.                        | non                  |
| **Mise en forme**         | Marqueurs qui enfreignent vos [règles de nettoyage](tags.md#cleanup), avec leur forme corrigée.                       | non                  |
| **Sens proche (IA)**      | Groupes de synonymes trouvés par votre fournisseur d’IA.                                                              | noms et effectifs    |

![Gestionnaire de marqueurs, vue Doublons](img/shots/tagmanager-light.png#only-light)
![Gestionnaire de marqueurs, vue Doublons](img/shots/tagmanager-dark.png#only-dark)

## Fusionner et renommer

1. Sélectionnez un ou plusieurs marqueurs dans **Tous les marqueurs**.
2. Saisissez le nom cible. Avec un seul, il reprend son nom.
3. Cliquez sur **Renommer** (un) ou **Fusionner** (plusieurs). Les documents portant l’un d’eux reçoivent la cible.

Dans **Doublons** et **Sens proche**, décochez les marqueurs à exclure et choisissez la cible dans la liste. Par défaut : le plus utilisé ; à égalité, le plus court, puis l’ordre alphabétique.

### Tout fusionner

**Doublons** et **Sens proche (IA)** ont un bouton **Tout fusionner**. Il fusionne tous les groupes listés avec les marqueurs cochés et la cible choisie sur chaque carte, après confirmation. Ajustez avant. **Annuler la dernière modification** défait tout d’un coup.

Un groupe disparaît dès sa fusion, ou quand ses marqueurs n’existent plus.

!!! note

    Les marqueurs d’état comme `fulltext:pdf-missing` ne sont jamais listés, fusionnés ni supprimés.

## Sélectionner des marqueurs

Dans Tous les marqueurs :

- **Clic** sélectionne ce seul marqueur. Un second clic efface la sélection.
- **Cmd/Ctrl + clic** ajoute ou retire un marqueur.
- **Maj + clic** sélectionne du dernier cliqué jusqu’à celui-ci. Avec Cmd/Ctrl, la sélection existante est conservée.

Renommez, fusionnez ou supprimez ensuite ensemble. Maj suit l’ordre affiché : cherchez et triez d’abord.

## Raccourcis clavier

**Cmd** sur macOS, **Ctrl** sous Windows et Linux. Dans Tous les marqueurs :

| Touches                  | Effet                                                             |
| ------------------------ | ----------------------------------------------------------------- |
| Cmd/Ctrl + A             | sélectionne tous les marqueurs listés, après recherche et filtre  |
| Cmd/Ctrl + Z             | annule la dernière modification                                   |
| Cmd/Ctrl + F             | va à la recherche                                                 |
| Suppr ou Retour arrière  | supprime la sélection, après confirmation                         |
| Entrée                   | dans le champ de nom, renomme un marqueur ou en fusionne plusieurs |
| Échap                    | ferme la fenêtre                                                  |

Dans un champ de texte, Cmd/Ctrl + A et Cmd/Ctrl + Z gardent leur rôle habituel.

## Analyses

**Doublons** s’ouvre aussitôt avec une barre de progression, et Zotero reste réactif même avec des milliers de marqueurs.

**Sens proche (IA)** affiche une estimation des tokens avant de démarrer et n’envoie que des noms, un par ligne, par lots. Conçu pour consommer peu :

- Les marqueurs déjà regroupés par l’analyse locale sont envoyés sous un seul représentant, et le groupe final les inclut tous.
- La réponse est une simple liste de groupes, limitée à quelques centaines de tokens ; les modèles de raisonnement comme `gpt-oss` reçoivent une consigne d’effort faible.
- Une limite de débit (HTTP 429 ou 413) arrête l’analyse sans nouvel essai.
- Les marqueurs déjà vérifiés sont sautés ; **Oublier les marqueurs vérifiés** efface cette mémoire.

Pour réduire encore, baissez **Analyse IA : marqueurs par requête** ou augmentez **Analyse IA : uniquement les marqueurs utilisés au moins** dans les [Paramètres](settings.md). Si la réponse n’est pas du JSON valide, RefWright réessaie une fois en mode simple puis affiche le début de la réponse.
