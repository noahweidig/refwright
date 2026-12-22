---
icon: lucide/file-down
tags:
  - Find
  - Open access
---

# PDF

仅限开放获取。按以下顺序查询来源，找到第一个有效 PDF 即停止：

1. 已有附件（跳过；同时清除过时的 `fulltext:pdf-missing` 和 `fulltext:check-needed` 标签）
2. Unpaywall
3. PubMed Central
4. Europe PMC
5. Semantic Scholar
6. Crossref（仅开放许可链接；会跟随预印本链接）
7. CORE
8. OpenAIRE（仅其标为开放的成果）
9. 预印本服务器：arXiv、bioRxiv、medRxiv、OSF 系列、PeerJ Preprints、Zenodo、Figshare
10. HAL、DOAJ、OSTI、Internet Archive Scholar
11. OpenAlex 链接；如设置了密钥，再取其托管全文
12. 失效链接通过 Internet Archive 重试
13. 用 Zotero 自带下载器访问可免费阅读的出版商页面（默认开启）

![查找 PDF 进度窗口](img/shots/report-light.png#only-light)
![查找 PDF 进度窗口](img/shots/report-dark.png#only-dark)

## 安全检查

- 文件必须以 `%PDF-` 开头，大小在 10 KB 到 100 MB 之间。
- 如果 PDF 内嵌 DOI 与条目 DOI 不一致，则不添加附件，并给条目打上 `fulltext:check-needed`。已发表条目的 PDF 中出现预印本 DOI 是允许的。
- 只有标题的条目要求规范化标题完全一致、年份相差不超过 1。绝不接受近似匹配。

## 礼貌访问

同时处理 3 个条目，对每个主机间隔 400 毫秒，网络错误和 5xx 重试一次，遇到 429 让该来源休息一分钟。没有开放副本的条目一天内跳过。超过 60 个条目会先询问。取消会中止进行中的请求。

!!! tip

    **预览 PDF 来源** 显示每个 PDF 将来自哪个来源，不做任何改动。

写入的标签：`fulltext:pdf-found`、`fulltext:pdf-missing`、`fulltext:check-needed`。**工具 > RefWright > 导出缺失 PDF** 生成用于馆际互借的 CSV。
