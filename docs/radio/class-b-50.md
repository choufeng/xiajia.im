---
title: B 类练习 · 系列 50（B 类独有第 491-497 题）
---

# B 类练习 · 系列 50（B 类独有第 491-497 题）

> 共 7 题 · 数据来源：[exam.bh5hsu.com](https://exam.bh5hsu.com/practice?examType=B) · 题解为社区/AI 提交（已审核） · 全文朗读见页面顶部播放器（按题分章）

<span data-tts-skip><sub>题解采用 <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans">CC BY-NC-SA 4.0</a>（本站经精简整理并署原作者名）</sub></span>

## 第 491 题

<span data-tts-skip><em>MC2-1338 · 多选 · 适用 B/C 类</em></span>

若信号通过增益为 x dB 的电路之后被功率分配器等分为两路，则每路增益为：（“x＾m”表示“x 的 m 次方”）

:::tip 正确答案
**(x - 3) dB**<span data-tts-skip>（A）</span> · **10＾((x - 3) / 10) 倍**<span data-tts-skip>（B）</span>
:::

<details>
<summary>查看全部选项</summary>

- A. (x - 3) dB ✓
- B. 10＾((x - 3) / 10) 倍 ✓
- C. (x / 2) dB
- D. 10＾((x / 2) / 10) 倍

正确答案：A、B

</details>

**题解**

功率平分：$10\log_{10}(1/2)\approx-3$ dB，所以每路为 $(x-3)$ dB，即 $10^{(x-3)/10}$ 倍。

<span data-tts-skip><sub>—— 题解：ham1111（经精简整理）</sub></span>

## 第 492 题

<span data-tts-skip><em>MC2-1339 · 多选 · 适用 B/C 类</em></span>

接收机的信号强度表（S 表）标有 1 至 9 的度盘分度，分度间隔为 6dB。某电台以 15W的功率发射时，S 表读数为 S9。现在，该电台减小功率并再次发射，S 表的读数降至 S4。该台的当前发射功率约为：

:::tip 正确答案
**15mW**<span data-tts-skip>（A）</span> · **-18.2dBW**<span data-tts-skip>（B）</span>
:::

<details>
<summary>查看全部选项</summary>

- A. 15mW ✓
- B. -18.2dBW ✓
- C. 0.5W
- D. -3dBW

正确答案：A、B

</details>

**题解**

这里面要记住一些log的数值，比如log3=0.48，log5=0.7，log2=0.3，log7=0.85.
15W转换成dBW，10log（15W/1W）=10log15=10（log3*5）=10log3+10log5=4.8+7=11.8dBW，经过衰减，衰减了5格，每格6dB，共30dB，因此，衰减后，11.8dBW-30dB=-18.2dBW。

15W=15000mW，衰减5格，每格是原来的1/4，因此最后15000*1/4*1/4*1/4*1/4*1/4=15000/1024～14.64mW～=15mW。

<span data-tts-skip><sub>—— 题解：foureyes（经精简整理）</sub></span>

## 第 493 题

<span data-tts-skip><em>MC2-1340 · 多选 · 适用 B/C 类</em></span>

接收机的信号强度表（S 表）标有 1 至 9 的度盘分度，分度间隔为 6dB。某电台以 100W的功率发射时，S 表读数为 S8。现在，该电台减小功率并再次发射时 S 表的读数降至 S5。此时该台的发射功率约为：

:::tip 正确答案
**1.58W**<span data-tts-skip>（A）</span> · **2dBW**<span data-tts-skip>（B）</span>
:::

<details>
<summary>查看全部选项</summary>

- A. 1.58W ✓
- B. 2dBW ✓
- C. 5.56W
- D. 7.45dBW

正确答案：A、B

</details>

**题解**

S8 降到 S5，共下降 3 个 S 单位。每个 S 单位为 6 dB，所以总功率下降

$$3\times6=18\ \text{dB}$$

原功率 $100\ \text{W}=20\ \text{dBW}$，因此新功率为

$$20-18=2\ \text{dBW}$$

换回瓦特：

$$P=10^{2/10}\ \text{W}\approx1.58\ \text{W}$$

来源：HAM考前练兵小程序

<span data-tts-skip><sub>—— 题解：济南黄河（经精简整理）</sub></span>

## 第 494 题

<span data-tts-skip><em>MC3-1341 · 多选 · 适用 B/C 类</em></span>

功率为 0dBm 的射频信号通过增益为 23dB 的电路后，输出功率为：

:::tip 正确答案
**23dBm**<span data-tts-skip>（A）</span> · **200mW**<span data-tts-skip>（B）</span> · **-7dBW**<span data-tts-skip>（C）</span>
:::

<details>
<summary>查看全部选项</summary>

- A. 23dBm ✓
- B. 200mW ✓
- C. -7dBW ✓
- D. 3.16V

正确答案：A、B、C

</details>

**题解**

增加 3dB → 功率约 ×2
增加 10dB → 功率 ×10
增加 20dB → 功率 ×100

23dB=20dB+3dB
0dBm=1mW
经过：+20dB
得到：1mW×100=100mW
再经过：+3dB
得到：100mW×2=200mW

因此输出功率为 200mW，也就是 23dBm 或 -7dBW。

<span data-tts-skip><sub>—— 题解：BI4AQQ（经精简整理）</sub></span>

## 第 495 题

<span data-tts-skip><em>MC3-1342 · 多选 · 适用 B/C 类</em></span>

功率为 0dBμ的射频信号通过增益为 36dB 的电路后，输出功率为：

:::tip 正确答案
**6dBm**<span data-tts-skip>（A）</span> · **4mW**<span data-tts-skip>（B）</span> · **-24dBW**<span data-tts-skip>（C）</span>
:::

<details>
<summary>查看全部选项</summary>

- A. 6dBm ✓
- B. 4mW ✓
- C. -24dBW ✓
- D. 447mV

正确答案：A、B、C

</details>

**题解**

0+36就是36dBμ=6dBm

6dB就是4倍，所以是4mW

<span data-tts-skip><sub>—— 题解：BD7PRC（经精简整理）</sub></span>

## 第 496 题

<span data-tts-skip><em>MC3-1343 · 多选 · 适用 B/C 类</em></span>

功率为 0dBW 的射频信号通过增益为-36dB 的电路后，输出功率为：

:::tip 正确答案
**-6dBm**<span data-tts-skip>（A）</span> · **0.25mW**<span data-tts-skip>（B）</span> · **24dBμ**<span data-tts-skip>（C）</span>
:::

<details>
<summary>查看全部选项</summary>

- A. -6dBm ✓
- B. 0.25mW ✓
- C. 24dBμ ✓
- D. 112mV

正确答案：A、B、C

</details>

**题解**

不选MV

这道题问的是功率，不可能能有伏

<span data-tts-skip><sub>—— 题解：BD7PRC（经精简整理）</sub></span>

## 第 497 题

<span data-tts-skip><em>MC3-1344 · 多选 · 适用 B/C 类</em></span>

功率为-133dBm 的射频信号通过增益为 60dB 的电路后，输出功率为：

:::tip 正确答案
**-73dBm**<span data-tts-skip>（A）</span> · **-43dBμ**<span data-tts-skip>（B）</span> · **-103dBW**<span data-tts-skip>（C）</span>
:::

<details>
<summary>查看全部选项</summary>

- A. -73dBm ✓
- B. -43dBμ ✓
- C. -103dBW ✓
- D. 50μV

正确答案：A、B、C

</details>

**题解**

先把增益直接加到输入功率：

$$-133\ \text{dBm}+60\ \text{dB}=-73\ \text{dBm}$$

单位换算关系为

$$P_{\text{dBW}}=P_{\text{dBm}}-30$$

以及以 $1\ \mu\text{W}$ 为基准时

$$P_{\text{dB}\mu}=P_{\text{dBm}}+30$$

所以同一输出功率也可写成 $-103\ \text{dBW}$ 或 $-43\ \text{dB}\mu$。

来源：HAM考前练兵小程序

<span data-tts-skip><sub>—— 题解：济南黄河（经精简整理）</sub></span>

