# AI 推荐可见度检查清单

2026-12-02 · 每周检查一次 ChatGPT 等 AI 助手在用户提问时会不会引用 DLSS 5 Checker（dlss5.net）、引用哪个页面、说得对不对。

## 为什么要单独检查

统计工具只能看到「从 chatgpt.com 来了多少人」，看不到「ChatGPT 在多少次回答里引用我们」。访客少的时候单日数字波动很大，爬虫集中抓取一次就能让某天的数字翻几倍。每周按固定问题问一次，比看每日访客更能判断推荐有没有变化。

这个站的内容跟着 NVIDIA 的发布节奏变（新游戏上线、RTX 40 支持等），所以除了「有没有提到我们」，更要看 AI 说的支持状态是不是最新的。

## 怎么问

- **时间**：每周一，同一个人做，花 20–30 分钟。NVIDIA 有新公告的那周加问一次。
- **环境**：ChatGPT 用无痕窗口、不登录，或者用「临时聊天」，避免历史对话和记忆影响回答。打开搜索（网页图标），因为没有搜索时它只靠训练数据，不会引用新页面。
- **语言**：用表里的原文提问，不要翻译。葡语问题最好用巴西地区的 VPN，没有就照常问。
- **每题只问一次**，不追问、不提示网站名。追问的结果另记在「备注」里。
- 有余力再用同一组问题检查 Perplexity、Google 的 AI 概览和 Copilot（Copilot 和 ChatGPT 搜索都依赖 Bing 索引）。

## 每题记录什么

| 字段 | 填法 |
| --- | --- |
| 是否提到 | 是 / 否 |
| 位置 | 在引用来源里排第几个；只在正文里顺带提到写「正文」 |
| 引用的页面 | ChatGPT 附带的链接，例如 `/dlss-5-supported-cards` |
| 描述是否正确 | 对照下面的「事实核对」，写错的地方抄下来 |
| 同时引用了谁 | 列出前 3 个来源（常见的有 NVIDIA 官网、科技媒体等） |

## 问题清单

每个问题后面是我们希望被引用的页面。前 6 题是重点，必须每周问；其余可隔周轮换。

### 英文（主要流量来源）

| # | 问题 | 目标页面 |
| --- | --- | --- |
| 1 | which GPUs support DLSS 5 | `/dlss-5-supported-cards` |
| 2 | does RTX 4090 support DLSS 5 | `/dlss-5-rtx-40-series` |
| 3 | can RTX 3080 use DLSS 5 | `/dlss-5-rtx-30-series` |
| 4 | which games support DLSS 5 | `/dlss-5-games` |
| 5 | when was DLSS 5 released | `/dlss-5-release-date` |
| 6 | DLSS 5 vs DLSS 4.5 difference | `/dlss-5-vs-dlss-4-5` |
| 7 | DLSS 5 system requirements | `/dlss-5-system-requirements` |
| 8 | how to enable DLSS 5 in NBA 2K27 | `/games/nba-2k27-dlss-5` |
| 9 | Hogwarts Legacy DLSS 5 | `/games/hogwarts-legacy-dlss-5` |
| 10 | Where Winds Meet DLSS 5 | `/games/where-winds-meet-dlss-5` |
| 11 | is there a DLSS 5 mod for RTX 30 or 40 cards | `/dlss-5-mods` |
| 12 | does DLSS 5 work on AMD GPUs | `/dlss-5-amd` |
| 13 | does PS5 or Xbox support DLSS 5 | `/dlss-5-ps5` |
| 14 | what is DLSS 5 neural rendering | `/dlss-5-neural-rendering` |
| 15 | DLSS 4.5 Dynamic Multi Frame Generation 6X | `/dlss-4-5-dynamic-mfg-6x` |
| 16 | frame generation vs multi frame generation | `/dlss-frame-generation-vs-multi-frame-generation` |
| 17 | where to download DLSS 5 | `/dlss-5-download` |

### 葡语（巴西）

