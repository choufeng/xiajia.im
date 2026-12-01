# 06. 扩展生态实战：从「五个无」到 20 个包

> 系列第六篇。前五篇写于 2026-05——安装、会话、设置、扩展开发、SDK。半年过去，PI 本体没变多少（1.7.0），但生态长出了一整套。
>
> 这篇盘点本机实际安装的 **17 个 npm 包 + 1 个 git 包 + 3 个本地扩展**，回答一个问题：[总览](./index) 里那句「**PI 不替你决定工作流，而是让你塑造它**」，在实践中到底意味着什么。

---

## 零、先看清单

`~/.pi/agent/settings.json` 的 `packages` 字段，加上 `~/.pi/agent/extensions/` 下的三个文件：

| 包 | 版本 | 补的是什么 | 一句话 |
|---|---|---|---|
| `pi-subagents` | 0.90 | **无子代理** | 单 / 并行 / 脚本化多代理，子代理可后台运行 |
| `pi-web-access` | 0.48 | **无 MCP** | 搜索 + 抓页 + PDF + 视频，40 家搜索源可切换 |
| `@vndv/pi-codegraph` | 0.1 | **无 MCP** | tree-sitter 索引代码，符号 / 调用者 / 影响面查询 |
| `@juicesharp/rpiv-todo` | 2.16 | **无内置待办** | 输入框上方的 todo 面板，从对话重建，压缩后不丢 |
| `dev-loops` | 1.0 | **无计划模式** | issue → 七阶段 → PR → 人工审批，一条命令跑完 |
| `@blackbelt-technology/pi-flows` | 0.11 | **无计划模式** | YAML DAG 编排多代理，TUI 实时面板 |
| `@hypabolic/pi-hypa` | 1.2 | **无权限弹窗** | bash 命令拦截改写 + `askNonInteractive: deny` |
| `pi-hermes-memory` | 0.11 | 无持久记忆 | SQLite FTS5 全文搜历史会话，失败 / 纠正 / 洞察分类存储 |
| `@amaster.ai/pi-task-scheduler` | 0.1 | 无调度 | cron 表达式 + PID 锁 + LLM 可调用的 `scheduler_*` 工具 |
| `pi-better-background-tasks` | 0.21 | 无后台任务 | 持久后台 shell、watcher、日志、状态查询 |
| `pi-intercom` | 0.6 | 无跨会话协作 | 同机 pi 会话间 1:1 消息，Alt+M 呼出 |
| `pi-fabric` | 0.140 | 无编排运行时 | `fabric_exec`：一个工具编排 core tools + MCP + 子代理，QuickJS 沙箱跑 TypeScript |
| `pi-cache-optimizer` | 2.10 | — | 稳定 prompt 前缀顺序，提升 KV 缓存命中 |
| `pi-web-ui` | 0.122 | — | 浏览器 / 桌面工作区 |
| `pi-zentui` | — | — | TUI 主题 |
| `pi-order-extension` | — | — | 工具排序 |
| `ponytail`（git） | — | — | 「懒资深开发」模式，最小改动 + 可读回复 |
| `auto-caveman.ts` | 31 行 | 本地 | 每轮注入「穴居人简洁模式」系统提示 |
| `cmux-notify.ts` | 24 行 | 本地 | 任务完成 → cmux 桌面通知，<10s 不通知 |
| `blender-link.ts` | 200 行 | 本地 | TCP 直连 Blender，5 个工具 |

「补的是什么」一列，前六行对应[总览](./index)列出的五个「无」。后面的，是那五个「无」没预料到的。

---

## 一、五个「无」，各自怎么补的

### 1.1 无子代理 → pi-subagents

总览说「通过 tmux 启动多个 PI 实例，或用扩展自行实现」。实际用的是 pi-subagents：

```
用 reviewer 审一下这个 diff
让 oracle 挑战一下我当前的方案
并行跑 3 个 reviewer，各审一个模块
```

不需要建 agent、写配置、学 slash command——装完用自然语言说就行。内置 `reviewer` / `oracle` / `scout` 三个角色，后台子代理用宿主 SDK 跑，父会话可以继续干活。

