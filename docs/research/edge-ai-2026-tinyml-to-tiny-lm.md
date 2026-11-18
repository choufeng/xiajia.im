# Edge AI 2026：从 TinyML 到 TinyLM —— 端侧智能全景框架

> 研读日期：2026-09（内容快照：2026-07）  
> 核心来源：Derek Molloy《From TinyML to Tiny Language Models: the State of Edge AI in 2026》（DCU 教授，derekmolloy.ie）  
> 配套学术综述：arXiv:2508.15008《Neural Network Quantization for Microcontrollers: A Comprehensive Survey of Methods, Platforms, and Applications》（40 页，16 图，8 表）  
> 用途：AI 前沿 × 单片机/实体产品 研读主线框架；后续单篇论文精读的地图底稿

---

## 0. 结论摘要（TL;DR）

1. **主线判断**：2026 端侧 AI 最大的变化是「语言模型成为现实的可部署边缘负载」——压缩技术（量化/蒸馏/剪枝/NAS）从感知模型迁移到生成模型成功，4B 参数模型 INT4 后约 2GB，可在树莓派 5 / 数瓦加速卡上对话级运行。
2. **选型第一定律：功率预算决定模型类别**。知道功率（mW / W）基本就知道能跑什么模型，先于任何 benchmark。
3. **底层没死，反而最快进化**：裸 MCU（Cortex-M4F，µW 级休眠）仍是唯一能纽扣电池跑一年的层级；该层的 SOTA = 极致能效。
4. **TOPS 是容量不是速度**：只说明 MAC 阵列理论上每秒完成多少算子，与精度口径（INT8/INT4）绑定，不说明真实利用率。只信实测（MLPerf Tiny / 自测能耗每次推理）。
5. **纯 MCU 上跑语言模型 = 2026 年仍不现实**（作者原话：be suspicious of anyone claiming otherwise）；但 28.9M 参数级 TinyLM 已能在 ESP32-S3 上推理（esp32-tinylm 项目），属感知→语言过渡带。
6. **AIoT 架构模式**（感知→本地推理→节俭通信→联邦学习）每一层都已是个人/实验室预算可及。

---

## 1. 历史脉络：四阶段

| 阶段 | 时间 | 标志 |
|---|---|---|
| DSP 时代 | ~2017 前 | MCU 上「ML」= 手调滤波器/阈值/决策树 |
| TinyML | 2017–2022 | 关键词唤醒网络压到几十 KB（"OK Google"）；Pete Warden 宣言文；TFLite Micro（今 LiteRT）；MCUNet（arXiv:2007.10319）证明「架构-内存协同设计」能上 ImageNet 级视觉；Edge Impulse 打包全流程 |
| NPU 时代 | 2022–2025 | NPU 从手机进入 MCU：Arm Ethos-U55 microNPU、ST STM32N6 的 Neural-ART；离散加速卡（Hailo）覆盖 Linux 层 |
| SLM 时代 | 2024– | 压缩技术作用于生成模型：Phi（数据质量换规模）、Gemma（per-layer embedding 降内存）、Qwen 小尺寸系（0.8B 起，明标 IoT 目标） |

---

## 2. 计算阶梯（Compute Ladder）⭐ 核心框架

按功率预算分层，每级约 10 倍功率差，模型家族自动归位：

| 层级 | 功耗 | 典型板卡（€） | 算力 | 能跑什么 |
|---|---|---|---|---|
| 裸 MCU | 1–50 mW（休眠 µW） | XIAO nRF52840 (€12)、Nucleo-F401RE (€15)、Nano 33 BLE Sense (€35) | Cortex-M4F 64–84MHz, ≤256KB RAM | 关键词唤醒、IMU 手势、异常检测、传感器融合 |
| MCU + microNPU | 数十~数百 mW | OpenMV AE3 (Ethos-U55×2, €60)、OpenMV N6 (Neural-ART, €165) | 0.1–0.6 TOPS | 实时目标检测（YOLO 级）、人形检测、唤醒词+视觉并行 |
| Linux SBC 纯 CPU | 3–8 W | Raspberry Pi 5 (€80)、Arduino UNO Q (€45) | 四核 Cortex-A76/A53 | 经典视觉管线、~1B 参数 LM（对话级偏慢） |
| SBC + 加速卡 | 5–12 W | Pi 5 + Hailo-8L AI Kit (€70) | 13 TOPS INT8 | 多路实时检测/姿态/分割；Hailo-10H 带片上 DRAM → 2–4B LM 约 10 token/s |
| 手机级以上 | 5–15 W | （超纲） | 40+ TOPS NPU | 4B 多模态模型、端侧助手 |

