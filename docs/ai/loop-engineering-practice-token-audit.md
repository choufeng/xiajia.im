# Loop Engineering 实战复盘：7 个月、2566 个 session、36 亿 token 的数据画像

> Loop Engineering 系列的**实证篇**。前 25 篇是理论骨架——六原语、三层安全、四种反衰减、token 经济学。这篇用真实数据回头检验：哪些理论站住了，哪些数字偏了一个数量级，哪些问题理论根本没提到。
>
> 数据来源：本机 pi coding agent 全量 session 日志（`~/.pi/agent/sessions`），2026-04-19 → 2026-12-01，74 个项目目录，3004 个 transcript 文件，逐个跑 dev-loops 的 `audit-pi-session` 审计。剔除无 usage 记录的文件后，**2566 个有效 session、51k 个 turn、36.2 亿 token**。
>
> 对照篇目：[成本工程](./loop-engineering-cost-engineering) · [可观测性深度](./loop-engineering-observability) · [Sub-agent 编排](./loop-engineering-sub-agent) · [反衰减](./loop-engineering-antidegradation)

---

## 零、一句话结论

> **LLM 编程的成本结构是 117 : 1——每生成 1 个 token 的输出，要先读 117 个 token 的上下文。**
>
> 所有优化都该围绕这个比例展开。模型说了什么几乎不重要，**上下文有多厚 × turn 有多少**才是账单。

---

## 一、总画像：117 : 1

### 1.1 三分解的真实分布

[第 23 篇](./loop-engineering-cost-engineering)把 token 分成三类，并给出了预估占比。实战数据放在旁边：

| token 类型 | 理论预估占比 | **实战占比** | 绝对量 | 偏差 |
|---|---|---|---|---|
| cache read（命中前缀缓存） | 「可达 50%+」 | **95.2%** | 3.45B | 理论保守了 |
| input（未缓存的新 token） | 50-80% | **3.8%** | 138M | 理论高估一个数量级 |
| output（模型生成） | 10-30% | **0.8%** | 30.8M | 理论高估一个数量级 |

**cache hit ratio 96.1%**。这个数字意味着：每发给模型的 100 个 token 里，96 个是上一次就发过的——system prompt、AGENTS.md、skills 列表、历史对话、之前读过的文件。

### 1.2 每 turn 的账

| 指标 | 数值 |
|---|---|
| 平均每 turn 的 prompt（input + cache read） | **70k** |
| 平均每 turn 的 output | **600** |
| 比例 | **117 : 1** |
| 平均每 turn 工具调用 | 1.05 次 |

一个 turn = 读 70k 上下文 + 调一次工具 + 说 600 个 token。这个节奏非常稳定——不管是在写 React 组件还是在分析期权策略。

### 1.3 这对成本意味着什么

第 23 篇说「output 单价是 input 的 3-5 倍，所以 output 贵」。按量算：

```
output 成本 ≈ 30.8M × 5 单位 = 154M 单位
input 成本  ≈ 138M × 1 单位 = 138M 单位
cache 成本  ≈ 3.45B × 0.15 单位 = 518M 单位   ← 最大的一项
```

**即使 cache 单价只有 input 的 15%，它仍然是成本大头**——因为量是 output 的 112 倍。

:::tip 实战修正
第 23 篇的成本优化排序是「模型路由 > 前缀缓存 > 标记语言效率」。实战数据说：**前缀缓存是第一杠杆，模型路由第二，标记语言 token 效率可以忽略**——JSON vs YAML 省下的那点 token，在 3.45B 的 cache read 面前是噪声。
:::

---

## 二、帕累托：10% 的 session 吃掉 83% 的 token

把 2566 个 session 按 token 排序：

| 分位 | 占总 token |
|---|---|
| top 1% | **27.9%** |
| top 5% | 64.9% |
| top 10% | **83.2%** |
| top 20% | 96.8% |
| bottom 50% | 0.8% |

一半的 session 加起来只花了 0.8% 的 token。单个 session 的分布：中位数 23k，p75 255k，p90 3.58M，p99 25.6M——**尾部比头部厚一千倍**。