[Loop Engineering 实战复盘](/ai/loop-engineering-practice-token-audit)里有一组数据：5 月份 subagent 调用 1128 次，子代理自己只花 1.5% 的 token——它的价值不是「多一双眼睛」，是**把 bash 输出挡在父会话的上下文之外**。

### 1.2 无 MCP → pi-web-access / pi-codegraph / blender-link

总览说「用 CLI 工具 + README 替代，或用扩展实现」。三种补法都用上了：

| 路线 | 包 | 工具形态 |
|---|---|---|
| 扩展自带工具 | `pi-web-access` | `web_search` / `fetch_content` / `source_check` 等，40 家搜索源（Exa / Brave / Tavily / DuckDuckGo / SearXNG……）按配置切换 |
| 扩展桥接外部 CLI | `pi-codegraph` | `codegraph_search` / `codegraph_callers` / `codegraph_impact`——tree-sitter 索引在 CLI 里跑，扩展只暴露工具 |
| 自己写扩展桥接进程 | `blender-link.ts` | TCP `localhost:9877` JSONL 直连 Blender，`blender_exec` / `blender_scene` / `blender_view` |

三条路线的共同点：**没有 MCP server 要维护**。pi-codegraph 的 README 直接写「There is no MCP setup for pi users to maintain」。

### 1.3 无内置待办 → rpiv-todo

总览说「用 TODO.md 文件，或用扩展实现」。rpiv-todo 把 todo 做成了输入框上方的实时面板：

- 模型调 `todo` 工具增删改，面板立刻更新
- 列表**从对话本身重建**，`/reload` 和上下文压缩后不丢
- `ctrl+shift+t` 折叠到一行

这比 TODO.md 强的地方：TODO.md 要模型主动去读写，rpiv-todo 是 harness 层的状态——模型忘了，面板还在。

### 1.4 无计划模式 → dev-loops / pi-flows

总览说「写计划到文件，或用扩展构建」。两个方向：

**dev-loops**——把「计划」做成了确定性状态机。一个 issue 走七个阶段（intake → ... → merge），每个阶段有 gate，gate 决定走哪条路。你说 `start dev loop on #142`，剩下的它自己跑，只在人工审批点停下。细节见 [Loop Engineering 系列](/ai/loop-engineering-series)。

**pi-flows**——把「计划」做成了 YAML DAG：

```yaml
# research → plan → implement → verify
agents:
  researcher: { tools: [web_search, read], outputs: [findings] }
  planner:     { inputs: [findings], outputs: [plan] }
  implementer: { inputs: [plan], tools: [edit, bash] }
  verifier:    { inputs: [plan], tools: [bash] }
```

每个 agent 独立 session、受限工具集，主会话保持可交互，TUI 面板实时看进度。

### 1.5 无权限弹窗 → hypa 的 `askNonInteractive: deny`

总览说「在容器中运行，或用扩展实现确认流程」。pi-hypa 的配置里有一行：

```json
{ "askNonInteractive": "deny" }
```

非交互场景下任何需要确认的 bash 命令直接拒绝——这是「不打扰」和「不危险」之间最简单的折中。更彻底的方案还是容器。

---

## 二、五个「无」没预料到的

总览写「五个无」的时候，生态还没有下面这些能力。它们不是「补缺」，是**当初没想到会需要**。

### 2.1 无持久记忆 → pi-hermes-memory

PI 的 session 是一次性的：关掉就忘。pi-hermes-memory 加了三层：

- **会话搜索**：「上次讨论 auth 是怎么说的？」直接搜历史 transcript，SQLite FTS5
- **分类记忆**：failures / corrections / insights / conventions / tool quirks 分开存，检索时按类取
- **后台学习**：每 10 轮回顾一次对话，自动存有价值的内容；满了自动合并

还带 secret scanning——API key 进不了记忆库。

### 2.2 无调度 → pi-task-scheduler

cron 表达式 + PID 文件锁 + LLM 可调用的 `scheduler_create` / `scheduler_run_now` 工具。空闲的 agent 立刻执行，忙的 agent 排队到当前 session 处理。

