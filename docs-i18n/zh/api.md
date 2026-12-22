---
icon: lucide/plug-zap
tags:
  - Automation
  - Setup
---

# 回写 API

允许本机其他程序通过 Zotero 的本地服务器（`127.0.0.1`）添加或删除标签。**默认关闭。**

## 配置

1. Zotero > 设置 > 高级：启用 **允许此计算机上的其他应用程序与 Zotero 通信**。
2. RefWright 设置：启用 API，点 **生成** 创建令牌。
3. 请求中发送 `Authorization: Bearer <token>`。

## 端点

| 端点               | 方法 | 作用                         |
| ------------------ | ---- | ---------------------------- |
| `/refwright/ping`  | GET  | 返回功能列表                 |
| `/refwright/tag`   | POST | 添加或删除标签；支持 `dryRun` |
| `/refwright/audit` | GET  | 最新 500 条日志              |
| `/refwright/undo`  | POST | 按 `id` 撤销一次写入         |

```bash
curl -X POST http://127.0.0.1:23119/refwright/tag \
  -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d '{"dryRun":true,"items":[{"key":"ABCD1234","add":["GRADE:high"]}]}'
```

## 允许的标签前缀

`fulltext:`、`retraction:`、`citation:`、`refwright:`、`GRADE:`、`RoB2:`、`ROBINS-I:`、`Quality:`。其他一律拒绝，即使令牌有效。

在 **工具 > RefWright > 回写审计日志** 中查看或清除日志。清除日志不会改动任何标签。
