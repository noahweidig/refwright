---
icon: lucide/file-down
tags:
  - Find
  - Open access
---

# PDF

Libre accès uniquement. Les sources sont interrogées dans cet ordre, jusqu’au premier PDF valide :

1. Pièce jointe existante (ignorée ; les anciens marqueurs `fulltext:pdf-missing` et `fulltext:check-needed` sont retirés)
2. Unpaywall
3. PubMed Central
4. Europe PMC
5. Semantic Scholar
6. Crossref (liens sous licence ouverte seulement ; suit les liens de prépublication)
7. CORE
8. OpenAIRE (seulement les produits jugés ouverts)
9. Serveurs de prépublications : arXiv, bioRxiv, medRxiv, famille OSF, PeerJ Preprints, Zenodo, Figshare
10. HAL, DOAJ, OSTI, Internet Archive Scholar
11. Liens OpenAlex, puis texte intégral hébergé si vous avez une clé
12. Nouvel essai via Internet Archive pour les liens morts
13. Pages d’éditeurs en lecture gratuite avec le téléchargeur de Zotero (activé par défaut)

![Fenêtre de progression Chercher les PDF](img/shots/report-light.png#only-light)
![Fenêtre de progression Chercher les PDF](img/shots/report-dark.png#only-dark)

## Contrôles de sécurité

- Le fichier doit commencer par `%PDF-` et peser de 10 Ko à 100 Mo.
- Si le DOI intégré au PDF diffère de celui du document, il n’est pas joint et le document reçoit `fulltext:check-needed`. Les DOI de prépublication dans un PDF publié sont tolérés.
- Les documents avec seulement un titre exigent un titre normalisé identique et une année à 1 près. Aucune correspondance approchée.

## Politesse

3 documents en parallèle, pause de 400 ms par serveur, un nouvel essai en cas d’erreur réseau ou 5xx, un 429 met la source au repos une minute. Les documents sans copie libre sont ignorés un jour. Au-delà de 60 documents, une confirmation est demandée. Annuler interrompt les requêtes.

!!! tip

    **Aperçu des sources de PDF** montre quelle source fournirait chaque PDF, sans rien modifier.

Marqueurs écrits : `fulltext:pdf-found`, `fulltext:pdf-missing`, `fulltext:check-needed`. **Outils > RefWright > Exporter les PDF manquants** produit un CSV pour le prêt entre bibliothèques.