这个包是心跳 loop 的载体。[实战复盘](/ai/loop-engineering-practice-token-audit)第四节算过账：**Mac 健康检查每 15 分钟一次，22 天烧了 72M token**——它做的是 `awk` 的活。装调度器之前先问：这个任务需要 LLM 吗？

### 2.3 无后台任务 → pi-better-background-tasks

dev server、长脚本、部署检查、日志 tail——这些该在后台跑，前台 session 不该等。`bg_task_spawn` 起任务，`tasks.wait` / `tasks.watch` 等结果，不轮询。带 monitor 模式：`delivery: 'ui'` 只在 UI 显示不打扰 agent，`delivery: 'wake'` 才唤醒。

### 2.4 无跨会话协作 → pi-intercom

同机多个 pi session 之间 1:1 发消息。场景：一个 session 在研究，一个在执行，研究完了把结论推给执行的那个。Alt+M 或 `/intercom` 选目标 session。

和 pi-subagents 有桥接：子代理拿到 `contact_supervisor` 工具，`reason: "need_decision"` 阻塞等回答，`reason: "progress"` 只汇报不阻塞。

### 2.5 无编排运行时 → pi-fabric

这是最大的一块。`fabric_exec` 把 core tools、MCP servers、captured extension tools 全部收进**一个工具**，用类型检查的 TypeScript 编排：

```ts
// 一次 fabric_exec 调用内部：并行读 3 个文件 + 跑 1 条命令 + 起后台任务
const [a, b, c] = await Promise.all([
  pi.read('/x'), pi.read('/y'), pi.bash({cmd:'ls'})
]);
const bg = await pi.bash({cmd:'npm test', background:true});
```

QuickJS 沙箱隔离，可选 Python 内核，Jev 提供类型化的 Choice / Noul / Score 判断。README 的招牌：一个 Fabric 驱动的 agent 在 22.4 小时内拿满 ARC-AGI-3 全部 25 个环境，人工 4 分钟。

代价在[实战复盘](/ai/loop-engineering-practice-token-audit)第五节：**工具合并 = 可观测性下降**。fabric_exec 登场后 `read` 调用从 3773 次掉到 21 次——不是不读文件了，是读文件被包进去了，transcript 只记一次。

---

## 三、三个本地扩展：30 行能干什么

第 4 篇讲了扩展的 API。这里看三个真实在用的，都在 `~/.pi/agent/extensions/`。

### 3.1 auto-caveman.ts（31 行）——改系统提示

```ts
import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

const CAVEMAN_INSTRUCTIONS = `## 自动简洁模式（始终启用）
以"聪明穴居人"风格回应。技术实质全留，只去废话。
……`;
const DISABLE_PATTERN = /正常模式|停止简洁|stop\s*caveman|normal\s*mode/i;

export default function (pi: ExtensionAPI) {
  pi.on("before_agent_start", async (event, ctx) => {
    if (DISABLE_PATTERN.test(event.prompt)) return {};
    return { systemPrompt: event.systemPrompt + "\n\n" + CAVEMAN_INSTRUCTIONS };
  });
}
```

两个要点：

- `before_agent_start` 的返回值可以**替换 systemPrompt**——这是改 agent 行为最轻的方法，不用写工具
- 检测用户输入里的「退出词」决定要不要注入——一个正则做了开关

### 3.2 cmux-notify.ts（24 行）——挂生命周期事件

```ts
export default function (pi: ExtensionAPI) {
  let start = 0;
  pi.on("agent_start", async () => { start = Date.now(); });
  pi.on("agent_settled", async () => {
    const secs = start ? Math.round((Date.now() - start) / 1000) : 0;
    start = 0;
    if (secs < 10) return;          // 快回复不通知，防疲劳
    execFile(CMUX, ["notify", "--title", "pi 任务完成", "--body", `耗时 ${secs}s`], () => {});
  });
}
```

`agent_start` / `agent_settled` 一对事件，中间计时。`<10s 不通知` 这个判断比通知本身更重要——**扩展的默认行为应该是「少打扰」**。

