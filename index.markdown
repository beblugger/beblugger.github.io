---
layout: default
---

<section class="home-section" aria-labelledby="posts-heading">
  <h2 id="posts-heading" class="section-heading">文章动态</h2>
  <ul class="entry-list">
    {% for post in site.posts %}
      <li class="entry-row">
        <time class="entry-date" datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%Y-%m-%d" }}</time>
        <div class="entry-body">
          <h3><a href="{{ post.url | relative_url }}">{{ post.title }}</a></h3>
          <p>{{ post.excerpt | strip_html | truncate: 110 }}</p>
        </div>
      </li>
    {% endfor %}
  </ul>
</section>

<section class="home-section" aria-labelledby="projects-heading">
  <h2 id="projects-heading" class="section-heading">公开项目</h2>
  <ul class="entry-list">
    <li class="entry-row">
      <span class="entry-meta">Python · Actions</span>
      <div class="entry-body">
        <h3><a href="https://github.com/beblugger/sjtu-transit-predictor" target="_blank" rel="noopener noreferrer">sjtu-transit-predictor</a></h3>
        <p>交大闵行校区卫星凌日月预报后端：基于两行根数计算 96 小时凌日凌月窗口，由 GitHub Actions 定时更新并发布。</p>
      </div>
    </li>
    <li class="entry-row">
      <span class="entry-meta">Python · Weather</span>
      <div class="entry-body">
        <h3><a href="https://github.com/beblugger/geminids-2026-weather" target="_blank" rel="noopener noreferrer">geminids-2026-weather</a></h3>
        <p>2026 双子座流星雨多地观测夜云量追踪，聚合多模式气象预报并定时自动重绘观测窗口图表。</p>
      </div>
    </li>
    <li class="entry-row">
      <span class="entry-meta">C · TM4C1294</span>
      <div class="entry-body">
        <h3><a href="https://github.com/beblugger/DigitalMusicTransmitter-Receiver" target="_blank" rel="noopener noreferrer">DigitalMusicTransmitter-Receiver</a></h3>
        <p>基于 TM4C1294NCPDT 的数字音乐发射与接收机系统，涵盖硬件调制解调与嵌入式控制。</p>
      </div>
    </li>
  </ul>
</section>
