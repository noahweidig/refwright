---
icon: lucide/git-branch
tags:
  - Find
  - Integrity
  - Offline
---

# 代码和数据链接

右键条目 > **RefWright** > **查找代码和数据链接**，或用 **工具 > RefWright** 处理整个文库。

在摘要、Extra、网址和已索引全文中查找 GitHub、GitLab、Bitbucket、Hugging Face、Zenodo、OSF、figshare 和 Dryad 链接（含其 DOI）。每个新链接成为链接附件，每个条目最多 6 个，并打上 `code:available`（代码库）或 `data:available`（数据集）标签。

全文干扰多，因为参考文献和引用的工具也带链接。全文链接仅当紧邻前文有 “available”“deposited” 或 “source code” 等词时计入，参考文献列表之后的内容不读取。摘要、Extra 或网址中的链接总是计入。

离线运行。重复运行不会重复添加。`code:` 和 `data:` 标签为保留标签，打标签和清理不会改动。