三条观察：
- **底层不过时**：纽扣电池一年续航只有裸 MCU 层做得到；「房间里有没有人」只需 20KB 网络，不需要 20 TOPS。
- **传感器自己也在爬梯**：RD-03D 毫米波雷达模块内置追踪算法直接输出目标坐标（智能传感器预消化现实，配裸 MCU 常胜过大模型啃原始数据）。
- **Transformer 已抵达 MCU**：Ethos-U85 原生支持 transformer 算子 → 紧凑 ViT / 注意力增强检测器在 mW 级硅片上成为现实；「论文架构」与「MCU 可执行」的差距急剧缩小。

---

## 3. 2026 各层 SOTA 模型

### 3.1 感知层（成熟、廉价、无处不在）
- 关键词唤醒：几十 KB；IMU 手势/活动识别；人形检测：几百 KB；声学/振动异常检测（工业预测性维护）
- 视觉检测主力：YOLO 系紧凑版（YOLOv8n）；高效分类骨干：MobileNetV4（arXiv:2404.10518）
- 语音转文字：Whisper 蒸馏版可上 SBC 级

### 3.2 语言与多模态（SLM shift）
- **Gemma**（Google）：E 系变体（~2B/4B 有效参数）用 per-layer embedding 削运行内存，LiteRT-LM 参考目标
- **Phi**（Microsoft）：Phi-4-mini 级（~3.8B），小体积大推理分，适合结构化思考类边缘任务
- **Qwen 小系**（Alibaba）：0.8B–9B，2026 初发布，一个家族覆盖 IoT→本地服务器
- 使能算术：INT4 量化（AWQ/GPTQ）→ 4B 模型 8GB→2GB；llama.cpp 仍是 CPU 跑开源 SLM 的桥梁
- 语言能力分层：裸 MCU 层=无；SBC-CPU 层=~1B 可用但慢；带生成能力的加速卡/手机 NPU 层=2–4B 对话级
- 务实高价值场景：传感器事件一句话总结、自然语言→设备动作、本地脏文本结构化抽取（零数据外传）

---

## 4. 压缩工具箱（四件套）

任何部署工具都是这四样的打包：

1. **量化 Quantisation**：INT8 是边缘加速器通用语；INT4 已是 LM 权重常规。PTQ 为主，追精度用 QAT
2. **剪枝 Pruning**：删低贡献权重/通道，小精度换体积速度
3. **知识蒸馏 KD**：小模型模仿大模型；多数知名 SLM 都靠这招
4. **架构搜索与协同设计 NAS**：为硬件内存/算子约束从头设计网络（MCUNet 洞见，现已渗透全领域）

> 心法：边缘的模型是「按预算工程化的役马」，不是供着的艺术品。

配套学术深读 → arXiv:2508.15008（MCU 量化全面综述：量化方法 × 内存层级 × 数值表示 × ARM/RISC-V/NPU-MCU 平台 × 软件栈 × 真实部署案例）

---

## 5. NPU 原理去魅

