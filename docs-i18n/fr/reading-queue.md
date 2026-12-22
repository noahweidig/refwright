---
icon: lucide/book-open
tags:
  - Reading
  - Offline
---

# File de lecture

Clic droit sur des documents > **RefWright** > **Marquer comme Non lu / En cours / Lu / Effacer l’état de lecture**.

## Colonnes

Ajoutez-les depuis le sélecteur de colonnes (clic droit sur l’en-tête).

- **État de lecture** : icônes de Zotero en couleur. Livre bleu : non lu ; œil orange : en cours ; coche verte : lu. Tri : en cours, non lu, lu, sans état. Cliquez sur une cellule, même vide, pour définir ou effacer l’état.
- **Durée de lecture** : estimée d’après le texte indexé du PDF, ou le nombre de pages. Vide si inconnue. Réglez votre vitesse dans **Paramètres > File de lecture** (150 mots par minute par défaut).
- **Pertinence** : de 0 à 100 % pour les non lus. Chacun est comparé aux articles en cours ou lus de la collection sélectionnée (ou aux documents sans état si aucun n’est commencé). Sélectionnez la collection de votre projet et triez. Hors ligne.

## À lire ensuite

**Sélectionner la prochaine lecture** (menu du document ou **Outils > RefWright**) choisit le non lu le plus pertinent de la collection. À égalité, le plus court.

## Où vit l’état

Trois marqueurs réservés : `refwright:read:unread`, `refwright:read:reading`, `refwright:read:done`. Synchronisés, jamais suggérés, nettoyés ni fusionnés. S’il en reste plusieurs, lu l’emporte sur en cours, puis sur non lu.

Activez **Marquer les nouveaux documents comme Non lu** pour mettre chaque ajout en file.

## Ouvrir un PDF le démarre

À l’ouverture du PDF d’un document non lu, RefWright le marque **En cours**. Les autres ne changent pas. Une fois par onglet. Désactivable via **Marquer En cours les documents non lus à l’ouverture de leur PDF**. Sans effet dans une bibliothèque non modifiable.
