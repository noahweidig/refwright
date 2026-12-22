---
icon: lucide/plug-zap
tags:
  - Automation
  - Setup
---

# API d’écriture

Permet à un autre programme local d’ajouter ou retirer des marqueurs via le serveur local de Zotero (`127.0.0.1`). **Désactivée par défaut.**

## Mise en place

1. Zotero > Paramètres > Avancées : activez **Permettre aux autres applications de cet ordinateur de communiquer avec Zotero**.
2. Paramètres de RefWright : activez l’API, **Générer** un jeton.
3. Envoyez `Authorization: Bearer <token>`.

## Points d’accès

| Point d’accès      | Méthode | Rôle                                       |
| ------------------ | ------- | ------------------------------------------ |
| `/refwright/ping`  | GET     | capacités                                  |
| `/refwright/tag`   | POST    | ajoute ou retire des marqueurs ; `dryRun`  |
| `/refwright/audit` | GET     | 500 dernières entrées                      |
| `/refwright/undo`  | POST    | annule une écriture par `id`               |

```bash
curl -X POST http://127.0.0.1:23119/refwright/tag \
  -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d '{"dryRun":true,"items":[{"key":"ABCD1234","add":["GRADE:high"]}]}'
```

## Préfixes autorisés

`fulltext:`, `retraction:`, `citation:`, `refwright:`, `GRADE:`, `RoB2:`, `ROBINS-I:`, `Quality:`. Tout le reste est refusé, même avec un jeton valide.

Consultez ou effacez le journal dans **Outils > RefWright > Journal des écritures externes**. L’effacer ne change aucun marqueur.