### 2.1 最大的 6 个 session 长什么样

| 日期 | 项目 | token | turns | 增长 | 首条 prompt |
|---|---|---|---|---|---|
| 10-01 | binance-agent | 75.3M | 400 | 9.3x | 「研究一下 web3.binance.com/zh-CN/agentic-hub」 |
| 09-07 | dashboard.xiajia.im | 74.4M | 465 | 11.3x | 「connect this git to remote add origin ...」 |
| 07-29 | spigot | 61.8M | 291 | 12.8x | （空 prompt，直接开工） |
| 08-15 | dsh-dictation | 60.5M | 279 | 11.5x | 「如何评价当前项目的完成度？」 |
| 07-30 | trade | 53.2M | 315 | 12.5x | 「近卖 Call、远卖 Put 的跨期策略可行吗？请拉取数据核算」 |
| 07-29 | trade | 41.4M | 338 | 7.1x | 「建立一个新的 App，每天定期生成账本简报」 |

两个规律：

1. **开放型 prompt 必然雪球**。「研究一下」「评价一下」「建一个 App」——没有边界，agent 就一直找事做。「connect git remote」能跑到 465 turns，是因为 agent 顺手把整个仓库都重构了一遍。
2. **最终 prompt 都在 300k 附近**（307k、285k、321k、336k、307k、176k）。这是上下文窗口的物理上限——session 一直跑到撞墙为止。

:::tip 实战修正
第 7 篇[反衰减](./loop-engineering-antidegradation)和第 23 篇都讲「early exit 是头号武器」。实战中 early exit 的第一道闸门应该是 **turn 预算**，不是业务条件——「研究一下」这种任务永远不会自然结束，得从外面砍。
:::

---

## 三、雪球：改善了，但没消失

pi-session-audit 的判定标准：coordinator 跑超 100 turns、prompt 从 ~15k 涨到 100k+（增长 >15x）算雪球。全期 701 个 ≥10 turns 的 coordinator session 里：

| 增长倍数 | session 数 | 占比 |
|---|---|---|
| ≥ 2x | 121 | 17.3% |
| ≥ 3x | 186 | 26.5% |
| ≥ 5x | 192 | 27.4% |
| ≥ 10x | 38 | 5.4% |
| ≥ 15x | 24 | 3.4% |
| ≥ 30x | 12 | 1.7% |

**turns > 100 的 session 占 16.1%，却吃掉 2.12B token——全期的 59%。**

### 3.1 按月看：经验在起作用

| 月份 | coordinator 数 | turns 中位数 | turns p90 | >100 turns 占比 | 增长中位数 | 增长 p90 | 最终 prompt p90 |
|---|---|---|---|---|---|---|---|
| 04 | 8 | 16 | 91 | 0% | **7.59x** | 49x | 66k |
| 05 | 241 | 57 | 123 | 16.2% | **5.42x** | 17x | 110k |
| 06 | 135 | 36 | 86 | 5.9% | 4.12x | 8x | 162k |
| 07 | 64 | 35 | 212 | 23.4% | 2.95x | 9x | 207k |
| 08 | 51 | 33 | 111 | 13.7% | 2.38x | 5x | 123k |
| 09 | 78 | 55 | 183 | 29.5% | 2.62x | 7x | 192k |
| 10 | 77 | 49 | 126 | 15.6% | 3.18x | 8x | 138k |
| 11 | 45 | 35 | 150 | 20.0% | 2.99x | 8x | 200k |

三个读数：

- **增长中位数从 7.6x 降到 3.0x**，p90 从 49x 降到 8x。雪球在缓解——学会了用子代理、学会了及时 `/new`、学会了把大输出写盘。
- **但 >100 turns 的比例没降**（16% → 23% → 29% → 20%）。长 session 还是长，只是中间更频繁地压缩上下文了。
- **最终 prompt p90 从 66k 涨到 200k**。上下文窗口从 128k 扩到 200k+，session 就把它填满——**Parkinson 定律对上下文窗口同样成立**。

### 3.2 4-5 月的极端案例

