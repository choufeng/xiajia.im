import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'XiaJia.IM',
  description: 'Code, Investing, Life',
  ignoreDeadLinks: true,
  base: '/',

  head: [
    ['link', { rel: 'icon', href: '/favicon.ico' }],
    ['meta', { name: 'author', content: 'Jon.Xia' }],
    // 霞鹜文楷 Screen R（方案B迭代）· jsDelivr CDN · unicode-range 分包 · font-display:swap
    // R = Regular 屏幕优化微粗变体，阅读手感更沉
    ['link', { rel: 'stylesheet', href: 'https://cdn.jsdelivr.net/npm/lxgw-wenkai-screen-webfont/lxgwwenkaiscreenr.css' }],
  ],

  themeConfig: {
    logo: '/avatar-cut.png',

    nav: [
      { text: '首页', link: '/' },
      {
        text: 'AI',
        link: '/ai/index',
        activeMatch: '^/ai/',
      },
      { text: 'PI 教程', link: '/pi-tutorials/index' },
      { text: '论文研读', link: '/papers/index' },
      { text: '编程笔记', link: '/coding/react' },
      { text: 'Learning English', link: '/english/' },
      { text: '读书笔记', link: '/reading/index' },
      { text: '认知提升', link: '/cognition/index' },
      {
        text: '更多',
        activeMatch: '^/(reference|speaking|radio|research|trading|weekly)/',
        items: [
          { text: '本周更新', link: '/weekly/' },
          { text: '量化工具箱', link: '/trading/' },
          { text: '专题研读', link: '/research/' },
          { text: '工具参考', link: '/reference/ramda' },
          { text: '说话', link: '/speaking/index' },
          { text: '无线电学习', link: '/radio/index' },
        ],
      },
      { text: '关于', link: '/about' },
    ],

    sidebar: {
      // AI 专区 — 未来重点发展方向
      '/ai/': [
        {
          text: 'AI 基础',
          items: [
            { text: '总览', link: '/ai/index' },
            { text: 'LLM 基础', link: '/ai/llm-basics' },
            { text: 'Prompt 工程', link: '/ai/prompt' },
            { text: 'AI时代的精准沟通', link: '/ai/ai-communication' },
            { text: 'GWT 需求描述法', link: '/ai/gwt-requirements' },
            { text: '技术架构', link: '/ai/architecture' },
            { text: '应用场景', link: '/ai/applications' },
          ],
        },
        {
          text: 'Agent 工程',
          items: [
            { text: 'GenericAgent 深度分析', link: '/ai/generic-agent' },
            { text: 'Skill Graph 改造方案', link: '/ai/skill-graph-constitution' },
            { text: 'Skill Graph 创建指南', link: '/ai/skill-graph-guide' },
          ],
        },
        {
          text: 'Harness Engineering 系列（10 篇）',
          collapsed: true,
          items: [
            { text: '系列总纲', link: '/ai/harness-engineering-series' },
            { text: '1. Harness 是什么', link: '/ai/harness-engineering' },
            { text: '2. 工具系统与工具总线', link: '/ai/harness-engineering-tools' },
            { text: '3. 上下文工程与 Token 预算', link: '/ai/harness-engineering-context' },
            { text: '4. 会话与运行时生命周期', link: '/ai/harness-engineering-runtime' },
            { text: '5. 子代理调度容器', link: '/ai/harness-engineering-subagents' },
            { text: '6. 扩展与技能加载机制', link: '/ai/harness-engineering-extensions' },
            { text: '7. 记忆持久化分层', link: '/ai/harness-engineering-memory' },
            { text: '8. 沙箱、权限与安全模型', link: '/ai/harness-engineering-security' },
            { text: '9. 可观测性与可调试性', link: '/ai/harness-engineering-observability' },
            { text: '10. 协议层与分发', link: '/ai/harness-engineering-protocols-distribution' },
          ],
        },
        {
          text: 'Loop Engineering 系列（25 篇）',
          collapsed: true,
          items: [
            { text: '系列总纲', link: '/ai/loop-engineering-series' },
            { text: '1. 概念', link: '/ai/loop-engineering' },
            { text: '2. pi L1 落地', link: '/ai/loop-engineering-on-pi' },
            { text: '3. L3 设计方案', link: '/ai/loop-engineering-l3-design' },
            { text: '4. Memory 系统', link: '/ai/loop-engineering-memory' },
            { text: '5. Multi-Loop 协调', link: '/ai/loop-engineering-multi-loop' },
            { text: '6. 网关层', link: '/ai/loop-engineering-gateway' },
            { text: '7. 反衰减', link: '/ai/loop-engineering-antidegradation' },
            { text: '8. Meta-Loop 自我演进', link: '/ai/loop-engineering-meta-loop' },
            { text: '9. 韧性与评估', link: '/ai/loop-engineering-resilience-eval' },
            { text: '10. Sub-agent 编排', link: '/ai/loop-engineering-sub-agent' },
            { text: '11. Skills 工程化', link: '/ai/loop-engineering-skills' },
            { text: '12. Worktree 并行', link: '/ai/loop-engineering-worktree' },
            { text: '13. Scheduling 模式', link: '/ai/loop-engineering-scheduling' },
            { text: '14. PR Babysitter', link: '/ai/loop-engineering-pr-babysitter' },
            { text: '15. Dependency Sweeper', link: '/ai/loop-engineering-dependency-sweeper' },
            { text: '16. Issue Triage', link: '/ai/loop-engineering-issue-triage' },
            { text: '17. Changelog & Cleanup', link: '/ai/loop-engineering-changelog-cleanup' },
            { text: '18. Documentation Loop', link: '/ai/loop-engineering-documentation' },
            { text: '19. Intent Debt', link: '/ai/loop-engineering-intent-debt' },
            { text: '20. Comprehension Debt', link: '/ai/loop-engineering-comprehension-debt' },
            { text: '21. Cognitive Surrender', link: '/ai/loop-engineering-cognitive-surrender' },
            { text: '22. 可观测性深度', link: '/ai/loop-engineering-observability' },
            { text: '23. 成本工程', link: '/ai/loop-engineering-cost-engineering' },
            { text: '24. 跨工具对比', link: '/ai/loop-engineering-tool-comparison' },
            { text: '25. 团队引入路线图', link: '/ai/loop-engineering-team-adoption' },
          ],
        },
        {
          text: 'Loop Engineering 实战复盘',
          collapsed: true,
          items: [
            { text: '1. 7 个月 36 亿 token 数据画像', link: '/ai/loop-engineering-practice-token-audit' },
          ],
        },
      ],

      // 读书笔记
      '/reading/': [
        {
          text: '总览',
          items: [
            { text: '读书笔记', link: '/reading/index' },
          ],
        },
        {
          text: '心智与思维',
          items: [
            { text: '《思考，快与慢》', link: '/reading/thinking-fast-slow' },
            { text: '《对赌》', link: '/reading/thinking-in-bets' },
            { text: '《认知天性》', link: '/reading/make-it-stick' },
            { text: '《费曼学习法》', link: '/reading/feynman-technique' },
            { text: '《刻意练习》', link: '/reading/peak' },
            { text: '《思考的辨析》', link: '/reading/critical-thinking' },
            { text: '《深度工作》', link: '/reading/deep-work' },
            { text: '《第一性原理》', link: '/reading/first-principles' },
            { text: '《乌合之众》', link: '/reading/the-crowd' },
            { text: '《黑匣子思维》', link: '/reading/black-box-thinking' },
            { text: '《故事》', link: '/reading/story-mckee' },
            { text: '《原则》', link: '/reading/principles' },
          ],
        },
        {
          text: '习惯与效能',
          items: [
            { text: '《高效能人士的七个习惯》', link: '/reading/seven-habits' },
            { text: '《富有的习惯》', link: '/reading/rich-habits' },
            { text: '《原子习惯》', link: '/reading/atomic-habits' },
            { text: '《福格行为模型》', link: '/reading/fogg-behavior-model' },
            { text: '《意志力》', link: '/reading/willpower' },
            { text: '《运动改造大脑》', link: '/reading/spark-exercise' },
          ],
        },
        {
          text: '财富与创业',
          items: [
            { text: '《金钱心理学》', link: '/reading/psychology-of-money' },
            { text: '《纳瓦尔宝典》', link: '/reading/naval-almanack' },
            { text: '《低风险创业》', link: '/reading/low-risk-entrepreneurship' },
            { text: '《一人公司》', link: '/reading/company-of-one' },
            { text: '《富爸爸穷爸爸》', link: '/reading/rich-dad-poor-dad' },
            { text: '《财务自由之路》', link: '/reading/financial-freedom' },
            { text: '《够了》', link: '/reading/enough' },
            { text: '《随机漫步的傻瓜》', link: '/reading/fooled-by-randomness' },
            { text: '《反脆弱》', link: '/reading/antifragile' },
            { text: '《非对称风险》', link: '/reading/skin-in-the-game' },
            { text: '《投资者的未来》', link: '/reading/future-for-investors' },
            { text: '《投资中最简单的事》', link: '/reading/simple-things-in-investing' },
            { text: '《简单致富》', link: '/reading/simple-path-to-wealth' },
            { text: '《穷查理宝典》', link: '/reading/poor-charlies-almanack' },
            { text: '《投资最重要的事》', link: '/reading/the-most-important-thing' },
            { text: '《经济学原理》', link: '/reading/principles-of-economics' },
          ],
        },
        {
          text: '沟通与人文',
          items: [
            { text: '《非暴力沟通》', link: '/reading/nonviolent-communication' },
            { text: '《非暴力沟通实践篇》', link: '/reading/nonviolent-communication-practice' },
            { text: '《我为什么要听你的》', link: '/reading/manipulators-among-us' },
            { text: '《活出生命的意义》', link: '/reading/mans-search-for-meaning' },
            { text: '《禅与摩托车维修艺术》', link: '/reading/zen-motorcycle' },
            { text: '《系统之美》', link: '/reading/thinking-in-systems' },
            { text: '《失控》', link: '/reading/out-of-control' },
            { text: '《复杂》', link: '/reading/complexity' },
            { text: '《人类简史》', link: '/reading/sapiens' },
          ],
        },
        {
          text: '期权投资系列（4 本）',
          collapsed: true,
          items: [
            { text: '《期权波动率与定价》（Natenberg）', link: '/reading/option-volatility-pricing' },
            { text: '《期权作为战略投资》（McMillan）', link: '/reading/options-as-strategic-investment' },
            { text: '《动态对冲》（Taleb）', link: '/reading/dynamic-hedging' },
            { text: '《交易期权希腊字母》（Passarelli）', link: '/reading/trading-options-greeks' },
          ],
        },
        {
          text: '《论语》精读系列（7 篇）',
          collapsed: true,
          items: [
            { text: '系列总纲', link: '/reading/lunyu-series' },
            { text: '1. 学：温故知新', link: '/reading/lunyu-01-xue' },
            { text: '2. 仁：克己复礼', link: '/reading/lunyu-02-ren' },
            { text: '3. 君子：不器与坦荡', link: '/reading/lunyu-03-junzi' },
            { text: '4. 礼：不学无立', link: '/reading/lunyu-04-li' },
            { text: '5. 孝：色难与几谏', link: '/reading/lunyu-05-xiao' },
            { text: '6. 政：为政以德', link: '/reading/lunyu-06-zheng' },
            { text: '7. 处世交友', link: '/reading/lunyu-07-chushi' },
          ],
        },
        {
          text: '《毛选》精读系列（7 篇）',
          collapsed: true,
          items: [
            { text: '系列总纲', link: '/reading/mao-series' },
            { text: '1. 认识论：《实践论》', link: '/reading/mao-01-shijian' },
            { text: '2. 矛盾论：主要矛盾', link: '/reading/mao-02-maodun' },
            { text: '3. 军事战略：《论持久战》', link: '/reading/mao-03-chijiuzhan' },
            { text: '4. 群众路线', link: '/reading/mao-04-qunzhong' },
            { text: '5. 调查研究：《反对本本主义》', link: '/reading/mao-05-diaocha' },
            { text: '6. 战略方法：《星星之火》', link: '/reading/mao-06-xingxinghuo' },
            { text: '7. 作风建设', link: '/reading/mao-07-zuofeng' },
          ],
        },
        {
          text: '《道德经》精读系列（7 篇）',
          collapsed: true,
          items: [
            { text: '系列总纲', link: '/reading/daodejing-series' },
            { text: '1. 道：道可道非常道', link: '/reading/daodejing-01-dao' },
            { text: '2. 无为：无为而无不为', link: '/reading/daodejing-02-wuwei' },
            { text: '3. 柔弱胜刚强：上善若水', link: '/reading/daodejing-03-ruo' },
            { text: '4. 反者道之动：物极必反', link: '/reading/daodejing-04-fan' },
            { text: '5. 知足不争：知足不辱', link: '/reading/daodejing-05-zu' },
            { text: '6. 治国：治大国若烹小鲜', link: '/reading/daodejing-06-zhiguo' },
            { text: '7. 致虚守静：归根复命', link: '/reading/daodejing-07-xu' },
          ],
        },
      ],

      // 认知提升
      '/cognition/': [
        {
          text: '总览',
          items: [
            { text: '认知提升', link: '/cognition/index' },
          ],
        },
        {
          text: '逻辑谬误',
          items: [
            { text: '稻草人谬误', link: '/cognition/strawman-fallacy' },
            { text: '红鲱鱼谬误', link: '/cognition/red-herring-fallacy' },
            { text: '归因谬误', link: '/cognition/attribution-fallacy' },
            { text: '滑坡谬误', link: '/cognition/slippery-slope-fallacy' },
            { text: '诉诸人身谬误', link: '/cognition/ad-hominem' },
          ],
        },
        {
          text: '风险与不确定性',
          items: [
            { text: '黑天鹅事件', link: '/cognition/black-swan' },
            { text: '灰犀牛事件', link: '/cognition/grey-rhino' },
            { text: '林迪效应', link: '/cognition/lindy-effect' },
          ],
        },
        {
          text: '自我认知',
          items: [
            { text: '达克效应', link: '/cognition/dunning-kruger-effect' },
            { text: '幸存者偏差', link: '/cognition/survivorship-bias' },
          ],
        },
        {
          text: '决策与判断',
          items: [
            { text: '锚定效应', link: '/cognition/anchoring-effect' },
            { text: '代表性启发', link: '/cognition/representativeness-heuristic' },
            { text: '贝叶斯更新', link: '/cognition/bayesian-updating' },
            { text: '前景理论', link: '/cognition/prospect-theory' },
            { text: '沉没成本谬误', link: '/cognition/sunk-cost-fallacy' },
            { text: '禁果效应', link: '/cognition/forbidden-fruit-effect' },
          ],
        },
        {
          text: '群体与社会',
          items: [
            { text: '回音室效应', link: '/cognition/echo-chamber' },
            { text: '旁观者效应', link: '/cognition/bystander-effect' },
          ],
        },
      ],

      // 论文研读
      '/papers/': [
        {
          text: '论文研读',
          items: [
            { text: '栏目说明', link: '/papers/index' },
            { text: 'CORAL：多 Agent 自主进化', link: '/papers/coral-multi-agent-evolution' },
            { text: 'AOHP：Agent 原生操作系统', link: '/papers/aohp-os-agent-harness' },
            { text: 'EDV：经验学习的写入护栏', link: '/papers/edv-experience-verify' },
            { text: 'MemGUI：上下文即动作', link: '/papers/memgui-context-management' },
            { text: 'Skill-MAS：可进化的编排技能', link: '/papers/skill-mas-meta-skill' },
            { text: 'PolyWorkBench：多语言长程 Agent 战场', link: '/papers/polyworkbench-multilingual-agent-benchmark' },
            { text: 'Good Vibrations：Vibe Coding 高手思维四件套', link: '/papers/good-vibrations-vibe-coding-expert-thinking' },
          ],
        },
      ],

      // 专题研读
      '/research/': [
        {
          text: '专题研读',
          items: [
            { text: '栏目说明', link: '/research/index' },
            { text: 'Edge AI 2026：从 TinyML 到 TinyLM', link: '/research/edge-ai-2026-tinyml-to-tiny-lm' },
            { text: 'Convex 多端同步可行性', link: '/research/convex-backend-feasibility' },
          ],
        },
        {
          text: '视频研读 · brain 學霸',
          items: [
            { text: '可行性方案', link: '/research/brain-xueba-videos/feasibility-plan' },
            { text: '视频 1：成人 21 天英语路线', link: '/research/brain-xueba-videos/video1-21day-method' },
            { text: '视频 2：Mikel Telleria AI 学习法', link: '/research/brain-xueba-videos/video2-mikel-ai-method' },
            { text: '视频 2 逐段整理', link: '/research/brain-xueba-videos/video2-transcript-notes' },
          ],
        },
      ],

      // 本周更新
      '/weekly/': [
        {
          text: '本周更新',
          items: [
            { text: '栏目说明', link: '/weekly/index' },
            { text: '第 1 期 · 2026-12-01', link: '/weekly/2026-12-01' },
          ],
        },
      ],

      // 量化工具箱
      '/trading/': [
        {
          text: '量化工具箱',
          items: [
            { text: '总览：工程师的交易工具箱', link: '/trading/index' },
            { text: '1. 周期择时四件套', link: '/trading/cycle-timing' },
            { text: '2. 趋势跟踪三件套', link: '/trading/trend-following' },
            { text: '3. 期权月度手册', link: '/trading/options-playbook' },
            { text: '4. BTC+ETH 配对调仓', link: '/trading/pair-strategy' },
          ],
        },
      ],

      // 编程笔记
      '/coding/': [
        {
          text: '前端框架',
          items: [
            { text: 'React.js', link: '/coding/react' },
            { text: 'Vue.js', link: '/coding/vue' },
            { text: 'HarmonyOS', link: '/coding/harmony-os' },
            { text: 'OpenTUI', link: '/coding/opentui' },
            { text: 'SolidJS', link: '/coding/solid-js' },
          ],
        },
        {
          text: 'React 进阶系列（8 篇）',
          collapsed: true,
          items: [
            { text: '系列总纲', link: '/coding/react-series' },
            { text: '1. 设计哲学：为什么是声明式', link: '/coding/react-philosophy' },
            { text: '2. JSX 与元素', link: '/coding/react-jsx' },
            { text: '3. 渲染与 Reconciliation', link: '/coding/react-reconciliation' },
            { text: '4. Hooks（一）：状态', link: '/coding/react-hooks-state' },
            { text: '5. Hooks（二）：useEffect', link: '/coding/react-hooks-effects' },
            { text: '6. Hooks（三）：记忆化', link: '/coding/react-memoization' },
            { text: '7. 状态管理选型', link: '/coding/react-state-management' },
            { text: '8. 性能与并发特性', link: '/coding/react-performance-concurrent' },
          ],
        },
        {
          text: '函数式编程系列（10 篇）',
          collapsed: true,
          items: [
            { text: '0. 函数式思维（阅读指南）', link: '/coding/functional-intro' },
            { text: '1. 函数式基础深化', link: '/coding/functional-essentials' },
            { text: '2. 纯函数与副作用', link: '/coding/pure-functions' },
            { text: '3. 不可变数据结构', link: '/coding/immutability' },
            { text: '4. 高阶函数与组合', link: '/coding/higher-order' },
            { text: '5. Ramda.js 实战', link: '/coding/ramda-practical' },
            { text: '6. Effect 系统', link: '/coding/effect-system' },
            { text: '7. 函数式状态管理', link: '/coding/state-management' },
            { text: '8. 函数式测试', link: '/coding/testing' },
            { text: '9. TypeScript 类型系统', link: '/coding/fp-in-typescript' },
            { text: '10. AI 时代的函数式融合', link: '/coding/fp-in-ai-era' },
          ],
        },
        {
          text: '函数式编程',
          items: [
            { text: '函数式编程', link: '/coding/functional' },
            { text: '函数式思维', link: '/coding/functional-thinking' },
          ],
        },
        {
          text: '学习与实践',
          items: [
            { text: 'Effective JavaScript', link: '/coding/effective-js' },
            { text: 'Learn More Study Less', link: '/coding/learn-more' },
          ],
        },
      ],

      // PI 教程
      '/pi-tutorials/': [
        {
          text: '快速上手',
          items: [
            { text: '教程总览', link: '/pi-tutorials/index' },
            { text: '1. 安装与首次对话', link: '/pi-tutorials/01-quick-start' },
          ],
        },
        {
          text: '日常工作流',
          items: [
            { text: '2. 会话管理与分支', link: '/pi-tutorials/02-daily-workflow' },
            { text: '3. 设置与上下文文件', link: '/pi-tutorials/03-settings-context' },
          ],
        },
        {
          text: '深度定制',
          items: [
            { text: '4. 扩展与技能开发', link: '/pi-tutorials/04-extensions-skills' },
            { text: '5. SDK 集成与包分享', link: '/pi-tutorials/05-sdk-packages' },
          ],
        },
        {
          text: '生态实战',
          items: [
            { text: '6. 扩展生态：20 个包补齐「五个无」', link: '/pi-tutorials/06-extensions-ecosystem' },
          ],
        },
      ],

      // 工具参考
      '/reference/': [
        {
          text: '工具库',
          items: [
            { text: 'Ramda.js', link: '/reference/ramda' },
            { text: 'Date-fns', link: '/reference/date-fns' },
          ],
        },
        {
          text: '开发与部署',
          items: [
            { text: 'TypeORM', link: '/reference/typeorm' },
            { text: 'Cypress.js', link: '/reference/cypress' },
            { text: '算法笔记', link: '/reference/algorithms' },
          ],
        },
        {
          text: '运维 & 杂项',
          items: [
            { text: 'Serverless', link: '/reference/serverless' },
            { text: '内网穿透 (FRP)', link: '/reference/frp' },
            { text: 'SS 部署', link: '/reference/ss' },
            { text: 'NPM 权限', link: '/reference/npm-global' },
            { text: '单元测试', link: '/reference/unit-test' },
          ],
        },
        {
          text: '其他',
          items: [
            { text: 'GIMP 使用', link: '/reference/gimp' },
            { text: '域名售卖', link: '/reference/domains' },
            { text: '资源链接', link: '/reference/links' },
            { text: '简化听书笔记', link: '/reference/jianhua' },
            { text: '杂记', link: '/reference/somethings' },
          ],
        },
      ],

      // 无线电学习
      '/radio/': [
        {
          text: '总览',
          items: [
            { text: '无线电学习', link: '/radio/index' },
          ],
        },
        {
          text: 'B 类练习（497 题独有）',
          collapsed: true,
          items: [
            { text: '系列 01（第 1-10 题）', link: '/radio/class-b-01' },
            { text: '系列 02（第 11-20 题）', link: '/radio/class-b-02' },
            { text: '系列 03（第 21-30 题）', link: '/radio/class-b-03' },
            { text: '系列 04（第 31-40 题）', link: '/radio/class-b-04' },
            { text: '系列 05（第 41-50 题）', link: '/radio/class-b-05' },
            { text: '系列 06（第 51-60 题）', link: '/radio/class-b-06' },
            { text: '系列 07（第 61-70 题）', link: '/radio/class-b-07' },
            { text: '系列 08（第 71-80 题）', link: '/radio/class-b-08' },
            { text: '系列 09（第 81-90 题）', link: '/radio/class-b-09' },
            { text: '系列 10（第 91-100 题）', link: '/radio/class-b-10' },
            { text: '系列 11（第 101-110 题）', link: '/radio/class-b-11' },
            { text: '系列 12（第 111-120 题）', link: '/radio/class-b-12' },
            { text: '系列 13（第 121-130 题）', link: '/radio/class-b-13' },
            { text: '系列 14（第 131-140 题）', link: '/radio/class-b-14' },
            { text: '系列 15（第 141-150 题）', link: '/radio/class-b-15' },
            { text: '系列 16（第 151-160 题）', link: '/radio/class-b-16' },
            { text: '系列 17（第 161-170 题）', link: '/radio/class-b-17' },
            { text: '系列 18（第 171-180 题）', link: '/radio/class-b-18' },
            { text: '系列 19（第 181-190 题）', link: '/radio/class-b-19' },
            { text: '系列 20（第 191-200 题）', link: '/radio/class-b-20' },
            { text: '系列 21（第 201-210 题）', link: '/radio/class-b-21' },
            { text: '系列 22（第 211-220 题）', link: '/radio/class-b-22' },
            { text: '系列 23（第 221-230 题）', link: '/radio/class-b-23' },
            { text: '系列 24（第 231-240 题）', link: '/radio/class-b-24' },
            { text: '系列 25（第 241-250 题）', link: '/radio/class-b-25' },
            { text: '系列 26（第 251-260 题）', link: '/radio/class-b-26' },
            { text: '系列 27（第 261-270 题）', link: '/radio/class-b-27' },
            { text: '系列 28（第 271-280 题）', link: '/radio/class-b-28' },
            { text: '系列 29（第 281-290 题）', link: '/radio/class-b-29' },
            { text: '系列 30（第 291-300 题）', link: '/radio/class-b-30' },
            { text: '系列 31（第 301-310 题）', link: '/radio/class-b-31' },
            { text: '系列 32（第 311-320 题）', link: '/radio/class-b-32' },
            { text: '系列 33（第 321-330 题）', link: '/radio/class-b-33' },
            { text: '系列 34（第 331-340 题）', link: '/radio/class-b-34' },
            { text: '系列 35（第 341-350 题）', link: '/radio/class-b-35' },
            { text: '系列 36（第 351-360 题）', link: '/radio/class-b-36' },
            { text: '系列 37（第 361-370 题）', link: '/radio/class-b-37' },
            { text: '系列 38（第 371-380 题）', link: '/radio/class-b-38' },
            { text: '系列 39（第 381-390 题）', link: '/radio/class-b-39' },
            { text: '系列 40（第 391-400 题）', link: '/radio/class-b-40' },
            { text: '系列 41（第 401-410 题）', link: '/radio/class-b-41' },
            { text: '系列 42（第 411-420 题）', link: '/radio/class-b-42' },
            { text: '系列 43（第 421-430 题）', link: '/radio/class-b-43' },
            { text: '系列 44（第 431-440 题）', link: '/radio/class-b-44' },
            { text: '系列 45（第 441-450 题）', link: '/radio/class-b-45' },
            { text: '系列 46（第 451-460 题）', link: '/radio/class-b-46' },
            { text: '系列 47（第 461-470 题）', link: '/radio/class-b-47' },
            { text: '系列 48（第 471-480 题）', link: '/radio/class-b-48' },
            { text: '系列 49（第 481-490 题）', link: '/radio/class-b-49' },
            { text: '系列 50（第 491-497 题）', link: '/radio/class-b-50' },
          ],
        },
        {
          text: 'A 类练习',
          items: [
            { text: '系列 01（第 1-10 题）', link: '/radio/class-a-01' },
            { text: '系列 02（第 11-20 题）', link: '/radio/class-a-02' },
            { text: '系列 03（第 21-30 题）', link: '/radio/class-a-03' },
            { text: '系列 04（第 31-40 题）', link: '/radio/class-a-04' },
            { text: '系列 05（第 41-50 题）', link: '/radio/class-a-05' },
            { text: '系列 06（第 51-60 题）', link: '/radio/class-a-06' },
            { text: '系列 07（第 61-70 题）', link: '/radio/class-a-07' },
            { text: '系列 08（第 71-80 题）', link: '/radio/class-a-08' },
            { text: '系列 09（第 81-90 题）', link: '/radio/class-a-09' },
            { text: '系列 10（第 91-100 题）', link: '/radio/class-a-10' },
            { text: '系列 11（第 101-110 题）', link: '/radio/class-a-11' },
            { text: '系列 12（第 111-120 题）', link: '/radio/class-a-12' },
            { text: '系列 13（第 121-130 题）', link: '/radio/class-a-13' },
            { text: '系列 14（第 131-140 题）', link: '/radio/class-a-14' },
            { text: '系列 15（第 141-150 题）', link: '/radio/class-a-15' },
            { text: '系列 16（第 151-160 题）', link: '/radio/class-a-16' },
            { text: '系列 17（第 161-170 题）', link: '/radio/class-a-17' },
            { text: '系列 18（第 171-180 题）', link: '/radio/class-a-18' },
            { text: '系列 19（第 181-190 题）', link: '/radio/class-a-19' },
            { text: '系列 20（第 191-200 题）', link: '/radio/class-a-20' },
            { text: '系列 21（第 201-210 题）', link: '/radio/class-a-21' },
            { text: '系列 22（第 211-220 题）', link: '/radio/class-a-22' },
            { text: '系列 23（第 221-230 题）', link: '/radio/class-a-23' },
            { text: '系列 24（第 231-240 题）', link: '/radio/class-a-24' },
            { text: '系列 25（第 241-250 题）', link: '/radio/class-a-25' },
            { text: '系列 26（第 251-260 题）', link: '/radio/class-a-26' },
            { text: '系列 27（第 261-270 题）', link: '/radio/class-a-27' },
            { text: '系列 28（第 271-280 题）', link: '/radio/class-a-28' },
            { text: '系列 29（第 281-290 题）', link: '/radio/class-a-29' },
            { text: '系列 30（第 291-300 题）', link: '/radio/class-a-30' },
            { text: '系列 31（第 301-310 题）', link: '/radio/class-a-31' },
            { text: '系列 32（第 311-320 题）', link: '/radio/class-a-32' },
            { text: '系列 33（第 321-330 题）', link: '/radio/class-a-33' },
            { text: '系列 34（第 331-340 题）', link: '/radio/class-a-34' },
            { text: '系列 35（第 341-350 题）', link: '/radio/class-a-35' },
            { text: '系列 36（第 351-360 题）', link: '/radio/class-a-36' },
            { text: '系列 37（第 361-370 题）', link: '/radio/class-a-37' },
            { text: '系列 38（第 371-380 题）', link: '/radio/class-a-38' },
            { text: '系列 39（第 381-390 题）', link: '/radio/class-a-39' },
            { text: '系列 40（第 391-400 题）', link: '/radio/class-a-40' },
            { text: '系列 41（第 401-410 题）', link: '/radio/class-a-41' },
            { text: '系列 42（第 411-420 题）', link: '/radio/class-a-42' },
            { text: '系列 43（第 421-430 题）', link: '/radio/class-a-43' },
            { text: '系列 44（第 431-440 题）', link: '/radio/class-a-44' },
            { text: '系列 45（第 441-450 题）', link: '/radio/class-a-45' },
            { text: '系列 46（第 451-460 题）', link: '/radio/class-a-46' },
            { text: '系列 47（第 461-470 题）', link: '/radio/class-a-47' },
            { text: '系列 48（第 471-480 题）', link: '/radio/class-a-48' },
            { text: '系列 49（第 481-490 题）', link: '/radio/class-a-49' },
            { text: '系列 50（第 491-500 题）', link: '/radio/class-a-50' },
            { text: '系列 51（第 501-510 题）', link: '/radio/class-a-51' },
            { text: '系列 52（第 511-520 题）', link: '/radio/class-a-52' },
            { text: '系列 53（第 521-530 题）', link: '/radio/class-a-53' },
            { text: '系列 54（第 531-540 题）', link: '/radio/class-a-54' },
            { text: '系列 55（第 541-550 题）', link: '/radio/class-a-55' },
            { text: '系列 56（第 551-560 题）', link: '/radio/class-a-56' },
            { text: '系列 57（第 561-570 题）', link: '/radio/class-a-57' },
            { text: '系列 58（第 571-580 题）', link: '/radio/class-a-58' },
            { text: '系列 59（第 581-590 题）', link: '/radio/class-a-59' },
            { text: '系列 60（第 591-600 题）', link: '/radio/class-a-60' },
            { text: '系列 61（第 601-610 题）', link: '/radio/class-a-61' },
            { text: '系列 62（第 611-620 题）', link: '/radio/class-a-62' },
            { text: '系列 63（第 621-630 题）', link: '/radio/class-a-63' },
            { text: '系列 64（第 631-640 题）', link: '/radio/class-a-64' },
            { text: '系列 65（第 641-650 题）', link: '/radio/class-a-65' },
            { text: '系列 66（第 651-660 题）', link: '/radio/class-a-66' },
            { text: '系列 67（第 661-670 题）', link: '/radio/class-a-67' },
            { text: '系列 68（第 671-680 题）', link: '/radio/class-a-68' },
            { text: '系列 69（第 681-683 题）', link: '/radio/class-a-69' },
          ],
        },
      ],

      // 说话练习
      '/speaking/': [
        {
          text: '每日练习',
          items: [
            { text: '栏目说明', link: '/speaking/index' },
            { text: 'Day 1 · 先练什么', link: '/speaking/01-day1-what-first' },
            { text: 'Day 2 · 卡住了怎么接', link: '/speaking/02-day2-keep-going' },
            { text: 'Day 3 · 话多了怎么删', link: '/speaking/03-day3-cut-the-fat' },
            { text: 'Day 4 · 散句怎么排', link: '/speaking/04-day4-find-the-order' },
            { text: 'Day 5 · 话不匀才有节奏', link: '/speaking/05-day5-rhythm' },
            { text: 'Day 6 · 首尾怎么守', link: '/speaking/06-day6-first-and-last' },
            { text: 'Day 7 · 例子怎么讲出画面', link: '/speaking/07-day7-tell-a-story' },
            { text: 'Day 8 · 从独白到对话', link: '/speaking/08-day8-dialogue' },
            { text: 'Day 9 · 紧张来了怎么共处', link: '/speaking/09-day9-nerves' },
            { text: 'Day 10 · 九样东西拼成一段话', link: '/speaking/10-day10-putting-it-together' },
         ],
        },
      ],

      // Learning English
      '/english/': [
        {
          text: '训练营工具',
          items: [
            { text: '🎯 21 天成人英语训练营', link: '/english/training/' },
          ],
        },
        {
          text: '主题讲解',
          items: [
            { text: 'What is an AI Agent', link: '/english/what-is-an-ai-agent' },
          ],
        },
        {
          text: '工程实战',
          items: [
            { text: 'Code Review Discussion', link: '/english/code-review-discussion' },
            { text: 'Debugging a Production Incident', link: '/english/debugging-production-incident' },
            { text: 'Database Performance Tuning', link: '/english/database-performance-tuning' },
            { text: 'Fixing a Flaky Test', link: '/english/fixing-a-flaky-test' },
            { text: 'Security Review', link: '/english/security-review' },
            { text: 'CI/CD Pipeline Setup', link: '/english/ci-cd-pipeline-setup' },
            { text: 'Frontend Caching Strategy', link: '/english/frontend-caching-strategy' },
            { text: 'Production Rollback', link: '/english/production-rollback' },
            { text: 'Troubleshooting a Failed Deployment', link: '/english/troubleshooting-failed-deployment' },
            { text: 'Concurrency and Performance', link: '/english/concurrency-and-performance' },
            { text: 'Migration and Deprecation', link: '/english/migration-and-deprecation' },
          ],
        },
        {
          text: '架构与设计',
          items: [
            { text: 'Architecture Discussion', link: '/english/architecture-discussion' },
            { text: 'API Design Discussion', link: '/english/api-design-discussion' },
          ],
        },
        {
          text: '会议与协作',
          items: [
            { text: 'Daily Standup Sync', link: '/english/daily-standup-sync' },
            { text: 'Online Meeting Follow-ups', link: '/english/online-meeting-follow-ups' },
            { text: 'Pair Programming', link: '/english/pair-programming' },
            { text: 'Incident Postmortem', link: '/english/incident-postmortem' },
          ],
        },
        {
          text: '沟通软技能',
          items: [
            { text: 'Polite Interruptions', link: '/english/polite-interruptions' },
            { text: 'Diplomatic Disagreement', link: '/english/diplomatic-disagreement' },
            { text: 'Buying Time', link: '/english/buying-time' },
            { text: 'Summarizing & Action Items', link: '/english/summarizing-action-items' },
            { text: 'Inviting Quiet Voices', link: '/english/inviting-quiet-voices' },
            { text: 'Keeping Discussion on Track', link: '/english/keeping-on-track' },
            { text: 'Small Talk & Openers', link: '/english/small-talk-openers' },
            { text: 'Admitting You Don\'t Know', link: '/english/admitting-you-dont-know' },
          ],
        },
        {
          text: '工作沟通',
          items: [
            { text: '提案推介', link: '/english/proposing-ideas' },
            { text: '推动共识', link: '/english/building-consensus' },
            { text: '谈截止期与范围', link: '/english/negotiating-deadlines' },
            { text: '委派任务', link: '/english/delegating-tasks' },
            { text: '澄清需求', link: '/english/clarifying-requirements' },
            { text: '向上汇报', link: '/english/reporting-status-upward' },
            { text: '风险上报', link: '/english/escalating-risks' },
            { text: '给建设性反馈', link: '/english/giving-feedback' },
            { text: '接受反馈', link: '/english/receiving-feedback' },
            { text: '说服干系人', link: '/english/persuading-stakeholders' },
            { text: '处理团队冲突', link: '/english/managing-conflict' },
            { text: '高效开会', link: '/english/running-meetings' },
            { text: '邮件书面语气', link: '/english/email-written-tone' },
            { text: '一对一与成长', link: '/english/one-on-one-career' },
            { text: '跨团队协作', link: '/english/cross-team-collaboration' },
            { text: '委婉拒绝请求', link: '/english/declining-requests' },
          ],
        },
      ],
    },

    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: {
                buttonText: '搜索',
                buttonAriaLabel: '搜索文档',
              },
              modal: {
                noResultsText: '无法找到相关结果',
                resetButtonTitle: '清除查询条件',
                displayDetails: '显示详细列表',
                footer: {
                  navigateText: '切换',
                  selectText: '选择',
                  closeText: '关闭',
                },
              },
            },
          },
        },
      },
    },

    socialLinks: [],

    footer: {
      message: 'Released under the ISC License.',
      copyright: 'Copyright © 2015-present Jon.Xia',
    },

    outline: {
      level: [2, 3],
      label: '本页目录',
    },

    docFooter: {
      prev: '上一篇',
      next: '下一篇',
    },
  },

  markdown: {
    lineNumbers: false,
  },

  vite: {
    build: {
      target: 'esnext',
    },
  },
})
