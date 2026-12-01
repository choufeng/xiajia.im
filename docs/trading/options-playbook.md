---
title: 期权月度手册
---

# 期权月度手册：币安平台的 12 条物理定律与三层持仓

> 量化工具箱第 3 篇。读书笔记里读了四本期权书（[Natenberg → McMillan → Taleb → Passarelli](/reading/index#📡-期权投资-4-本)），它们讲的是通用原理。这篇讲的是：**在币安这个具体平台上，哪些原理不成立**，以及一个底部筑底期的月度执行框架。
>
> **不是投资建议**。期权卖方有爆仓风险，裸卖 put 在深熊可以亏掉全部保证金。

---

## 零、先立「物理定律」

策略的一切变形都由平台规则决定。很多传统期权市场的「常识」在币安**不成立**。以下 12 条来自 2026-08-23 对 eapi 接口的一手核实：

### 1. 欧式 + USDT 现金结算

到期前不可行权。到期 ITM 自动行权——但「被行权」≠ 接到币，**只是现金差额划转**。美式策略里的「防提前指派」技巧全部失效。

### 2. 只有 BTC / ETH 可以裸卖

`exchangeInfo` 的 `nakedSell` 字段：BTC、ETH 为 `true`，BNB / SOL / XRP / DOGE / XAU / XAG 全部 `false`。**卖方策略只能在 BTC/ETH 上做**，其他标的只能做买方。

### 3. 期权是独立账户

保证金以 USDT 缴纳，**不占用 Unified / PM 资产**。官方 FAQ 原文："all users trade on cross margin without portfolio margining or risk netting across Options, Futures, and Margin accounts"。

### 4. 现货不抵扣、备兑不认定、价差不抵扣

三连证实。Covered Call 的现货腿**零保证金贡献**；铁鹰的四条腿按四条裸卖叠加计保证金。传统「组合保证金省钱」的逻辑在这里不存在。

### 5. 保证金公式

```
卖腿 IM = [ max(指数×10%, 指数×15% − 虚值额) × 单位 + 标记价 ] × |仓位|
卖腿 MM = [ max(指数×5%,  指数×7.5% − 虚值额) × 单位 + 标记价 ] × |仓位|
```

深 OTM 时触及 10% / 5% 下限 → IM ≈ 标记价 + 指数的 10%。**所有标的参数相同**——SOL 实际波动远大于 BTC，但保证金一样 → 高波标的卖方相对偏松。

### 6. 结算价 = 到期前 30 分钟均值

单笔插针打不穿，但**窗口内持续拉砸可以影响**。到期日 08:00 UTC 前最后 30 分钟是结算博弈时段。

### 7. 到期档梯度

BTC/ETH：3 个日到期 + 周档 + 月档 + 季度，共 11 档。月档是流动性主战场；日到期 = 0DTE 彩票。

### 8. 流动性梯度（实测点差）

| 标的 | ATM 点差 | 备注 |
|---|---|---|
| BTC | 0.9-1.3% | 季度档 20.9% |
| ETH | 2-4% | 深 OTM 日到期 28-40% |
| XAU/XAG | — | 盘口零成交 |

全平台 24h 权利金成交约 $1,433 万——Deribit 的 1-2 个数量级之下。**零售规模无碍，大资金只能 RFQ**。

### 9. IV 环境

2026-08 ATM IV：BTC ~40%、ETH ~54%。卖方权利金处于甜点区。

### 10. 24/7 无休，无熔断

周五开仓的短腿要扛整个周末的跳空风险。

### 11. API 完整

mark 接口自带 markIV / bidIV / askIV + 全套 Greeks + 无风险利率 → 可自建 IV 曲面。限频：权重 400/min，下单 100/min。

### 12. 强平费

`min(0.19% × 指数 × 单位 × |仓位|, 25% × 权利金)`——深 OTM 便宜合约被 25% 权利金封顶。

---

## 一、这些定律对策略意味着什么

| 传统策略 | 在币安 | 原因 |
|---|---|---|
| Covered Call | 可做，但现货不抵扣 → 要全额外保证金 | 定律 4 |
| Collar（领口） | 可做，但 put 腿也全额外保证金 | 定律 4 |
| Iron Condor | 占用是最大亏损的 ~5 倍 | 定律 4 四腿叠加 |
| Credit Spread | 失去「省保证金」意义 | 定律 4 |
| Calendar | 只能「卖近月 + 买远月」 | 定律 7 远月点差惩罚 |
| 美式防指派技巧 | 无意义 | 定律 1 |
| 非 BTC/ETH 卖方 | 不存在 | 定律 2 |

**结论**：在币安，期权策略越简单越好——腿越少，保证金越可控。

---

## 二、三层持仓架构

针对**底部筑底期**（200 周 SMA 上方横盘，MVRV Z 1-5，减半后 12-18 月）的长期持有者：

| 层 | 角色 | 操作 | 占仓 |
|---|---|---|---|
| **L1 战略底仓** | 大周期 beta | 持现货不动 | 现货全仓 |
| **L2 战术增收** | 横盘主食 | 卖远 OTM call（现货侧）+ 卖远 OTM put（现金侧） | 权利金 ≤ 5% / 笔 |
| **L3 尾部对冲** | 防 20% 深熊 | 小钱买远 OTM put | 组合 1-2% |

### 为什么不做 Collar

Collar = 卖 call + 买 put。L2 已经卖了 call，再加 put 腿就是 collar——**封顶了**。筑底期的核心判断是「减半主升浪会来」，封顶 = 错过主升浪。

所以 L2 只卖 call 不买 put；L3 单独买一个**远** OTM put 当保险——它不封顶，只防 20% 以上的深跌。

这是本手册与通用 wheel 策略的核心差异。

---

## 三、月度四步

### 执行周期

| 层级 | 频率 | 动作 |
|---|---|---|
| 月度轮动 | 到期前 5-7 天 | 处理旧仓 + 开新仓 + 落盘 |
| 周度监控 | 每周一 | `positions` 看持仓状态 |
| 月度周期确认 | 轮动日先做 | 跑 mvrv + stablecoin-pulse 确认仍在筑底 |
| 季度战略 | 每季 | halving-cycle 阶段 + pair-monitor 调权重 |

**为什么月度**：30 天 DTE 的 theta 衰减最甜，卖方主流节奏。周度只看不动。

### Step 1 · 周期确认

```bash
cd apps/mvrv && bun run src/main.ts --days 1095           # Z 在 1-5？
cd apps/halving-cycle && bun run src/main.ts --days 1095  # 阶段在积累/预热？
cd apps/stablecoin-pulse && bun run src/main.ts --days 730 # 资金在进场？
cd apps/pair-monitor && bun run src/main.ts --days 1095   # ETH/BTC 分位 → 决定卖 put 接哪个
```

| 结果 | 情境 | 动作 |
|---|---|---|
| 共振 0-1 + Z 1-5 + 贴 200W SMA | **B 横盘** | 正常执行三层 |
| 共振 ≥2 + Z 走升 + 稳定币放量 | A 转牛 | 收紧 L2、减 L3、考虑加仓 |
| 破 200W SMA + Z < 0.5 | C 深熊 | 停 L2 卖 put、加大 L3、考虑减仓 |

**非 B → 暂停本手册**，转[配对调仓](./pair-strategy)决策流。

### Step 2 · 持仓处理

```bash
cd apps/option-scan
bun run positions                              # 当前持仓 + 状态
bun run start single --symbol ETH-260925-2800-C # 单合约 Greeks/盘口
```

对每张旧仓四选一：

| 状态 | 决策 |
|---|---|
| OTM，DTE > 7 | 持有到期 |
| OTM，DTE ≤ 7，权利金剩 < 20% | 提前平仓（释放保证金） |
| 接近 ATM，不想接货 | 滚动：平旧 → 开更远 OTM 新仓 |
| ITM put 被行权 | 接货（这是 CSP 的设计目的，不是失败） |

### Step 3 · 新仓筛选

```bash
# L2 现货侧 — covered call 候选
bun run calls --underlying ETH --min-days 21 --max-days 60 --max-delta 0.20 --otm-min 25 --min-iv 0.4 --top 15
# L2 现金侧 — CSP 候选
bun run puts --underlying BTC --min-days 21 --max-days 60 --max-delta 0.20 --otm-min 12 --otm-max 25 --min-iv 0.4 --top 15
# L3 尾部 put — −30% 到 −40% OTM
bun run mark --underlying ETH
```

三层过滤：**DTE 21-60**（避开最后周 gamma）+ **Delta ≤ 0.20**（远 OTM）+ **IV ≥ 40%**（权利金够）。按评分卡打分，Top 2-3 开仓。

### Step 4 · 执行 + 落盘

```bash
# 默认 dry-run，加 --execute 才真下
bun run start order --symbol ETH-261030-2800-C --side SELL --type LIMIT --qty 0.1 --price 30
```

落盘月报：日期 / 持仓快照 / 决策 / 理由 / 下月触发条件。

---

## 四、安全资金口径

「保证安全前提下的资金使用率」——用比交易所更严的口径：

```
安全资金 = max(ΣIM, 2 × ΣMM) + 买腿权利金 + 现货腿资产
```

**2 倍 MM 覆盖纪律**：行情逆向走一段后仍有 100% 缓冲。激进者 1.5，保守者 3.0。

---

## 五、踩过的坑

| 坑 | 教训 |
|---|---|
| 周五亚盘开短腿 | 流动性洼地，周末跳空 | 周一至周三开仓 |
| 到期日当天滚仓 | 最后 30 分钟结算博弈 | 到期前 5-7 天滚 |
| wheel 命令推荐 ATM | 工具倾向高 IV，手册要远 OTM | 参数收紧 `--max-delta 0.20` |
| 以为现货抵扣 | 开 covered call 时保证金不足 | 定律 4：全额外缴 |

---

## 参考

- [读书笔记 · 期权投资四本](/reading/index#📡-期权投资-4-本)：原理层
- [周期择时四件套](./cycle-timing)：Step 1 的四个工具
- Binance Options FAQ / Short-Selling FAQ / Mark Price FAQ（平台规则原文）
- 代码：[trade 仓库](https://github.com/choufeng/trade)（私有）`apps/option-scan`