### 3.3 blender-link.ts（200 行）——桥接外部进程

spawn Blender 子进程 → TCP `localhost:9877` → JSONL 一行请求一行响应 → 暴露 5 个工具。这是「扩展桥接 CLI / 进程」路线的完整样板，和 pi-codegraph 的架构一样，只是协议自己定。

---

## 四、包装多了之后的三个新问题

### 4.1 工具数量 → 上下文地板

每个扩展都要在 system prompt 里描述自己的工具。第 4 篇没提的是：**装 20 个包，system prompt 从 1k 涨到 11k-19k**。实战复盘里每 turn 的 prompt 中位数 70k，其中约 1/4 是这个地板——每轮都付，cache 命中也打不平。

对策：`pi-order-extension` 和 `pi-cache-optimizer` 把稳定内容排到前面，让前缀缓存吃掉它。但更好的对策是**不装用不上的包**。

### 4.2 可观测性盲区

fabric_exec 一次调用包了 10 次 read——transcript 记 1 次。pi-session-audit 这类工具看不见内部。如果要做成本分析，得在扩展层面埋点，不能只靠 harness 的 transcript。

### 4.3 包之间的依赖

- pi-intercom 依赖 pi-subagents 提供的 bridge metadata 才能给子代理 `contact_supervisor`
- pi-hypa 拦截 `bash` 工具——它必须排在其他扩展的 bash 调用之前，否则改写不生效
- pi-fabric 「captured extension tools」——它要把其他扩展注册的工具收进来，加载顺序决定收得全不全

`pi list` 看安装列表，但**加载顺序和依赖关系**目前没有工具可视化。出问题时先 `/reload` 看启动日志。

---

## 五、选包的四个原则

用了 20 个包之后的经验：

1. **一个能力一个包，不装全家桶**。pi-fabric 一个包就覆盖了编排 / 沙箱 / 判断 / 子代理——但它也把可观测性打瞎了。要不要用，看你需不需要它全部的能力。
2. **优先 CLI-backed 工具**。pi-codegraph、pi-hypa 的模式：逻辑在 CLI，扩展只做桥接。好处是 CLI 可以在 pi 外复用，扩展 50 行就够。
3. **带调度 / 后台的包，先看它的退出条件**。pi-task-scheduler 很好用，好用到最后每天 96 次心跳跑的是 `uptime`。装之前写清楚「什么情况下不跑」。
4. **本地扩展优先于 npm 包**。30 行 ts 改 system prompt、24 行挂事件发通知——这些不值得发 npm，放 `~/.pi/agent/extensions/` 就行，`/reload` 热加载。

---

## 六、与前五篇的衔接：包名变了

前五篇写于 2026-05，当时主包叫 `@mariozechner/pi-coding-agent`。现在：

| 旧 | 新 |
|---|---|
| `@mariozechner/pi-coding-agent` | **`@earendil-works/pi-coding-agent`** |
| `@mariozechner/pi-ai` | `@mariozechner/pi-ai`（子包名未变） |
| `@mariozechner/pi-agent-core` | `@mariozechner/pi-agent-core`（未变） |

本系列已全部更新。如果你从旧教程复制了 import 路径，改第一行就行。

---

## 本章小结

- 总览的「五个无」是设计选择，不是缺陷——每个「无」都有至少一条扩展路线补上
- 半年生态长出了五个新维度：持久记忆、调度、后台任务、跨会话协作、编排运行时
- 本地扩展 30 行能改 agent 行为、发通知、桥接外部进程
- 包装多了的新问题：上下文地板、可观测性盲区、包间依赖
- 选包原则：一个能力一个包、优先 CLI-backed、先看退出条件、本地优先

## 更多资源

- 各包 README：`~/.pi/agent/npm/node_modules/<包名>/README.md`
- [Loop Engineering 系列](/ai/loop-engineering-series) · [实战复盘](/ai/loop-engineering-practice-token-audit)
- [PI 官方文档](https://pi.dev) · [GitHub](https://github.com/earendil-works/pi)
