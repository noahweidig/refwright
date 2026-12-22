---
icon: lucide/bot
tags:
  - AI
  - Setup
  - Privacy
---

# AI 服务商

每个服务商单独保存密钥、模型和基础 URL。**测试连接** 会载入实时模型列表。

| 服务商                  | 默认模型              | 对话 | 嵌入 |
| ----------------------- | --------------------- | ---- | ---- |
| OpenAI                  | `gpt-4o-mini`         | 是   | 是   |
| Anthropic               | `claude-haiku-5-5`    | 是   | 否   |
| Google Gemini           | `gemini-3.6-flash`    | 是   | 是   |
| DeepSeek                | `deepseek-chat`       | 是   | 否   |
| OpenRouter              | `openai/gpt-4o-mini`  | 是   | 否   |
| Cohere                  | `command-r7b-12-2024` | 是   | 是   |
| 自定义（兼容 OpenAI）   | 自选                  | 是   | 是   |
| Ollama（本地）          | `llama3.2`            | 是   | 是   |

自定义选项适用于 LM Studio、vLLM、Groq 等；密钥可选。Ollama 使用 `http://127.0.0.1:11434/v1`，无需密钥。

密钥保存在 Zotero 偏好设置中，只发送到该服务商的基础 URL。
