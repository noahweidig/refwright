---
icon: lucide/sparkles
tags:
  - AI
  - Reading
---

# Résumés et documents connexes

Trois outils fondés sur vos métadonnées. Résumés et connexes utilisent un [fournisseur d’IA](providers.md) ; la colonne des citations n’utilise qu’OpenAlex.

## Résumer avec l’IA

Clic droit puis **RefWright > Résumer avec l’IA…**.

- Chaque document reçoit une note enfant intitulée **AI summary** d’un paragraphe d’environ 4 phrases : question, méthode, résultat principal et limite si le texte en mentionne une.
- La source est le résumé. Sinon, le texte du PDF (longueur selon *Ce que voit le modèle*).
- Ceux qui ont déjà une note de résumé sont ignorés : rien n’est dupliqué ni écrasé. Les notes d’avant 0.4.5, « refwright summary », comptent aussi.
- Sans résumé ni PDF, le document est ignoré. Le message final compte ajouts, ignorés et échecs.
- Au-delà de 20 documents, confirmation. La langue suit celle des marqueurs.

!!! warning

    Ces résumés sont écrits par un modèle de langage à partir du texte fourni. Lisez le résumé d’origine avant de vous y fier.

## Colonnes Citations et OA

La colonne **Citations** indique combien de travaux citent chaque document, et **OA** son statut de libre accès (gold, green, hybrid, bronze, diamond ou closed), depuis [OpenAlex](https://openalex.org). Les deux se trient.

1. Affichez-les : clic droit sur l’en-tête, cochez **Citations** et **OA** (redémarrez Zotero une fois après l’installation).
2. Remplissez-les : clic droit, **RefWright > Actualiser les citations et le libre accès**, ou **Outils > RefWright > Actualiser citations et libre accès de la bibliothèque**.

Une même requête par DOI, 50 à la fois, mise en cache sur votre ordinateur. Sans DOI, la case reste vide et le message indique combien manquent. Les valeurs ne changent qu’à la prochaine actualisation.

## Connexes (IA)

La section **Connexes (IA)** du volet propose d’autres documents de la bibliothèque sur des sujets voisins.

1. Sélectionnez un document et cliquez sur **Chercher les connexes**.
2. Cliquez sur une suggestion pour lier les deux dans le champ **Connexe** de Zotero, ou **Tout lier**. **Ignorer** vide la liste. Les documents déjà liés ne sont pas proposés. Le survol montre le score.

Choisissez la mesure dans **Paramètres > Documents connexes** :

=== "Hors ligne (par défaut)"

    Compare sur votre ordinateur titre (poids double), résumé, marqueurs et revue. Sans clé, rien ne sort, et fonctionne avec tout fournisseur, même sans plongements comme Groq.

=== "Plongements"

    Calcule des plongements du titre et du début du résumé avec votre fournisseur. La première fois est longue sur les grandes bibliothèques et peut atteindre des limites gratuites ; la progression est sauvegardée. En cas d’échec, les correspondances hors ligne s’affichent avec la raison. Conservés dans le fichier d’état du module.

Choisissez le fournisseur dans [Fournisseurs d’IA](providers.md) ; tous ne proposent pas de plongements.

### Plusieurs documents à la fois

Sélectionnez-les, clic droit, **RefWright > Chercher des documents connexes…**.

1. Une fenêtre liste chaque document avec jusqu’à 5 suggestions et leur score.
2. Faites glisser **Sélectionner les suggestions à partir de** ou cochez une à une. **Ne rien sélectionner** efface.
3. Cliquez sur **Lier la sélection**. Rien n’est lié avant.

Les scores dépendent de la méthode : ceux hors ligne sont plus bas. Regardez quelques suggestions avant de fixer un seuil.

![Fenêtre des documents connexes](img/shots/related-light.png#only-light)
![Fenêtre des documents connexes](img/shots/related-dark.png#only-dark)
