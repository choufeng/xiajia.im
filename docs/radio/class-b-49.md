---
title: B 类练习 · 系列 49（B 类独有第 481-490 题）
---

# B 类练习 · 系列 49（B 类独有第 481-490 题）

> 共 10 题 · 数据来源：[exam.bh5hsu.com](https://exam.bh5hsu.com/practice?examType=B) · 题解为社区/AI 提交（已审核） · 全文朗读见页面顶部播放器（按题分章）

<span data-tts-skip><sub>题解采用 <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans">CC BY-NC-SA 4.0</a>（本站经精简整理并署原作者名）</sub></span>

## 第 481 题

<span data-tts-skip><em>MC1-1328 · 单选 · 适用 B/C 类</em></span>

某电路输入信号电压是输出信号电压的一半。该电路的增益约为：

:::tip 正确答案
**6dB**<span data-tts-skip>（A）</span>
:::

<details>
<summary>查看全部选项</summary>

- A. 6dB ✓
- B. -6dB
- C. -3dB
- D. 3dB

正确答案：A

</details>

**题解**

20lg(Vo/Vi)≈20×0.3010=6.02 dB

<span data-tts-skip><sub>—— 题解：sfg193@foxmail.com（经精简整理）</sub></span>

## 第 482 题

<span data-tts-skip><em>MC1-1329 · 单选 · 适用 B/C 类</em></span>

某电路输出信号功率是输入信号功率的 1/100。该电路的增益为：

:::tip 正确答案
**-20dB**<span data-tts-skip>（A）</span>
:::

<details>
<summary>查看全部选项</summary>

- A. -20dB ✓
- B. -10dB
- C. -100dB
- D. 100dB

正确答案：A

</details>

**题解**

输出在后面则相反，从这里开始所有的题都是负数

<span data-tts-skip><sub>—— 题解：BD7PRC（经精简整理）</sub></span>

## 第 483 题

<span data-tts-skip><em>MC1-1330 · 单选 · 适用 B/C 类</em></span>

某电路输出信号功率是输入信号功率的百万分之一。该电路的增益为：

:::tip 正确答案
**-60dB**<span data-tts-skip>（A）</span>
:::

<details>
<summary>查看全部选项</summary>

- A. -60dB ✓
- B. -100dB
- C. 990,000dB
- D. -1,000,000dB

正确答案：A

</details>

**题解**

以下内容由AI生成（阿里云百炼），仅供参考。

**1. 相关知识点解释**
**分贝（dB）与功率比的关系**  
电路增益（或衰减）用分贝表示时，其公式为：  
$$
\text{增益(dB)} = 10 \log_{10}\left(\frac{P_{\text{out}}}{P_{\text{in}}}\right)
$$  
其中 $P_{\text{out}}$ 为输出功率，$P_{\text{in}}$ 为输入功率。  
- 当 $P_{\text{out}} > P_{\text{in}}$，增益为正值（放大）；  
- 当 $P_{\text{out}} < P_{\text{in}}$，增益为负值（衰减）；  
- 若 $P_{\text{out}} = P_{\text{in}}$，增益为 0 dB。

**2. 解题思路与分析过程**
题目给出输出功率是输入功率的百万分之一（即 $P_{\text{out}}/P_{\text{in}} = 1 \times 10^{-6}$）。代入增益公式：  
$$
\text{增益(dB)} = 10 \log_{10}(10^{-6}) = 10 \times (-6) = -60\ \text{dB}.
$$  
关键点：  
- 百万分之一对应指数 $10^{-6}$，取对数后乘以 10，直接得出结果。  
- 分贝值为负，表明电路对信号进行了衰减。

**3. 选项分析**
1. **-60 dB**  
   **正确**。计算过程明确得出该结果。  
2. **-100 dB**  
   错误。对应功率比为 $10^{-10}$，远小于题干条件。  
3. **990,000 dB**  
   错误。正增益表示放大，与题干“衰减”矛盾。  
4. **-1,000,000 dB**  
   错误。对应功率比趋近于 0，物理上不可实现。

**4. 最终答案**
**-60 dB**  
该结果直接反映电路将信号功率衰减至百万分之一的特性，符合计算逻辑和分贝定义。

<span data-tts-skip><sub>—— 题解：通义千问（经精简整理）</sub></span>

## 第 484 题

<span data-tts-skip><em>MC1-1331 · 单选 · 适用 B/C 类</em></span>

某电路输出信号功率是输入信号功率的 1/5。该电路的增益约为：

:::tip 正确答案
**-7dB**<span data-tts-skip>（A）</span>
:::

<details>
<summary>查看全部选项</summary>

- A. -7dB ✓
- B. 3.5dB
- C. -5dB
- D. -14dB

正确答案：A

</details>

**题解**

以下内容由AI生成（阿里云百炼），仅供参考。

**1. 相关知识点解释**
分贝（dB）是描述功率比值的对数单位，公式为：
$$
G = 10 \cdot \log_{10}\left(\frac{P_{\text{out}}}{P_{\text{in}}}\right)
$$
其中 $P_{\text{out}}$ 为输出功率，$P_{\text{in}}$ 为输入功率。当输出功率小于输入功率时，增益为负值，表示信号衰减。

**2. 解题思路与分析过程**
题目给出 $P_{\text{out}} = \frac{1}{5} P_{\text{in}}$，代入分贝公式：
$$
G = 10 \cdot \log_{10}\left(\frac{1}{5}\right) = 10 \cdot \log_{10}(0.2)
$$
计算 $\log_{10}(0.2)$ 的值约为 $-0.69897$，因此：
$$
G \approx 10 \cdot (-0.69897) = -6.9897\,\text{dB}
$$
四舍五入后结果为 **-7dB**。

**3. 选项分析**
- **-7dB**：正确。计算结果为 $-6.9897\,\text{dB}$，最接近该值的选项。
- **3.5dB**：错误。正数表示增益，与题干中“输出功率小于输入功率”矛盾。
- **-5dB**：错误。对应 $P_{\text{out}} \approx 0.316 P_{\text{in}}$，不符合 $1/5$ 的比例。
- **-14dB**：错误。对应 $P_{\text{out}} \approx 0.04 P_{\text{in}}$，远小于 $1/5$。

**4. 最终答案**
**-7dB**

**关键点总结**
- **分贝公式**：功率相关的增益计算必须用 $10 \cdot \log_{10}$。
- **数值估算**：$\log_{10}(0.2)$ 接近 $-0.7$，直接对应 $-7\,\text{dB}$。
- **选项排除**：正增益或过大衰减值均不符合物理意义。

<span data-tts-skip><sub>—— 题解：通义千问（经精简整理）</sub></span>

## 第 485 题

<span data-tts-skip><em>MC1-1332 · 单选 · 适用 B/C 类</em></span>

某电路输出信号功率是输入信号功率的一半。该电路的增益约为：

:::tip 正确答案
**-3dB**<span data-tts-skip>（A）</span>
:::

<details>
<summary>查看全部选项</summary>

- A. -3dB ✓
- B. 3dB
- C. 0.5dB
- D. -0.5dB

正确答案：A

</details>

**题解**

以下内容由AI生成（阿里云百炼），仅供参考。

**1. 相关知识点解释**
分贝（dB）是描述功率比的对数单位，其定义公式为：
$$
G_{\text{dB}} = 10 \log_{10}\left(\frac{P_{\text{out}}}{P_{\text{in}}}\right)
$$
当输出功率 $P_{\text{out}}$ 小于输入功率 $P_{\text{in}}$ 时，增益为负值，表示信号衰减；若大于则为正值，表示放大。

**2. 解题思路**
- **已知条件**：输出功率是输入功率的一半，即 $\frac{P_{\text{out}}}{P_{\text{in}}} = 0.5$。
- **计算过程**：
  $$
  G_{\text{dB}} = 10 \log_{10}(0.5) \approx 10 \times (-0.3010) = -3.01\,\text{dB}
  $$
- **结论**：电路对信号的增益约为 **-3dB**。

**3. 答案分析**
- **正确选项**：**-3dB**  
  - 根据公式计算，结果为约 -3dB，直接对应此选项。
- **错误选项排除**：
  - **3dB**：表示功率翻倍（$P_{\text{out}}/P_{\text{in}}=2$），与题意相反。
  - **0.5dB** 和 **-0.5dB**：数值过小，无法对应功率减半的显著衰减。

**4. 关键公式（LaTeX格式）**
$$
G_{\text{dB}} = 10 \log_{10}\left(\frac{P_{\text{out}}}{P_{\text{in}}}\right) = 10 \log_{10}(0.5) \approx -3\,\text{dB}
$$

**结论**：该电路的增益为 **-3dB**，表示信号功率衰减了一半。

<span data-tts-skip><sub>—— 题解：通义千问（经精简整理）</sub></span>

## 第 486 题

<span data-tts-skip><em>MC1-1333 · 单选 · 适用 B/C 类</em></span>

某电路输出信号电压是输入信号电压的 1/100。该电路的增益为：

:::tip 正确答案
**-40dB**<span data-tts-skip>（A）</span>
:::

<details>
<summary>查看全部选项</summary>

- A. -40dB ✓
- B. -10dB
- C. -100dB
- D. -20dB

正确答案：A

</details>

**题解**

以下内容由AI生成（阿里云百炼），仅供参考。

**1. 相关知识点解释**
电压增益的分贝（dB）表示法用于描述输出电压与输入电压的比值关系，公式为：  
$$
\text{增益(dB)} = 20 \log_{10} \left( \frac{V_{\text{out}}}{V_{\text{in}}} \right)
$$  
当输出电压小于输入电压时，增益为负值，表示信号衰减。

**2. 解题思路与分析**
题目给出输出电压是输入电压的 $ \frac{1}{100} $，即：  
$$
\frac{V_{\text{out}}}{V_{\text{in}}} = 0.01
$$  
代入增益公式：  
$$
\text{增益(dB)} = 20 \log_{10}(0.01) = 20 \times (-2) = -40\,\text{dB}
$$  
因此，电路的增益为 **-40dB**。

**3. 选项分析**
- **-40dB**：正确。由计算可知，电压比值为 $ 1/100 $ 时对应 -40dB 衰减。  
- **-10dB**：错误。-10dB 对应电压比值约为 $ 10^{-0.5} \approx 0.316 $，即 $ 1/3.16 $。  
- **-100dB**：错误。-100dB 对应电压比值为 $ 10^{-5} $，即 $ 1/100000 $，远小于题目条件。  
- **-20dB**：错误。-20dB 对应电压比值为 $ 1/10 $，而非 $ 1/100 $。  

**4. 答案**
**-40dB**  
电路的增益为 -40dB，因为电压比值 $ 1/100 $ 对应 $ 20 \log_{10}(0.01) = -40\,\text{dB} $。

<span data-tts-skip><sub>—— 题解：通义千问（经精简整理）</sub></span>

## 第 487 题

<span data-tts-skip><em>MC1-1334 · 单选 · 适用 B/C 类</em></span>

某电路输出信号电压是输入信号电压的万分之一。该电路的增益为：（“x＾m”表示“x 的 m次方”）

:::tip 正确答案
**-80dB**<span data-tts-skip>（A）</span>
:::

<details>
<summary>查看全部选项</summary>

- A. -80dB ✓
- B. -10,000dB
- C. 1/10,000dB
- D. 10＾-4dB

正确答案：A

</details>

**题解**

20log(1/10000)=-80

<span data-tts-skip><sub>—— 题解：ham1111（经精简整理）</sub></span>

## 第 488 题

<span data-tts-skip><em>MC1-1335 · 单选 · 适用 B/C 类</em></span>

某电路输出信号电压是输入信号电压的 1/10。该电路的增益约为：

:::tip 正确答案
**-20dB**<span data-tts-skip>（A）</span>
:::

<details>
<summary>查看全部选项</summary>

- A. -20dB ✓
- B. -7dB
- C. -14dB
- D. 0.143dB

正确答案：A

</details>

**题解**

功率等于电压的平方除以电阻。在输入、输出阻抗相同时，功率降到1/100，即增益为-2贝、-20分贝。

<span data-tts-skip><sub>—— 题解：ham1111（经精简整理）</sub></span>

## 第 489 题

<span data-tts-skip><em>MC1-1336 · 单选 · 适用 B/C 类</em></span>

某电路输出信号电压是输入信号电压的一半。该电路的增益约为：

:::tip 正确答案
**-6dB**<span data-tts-skip>（A）</span>
:::

<details>
<summary>查看全部选项</summary>

- A. -6dB ✓
- B. 6dB
- C. 3dB
- D. -3dB

正确答案：A

</details>

**题解**

在输入、输出阻抗相同时，功率和电压的平方成正比。电压变1/2，功率变为1/4，即-6dB。

<span data-tts-skip><sub>—— 题解：ham1111（经精简整理）</sub></span>

## 第 490 题

<span data-tts-skip><em>MC2-1337 · 多选 · 适用 B/C 类</em></span>

若信号依次通过增益为 x dB、y dB 和 z dB 的三个电路，则总增益为：（“x＾m”表示“x 的m 次方”）

:::tip 正确答案
**(x + y + z) dB**<span data-tts-skip>（A）</span> · **10＾((x + y + z) / 10) 倍**<span data-tts-skip>（B）</span>
:::

<details>
<summary>查看全部选项</summary>

- A. (x + y + z) dB ✓
- B. 10＾((x + y + z) / 10) 倍 ✓
- C. (x × y × z) dB
- D. 10＾((x × y × z) / 10) 倍

正确答案：A、B

</details>

**题解**

以下内容由AI生成（阿里云百炼），仅供参考。

**题解分析**

**1. 知识点解释**
分贝（dB）是用于表示功率或电压增益的对数单位。对于**功率增益**，其分贝计算公式为：  
$$
G_{\text{dB}} = 10 \log_{10} \left( \frac{P_{\text{out}}}{P_{\text{in}}} \right),
$$  
对于**电压增益**（假设输入输出阻抗相同）：  
$$
G_{\text{dB}} = 20 \log_{10} \left( \frac{V_{\text{out}}}{V_{\text{in}}} \right).
$$  
当多个电路级联时，**总增益的分贝值是各部分增益的分贝值的代数和**，而非直接相乘。

**2. 解题思路**
题目中，信号依次通过增益为 $x\,\text{dB}$、$y\,\text{dB}$ 和 $z\,\text{dB}$ 的三个电路。根据分贝的级联规则，总增益的分贝值为：  
$$
G_{\text{总,dB}} = x + y + z\,\text{dB}.
$$  
若需将总增益转换为线性比例（倍数），则需使用公式：  
$$
G_{\text{总,倍数}} = 10^{\frac{x + y + z}{10}}.
$$  

**3. 答案分析**
- **选项1：$(x + y + z)\,\text{dB}$**  
  **正确**。符合分贝的级联规则，直接相加即可得到总增益的分贝值。  
- **选项2：$10^{\frac{x + y + z}{10}}\,\text{倍}$**  
  **错误**。该选项是将总分贝值转换为线性比例（倍数）的结果，但题目问的是“总增益”，而选项中明确使用了“dB”或“倍”两种单位。题目未明确要求转换为倍数，因此此选项不适用。  
- **选项3：$(x \times y \times z)\,\text{dB}$**  
  **错误**。分贝是基于对数的单位，乘法在分贝域中对应的是加法，而非直接相乘。  
- **选项4：$10^{\frac{x \times y \times z}{10}}\,\text{倍}$**  
  **错误**。该选项将分贝值相乘后指数化，逻辑错误且无实际意义。

**4. 结论**
根据分贝的级联规则，总增益的分贝值为各部分增益的代数和。因此，正确答案是：  
**$(x + y + z)\,\text{dB}$**。

<span data-tts-skip><sub>—— 题解：通义千问（经精简整理）</sub></span>

