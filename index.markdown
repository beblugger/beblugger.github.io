---
layout: default
---

<section class="hero">
  <h1>李响 <span style="color: var(--color-text-muted); font-weight: 400;">/ beblugger</span></h1>
  <p class="hero-subtitle">
    上海交通大学信息与通信工程硕士在读（本科：信息工程）。关注数值模拟与建模、无线射频数据分析及嵌入式系统开发。
  </p>
  <ul class="pill-list" aria-label="技术栈与方向">
    <li class="pill">C / C++</li>
    <li class="pill">Python</li>
    <li class="pill">MATLAB</li>
    <li class="pill">数值模拟</li>
    <li class="pill">射频信号分析</li>
    <li class="pill">嵌入式系统</li>
  </ul>
</section>

<section aria-labelledby="projects-heading">
  <h2 id="projects-heading">部分公开项目</h2>
  <ul class="card-grid">
    <li class="card">
      <h3><a href="https://github.com/beblugger/sjtu-transit-predictor" target="_blank" rel="noopener noreferrer">sjtu-transit-predictor</a></h3>
      <p>交大闵行校区卫星凌日月预报后端：基于两行根数计算 96 小时凌日凌月窗口，由 GitHub Actions 定时更新并发布。</p>
      <span class="card-meta">Python · GitHub Actions · Ephemeris</span>
    </li>
    <li class="card">
      <h3><a href="https://github.com/beblugger/geminids-2026-weather" target="_blank" rel="noopener noreferrer">geminids-2026-weather</a></h3>
      <p>2026 双子座流星雨多地观测夜云量追踪，聚合多模式气象预报并定时自动重绘观测窗口图表。</p>
      <span class="card-meta">Python · Weather Data · Automation</span>
    </li>
    <li class="card">
      <h3><a href="https://github.com/beblugger/DigitalMusicTransmitter-Receiver" target="_blank" rel="noopener noreferrer">DigitalMusicTransmitter-Receiver</a></h3>
      <p>基于 TM4C1294NCPDT 的数字音乐发射与接收机系统，涵盖硬件调制解调与嵌入式控制。</p>
      <span class="card-meta">C · TM4C1294 · Embedded</span>
    </li>
  </ul>
</section>

<section aria-labelledby="posts-heading">
  <h2 id="posts-heading">文章动态</h2>
  <ul class="card-grid">
    {% for post in site.posts %}
      <li class="card">
        <h3><a href="{{ post.url | relative_url }}">{{ post.title }}</a></h3>
        <p>{{ post.excerpt | strip_html | truncate: 110 }}</p>
        <time class="card-meta" datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%Y-%m-%d" }}</time>
      </li>
    {% endfor %}
  </ul>
</section>
