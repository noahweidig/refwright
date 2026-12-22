---
icon: lucide/heart-pulse
tags:
  - Library cleanup
  - Integrity
  - Bulk edit
---

# 文库健康检查

**工具 > RefWright > 文库健康报告…** 扫描文库并列出需要修复的问题。初始不勾选任何项，点击 **修复所选** 并确认前不会改动。

## 检查内容

| 部分 | 发现的问题 | 修复方式 |
| --- | --- | --- |
| 条目类型错误 | 带 arXiv 或 bioRxiv DOI 或网址的文档或网页、没有期刊的期刊文章、带出版商 DOI 的预印本或网页 | 更改类型。会丢失已填字段的条目只列出、不可修复，并注明字段。 |
| 缺少 DOI | DOI 字段、其他（Extra）和网址中都没有 DOI 的期刊文章、会议论文和预印本 | 按标题、第一作者和年份查 Crossref。仅在匹配可靠时写入。 |
| 缺少摘要 | 上述类型及学位论文，摘要为空 | 从 Crossref、再从 OpenAlex 获取。 |
| 附件失效 | Zotero 找不到的链接或存储文件 | 将附件移入回收站。文件同步尚未下载的跳过。 |
| 独立 PDF | 没有父条目的 PDF | 运行 Zotero 的文档识别创建父条目。 |
| 作者名不一致 | 同一人写成 `J. Smith`、`John Smith`、`SMITH, John`，或 `Jose Garcia` 与 `José García` | 统一改写为最完整、格式最好的写法。 |

![文库健康检查窗口](img/shots/health-light.png#only-light)
![文库健康检查窗口](img/shots/health-dark.png#only-dark)

## 作者姓名

先按姓和名首字母分组，再按兼容的名分组：`J.` 匹配 `John`，`John A.` 匹配 `John`，但 `John` 不匹配 `Jane`，`John A.` 不匹配 `John B.`。机构名和单字段姓名跳过。首选写法的名最完整、大小写正常、带重音符号。勾选前逐组检查：两个人可能同名。

## 安全

- 查询使用与 PDF 查找相同的礼貌限速请求，并遵循你的延迟设置。
- 点击 **停止** 可取消。已修复的行保持修复。
- 每行旁显示结果：对勾或失败原因。
- 回收站中的附件可恢复。类型更改和姓名改写无法一步撤销。
