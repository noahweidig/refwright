---
icon: lucide/git-branch
tags:
  - Find
  - Integrity
  - Offline
---

# Liens vers code et données

Clic droit sur des documents > **RefWright** > **Chercher des liens vers code et données**, ou **Outils > RefWright** pour toute la bibliothèque.

Cherche dans le résumé, Extra, l’URL et le texte indexé des liens GitHub, GitLab, Bitbucket, Hugging Face, Zenodo, OSF, figshare et Dryad (DOI compris). Chaque nouveau lien devient une pièce jointe, 6 au plus par document, avec le marqueur `code:available` (dépôts) ou `data:available` (données).

Le texte intégral est bruité, car les références et outils cités ont aussi des liens. Un lien du texte ne compte que si des mots comme « available », « deposited » ou « source code » le précèdent, et rien n’est lu après la liste des références. Ceux du résumé, d’Extra ou de l’URL comptent toujours.

Hors ligne. Relancer n’ajoute pas de doublon. Les marqueurs `code:` et `data:` sont réservés.