- **本质**：网络算术 ≈ 大量规整 MAC；CPU 大部分硅面积浪费在「准备跑任何代码」（缓存/分支预测/乱序）；NPU 反过来——大 MAC 阵列 + 刚够用的控制流
- **第一陷阱（算子覆盖）**：NPU 只加速它实现的算子，模型含其他算子 → 回退 CPU。「我的算子集是否映射上这块加速器」是边缘部署第一问
- **第二设计力（memory wall）**：MAC 本身几乎不费能，取操作数的片外访存能耗高几个数量级 → 一切加速器本质是「少搬数据」方案：MAC 阵列旁挂 SRAM tile、权重压缩、编译器 tiling 最大化复用。厂商 TOPS/W 吓人的数字，差距全在数据局部性
- 三块实物：
  - **Arm Ethos-U55**（OpenMV AE3，配 Cortex-M55）：32–256 MAC 可配 microNPU，Vela 编译器离线编译 INT8 图；后继 U85 → 2048 MAC / 4 TOPS@1GHz，原生 transformer 算子
  - **ST Neural-ART**（STM32N6）：~300 MAC@1GHz ≈ 600 GOPS / ~3 TOPS/W；意义在先例——主流 MCU 厂把 NPU 纳入标配
  - **Hailo-8L**（Pi 5 AI Kit）：13 TOPS 数据流架构，网络分解为空间铺开的流水线，层间激活直传不落内存；**Hailo-10H 加片上 LPDDR4**（权重超过片上内存时的关键缺口）→ 2–4B 生成模型在 SBC 层数瓦内可行
- **TOPS 是容量不是速度**：精度口径不可比（40 TOPS INT4 ≠ 13 TOPS INT8），利用率差异巨大 → 信 MLPerf Tiny / 自测

---

## 6. 联邦学习：不收数据的训练

- **FedAvg**（arXiv:1602.05629，2017 开山）：服务器发全局模型 → 设备本地几步训练 → 只回传权重更新 → 服务器平均 → 循环。存在性证明：Google Gboard 键盘预测
- 四大难点：
  1. 统计异质（每台设备看到有偏切片，朴素平均收敛差）
  2. 系统异质（算力/在线率差异，straggler 是常态）
  3. 通信成本（更新包 MB 级，对 MCU 是阻断性约束之一）
  4. 隐私改善≠解决 → 生产标配安全聚合（Bonawitz，只露求和）+ 差分隐私
- **工具**：Flower（牛津出身，arXiv:2104.03042）事实标准开源框架，仿真模式单机开发调试
- **梯位**：跨设备 FL 2026 年从 Pi 层起步可行，手机级成熟；**MCU 上仍是研究前沿**（flash 写寿命/RAM/无线电三重挤兑）
- **务实近期架构（分层）**：睡着的传感器经 Thread 报紧凑读数给 hub → **hub 层（Pi 级、市电）代表机群参与联邦**。楼内 hub 学自己的传感器；楼间共享模型更新而非数据
- 相邻概念：端侧个性化（LoRA 微调适配器，唤醒词适应你的嗓音）；拆分学习（模型一分为二，数据与完整模型都不过链路）

---

## 7. AIoT 模式：四阶段架构

1. **感知**：丰富/预消化传感器（摄像头、IMU、模块内追踪的雷达）
2. **本地推理**：原始信号 → 采集点处的小型、有意义、隐私安全的事实
3. **节俭通信**：传事实不传信号（低功耗网络）
4. **集体学习**：机群经验改机群模型，数据不集中

2026 新意：每一层都已是桌面级硬件 + 大学实验室预算可及。具体形态：
- **无摄像头占用检测**：mmWave 雷达 + mW 级推理 → 房间级存在/计数/跌倒检测，系统内无任何图像（家/医院/酒店话语权改变）
- **传感器融合互相打假**：相机被海报骗（Tesla Looney Tunes 事件），雷达被风扇骗 → 融合状态机要求双同意才进「占用」，容忍分歧保持现状——智能在于廉价推理的组合方式
- **预测性维护**：加速度计 + 小自编码器在电机外壳上本地标记异常振动谱——工业界静默最高价值的 TinyML 部署之一
- **越用越聪明的机群**：百楼占用 hub 各自本地适应，集体训练，无中央数据池

---

## 8. 五大难点（2026 现状）

