---
icon: lucide/arrow-up-right
tags:
  - Library cleanup
  - Find
  - Open access
---

# 预印本升级

从 arXiv 或 bioRxiv 保存的论文可能后来已在期刊发表。**工具 > RefWright > 查找预印本的发表版本…** 检查文库中所有预印本。只查部分时，选中后用条目菜单 **RefWright > 查找发表版本…**。

## 什么算预印本

类型为 *预印本* 的条目，或 DOI/网址来自 arXiv、bioRxiv、medRxiv、OSF、SSRN、Research Square、Preprints.org 或 PsyArXiv 且没有期刊。网址或 Extra 中的 arXiv 编号无需 DOI 也可识别。

## 如何查找发表版

1. **Crossref 关联。** bioRxiv 和 medRxiv 会在预印本上记录期刊版。可信。
2. **OpenAlex。** 它把预印本和期刊版合并为一个作品。仅当标题、第一作者和年份吻合时接受另一个非预印本 DOI。
3. **标题和作者。** 在 Crossref 搜索标题相近、第一作者相同、晚 0 到 4 年的期刊文章。

每行显示期刊、卷、页码、年份、DOI 和发现步骤。无结果的预印本 7 天内不再查询，除非你手动选中。

![预印本的正式发表版本](img/shots/upgrade-light.png#only-light)
![预印本的正式发表版本](img/shots/upgrade-dark.png#only-dark)

## 升级做什么

条目原地修改，笔记、标签、分类、批注和附件都保留。

- 类型变为 *期刊文章*（或 *会议论文*）。
- 标题、期刊、卷、期、页码、日期、ISSN 和 DOI 取自发表记录。网址改为 DOI 链接。
- 摘要仅在原本为空时填写。
- 当发表版作者列表不短于原列表且第一作者一致时替换作者。
- 向 Extra 添加 `Preprint DOI:` 和 `arXiv:` 行，保留预印本线索。
- 条目获得标签 `refwright:upgraded-from-preprint`。
- 勾选 **同时添加最终版 PDF** 时，为新 DOI 运行开放获取 PDF 查找。预印本 PDF 保留并改名为 *Preprint PDF*。

如果发表版已在文库中，该行只显示、不可修复。请用[近似重复条目](near-duplicates.md)合并。

!!! warning

    对条目的更改无法一步撤销。勾选前逐行核对。标题加作者匹配是三种方式中最弱的。
