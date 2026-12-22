---
icon: lucide/shield-alert
tags:
  - Integrity
  - Find
---

# 撤稿与引文

## 撤稿检查

先查 PubMed（`Retracted Publication` 类型），再查包含 Retraction Watch 数据的 Crossref。只有 DOI 的条目会先通过 PubMed 检索获得 PMID。

标签：`retraction:retracted`、`retraction:none`、`retraction:check-needed`。

![撤稿检查结果](img/shots/integrity-light.png#only-light)
![撤稿检查结果](img/shots/integrity-dark.png#only-dark)

## 引文元数据检查

将标题、年份、期刊、卷、期、页码和第一作者与 Crossref 对比。**绝不修改任何字段。**

标签：`citation:ok`、`citation:incomplete`（字段缺失）、`citation:mismatch`（常因 DOI 错误）、`citation:check-needed`（无 DOI 或无法连接 Crossref）。

## 报告笔记

默认关闭。开启后，有问题的条目会添加一条带 `refwright:report` 标签的子笔记，列出每个问题及其来源。

## 完整检查

**RefWright > 完整检查** 一次完成 PDF、撤稿和引文检查。
