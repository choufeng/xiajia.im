---
date: 2026-12-01
scene: Troubleshooting a Failed Deployment
---

# Troubleshooting a Failed Deployment

> 日期：2026-12-01 · 场景：CI 卡在测试步骤，两人对着日志找原因

## 📖 Vocabulary

<table>
  <thead>
    <tr><th>Word</th><th>Meaning</th><th>Example</th></tr>
  </thead>
  <tbody>
    <tr>
      <td><a href="https://dict.youdao.com/w/assertion" target="_blank" rel="noopener">assertion</a> <button class="word-play-btn" onclick="new Audio(this.dataset.src).play()" data-src="https://dict.youdao.com/dictvoice?audio=assertion&amp;type=2" title="Play pronunciation" aria-label="Play pronunciation">🔊</button></td>
      <td>断言（测试里检查「必须为真」的条件，不满足就失败）</td>
      <td>The assertion failed because the token was still null.<br><span style="font-size:0.85em;color:var(--vp-c-text-2)">断言失败了，因为 token 还是 null。</span></td>
    </tr>
    <tr>
      <td><a href="https://dict.youdao.com/w/sourcemap" target="_blank" rel="noopener">sourcemap</a> <button class="word-play-btn" onclick="new Audio(this.dataset.src).play()" data-src="https://translate.google.com/translate_tts?ie=UTF-8&q=sourcemap&tl=en&client=tw-ob" title="Play pronunciation" aria-label="Play pronunciation">🔊</button></td>
      <td>源映射（把压缩后的代码位置映射回源码，让堆栈可读）</td>
      <td>Without a sourcemap, the stack trace points to a minified bundle.<br><span style="font-size:0.85em;color:var(--vp-c-text-2)">没有 sourcemap，堆栈只能指向压缩后的包。</span></td>
    </tr>
    <tr>
      <td><a href="https://dict.youdao.com/w/deployment" target="_blank" rel="noopener">deployment</a> <button class="word-play-btn" onclick="new Audio(this.dataset.src).play()" data-src="https://dict.youdao.com/dictvoice?audio=deployment&amp;type=2" title="Play pronunciation" aria-label="Play pronunciation">🔊</button></td>
      <td>部署（把新版本发布到某个环境）</td>
      <td>The deployment to staging is stuck at the test step.<br><span style="font-size:0.85em;color:var(--vp-c-text-2)">staging 的部署卡在测试步骤了。</span></td>
    </tr>
    <tr>
      <td><a href="https://dict.youdao.com/w/thread" target="_blank" rel="noopener">thread</a> <button class="word-play-btn" onclick="new Audio(this.dataset.src).play()" data-src="https://dict.youdao.com/dictvoice?audio=thread&amp;type=2" title="Play pronunciation" aria-label="Play pronunciation">🔊</button></td>
      <td>线程（进程内独立运行的执行流，可并发）</td>
      <td>A background thread refreshes the token every five minutes.<br><span style="font-size:0.85em;color:var(--vp-c-text-2)">后台线程每五分钟刷新一次 token。</span></td>
    </tr>
    <tr>
      <td><a href="https://dict.youdao.com/w/lint" target="_blank" rel="noopener">lint</a> <button class="word-play-btn" onclick="new Audio(this.dataset.src).play()" data-src="https://dict.youdao.com/dictvoice?audio=lint&amp;type=2" title="Play pronunciation" aria-label="Play pronunciation">🔊</button></td>
      <td>代码检查（用工具自动扫代码风格和常见错误）</td>
      <td>The lint step passed, so it's not a style issue.<br><span style="font-size:0.85em;color:var(--vp-c-text-2)">lint 步骤过了，所以不是风格问题。</span></td>
    </tr>
  </tbody>
</table>

## 💬 Dialogue

**A**: Hey, the deployment to staging is stuck at the test step. Have you seen the CI logs? <button class="word-play-btn" onclick="new Audio('https://yccim-1256669708.cos.ap-guangzhou.myqcloud.com/xiajia.im/audio/troubleshooting-failed-deployment/01.mp3').play()" title="Play this line" aria-label="Play this line">🔊</button>
<span style="font-size:0.85em;color:var(--vp-c-text-2)">A：嘿，staging 的部署卡在测试步骤了。你看 CI 日志了吗？</span>

**B**: Yeah, I'm looking at it now. One **assertion** in the auth module is failing, but the stack trace is unreadable. <button class="word-play-btn" onclick="new Audio('https://yccim-1256669708.cos.ap-guangzhou.myqcloud.com/xiajia.im/audio/troubleshooting-failed-deployment/02.mp3').play()" title="Play this line" aria-label="Play this line">🔊</button>
<span style="font-size:0.85em;color:var(--vp-c-text-2)">B：看着呢。auth 模块有个断言挂了，但堆栈根本读不懂。</span>

