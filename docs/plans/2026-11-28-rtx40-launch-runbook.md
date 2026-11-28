# RTX 40 获得 DLSS 5 时的上线手册（2026-11-28）

RTX 40 支持是接下来流量最大的事件：GSC 近 28 天 RTX 40 型号词约 1 万展示/月，"dlss5 4090 / 4070 / 4060" 等长尾词目前多落在首页。NVIDIA 一公布就按本手册当天更新。

## 0. 触发条件（缺一不可才改状态）

- NVIDIA 官方文章、驱动说明或 FAQ **明确写出 RTX 40 可以使用 DLSS 5 Neural Rendering**，并给出驱动版本或日期。
- 只是"计划""即将"不改状态，只更新"最近核实日期"和时间线。
- 记录：官方链接、驱动版本、支持的游戏列表、是否包含笔记本 RTX 40、是否有显存门槛（如 8GB 型号是否例外）。

## 1. 数据（改一处，全站检测结果跟着变）

- `data/gpu-data.json`：9 张 `series: "RTX 40"` 显卡的 `dlss5_support` 从 `planned` 改为 `confirmed`；`dlss5_features` 加 `neural_rendering`；`summary` / `notes` 写入日期和来源。若 NVIDIA 排除某些型号，只改被点名的型号。
- `npm run test:gpu` 会检查检测结果；按新状态更新 `tests/gpu-search-regression.mjs` 的期望值。

## 2. 需要站长批准的 TDK（预先写好，批准后再改）

| 页面 | 现在 | 上线日建议 |
|---|---|---|
| `/dlss-5-rtx-40-series` title / H1 | DLSS 5 on RTX 40 Series: Planned, Not Available Yet | DLSS 5 on RTX 40 Series: Now Supported — How to Enable It |
| `/dlss-5-rtx-40-series` description | See RTX 40 DLSS 5 planned status… | RTX 40 now supports DLSS 5 Neural Rendering. Driver, games, RTX 4090/4080/4070/4060 setup and what it costs. |
| `/dlss-5-supported-cards` title | DLSS 5 Supported Cards: RTX 50 Confirmed, RTX 40 Planned [2026] | DLSS 5 Supported Cards: RTX 50 & RTX 40 Confirmed [2026] |

其他页面的 TDK 不动，只改正文。

## 3. 正文需要同步的文件（`grep -rE "RTX 40.{0,80}planned|planned.{0,40}RTX 40"` 可找全）

- 英文：首页（徽标、What is DLSS 5、FAQ）、`dlss-5-supported-cards`、`dlss-5-rtx-40-series`（状态卡、型号表、FAQ、升级建议）、`dlss-5-games`（硬件表 RTX 40 列改 ✓）、`dlss-5-release-date`（时间线 + 按显卡表）、`dlss-5-download`、`dlss-5-system-requirements`、`dlss-5-vs-dlss-4-5`、`dlss-5-amd`、`dlss-5-mods`、`dlss-5-evidence-tracker`、`dlss-5-rtx-30-series`（升级建议）、`dlss-supported-cards`、游戏指南（`components/Dlss5GameGuide.tsx` 的 RTX 40 段落和 FAQ）。
- 组件：`components/FAQSection.tsx`、`components/CompatibilityResult.tsx`、`components/GpuNextSteps.tsx`（RTX 40 的"下一步"改成开启教程）、`components/SiteDocument.tsx`（默认描述）。
- 多语言：`app/pt/*`、`app/de/*`、`app/fr/*`、`app/ko/*`、`app/es/*`。
- 其他：`public/llms.txt`、`lib/og-image.ts` 的 alt 文本，以及 `public/og/*.png` 分享图里 "RTX 40 planned" 那一行（用分享图脚本重新生成）。

## 4. 通知订阅用户

- `/dlss-5-rtx-40-series` 的订阅表单使用 `rtx40` 主题。状态确认后，用 `functions/api/alerts/broadcast.ts` 对 `rtx40` 主题发送一次邮件（内容：官方链接、驱动版本、开启方法链接）。只发一次，不发传闻。

## 5. 检查与发布

1. `npx eslint .`、`npx tsc --noEmit`、`npm run test:gpu`、`npm run test:seo`。
2. TDK 对比脚本：除第 2 节已批准的页面外，其他页面 title / description / H1 差异必须为 0。
3. 390px / 1280px 检查 RTX 40 页、首页、游戏页无横向溢出。
4. 合并后在 GSC 提交 `/dlss-5-rtx-40-series` 和首页重新抓取；Bing 同样提交。
5. 两周后复盘：RTX 40 页点击率、型号词落地页是否从首页转到 RTX 40 页。