全期增长最猛的 8 个 session 全部集中在 4 月底到 5 月初：99x、63x、49x、48x、48x、47x、37x、36x。它们的共同特征：init prompt 只有 1-4k（当时 AGENTS.md 和 skills 都很少），最终 prompt 75k-205k，turns 14-208。

其中一个 session 只有 **14 turns 就涨了 47x**（2k → 75k）——一次 `cat` 了一个 70k 的文件，之后每 turn 都带着它。

:::tip 实战修正
第 3 篇[L3 设计](./loop-engineering-l3-design)的 turn budget 设「100 turns」是合理的，但实战说**还得加一条单次工具输出上限**——一个 70k 的文件读进来，后面 14 个 turn 全在为它付 cache 费。大文件走 `offset/limit` 分页，不走全量 `cat`。
:::

---

## 四、一个心跳 loop 的账单

11 月的 session 数从每月 ~100 暴增到 1712。其中 **1667 个来自同一个项目的同一个任务**：

```prompt
检查这台 Mac 健康状态：运行 uptime、df -h / 和 memory_pressure -Q | head -3。
汇总输出：1) uptime 人性化时长 2) 根分区使用率 3) 内存压力等级。
若磁盘 >90% 或内存压力 warn/critical，用 ⚠️ 标出并给一句建议。总输出 ≤3 行，中文。
```

每 15 分钟一次，22 天跑了 1667 次（75.8 次/天）。

### 4.1 账单

| 项目 | 数值 |
|---|---|
| session 数 | 1667 |
| 总 token | **72.4M** |
| 其中 cache read | 68.4M（94.5%） |
| 其中 input | 3.2M |
| 其中 output | 0.78M |
| 平均每 tick | 43k token |
| 每 tick 的 init prompt | 11k（system prompt + 扩展描述的地板） |
| 每 tick 的 turns | 2.26 |

**72.4M token，换回 1667 次「Mac 还活着」的 3 行中文。**

### 4.2 撞上第 23 篇的算例

[第 23 篇](./loop-engineering-cost-engineering)第六节「Cadence 乘法」有一个几乎一模一样的算例：

> 一个 15 分钟 cadence 的 CI Sweeper，一天 96 次 tick。没有 early exit 是 19.2M tokens/天（破产级）。加了 early exit（90% 的 tick 是 no-op ~5k）约 500k/天。

实战数据对照：

| | 第 23 篇预估 | 实战 |
|---|---|---|
| cadence | 15m | 15m |
| tick/天 | 96 | 75.8 |
| no-op tick 成本 | ~5k | **43k** |
| 日成本 | ~500k | **3.3M** |

实战比理论的「有 early exit」还贵 **6.6 倍**。差距在哪？

- 理论假设 no-op tick 的 prompt 是 5k。实战的 init prompt 就是 11k——system prompt + AGENTS.md + 几十个 skill 的 description，一个字都省不掉。
- 理论假设 no-op 不调工具。实战每 tick 调 3 次 bash（uptime / df / memory_pressure），每次工具调用是一轮完整的 70k→600 的 turn。
- 理论说「90% 的 tick 是 no-op」。实战 **100% 的 tick 是 no-op**——22 天里磁盘从没超过 90%，内存压力从没 warn 过。但这个 loop 没有「无事可做就不做」的分支，它每次都要跑完。

### 4.3 这个 loop 根本不需要 LLM

三个命令的输出是结构化的。把 `load average` 和 `12Gi/1.8Ti` 变成「运行 9 天 14 小时，已用 2%」——这是 `awk` 一行能干的事。LLM 在这里只做了一件事：**把三个数字写成三行中文**。

| 方案 | 每 tick 成本 | 月成本 | 改动 |
|---|---|---|---|
| 现状：LLM 每 15 分钟 | 43k | 72M | — |
| cadence 改 1h | 43k | 18M | 调度器改一个数字 |
| 加 early exit：先 `df` 阈值判断，正常则不调 LLM | 3k（仅 bash）+ 异常时 43k | ~5M | 一个 `if` |
| cron + awk，LLM 只在异常时介入 | 0（正常）/ 43k（异常） | ~0 | 重写 |

