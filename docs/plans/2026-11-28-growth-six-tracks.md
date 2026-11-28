# dlss5.net 增长六项（2026-11-28）

## 数据基线（GSC 10/30–11/26 对比前 28 天）

- 点击 17,831（−15%），展示 73.0 万（−20%），点击率 2.44%（↑），平均排名 5.19（↑）。
- 下降主因是需求回落："dlss 5" 展示 3.3 万 → 1.45 万（11/1–11 对比 11/16–26）。排名没有掉。
- 需要盯的词："dlss5" 展示持平，但排名 4.98 → 5.46，点击率 2.3% → 1.5%。
- Bing 在涨：每天约 60 → 100 次点击。Plausible 28 天 32,902 访客，跳出率 82%，停留 31 秒。

## 1. 点击率：结论和需要批准的 TDK

**结论：`/dlss-5-supported-cards`（6.9 万展示，点击率 0.6%）、`/guides`（2.1 万，0.19%）、`/dlss-supported-cards`（3.7 万，0.8%）不要改标题。**
这三个页面在前 300 个"页面 + 查询"组合里一行都没有，排名又和首页几乎一样（5–6），所以它们的展示基本来自搜"dlss5 / dlss 5"时首页下方的**站点链接（sitelinks）**。站点链接本来就很少被点，改标题帮不上忙，还可能影响首页的展示方式。

真正能动的有两处，都**需要站长批准**：

| 页面 | 现状 | 建议 | 理由 |
|---|---|---|---|
| `/dlss-5-amd` 标题 | DLSS 5 on AMD: Not Supported — FSR 4 vs DLSS 5 & Cloud Option | **改回** DLSS 5 on AMD: Official Support, Cloud Access and Mod Status | 改标题后周点击率 2.34% → 0.93%（11/10–16 对比 11/20–26），展示翻倍但点击反而少了 |
| 首页 description（标题不动） | Check DLSS 5 GPU support with an evidence-based tracker for RTX 50, RTX 40, RTX 30, GTX, AMD, and Intel cards. See confirmed, planned, unsupported, and no-DLSS status. | Check if your GPU supports DLSS 5. RTX 50 and RTX Spark work now in 4 games; RTX 40 is planned with no date; RTX 30, RTX 20, GTX, AMD and Intel are not supported. | 现在的描述还是"追踪器"口吻，没说"已经能用、几款游戏"；标题靠"dlss 5 supported cards"排第 1.25，所以**标题保持不变** |

做法：一次只改一处，记录改前数据，两周后复盘，不好就改回。

## 2. RTX 40 上线准备（已完成）

- `/dlss-5-rtx-40-series`：正文和 FAQ 更新到 11 月 28 日、四款游戏；新增 RTX 4090、RTX 4080/4080 SUPER 两条 FAQ；型号表每行加锚点（如 `#rtx-4090`），型号搜索可以直接跳到答案。
- 上线当天的手册：`docs/plans/2026-11-28-rtx40-launch-runbook.md`（触发条件、数据、需批准的 TDK、要改的文件、通知订阅用户、检查流程）。

## 3. 长期内容：型号长尾（已完成）

- 型号词（"dlss 5 rtx 3060""dlss5 4090"等）现在基本都落在首页，排第 3–7 名。
- 首页显卡表的 RTX 40 / RTX 30 / RTX 20 型号名改成链接，指向 RTX 40 页和 RTX 30 页对应型号的锚点。
- 首页新增"Most searched cards"一行，直达支持显卡页的 RTX 3060 / 3070 / 4060 / 4070 / 4090 / 5070 快速回答。
- 联盟卡片：显卡结果、对比、RTX 30/40、支持显卡页、德法语页都已经放了，这次不再加位置。

## 4. 多语言

Google Ads 月均搜索量（2026 年数据）：

| 市场 | 主词 | 本地长尾 | 现状 |
|---|---|---|---|
| 西语（西班牙 + 墨西哥 + 阿根廷 + 智利 + 哥伦比亚） | dlss 5：**22,200**；dlss5：5,400 | tarjetas compatibles 50、rtx 3060 70 | **没有页面 → 本次新建** |
| 法语（法国 + 比利时 + 加拿大） | dlss 5：27,100；dlss5：9,900 | quelle carte graphique 140 | 已有页面（11/24） |
| 日语 | dlss5：12,100；dlss 5：3,600 | 対応 グラボ 390、対応ゲーム 50 | 没有页面，下一个候选 |
| 繁中（台湾 + 香港） | dlss5：9,900；dlss 5：4,400 | 支援的顯卡 110 | 没有页面 |
| 韩语 | dlss5：8,100；dlss 5：2,400 | 지원 그래픽카드 1,000 + 210 | 已有页面（11/24）；GSC 里韩语词仍落在英文首页 |

本次改动：
- 新建西语试点页 `/es/dlss-5-tarjetas-graficas`：自然西语（"tú"），包含四类状态、热门型号、四款游戏、全部显卡、6 条 FAQ、官方来源；西语分享图；导航和页脚西语化；和英/葡/德/法/韩五个对应页面互相 hreflang + 可见链接；sitemap、llms.txt、测试。
- 首页新增"Also in"语言行（葡/西/德/法/韩，带 hreflang），帮助韩语等搜索落到本地页面。
- 西语页暂不放邮件订阅和联盟卡片（这两个组件还没有西语和西班牙站点配置）。
- 验收：上线 4–6 周后，点击率 ≥3%、平均排名前 5 再扩第二页；日语按同样方式排在下一个。

## 5. 互动（已完成）

- 首页检测框下方增加型号直达和语言直达两行（见第 3、4 项），给只想查一张卡的用户一个明确的下一步。
- 检测结果已有"下一步"卡片和对比工具，这次不重复加。

## 6. PVUV 和 AI 抓取追踪

- 已在 PVUV 创建站点 `kBJvJmHJ`（dlss5.net + www.dlss5.net，时区 Asia/Shanghai，**时区只能在新站点阶段改一次**）。
- 所有页面 `<head>` 加入 PVUV 脚本；隐私政策补充说明。
- 新增 `functions/_middleware.ts`：把 Googlebot、Bingbot、ChatGPT、Perplexity、Claude 等爬虫的抓取上报给 PVUV，**在设置环境变量前不会生效**。`public/_routes.json` 排除静态资源，避免每个图片和 JS 请求都触发 Pages Functions。
- **需要站长做的**：在 PVUV 后台创建一个"Crawler sync"用途的 ingest token，然后在 Cloudflare Pages 项目 → Settings → Environment variables（Production）里加 `PVUV_SITE=kBJvJmHJ` 和 `PVUV_INGEST_TOKEN=<token>`（设为加密），再重新部署一次。

## 已批准并改动（2026-11-28）

- `/dlss-5-amd` 标题改回 "DLSS 5 on AMD: Official Support, Cloud Access and Mod Status"（description 不变）。基线：11/20–26 点击 26、展示 2,782、点击率 0.93%、排名 6.3。
- 首页 description 改为 "Check if your GPU supports DLSS 5. RTX 50 and RTX Spark work now in 4 games; RTX 40 is planned with no date; RTX 30, RTX 20, GTX, AMD and Intel are not supported."（标题不变）。基线：11/20–26 点击 1,838、展示 98,127、点击率 1.87%、排名 5.37。
- 上线两周后用同样 7 天窗口复盘；变差就改回。
- 日语页：等西语试点跑 4–6 周、看完数据再决定。
