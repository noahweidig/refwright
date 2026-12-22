---
icon: lucide/folder-input
tags:
  - Organize
  - Offline
  - AI
---

# Collections

Clic droit > **RefWright > Classer dans des collections…** pour un ou plusieurs articles.

## Classement

=== "Hors ligne (par défaut)"

    Chaque collection est décrite par les titres, résumés, marqueurs et revues de ses articles. Score = similarité TF-IDF avec ce profil + voisins classés les plus proches + correspondance du nom. Sans clé, rien ne quitte votre ordinateur.

=== "Plongements"

    Similarité cosinus entre l’article et chaque collection, avec une pénalité de profondeur. Envoie le titre de l’article et, pour chaque collection, son nom et les 100 premiers caractères des titres et résumés.

=== "LLM"

    Une seule requête avec le titre et le résumé de l’article et tous les noms de collections.

Si une méthode distante échoue, RefWright revient au classement hors ligne et le signale.

## Réglages

- **Ignorer** les collections dont le nom contient un mot (par défaut `inbox`) : jamais suggérées, et ce qui n’est classé que là ne compte pas.
- Les collections fourre-tout pèsent moins.
- Une sous-collection n’est pas proposée si sa collection parente correspond déjà fortement.
- Les étiquettes désactivées alimentent une liste noire par document ; **Réessayer** reclasse.

## Fenêtre de vérification

Chaque article montre ses 5 meilleures suggestions, la meilleure présélectionnée. Au survol : les mots en commun et les articles les plus proches. En mode à un article, un champ de recherche (`/`) et un curseur de seuil.

![Fenêtre de vérification avec suggestions de collections](img/shots/review-light.png#only-light)
![Fenêtre de vérification avec suggestions de collections](img/shots/review-dark.png#only-dark)

## Annuler

**RefWright > Annuler le dernier classement** défait en une étape les ajouts et les retraits de la boîte de réception. Conservé après redémarrage, pour le dernier classement seulement.

## Suggérer de nouvelles collections

**Outils > RefWright > Suggérer de nouvelles collections…** propose des collections pour les articles qu’aucune n’accueille. Hors ligne, d’après titre, résumé, marqueurs et revue.

1. Point de départ : les articles sans collection (ou seulement dans une collection ignorée).
2. Ceux qu’une collection existante accueille déjà sont écartés, avec le même classement que **Classer dans des collections…**.
3. Le reste est groupé par sujet, et chaque groupe nommé d’après l’expression commune des titres ou ses mots les plus forts.

Cochez les groupes voulus, renommez-les au besoin et cliquez sur **Créer la sélection**. Rien n’est créé avant.

- Seuls les groupes d’au moins 4 articles sont montrés, les plus grands d’abord, 30 au maximum.
- Si une collection de premier niveau porte déjà ce nom, les articles y sont placés.
- **Annuler le dernier classement** retire les articles ; les collections restent.
- Sans suggestion, chaque article isolé convient à une collection existante ou ne forme pas un groupe de 4.

### Avec l’IA

**Outils > RefWright > Suggérer de nouvelles collections avec l’IA…** fait le même groupement, puis demande à votre [fournisseur d’IA](providers.md) de nommer chaque groupe.

- Le groupement reste local. L’IA ne fait que nommer, donc le coût est faible : une requête pour 8 groupes, avec les titres des 6 premiers articles et les noms de vos collections.
- Un groupe jugé incohérent par le modèle est écarté.
- Si un groupe relève clairement d’une collection existante, le modèle peut répondre avec son nom.
- En cas d’échec, la fenêtre s’ouvre avec les noms locaux et en donne la raison.

Seuls les titres et noms de collections sont envoyés, jamais les résumés ni le texte des PDF. Voir [Confidentialité](privacy.md).

![Nouvelles collections suggérées](img/shots/clusters-light.png#only-light)
![Nouvelles collections suggérées](img/shots/clusters-dark.png#only-dark)
