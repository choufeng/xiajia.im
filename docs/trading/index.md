---
title: 量化工具箱
---

# 量化工具箱

> 工程师做投资，优势不是消息灵，是**能把判断写成代码**——信号可复现、规则可回测、纪律可强制。这里记录我用 Bun + TypeScript 搭的一套交易分析工具，以及它们背后的方法论。
>
> **不是投资建议。** 不展示持仓、不晒收益、不预测价格。只讲工具怎么设计、信号怎么读、坑在哪。

---

## 为什么开这个栏目

[读书笔记](/reading/index)里有 16 本投资书——《穷查理宝典》《投资最重要的事》《反脆弱》……它们讲的是**心法**：第二层思维、风险共担、便宜是硬道理。

心法的问题是：**知道和做到之间隔着一整套系统**。「便宜的时候买」——多便宜？谁来算？什么时候算？算完了谁执行？

这个栏目讲的是**把心法翻译成代码**：

| 心法 | 工具 |
|---|---|
| 「在别人恐惧时贪婪」 | [MVRV Z-Score](./cycle-timing)、[LTH/STH 成本](./cycle-timing)——把「恐惧」量化成数字 |
| 「趋势是你的朋友」 | [海龟](./trend-following)、[三重屏](./trend-following)、[KAMA-Chandelier](./trend-following)——把「朋友」定义成突破条件 |
| 「收权利金比赌方向稳」 | [期权手册](./options-playbook)——把「稳」拆成三层持仓架构 |
| 「不把鸡蛋放一个篮子」 | [BTC+ETH 配对调仓](./pair-strategy)——把「篮子」定成汇率分位 |
| 「控制回撤」 | [OI 背离](./cycle-timing)、杠杆脉搏——把「拥挤」监测成日频信号 |

---

## 工具地图

26 个 app，按「回答什么问题」分六层：

| 层 | 回答的问题 | 工具 | 信号频率 |
|---|---|---|---|
| **周期** | 现在是大周期的哪个阶段？ | halving-cycle · mvrv · lth-sth | 月 / 季 |
| **流动性** | 钱在进场还是撤离？ | stablecoin-pulse · btc-dominance | 周 |
| **杠杆** | 市场有多拥挤？ | oi-divergence · leverage-pulse | 日 |
| **趋势** | 方向是什么？入场点在哪？ | turtle · triple-screen · kama-chandelier · z-momentum | 日 |
| **衍生品** | 期权怎么卖、怎么滚？ | option-scan · options-greeks · fatfinger-lottery · pmcc | 日 / 月 |
| **执行与账本** | 买了多少、赚了多少、下一步做什么？ | va-daily · trade-ledger · daily-ledger · etf-pyramid · satellite-exit-guard | 日 |

每层独立，数据源全部公开 API（Binance / CoinGecko / Tushare），**不依赖付费链上数据**——MVRV 和 LTH/STH 都用近似法自算。

---

## 三条设计原则

### 1. 信号必须可复现

同一个数据进，同一个信号出。所以每个 app 的核心算法是纯函数，输入 JSON 输出 JSON，I/O 隔离。[趋势跟踪](./trend-following)那篇讲了 663 个单元测试的故事。

### 2. 一个 app 回答一个问题

`mvrv` 只算 Z-Score，不告诉你买不买。「买不买」是 [配对调仓](./pair-strategy)那层的事——它把 mvrv + halving-cycle + pair-monitor 三个信号叠起来做决策。分层是为了**换信号的时候不用重写决策**。

### 3. 日频只监控，月频才动手

最小调仓单位是 10% 权重。日级信号噪声大，频繁触发被手续费吞。所以：OI 背离日跑（看）、MVRV 月跑（想）、减半周期季跑（定档位）。详见各篇的「执行周期」表。

---

## 文章

| # | 篇 | 核心问题 |
|---|---|---|
| 1 | [周期择时四件套](./cycle-timing) | 减半周期、MVRV、LTH/STH、稳定币脉冲——怎么把「大周期在哪」算成一个数 |
| 2 | [趋势跟踪三件套](./trend-following) | 海龟、三重屏、KAMA——怎么把「突破」定义成规则，以及怎么证明代码实现了规则 |
| 3 | [期权月度手册](./options-playbook) | 币安期权的 12 条平台机制、三层持仓架构、月度四步流程 |
| 4 | [BTC+ETH 配对调仓](./pair-strategy) | 手上有 BTC 和 ETH，什么时候换——三信号综合的决策框架 |

---

## 相关

- [读书笔记 · 投资经典](/reading/index#📈-投资经典-6-本)——心法来源
- [读书笔记 · 期权投资](/reading/index#📡-期权投资-4-本)——Natenberg → McMillan → Taleb → Passarelli
- [认知提升](/cognition/index)——[幸存者偏差](/cognition/survivorship-bias)、[黑天鹅](/cognition/black-swan)、[锚定效应](/cognition/anchoring-effect)：交易里的认知陷阱
