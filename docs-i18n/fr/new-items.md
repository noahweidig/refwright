---
icon: lucide/inbox
tags:
  - Organize
  - Automation
---

# Nouveaux documents

RefWright peut mettre en file les documents ajoutés, chercher leurs PDF, puis montrer les suggestions de marqueurs et de collections dans une seule fenêtre. Désactivé par défaut.

## Activation

**Zotero > Paramètres > RefWright > Nouveaux documents** :

- **Mettre automatiquement en file les nouveaux documents** active la fonction.
- **Chercher les PDF des documents en file** lance une recherche de [PDF](pdfs.md) sur chaque lot. Désactivez pour mettre en file sans chercher.

## Fonctionnement

1. Vous ajoutez des documents (navigateur, petite importation, DOI collé).
2. Après 20 secondes de calme, ils entrent dans la file. La recherche de PDF s’exécute si elle est active.
3. Un message indique combien sont prêts.
4. Choisissez **Outils > RefWright > Vérifier les nouveaux documents…**. Une fenêtre montre toutes les suggestions. Les marqueurs suivent votre [méthode](tags.md), les collections votre [classement](collections.md).
5. Cliquez sur **Appliquer**. Les documents traités quittent la file.

Rien n’est marqué ni classé avant. La recherche de PDF est la seule étape automatique et ne joint un PDF que s’il passe les contrôles.

## Ce qui est mis en file

- Les documents ordinaires de votre bibliothèque ajoutés dans les deux dernières minutes. Ceux reçus par synchronisation gardent leur date et sont exclus.
- Pas plus de 100 à la fois. Au-delà, cela ressemble à une importation : RefWright l’ignore et le signale.
- La file est enregistrée dans votre profil et survit au redémarrage. Les documents supprimés en sortent.

!!! note

    Avec les suggestions par IA, appliquer cette fenêtre envoie des métadonnées à votre fournisseur, comme dans [Marqueurs](tags.md). Les sources gratuites et le classement hors ligne n’envoient rien au-delà de ce que décrit [Confidentialité](privacy.md).