:::tip 实战修正
第 23 篇说「early exit 是头号武器，90% 的 tick 应在第 2 步就结束」。实战说得更狠：**先问这个 loop 需不需要 LLM，再谈 early exit**。心跳、监控、巡检类任务 95% 的时间是在做确定性判断——那是 shell 的活。LLM 只配在「异常了，帮我分析一下」时出场。
:::

:::details 更新 · 2026-12-02
这个心跳已停用。替代方案：cron 每 15 分钟跑一个 20 行 bash——同样三条命令，awk 解析，正常静默，超阈值才发桌面通知，零 token。

顺带发现一个更尴尬的事：这个心跳从 12 月 1 日起其实一直在**静默失败**——worker 写死了 `~/.bun/bin/pi`，而 pi 已经搬到 `~/.pi/agent/bin/pi`。daemon 每 15 分钟准时触发，每次 15ms 退出码 1，没有告警。[第 9 篇韧性与评估](./loop-engineering-resilience-eval)说 loop 要「不死、不坏、可证」——这个 loop 不死、坏了、没人证。
:::

---

## 五、子代理：从 1128 到 0

### 5.1 调用量的塌陷

按月统计 `subagent` 工具调用次数：

| 月份 | subagent 调用 | fabric_exec 调用 |
|---|---|---|
| 05 | **1128** | 0 |
| 06 | 458 | 0 |
| 07 | 126 | 0 |
| 08 | 122 | 0 |
| 09 | 25 | 152 |
| 10 | 20 | **3465** |
| 11 | **0** | 2385 |

5 月是子代理的鼎盛期——那时正在用 parallel-modular-build 和 subagent-driven-development 的模式跑大项目。10 月 `fabric_exec` 登场后，subagent 调用归零。

### 5.2 子代理的 token 占比：1.5%

全期 2714 个 coordinator segment 占 **3.57B token（98.6%）**。所有子代理角色加起来：

| 角色 | 数量 | token | turns 中位数 | 增长中位数 | cache 中位数 |
|---|---|---|---|---|---|
| developer | 154 | 39.4M | 8 | 3.3x | 88.8% |
| reviewer | 30 | 6.5M | 11 | 5.3x | 86.2% |
| worker | 19 | 6.6M | 12 | 2.6x | 91.9% |
| delegate | 13 | 2.9M | 6 | 2.0x | 87.8% |
| researcher | 4 | 0.2M | 4 | 2.6x | 72.0% |

**子代理总共 55M token，占 1.5%。** 它们不是成本问题。

### 5.3 子代理真正省的是什么

对照 pi-session-audit 的「冷缓存子代理」阈值（cache < 70% 且 total > 500k）：全期 **0 个**子代理命中。子代理 cache 中位数 88.4%，p10 63.3%——冷缓存存在，但不在主流。

那子代理的价值在哪？看用得最多的三个项目：

| 项目 | 子代理构成 | 总 token |
|---|---|---|
| trade-apps-option-scan | 49 developer + 2 researcher + 2 delegate | 9.2M |
| trade | 28 developer + 11 reviewer + 3 worker + 2 researcher | 21.8M |
| talkshow | 16 worker + 19 reviewer | 8.9M |

trade 项目 7 月 19 日有一个 **800 turns / 47M token** 的 coordinator session。同期的子代理 session 中位数只有 8 turns。子代理的作用是**把 29k 次 bash 输出挡在 coordinator 的上下文之外**——每个 developer 子代理跑完就销毁，它的 8 turns × 70k prompt 不会累积到父 session 的 cache read 里。

:::tip 实战修正
第 10 篇[Sub-agent 编排](./loop-engineering-sub-agent)强调「子代理是上下文隔离容器」。实战数据印证了这一点，但量级和直觉相反：**子代理自己花的 token 可以忽略不计，它的价值 100% 体现在 coordinator 没有涨的那部分**。评估子代理效果不该看子代理的账单，该看 coordinator 的增长倍数有没有降下来。
:::

### 5.4 归零不等于消失