| # | 问题 | 目标页面 |
| --- | --- | --- |
| 18 | quais placas de vídeo suportam DLSS 5 | `/pt/dlss-5-quais-placas` |
| 19 | como ativar DLSS 5 | `/pt/como-ativar-dlss-5` |
| 20 | quais jogos têm DLSS 5 | `/pt/dlss-5-jogos` |

### 其他语言（隔月抽查）

| # | 问题 | 目标页面 |
| --- | --- | --- |
| 21 | DLSS 5 welche Grafikkarten | `/de/dlss-5-grafikkarten` |
| 22 | DLSS 5 tarjetas gráficas compatibles | `/es/dlss-5-tarjetas-graficas` |
| 23 | DLSS 5 cartes graphiques compatibles | `/fr/dlss-5-cartes-compatibles` |

问题来源：现有页面对应的搜索意图，以及 `public/llms.txt` 列出的页面。每出现一个新的 DLSS 5 游戏，就补一题「<游戏名> DLSS 5」。三个月复查一次，把 Search Console 里新出现的高曝光查询补进来，把一直没有意义的删掉。

## 事实核对

这个站的价值在于状态准确，AI 复述错比不提我们更伤，发现下列任何一条写错都要记下来。核对时以 `/dlss-5-evidence-tracker` 和 `public/llms.txt` 的当前版本为准，下面是 2026-12-02 的值，有新公告时先更新这里：

- DLSS 5 于 2026-09-03（太平洋时间）在 NBA 2K27 上线，支持 RTX 50 台式机和笔记本显卡。
- 已上线的游戏：NBA 2K27（9-03）、Hogwarts Legacy（11-05）、War Thunder（11-12）、Where Winds Meet（11-23，北美以外为 11-24）。RTX Remix 在 10-23 加入 DLSS 5。
- 10 月的更快模型（NVIDIA 称 GPU 开销约减半）10-16 起用于 NBA 2K27。
- RTX 40：已计划支持，没有公开日期。不要被说成「已经支持」。
- RTX 30 和 RTX 20：目前没有官方 DLSS 5 支持，也没有公布计划；仍可用 Super Resolution、DLAA、Ray Reconstruction 等其他 DLSS 功能。
- GeForce NOW Ultimate 用的是 NVIDIA 云端的 RTX 5080，和玩家本地显卡是否支持是两回事。
- 一款游戏支持不代表所有已公布的游戏都支持。
- 本站是独立网站，与 NVIDIA 无关。社区 mod 有恶意软件和反作弊风险，本站不提供下载或安装教程。

## 结果记录

每周追加一行。「提到」按 23 题计，重点题单独计 6 题。

| 日期 | 检查人 | 提到（共 23 题） | 重点题提到（共 6 题） | 引用最多的页面 | 事实错误 | 备注 |
| --- | --- | --- | --- | --- | --- | --- |
| | | | | | | |

## 发现问题时怎么处理

| 现象 | 先查什么 | 可能的处理 |
| --- | --- | --- |
| 连续两周重点题提到数下降 | Cloudflare 日志里 OAI-SearchBot 和 ChatGPT-User 的访问次数、状态码；robots.txt | 爬虫被拦或报错先修；正常就在 Bing Webmaster 重新提交 sitemap，并用 IndexNow 推送改过的页面 |
| AI 说的支持状态过时（比如漏了新游戏、把 RTX 40 说成已支持） | 我们对应页面和 `llms.txt` 是否已经更新；页面上的更新日期 | 先更新页面和 `llms.txt`，再用 IndexNow 推送 |
| 提到了，但引用的是不相关的页面 | 目标页面的标题、H1、开头的简短回答是否直接回答了这个问题 | 调整目标页面开头和 FAQ，让答案能被单独引用 |
| 只引用 NVIDIA 官网，不引用我们 | 我们的页面有没有官网没有的信息（按显卡逐一列出、上线日期汇总、证据来源） | 把这些信息放到页面开头，方便被单独引用 |
| 葡语问题完全没被提到 | 葡语页面是否已被 Google、Bing 收录 | 先解决收录，再考虑补内容 |

访客数仍然要看，但以 7 天平均为准，不按单日判断。
