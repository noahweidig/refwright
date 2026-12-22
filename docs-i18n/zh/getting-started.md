---
icon: lucide/rocket
tags:
  - Setup
---

# 入门

## 安装

从最新发布版下载 `.xpi`，然后在 Zotero 中：**工具 > 插件 > 齿轮图标 > Install Plugin From File（从文件安装插件）**。

## 首次使用

1. 打开 **Zotero > 设置 > RefWright**，填写联系邮箱。它会按各服务的礼貌使用规则发送给 Unpaywall、NCBI、Europe PMC、Crossref 和 OpenAlex。
2. 选中条目，右键 **RefWright > 查找 PDF**。
3. 结果显示在一个进度窗口中。双击某一行可跳转到该条目。

## 功能位置

| 位置                        | 内容                                                  |
| --------------------------- | ----------------------------------------------------- |
| 条目右键 > RefWright        | PDF、撤稿、引文、标签、总结和分类操作                 |
| 分类右键                    | 为整个分类推荐标签                                    |
| 工具 > RefWright            | 批量处理、标签管理器、引用数、CSV 导出、日志、设置    |
| 条目列表列 `RefWright`      | 无 PDF 时显示减号图标、`待核查`、`⚠ 已撤稿`（可排序） |
| 条目列表列 `被引`           | OpenAlex 引用数（可排序）                             |
| 条目面板版块                | PDF、标签、相关（AI）和分类，带单条目按钮             |

## 状态标签

RefWright 会写入 `fulltext:`、`retraction:`、`citation:` 和 `refwright:` 标签。打标签、清理和标签管理器都不会改动它们。
