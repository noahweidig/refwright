---
icon: lucide/plug-zap
tags:
  - Automation
  - Setup
---

# API de escritura

Permite que otro programa local añada o quite etiquetas mediante el servidor local de Zotero (`127.0.0.1`). **Desactivada por defecto.**

## Configuración

1. Zotero > Ajustes > Avanzado: activa **Permitir que otras aplicaciones de este equipo se comuniquen con Zotero**.
2. Ajustes de RefWright: activa la API y pulsa **Generar** para crear un token.
3. Envía `Authorization: Bearer <token>`.

## Puntos de acceso

| Punto de acceso    | Método | Función                                |
| ------------------ | ------ | -------------------------------------- |
| `/refwright/ping`  | GET    | capacidades                            |
| `/refwright/tag`   | POST   | añade o quita etiquetas; admite `dryRun` |
| `/refwright/audit` | GET    | 500 entradas más recientes             |
| `/refwright/undo`  | POST   | revierte una escritura por `id`        |

```bash
curl -X POST http://127.0.0.1:23119/refwright/tag \
  -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d '{"dryRun":true,"items":[{"key":"ABCD1234","add":["GRADE:high"]}]}'
```

## Prefijos de etiqueta permitidos

`fulltext:`, `retraction:`, `citation:`, `refwright:`, `GRADE:`, `RoB2:`, `ROBINS-I:`, `Quality:`. Lo demás se rechaza, incluso con un token válido.

Consulta o borra el registro en **Herramientas > RefWright > Registro de escritura externa**. Borrarlo no cambia etiquetas.
