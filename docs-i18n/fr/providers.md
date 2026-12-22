---
icon: lucide/bot
tags:
  - AI
  - Setup
  - Privacy
---

# Fournisseurs d’IA

Chaque fournisseur garde sa clé, son modèle et son URL de base. **Tester la connexion** charge la liste des modèles.

| Fournisseur                       | Modèle par défaut     | Chat | Plongements |
| --------------------------------- | --------------------- | ---- | ----------- |
| OpenAI                            | `gpt-4o-mini`         | oui  | oui         |
| Anthropic                         | `claude-haiku-5-5`    | oui  | non         |
| Google Gemini                     | `gemini-3.6-flash`    | oui  | oui         |
| DeepSeek                          | `deepseek-chat`       | oui  | non         |
| OpenRouter                        | `openai/gpt-4o-mini`  | oui  | non         |
| Cohere                            | `command-r7b-12-2024` | oui  | oui         |
| Personnalisé (compatible OpenAI)  | au choix              | oui  | oui         |
| Ollama (local)                    | `llama3.2`            | oui  | oui         |

Personnalisé fonctionne avec LM Studio, vLLM, Groq et similaires ; la clé est facultative. Ollama utilise `http://127.0.0.1:11434/v1` sans clé.

Les clés sont stockées dans les préférences de Zotero et envoyées uniquement à l’URL de base du fournisseur.
