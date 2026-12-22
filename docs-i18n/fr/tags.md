---
icon: lucide/tags
tags:
  - Organize
  - Offline
  - AI
---

# Marqueurs

## Méthodes

=== "Gratuit"

    Sans IA ni clé. Les résultats passent par le même nettoyage et la même vérification que ceux de l’IA, avec la source affichée.

    1. **Votre bibliothèque** : similarité TF-IDF avec les documents déjà marqués ; les 8 plus proches votent et les marqueurs portés par au moins 2 sont proposés. Il faut 30 documents marqués ou plus (réglable). Hors ligne.
    2. **OpenAlex** (DOI) : mots-clés au-dessus d’un score minimal et sous-domaine général.
    3. **PubMed** (DOI) : termes MeSH et mots-clés d’auteur. Biomédical seulement.
    4. **Crossref** (DOI) : sujets de la revue. Souvent vide, désactivé par défaut.
    5. **Mots-clés** : expressions répétées du titre et du résumé, seulement si les recherches ne trouvent rien.

=== "IA"

    Les métadonnées vont au fournisseur choisi. Voir [Fournisseurs d’IA](providers.md) et [Confidentialité](privacy.md).

## Vérification

Les marqueurs apparaissent dans une fenêtre par lot. Cliquez sur une étiquette pour l’activer ou non, **×** pour la rejeter, tapez pour ajouter. Les suggestions de collections partagent la même fenêtre.

![Fenêtre de vérification avec suggestions de marqueurs et de collections](img/shots/review-light.png#only-light)
![Fenêtre de vérification avec suggestions de marqueurs et de collections](img/shots/review-dark.png#only-dark)

## Orientation

Mots-clés de départ, mode départ seul, langue des marqueurs, consigne personnalisée, marqueur témoin, marqueurs automatiques (gris), ignorer les documents déjà marqués.

## Nettoyage

Supprimer barres obliques et caractères inhabituels, fusionner les doublons (casse, espaces, pluriels), reprendre la graphie existante, casse, séparateur, maximum de marqueurs (8), de mots (4), longueur maximale (40), préfixe, liste noire et règles de remplacement (`ML -> machine learning`).

## Apprendre de vos corrections

Un marqueur retiré deux fois (après déduction des fois où vous l’avez gardé) n’apparaît plus. Un remplacement fait deux fois est appliqué automatiquement. Décocher tout un document n’apprend rien. Stocké dans le profil, non synchronisé.

## Gestionnaire de marqueurs

Doublons, corrections de forme, synonymes par IA et modifications en masse ont leur fenêtre. Voir [Gestionnaire de marqueurs](tag-manager.md).