1. **工具链碎片化**：每家 NPU 自带编译器+量化管线（Ethos→Vela、ST→自家、Hailo→dataflow compiler），算子覆盖各异。模型可移植，**部署不可移植**。为每个目标的编译-量化-验证循环留足时间；优先选在你的硅上已验证过的模型
2. **模型生命周期**：模型即固件——带 bug 出货、随世界漂移、需多年安全更新。模型更新会以普通 diff 永远不显示的方式静默改变行为 → 版本化模型、记录置信度分布、保留回滚路径（MCUboot OTA 同款纪律）
3. **评估与漂移**：榜单精度量在别人的数据上；与你部署数据的差距（光照/口音/机器）是边缘项目静默失败处。本地评估集（再小）胜过榜单信仰
4. **模型本身的安全**：flash 里的模型可被提取（按 IP 保护）；对抗样本可操纵输入。解法即传感器融合纪律：永不信任单一推理——可靠性价值同时是安全价值
5. **能耗记账**：Datasheet TOPS/W ≠ 整系统功耗（传感器供电/内存/无线电/空闲底噪）。唯一可辩护数字 = 实测整系统每次有效推理能耗

---

## 9. 延伸阅读清单（按优先级）

| 优先 | 材料 | 定位 |
|---|---|---|
| ★★★ | arXiv:2508.15008 MCU 量化综述 | 本文压缩章节的学术纵深 |
| ★★★ | A Survey of Small Language Models（arXiv:2410.20011） | SLM 空间学术地图 |
| ★★★ | MCUNet（arXiv:2007.10319） | 让 MCU 视觉可信的那篇 |
| ★★☆ | FedAvg 原文（arXiv:1602.05629） | FL 第一读 |
| ★★☆ | FL on Edge Sensing Devices Review（arXiv:2311.01201） | FL × 受限层 |
| ★★☆ | Flower 框架（arXiv:2104.03042） | FL 工程入门 |
| ★★☆ | On-Device LLMs in 2026（Edge AI and Vision Alliance） | 生成式端侧从业者视角 |
| ★☆☆ | TinyML 书（Warden & Situnayake） | 工具过时，约束优先思维永不过时 |
| ★☆☆ | MLPerf Tiny（mlcommons.org） | 最小层独立基准 |

---

## 10. 名词表

| 术语 | 释义 |
|---|---|
| TinyML | 在 µW–mW 级 MCU 上部署 ML 的领域（感知类为主） |
| TinyLM / micro-LLM | 面向 IoT 级硬件的极小语言模型（如 28.9M 参数跑 ESP32-S3） |
| SLM | 数亿~数十亿参数小语言模型（Gemma-E / Phi-4-mini / Qwen 小系） |
| microNPU | 与 MCU 核同坐一片的神经加速器（Ethos-U 系列） |
| MAC | Multiply-Accumulate，神经网络算术基本单元 |
| TOPS | 每秒万亿次操作——容量指标非速度指标 |
| memory wall | 算力增长远快于访存带宽/能耗的瓶颈 |
| FedAvg | 联邦平均，联邦学习奠基算法 |
| 安全聚合 | 密码学协议，服务器只见更新之和不见个体 |
| Vela | Arm Ethos NPU 的离线编译器 |
| LiteRT / LiteRT-LM | 原 TFLite Micro，Google 端侧推理栈 / 其 LM 版 |
| AWQ / GPTQ | 主流 LLM 后训练权重量化方法（INT4 常用） |
| QAT / PTQ | 量化感知训练 / 后训练量化 |
| MCUboot | MCU 固件安全 OTA 更新框架 |

---

## 11. 与本仓研读主线的衔接

- **主线方向确认**：Agentic AI + TinyLM 交叉（「小模型 agent 跑端侧」）为 2026 明显趋势
- **下一篇精读候选**（按本框架落位）：
  1. arXiv:2508.15008 全文（压缩方法 × 平台矩阵）→ §4 纵深
  2. arXiv:2501.12420（LLM 整合 TinyML 生命周期）→ §8 生命周期难点纵深
  3. esp32-tinylm 复现实验 → §3.2 过渡带实操
  4. arXiv:2509.17533（MCU NPU 能效实测）→ §5 TOPS 陷阱实证
