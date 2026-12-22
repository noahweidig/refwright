---
icon: lucide/bot
tags:
  - AI
  - Setup
  - Privacy
---

# Proveedores de IA

Cada proveedor guarda su clave, modelo y URL base. **Probar conexión** carga la lista de modelos en vivo.

| Proveedor                          | Modelo por defecto    | Chat | Embeddings |
| ---------------------------------- | --------------------- | ---- | ---------- |
| OpenAI                             | `gpt-4o-mini`         | sí   | sí         |
| Anthropic                          | `claude-haiku-5-5`    | sí   | no         |
| Google Gemini                      | `gemini-3.6-flash`    | sí   | sí         |
| DeepSeek                           | `deepseek-chat`       | sí   | no         |
| OpenRouter                         | `openai/gpt-4o-mini`  | sí   | no         |
| Cohere                             | `command-r7b-12-2024` | sí   | sí         |
| Personalizado (compatible OpenAI)  | a tu elección         | sí   | sí         |
| Ollama (local)                     | `llama3.2`            | sí   | sí         |

Personalizado funciona con LM Studio, vLLM, Groq y similares; la clave es opcional. Ollama usa `http://127.0.0.1:11434/v1` y no necesita clave.

Las claves se guardan en las preferencias de Zotero y solo se envían a la URL base del proveedor.
