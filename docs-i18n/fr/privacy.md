---
icon: lucide/lock-keyhole
tags:
  - Privacy
  - Setup
---

# Confidentialité

Aucun compte, aucune statistique, aucun serveur à nous.

| Fonction                          | Ce qui quitte votre ordinateur, et vers où                                                                                                                  |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| PDF                               | DOI, PMID, identifiant arXiv ou titre, votre e-mail et vos clés, vers les services listés dans [PDF](pdfs.md). Les hébergeurs de PDF ne voient que l’URL.    |
| Rétractations, citations          | DOI ou PMID vers PubMed et Crossref                                                                                                                          |
| Marqueurs gratuits                | DOI seul, vers OpenAlex, PubMed, Crossref                                                                                                                    |
| Marqueurs par IA                  | les champs cochés sous _Ce que voit le modèle_, vers le fournisseur choisi. Texte PDF désactivé par défaut.                                                  |
| Gestionnaire (analyse IA)         | noms des marqueurs seulement                                                                                                                                 |
| Gestionnaire (analyses locales)   | rien                                                                                                                                                         |
| Résumés                           | titre, auteurs, date et résumé (ou texte PDF à défaut) vers le fournisseur choisi                                                                            |
| Colonnes Citations et OA          | DOI vers OpenAlex, plus e-mail et clé s’ils sont définis                                                                                                     |
| Connexes (IA), hors ligne         | rien                                                                                                                                                         |
| Connexes (IA), plongements        | titre et 1 000 premiers caractères du résumé de chaque document, vers votre fournisseur                                                                      |
| Nouveaux documents (file)         | recherches comme dans Chercher les PDF ; suggestions comme dans Marqueurs et Collections                                                                     |
| Nouvelles collections avec IA     | titres de 6 articles au plus par groupe et noms de vos collections, vers le fournisseur choisi                                                               |
| Quasi-doublons, nouvelles collections | rien (hors ligne)                                                                                                                                        |
| Collections, hors ligne           | rien                                                                                                                                                         |
| Collections, plongements ou LLM   | voir [Collections](collections.md)                                                                                                                           |
| Ollama ou serveur local           | rien ne quitte votre machine                                                                                                                                 |

La clé OpenAlex est envoyée dans un en-tête `Authorization` et n’est jamais enregistrée sur une pièce jointe. L’historique d’annulation, les règles apprises et le journal restent dans votre profil.