11 月 subagent 调用为 0，但 `fabric_exec` 2385 次。fabric_exec 是一个编排工具——一次调用内部可能跑 10 次 `read`、3 次 `bash`、1 个 Jev 子程序、1 个 subagent。**transcript 只记 1 次 fabric_exec**。

这是[第 22 篇可观测性深度](./loop-engineering-observability)没覆盖的盲区：**工具合并提升了效率，但审计工具看不见合并后的内部调用**。read 从 5 月的 3773 次降到 11 月的 21 次——不是不读文件了，是读文件被包进去了。

---

## 六、工具：bash 占 54%，每 turn 一次

全期 **53,796 次工具调用**，平均每 turn 1.05 次。

| 工具 | 调用 | 占比 |
|---|---|---|
| bash | 28,964 | **53.8%** |
| read | 7,399 | 13.8% |
| fabric_exec | 6,093 | 11.3% |
| edit | 3,913 | 7.3% |
| write | 3,000 | 5.6% |
| subagent | 1,879 | 3.5% |
| ask_user | 323 | 0.6% |
| memory_search | 277 | 0.5% |
| memory | 268 | 0.5% |
| grep | 260 | 0.5% |

三个读数：

1. **bash 一半以上**。LLM 编程的「编程」大部分是在跑命令——`ls`、`cat`、`npm test`、`git`。grep 只有 260 次（0.5%），因为 grep 也走 bash。
2. **ask_user 323 次 / 51k turns = 0.6%**。99.4% 的 turn 是 agent 自己决定的。[第 21 篇 Cognitive Surrender](./loop-engineering-cognitive-surrender)担心的「人退出判断回路」，在数据上是真实的。
3. **edit + write = 6,913 次**。对比 read 7,399 + bash 29k——**读 5 次、改 1 次**。这个比例健康：先看清楚再动手。

---

## 七、模型路由：4 代更替，但没按任务分层

### 7.1 时间线

| 月份 | 主力模型（按 turns） |
|---|---|
| 04 | qwen3.6-plus / glm-5.1 / 本地 gpt-oss-120b / llama3.1-8b |
| 05 | **deepseek-v4-pro**（10k turns）+ glm-5.1 + deepseek-v4-flash |
| 06-08 | **glm-5.2** |
| 09-11 | **glm-5.3** |
| 11 末 | glm-5.4 登场 |

全期：glm-5.3 1.27B · glm-5.2 845M · deepseek-v4-pro 781M · deepseek-v4-flash 447M · glm-5.1 169M。

### 7.2 话多话少

| 模型 | output / turn | turns |
|---|---|---|
| glm-5.4 | **1015** | 461 |
| glm-5.2 | 859 | 11,576 |
| deepseek-v4-pro | 580 | 11,867 |
| deepseek-v4-flash | 574 | 4,966 |
| glm-5.3 | **477** | 17,579 |
| glm-5.1 | 448 | 3,637 |

glm-5.3 话最少，glm-5.4 话最多（是 5.3 的 2.1 倍）。考虑到 output 只占 0.8% 的量，这不太影响成本——但影响 **turn 数**：话少的模型倾向用更多 turn 完成同一件事。

### 7.3 没有做到的

[第 23 篇](./loop-engineering-cost-engineering)第三节讲「模型路由：把贵的钱花在刀刃上」——triage 用便宜模型、implementer 用贵模型、verifier 用中等模型。

实战：**模型是按时间整体切换的，不是按任务分层的**。11 月的 Mac 健康检查和同月的 dashboard.xiajia.im 架构讨论用的是同一个 glm-5.3。心跳 loop 的 1667 个 session 没有一个跑在 glm-5.3-flash 或 deepseek-v4-flash 上。

:::tip 实战修正
模型路由的实战障碍不是技术，是**配置成本**——pi 的模型选择是 session 级的，切换要手动。heartbeat 这类调度任务应该在 scheduler 配置里指定 cheap model，而不是继承默认。这一条第 23 篇讲了原理，没讲落地，值得补一篇。
:::

---

## 八、七条实战结论