**A**: That's because the **sourcemap** isn't being uploaded. We fixed that for production last month, but never for staging. <button class="word-play-btn" onclick="new Audio('https://yccim-1256669708.cos.ap-guangzhou.myqcloud.com/xiajia.im/audio/troubleshooting-failed-deployment/03.mp3').play()" title="Play this line" aria-label="Play this line">🔊</button>
<span style="font-size:0.85em;color:var(--vp-c-text-2)">A：那是因为 sourcemap 没上传。上个月给 production 修了，staging 一直没弄。</span>

**B**: Right. The **lint** step passed though, so at least it's not a style issue. <button class="word-play-btn" onclick="new Audio('https://yccim-1256669708.cos.ap-guangzhou.myqcloud.com/xiajia.im/audio/troubleshooting-failed-deployment/04.mp3').play()" title="Play this line" aria-label="Play this line">🔊</button>
<span style="font-size:0.85em;color:var(--vp-c-text-2)">B：对。不过 lint 步骤过了，至少不是代码风格问题。</span>

**A**: True. Do you think it could be a race condition? The auth tests spin up a background **thread** to refresh tokens. <button class="word-play-btn" onclick="new Audio('https://yccim-1256669708.cos.ap-guangzhou.myqcloud.com/xiajia.im/audio/troubleshooting-failed-deployment/05.mp3').play()" title="Play this line" aria-label="Play this line">🔊</button>
<span style="font-size:0.85em;color:var(--vp-c-text-2)">A：也是。你觉得会不会是竞态条件？auth 测试会起一个后台线程刷新 token。</span>

**B**: Could be. The **assertion** checks the token expiry, and if that **thread** hasn't finished yet, the value is still null. <button class="word-play-btn" onclick="new Audio('https://yccim-1256669708.cos.ap-guangzhou.myqcloud.com/xiajia.im/audio/troubleshooting-failed-deployment/06.mp3').play()" title="Play this line" aria-label="Play this line">🔊</button>
<span style="font-size:0.85em;color:var(--vp-c-text-2)">B：有可能。断言检查的是 token 过期时间，如果那个线程还没跑完，值就还是 null。</span>

**A**: Makes sense. Let me add a join before the **assertion** and see if it goes green. <button class="word-play-btn" onclick="new Audio('https://yccim-1256669708.cos.ap-guangzhou.myqcloud.com/xiajia.im/audio/troubleshooting-failed-deployment/07.mp3').play()" title="Play this line" aria-label="Play this line">🔊</button>
<span style="font-size:0.85em;color:var(--vp-c-text-2)">A：有道理。我在断言前面加个 join，看看能不能过。</span>

**B**: Good call. I'll enable the **sourcemap** upload in the staging pipeline so we can actually read the next failure. <button class="word-play-btn" onclick="new Audio('https://yccim-1256669708.cos.ap-guangzhou.myqcloud.com/xiajia.im/audio/troubleshooting-failed-deployment/08.mp3').play()" title="Play this line" aria-label="Play this line">🔊</button>
<span style="font-size:0.85em;color:var(--vp-c-text-2)">B：好主意。我把 staging 流水线的 sourcemap 上传开起来，下次报错至少能读懂。</span>

**A**: Thanks. Once the test passes, I'll rerun the **deployment**. <button class="word-play-btn" onclick="new Audio('https://yccim-1256669708.cos.ap-guangzhou.myqcloud.com/xiajia.im/audio/troubleshooting-failed-deployment/09.mp3').play()" title="Play this line" aria-label="Play this line">🔊</button>
<span style="font-size:0.85em;color:var(--vp-c-text-2)">A：谢谢。测试一过我就重新跑部署。</span>

**B**: Cool. I'll also add a **lint** rule to flag any **thread** usage without a join. That's bitten us twice now. <button class="word-play-btn" onclick="new Audio('https://yccim-1256669708.cos.ap-guangzhou.myqcloud.com/xiajia.im/audio/troubleshooting-failed-deployment/10.mp3').play()" title="Play this line" aria-label="Play this line">🔊</button>
<span style="font-size:0.85em;color:var(--vp-c-text-2)">B：行。我再加条 lint 规则，凡是用了线程没 join 的都标出来——这坑我们已经踩两次了。</span>

## 🎧 Audio

<audio controls preload="none" src="https://yccim-1256669708.cos.ap-guangzhou.myqcloud.com/xiajia.im/audio/troubleshooting-failed-deployment.mp3"></audio>