按「对账单的影响大小」排序：

1. **先问要不要 LLM**。Mac 健康检查 22 天烧了 72M token 做的是 awk 的活。心跳 / 巡检 / 监控类 loop，LLM 只配在异常时出场。
2. **Cadence 是乘法，先降频再降本**。15m → 1h 直接 ÷4，比任何 prompt 优化都猛。第 23 篇的「频率是最大的成本杠杆」完全正确，实战只低估了地板高度。
3. **雪球靠经验只能缓解一半**。增长中位数 7.6x → 3.0x 是学会了压缩，但 >100 turns 的比例纹丝不动。**Turn 预算 + 单次工具输出上限**需要硬编码进 harness，不能靠 agent 自觉。
4. **前缀缓存是第一杠杆，不是第三**。95% 的 token 是 cache read——把 system prompt 稳定、把 skills 列表排序确定、避免时间戳进前缀，比换模型省得多。
5. **子代理看 coordinator 的账单，不看自己的**。子代理 1.5% 的 token 占比说明它不贵；它值不值，看父 session 的增长倍数降没降。
6. **工具合并 = 可观测性下降**。fabric_exec 登场后 read 从 3773 → 21、subagent → 0，不是行为变了，是审计瞎了。审计工具必须跟着 harness 演进。
7. **模型路由按任务分层，不按时间切换**。同一个 glm-5.3 跑心跳和架构讨论，是把贵钱花在了刀背上。

---

## 九、方法附录

### 9.1 审计口径

- **数据源**：pi 的 session transcript（JSONL），每行一条记录，`message` 类型带 `usage` 信封
- **turn**：有 usage 信封的 assistant 消息数
- **cache hit ratio** = cacheRead / (input + cacheRead + cacheWrite)
- **增长倍数** = 最后一个 turn 的 prompt / 第一个 turn 的 prompt
- **coordinator**：session 文件的主体；**子代理**：role 为 developer / reviewer / worker / delegate / researcher 的 segment
- **cost 字段全为 0**：国产模型（glm / deepseek）的 provider 不上报费用，本文所有成本比较用 token 量替代

### 9.2 批量审计脚本

dev-loops 自带的 `audit-pi-session` 一次审一个文件。批量跑的思路：

```js
// 批量审计：遍历 sessions 目录，逐文件调 auditPiSession，输出 NDJSON
import { readdirSync } from "node:fs";
import { join } from "node:path";
import { auditPiSession } from "<dev-loops>/scripts/lib/audit-pi-session.mjs";

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name))
    : e.name.endsWith(".jsonl") ? [join(dir, e.name)] : []);
}

for (const file of walk("~/.pi/agent/sessions")) {
  const r = await auditPiSession(file);
  // 每个文件取 summary / byModel / sessions[].snowball / toolCalls，写成一行 JSON
  console.log(JSON.stringify({ file, summary: r.summary, byModel: r.byModel, segments: r.sessions }));
}
```

3004 个文件、460 MB，串行跑 **3 秒**。

### 9.3 局限

- **只看 pi transcript**。`fabric_exec` 内部的 read / bash / subagent 调用不可见；Claude Code 的 session 不在统计范围
- **无费用数据**。国产模型不上报 cost，无法做真实的金额对比
- **snapshot 去重**。streaming 中间态按 message.id 去重，fork session 的继承前缀已剔除
- **一个 session ≠ 一次任务**。同一个任务可能跨多个 session（`/new` 之后继续），本文按 session 粒度统计，任务粒度的 turn 数会更高

---

## 参考

- [Loop Engineering 系列](./loop-engineering-series) · [成本工程](./loop-engineering-cost-engineering) · [可观测性深度](./loop-engineering-observability) · [Sub-agent 编排](./loop-engineering-sub-agent) · [反衰减](./loop-engineering-antidegradation) · [Cognitive Surrender](./loop-engineering-cognitive-surrender)
- dev-loops `audit-pi-session`：[pi-session-audit skill](https://www.npmjs.com/package/dev-loops)
- 原始数据：2566 个 session 的审计 NDJSON（可按需提供）
