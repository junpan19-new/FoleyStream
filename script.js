/**
 * 外部链接配置。填入 arXiv 与代码仓库地址后，页面上的 Paper / Code 按钮会自动启用；
 * 留空时按钮显示为 “soon” 并禁止点击。
 * @type {{paper: string, code: string}}
 */
const LINKS = {
  paper: 'https://arxiv.org/abs/2612.12604',
  code: '',
};

/**
 * @typedef {Object} DemoCase
 * @property {string} id 视频与封面文件名（不含扩展名）
 * @property {string} title 标题
 * @property {string} tag 类别
 * @property {number} duration 时长（秒）
 * @property {string} desc 简介
 */

/** @type {DemoCase[]} */
const CASES = [
  {
    id: 'street-fight',
    title: 'Street fight',
    tag: 'Fighting game',
    duration: 37,
    desc: 'Punches, kicks and a full-screen super move. Listen for each impact landing on the frame of contact.',
  },
  {
    id: 'anime-battle',
    title: 'Anime showdown',
    tag: 'Animation',
    duration: 64,
    desc: 'Over a minute of hand-drawn action in a snowy mountain arena: rushes, energy blasts and impacts. Our longest demo.',
  },
  {
    id: 'tactical-shooter',
    title: 'Tactical shooter',
    tag: 'First-person shooter',
    duration: 17,
    desc: 'Rifle fire in tight corridors. Listen for the gunshots landing on the muzzle flashes.',
  },
  {
    id: 'staff-combat',
    title: 'Staff combat in the snow',
    tag: 'Action RPG',
    duration: 34,
    desc: 'Staff swings, spell bursts and dodges against a boss on a frozen field.',
  },
  {
    id: 'greatsword-boss',
    title: 'Greatsword vs. beast',
    tag: 'Action RPG',
    duration: 30,
    desc: 'Heavy greatsword swings against a lunging beast, across 30 seconds of continuous combat.',
  },
  {
    id: 'monster-hunt',
    title: 'Monster hunt',
    tag: 'Action',
    duration: 28,
    desc: 'A fight with a giant monster gives way to a walk through the jungle, and the soundscape follows the change of scene.',
  },
  {
    id: 'grassland-duel',
    title: 'Duel in the grass',
    tag: 'Action RPG',
    duration: 13,
    desc: 'Blade clashes and footsteps in misty, tall grass.',
  },
  {
    id: 'supercar',
    title: 'Supercar on a mountain road',
    tag: 'Racing',
    duration: 8,
    desc: 'Engine and tires follow the car through a corner and down the straight.',
  },
  {
    id: 'football',
    title: 'Football',
    tag: 'Sports',
    duration: 5,
    desc: 'A quick passage of play, with ball touches over the crowd.',
  },
  {
    id: 'sky-flight',
    title: 'Sky flight',
    tag: 'Browser 3D game',
    duration: 24,
    desc: 'A low-poly web game: a propeller plane banks and rolls through glowing rings.',
  },
];

/**
 * street-fight 第 12–20 秒生成音频的 RMS 包络（8 个 1 秒块 × 每块 20 段，已归一化）。
 * @type {number[]}
 */
const ENVELOPE = [
  0.56, 0.47, 0.33, 0.28, 0.28, 0.25, 0.23, 0.25, 0.49, 0.88, 0.79, 0.62, 0.62, 0.46, 0.33, 0.5,
  0.82, 0.8, 0.89, 0.83, 0.76, 0.4, 0.34, 0.84, 0.81, 0.69, 0.62, 0.39, 0.33, 0.87, 0.91, 0.86,
  0.81, 0.77, 0.8, 0.68, 0.52, 0.41, 0.42, 0.39, 0.26, 0.21, 0.21, 0.46, 0.87, 0.78, 0.77, 0.6,
  0.45, 0.3, 0.21, 0.23, 0.21, 0.19, 0.14, 0.13, 0.14, 0.44, 0.69, 0.64, 0.51, 0.63, 1.0, 0.93,
  0.92, 0.85, 0.71, 0.63, 0.61, 0.43, 0.38, 0.34, 0.31, 0.29, 0.29, 0.24, 0.21, 0.19, 0.27, 0.55,
  0.53, 0.62, 0.82, 0.75, 0.53, 0.3, 0.29, 0.28, 0.2, 0.21, 0.21, 0.48, 0.84, 0.86, 0.78, 0.71,
  0.44, 0.35, 0.32, 0.32, 0.35, 0.3, 0.22, 0.23, 0.59, 0.79, 0.83, 0.76, 0.54, 0.44, 0.35, 0.37,
  0.74, 0.88, 0.79, 0.81, 0.8, 0.69, 0.8, 0.81, 0.65, 0.49, 0.57, 0.63, 0.75, 0.66, 0.72, 0.54,
  0.43, 0.33, 0.27, 0.27, 0.5, 0.7, 0.82, 0.83, 0.84, 0.63, 0.58, 0.45, 0.39, 0.61, 0.55, 0.44,
  0.4, 0.39, 0.34, 0.67, 0.5, 0.48, 0.39, 0.38, 0.7, 0.74, 0.8, 0.73, 0.71, 0.64, 0.53, 0.54,
];

const SUP = ['¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹'];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * 查询单个元素。
 * @param {string} sel CSS 选择器
 * @param {ParentNode} [root=document] 查询根节点
 * @returns {any}
 */
const $ = (sel, root = document) => root.querySelector(sel);

/**
 * 查询多个元素并返回数组。
 * @param {string} sel CSS 选择器
 * @param {ParentNode} [root=document] 查询根节点
 * @returns {any[]}
 */
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/**
 * 创建带 class 与可选属性的元素。
 * @param {string} tag 标签名
 * @param {string} [cls] class 字符串
 * @param {Record<string, string>} [attrs] 属性
 * @returns {HTMLElement}
 */
function el(tag, cls, attrs) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (attrs) for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  return node;
}

/**
 * 将数值限制在区间内。
 * @param {number} v 数值
 * @param {number} lo 下限
 * @param {number} hi 上限
 * @returns {number}
 */
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

/**
 * 根据 LINKS 配置启用或禁用 Paper / Code 按钮。
 */
function initLinks() {
  for (const a of $$('[data-link]')) {
    const url = LINKS[a.dataset.link];
    if (url) {
      a.href = url;
      continue;
    }
    a.classList.add('pending');
    a.setAttribute('aria-disabled', 'true');
    a.title = 'Coming soon';
    a.removeAttribute('target');
    a.addEventListener('click', (e) => e.preventDefault());
  }
}

/**
 * 深浅色主题切换，并把选择保存到 localStorage。
 */
function initTheme() {
  const btn = $('#theme-toggle');
  if (!btn) return;
  const root = document.documentElement;
  const sync = () => {
    const dark = root.dataset.theme === 'dark';
    btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  };
  btn.hidden = false;
  sync();
  btn.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem('foleystream-theme', root.dataset.theme);
    } catch (error) {}
    sync();
  });
}

/**
 * 顶栏：滚动后显示分隔线，标题滚出视口后显示品牌标识。
 */
function initTopbar() {
  const bar = $('#topbar');
  const title = $('.article-head h1');
  const onScroll = () => bar.classList.toggle('scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  new IntersectionObserver(([entry]) => bar.classList.toggle('show-brand', !entry.isIntersecting), {
    rootMargin: '-60px 0px 0px 0px',
  }).observe(title);
}

/**
 * 侧边目录：高亮当前阅读位置所在的章节。
 */
function initToc() {
  const links = $$('.toc a');
  const sections = links.map((a) => $(a.getAttribute('href'))).filter(Boolean);
  const setActive = (id) => {
    for (const a of links) a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
  };
  const update = () => {
    const y = window.innerHeight * 0.3;
    let current = sections[0];
    for (const s of sections) if (s.getBoundingClientRect().top <= y) current = s;
    setActive(current.id);
  };
  update();
  window.addEventListener('scroll', update, { passive: true });
}

/**
 * 秒数格式化为 “m:ss” 或 “N s”。
 * @param {number} s 秒数
 * @returns {string}
 */
function fmtDuration(s) {
  return s >= 60 ? `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}` : `${s} s`;
}

/**
 * 在频谱上使用的 magma 色表（256 级）。
 * @returns {Uint8ClampedArray} 长度 256×3 的 RGB 数组
 */
function buildMagma() {
  const stops = [
    [0, [0, 0, 4]],
    [0.13, [28, 16, 68]],
    [0.25, [79, 18, 123]],
    [0.38, [129, 37, 129]],
    [0.5, [181, 54, 122]],
    [0.63, [229, 80, 100]],
    [0.75, [251, 135, 97]],
    [0.88, [254, 194, 135]],
    [1, [252, 253, 191]],
  ];
  const lut = new Uint8ClampedArray(256 * 3);
  for (let i = 0; i < 256; i++) {
    const t = i / 255;
    let j = 0;
    while (j < stops.length - 2 && t > stops[j + 1][0]) j++;
    const [t0, c0] = stops[j];
    const [t1, c1] = stops[j + 1];
    const f = (t - t0) / (t1 - t0);
    for (let c = 0; c < 3; c++) lut[i * 3 + c] = c0[c] + (c1[c] - c0[c]) * f;
  }
  return lut;
}

/**
 * 主播放器下方的实时滚动频谱，用 Web Audio 分析当前播放的生成音频。
 */
class LiveSpectrogram {
  /**
   * @param {HTMLVideoElement} video 被分析的视频元素
   * @param {HTMLCanvasElement} canvas 绘制用画布
   * @param {HTMLElement} idle 未播放时的提示元素
   */
  constructor(video, canvas, idle) {
    this.video = video;
    this.canvas = canvas;
    this.idle = idle;
    this.g = canvas.getContext('2d');
    this.lut = buildMagma();
    this.running = false;
    this.ctx = null;
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  /**
   * file:// 下媒体被视为跨源，接入 Web Audio 会导致输出静音，因此只在 http(s) 下启用。
   * @returns {boolean}
   */
  static supported() {
    return /^https?:$/.test(location.protocol) && !!(window.AudioContext || window.webkitAudioContext);
  }

  /** 按容器尺寸与像素比重设画布并清空。 */
  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.round(this.canvas.clientWidth * dpr));
    const h = Math.max(1, Math.round(this.canvas.clientHeight * dpr));
    if (w === this.canvas.width && h === this.canvas.height) return;
    this.canvas.width = w;
    this.canvas.height = h;
    this.column = this.g.createImageData(1, h);
    this.clear();
  }

  /** 清空画布。 */
  clear() {
    this.g.fillStyle = '#07050d';
    this.g.fillRect(0, 0, this.canvas.width, this.canvas.height);
  }

  /** 首次播放时建立音频图：video → analyser → 扬声器。 */
  ensureGraph() {
    if (this.ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    this.ctx = new AC();
    const source = this.ctx.createMediaElementSource(this.video);
    this.analyser = this.ctx.createAnalyser();
    this.analyser.fftSize = 2048;
    this.analyser.smoothingTimeConstant = 0.15;
    this.analyser.minDecibels = -95;
    this.analyser.maxDecibels = -20;
    source.connect(this.analyser);
    this.analyser.connect(this.ctx.destination);
    this.bins = new Uint8Array(this.analyser.frequencyBinCount);
    this.binHz = this.ctx.sampleRate / this.analyser.fftSize;
  }

  /** 开始绘制。 */
  start() {
    try {
      this.ensureGraph();
    } catch (error) {
      return;
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
    this.idle.hidden = true;
    if (this.running) return;
    this.running = true;
    const tick = () => {
      if (!this.running) return;
      this.draw();
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /** 停止绘制（保留已有画面）。 */
  stop() {
    this.running = false;
  }

  /** 左移画布并在右侧绘制一列新的频谱（对数频率轴 40 Hz–16 kHz）。 */
  draw() {
    const { canvas, g, column, lut } = this;
    const w = canvas.width;
    const h = canvas.height;
    const step = Math.max(1, Math.round(w / 900));
    this.analyser.getByteFrequencyData(this.bins);
    g.drawImage(canvas, -step, 0);
    const fmin = 40;
    const fmax = Math.min(16000, this.ctx.sampleRate / 2);
    const px = column.data;
    for (let y = 0; y < h; y++) {
      const t = 1 - y / (h - 1);
      const f = fmin * Math.pow(fmax / fmin, t);
      const bin = Math.min(this.bins.length - 1, Math.round(f / this.binHz));
      const v = Math.round(Math.pow(this.bins[bin] / 255, 1.25) * 255);
      const o = y * 4;
      px[o] = lut[v * 3];
      px[o + 1] = lut[v * 3 + 1];
      px[o + 2] = lut[v * 3 + 2];
      px[o + 3] = 255;
    }
    for (let x = w - step; x < w; x++) g.putImageData(column, x, 0);
  }
}

/**
 * 首页概览视频：封面播放按钮、播完后的 “再看一遍”，并保证它与页面上其他视频不会同时出声。
 */
function initOverview() {
  const video = $('#overview-video');
  const overlay = $('#overview-overlay');
  if (!video || !overlay) return;
  const label = $('.play-label', overlay);
  const others = $$('video').filter((v) => v !== video);
  video.controls = false;

  overlay.addEventListener('click', () => {
    overlay.hidden = true;
    video.play().catch(() => (overlay.hidden = false));
  });
  video.addEventListener('play', () => {
    overlay.hidden = true;
    video.controls = true;
    for (const v of others) v.pause();
  });
  video.addEventListener('ended', () => {
    label.textContent = 'Watch again';
    video.controls = false;
    overlay.hidden = false;
  });
  for (const v of others) v.addEventListener('play', () => video.pause());
}

/**
 * 案例画廊：主播放器、缩略图列表与 “播放下一个” 逻辑。
 */
function initGallery() {
  const video = $('#feature-video');
  const overlay = $('#play-overlay');
  const label = $('.play-label', overlay);
  const rail = $('#rail');
  let index = 0;
  let nextOnClick = false;

  const total = CASES.reduce((s, c) => s + c.duration, 0);
  $('#rail-note').textContent = `${CASES.length} cases · ${Math.floor(total / 60)} min ${
    total % 60
  } s of generated audio · click a thumbnail to switch`;

  const thumbs = CASES.map((c, i) => {
    const b = el('button', 'thumb', { type: 'button', role: 'listitem', 'aria-label': `${c.title}, ${c.tag}` });
    b.innerHTML = `<span class="thumb-img"><img src="assets/posters/${c.id}.jpg" alt="" loading="lazy" width="960" height="540" /><span class="thumb-now">Now playing</span><span class="thumb-dur">${fmtDuration(
      c.duration,
    )}</span></span><span class="thumb-title">${c.title}</span><span class="thumb-tag">${c.tag}</span>`;
    b.addEventListener('click', () => select(i, true));
    rail.appendChild(b);
    return b;
  });

  let spectro = null;
  const spectroBox = $('#spectro');
  if (LiveSpectrogram.supported()) {
    spectroBox.hidden = false;
    spectro = new LiveSpectrogram(video, $('#spectro-canvas'), $('#spectro-idle'));
  }

  /**
   * 切换到第 i 个案例。
   * @param {number} i 案例下标
   * @param {boolean} autoplay 是否立即播放（由用户点击触发时允许带声音播放）
   */
  function select(i, autoplay) {
    index = i;
    const c = CASES[i];
    video.poster = `assets/posters/${c.id}.jpg`;
    video.src = `assets/videos/${c.id}.mp4`;
    $('#case-title').textContent = c.title;
    $('#case-meta').textContent = `${c.tag} · ${fmtDuration(c.duration)}`;
    $('#case-desc').textContent = c.desc;
    $('#case-count').textContent = `${i + 1} / ${CASES.length}`;
    thumbs.forEach((t, j) => t.setAttribute('aria-current', String(j === i)));
    nextOnClick = false;
    label.textContent = 'Play with sound';
    if (autoplay) {
      overlay.hidden = true;
      video.play().catch(() => (overlay.hidden = false));
    } else {
      overlay.hidden = false;
    }
  }

  overlay.addEventListener('click', () => {
    if (nextOnClick) {
      select((index + 1) % CASES.length, true);
      return;
    }
    overlay.hidden = true;
    video.play().catch(() => (overlay.hidden = false));
  });
  video.addEventListener('play', () => {
    overlay.hidden = true;
    if (spectro) spectro.start();
  });
  video.addEventListener('pause', () => spectro && spectro.stop());
  video.addEventListener('ended', () => {
    const next = CASES[(index + 1) % CASES.length];
    nextOnClick = true;
    label.textContent = `Next: ${next.title}`;
    overlay.hidden = false;
  });

  select(0, false);
}

/**
 * “逐块流式” 对比动画：FoleyStream 因果生成 vs 双向离线模型。
 */
function initStreamDemo() {
  const N = 8;
  const L = 5;
  const HOLD = 0.12;
  const END = N + 1 + HOLD + 0.4;
  const causal = $('#st-causal');
  const offline = $('#st-offline');
  const axis = $('#st-axis');
  const audio = $('#st-audio');
  const playBtn = $('#st-play');
  const soundBtn = $('#st-sound');
  const clock = $('#st-clock');
  const causalStat = $('#st-causal-stat');
  const offlineStat = $('#st-offline-stat');

  /**
   * 生成一个视觉块缩略图。
   * @param {number} k 块下标
   * @returns {HTMLElement}
   */
  const makeVis = (k) => {
    const t = el('div', 'tile-vis');
    t.innerHTML = `<img src="assets/frames/sf-${k}.jpg" alt="" loading="lazy" /><i class="veil"></i><span class="tag">v${SUP[k]}</span>`;
    return t;
  };

  /**
   * 生成波形柱条容器。
   * @param {number[]} values 0–1 的幅度
   * @returns {HTMLElement}
   */
  const makeBars = (values) => {
    const bars = el('span', 'bars');
    values.forEach((v, j) => {
      const b = el('b');
      b.style.setProperty('--h', String(v));
      b.style.setProperty('--j', String(j));
      bars.appendChild(b);
    });
    return bars;
  };

  const cache = el('div', 'cache');
  cache.innerHTML = '<span>Multi-Modal Cache</span>';
  causal.appendChild(cache);
  const cVis = [];
  const cAud = [];
  for (let k = 0; k < N; k++) {
    const v = makeVis(k);
    v.style.gridColumn = String(k + 1);
    const a = el('div', 'tile-aud');
    a.style.gridColumn = String(k + 1);
    a.appendChild(makeBars(ENVELOPE.slice(k * 20, k * 20 + 20)));
    a.insertAdjacentHTML('beforeend', `<span class="tag">a${SUP[k]}</span><i class="playhead"></i>`);
    causal.append(v, a);
    cVis.push(v);
    cAud.push(a);
  }

  const oVis = [];
  for (let k = 0; k < N; k++) {
    const v = makeVis(k);
    v.style.gridColumn = String(k + 1);
    offline.appendChild(v);
    oVis.push(v);
  }
  const offAud = el('div', 'off-aud');
  offAud.appendChild(makeBars(ENVELOPE.filter((_, i) => i % 2 === 0)));
  offAud.insertAdjacentHTML(
    'beforeend',
    '<i class="wait"></i><span class="wait-label">Waiting for the full clip…</span>',
  );
  offline.appendChild(offAud);

  for (let k = 0; k <= N; k++) {
    const s = el('span');
    s.textContent = `${k} s`;
    axis.appendChild(s);
  }

  /** 根据实际布局把时间轴刻度对齐到块边界。 */
  const layoutAxis = () => {
    const base = axis.getBoundingClientRect().left;
    const r = cVis.map((v) => v.getBoundingClientRect());
    $$('span', axis).forEach((s, k) => {
      let x;
      if (k === 0) x = r[0].left;
      else if (k === N) x = r[N - 1].right;
      else x = (r[k - 1].right + r[k].left) / 2;
      s.style.left = `${x - base}px`;
    });
  };

  /**
   * 把缓存框放到第 a..b 列（含）。
   * @param {number} a 起始块
   * @param {number} b 结束块
   */
  const placeCache = (a, b) => {
    const base = causal.getBoundingClientRect().left;
    const r0 = cVis[a].getBoundingClientRect();
    const r1 = cVis[b].getBoundingClientRect();
    cache.style.left = `${r0.left - base - 4}px`;
    cache.style.width = `${r1.right - r0.left + 8}px`;
  };

  let T = 0;
  let playing = false;
  let last = 0;
  let audioStarted = false;

  /**
   * 渲染时刻 t 的状态。
   * @param {number} t 视频流已到达的秒数
   */
  const render = (t) => {
    clock.textContent = `${Math.min(t, N).toFixed(1)} s`;
    for (let k = 0; k < N; k++) {
      const p = clamp(t - k, 0, 1);
      for (const v of [cVis[k], oVis[k]]) {
        v.style.setProperty('--p', p.toFixed(3));
        v.classList.toggle('arriving', p > 0 && p < 1);
        v.classList.toggle('arrived', p >= 1);
      }
    }

    const current = Math.floor(t) - 1;
    const at = t - 1 - HOLD;
    const playingK = at >= 0 && at < N ? Math.floor(at) : -1;
    for (let k = 0; k < N; k++) {
      const a = cAud[k];
      a.classList.toggle('out', t >= k + 1 + HOLD);
      a.classList.toggle('gen', k === current && current < N);
      a.classList.toggle('playing', k === playingK);
      if (k === playingK) a.style.setProperty('--ph', (at - k).toFixed(3));
    }
    if (current >= 1 && current < N) {
      placeCache(Math.max(0, current - L), current - 1);
      cache.classList.add('on');
      $('span', cache).textContent = `Multi-Modal Cache · ${Math.min(current, L)} / L = ${L}`;
    } else {
      cache.classList.remove('on');
    }
    causalStat.textContent = `Audio out: ${clamp(at, 0, N).toFixed(1)} s`;

    offAud.style.setProperty('--w', clamp(t / N, 0, 1).toFixed(3));
    offAud.classList.toggle('out', t >= N);
    offlineStat.textContent = t >= N ? `Audio out: ${N.toFixed(1)} s, all at once` : 'Audio out: 0.0 s';
  };

  /**
   * 更新播放按钮的图标与文字。
   * @param {boolean} isPlaying 是否正在播放
   */
  const setPlayUi = (isPlaying) => {
    $('use', playBtn).setAttribute('href', isPlaying ? '#i-pause' : '#i-play');
    $('span', playBtn).textContent = isPlaying ? 'Pause' : 'Play';
  };

  const soundOn = () => soundBtn.getAttribute('aria-pressed') === 'true';

  /** 在声音开启时按当前时刻对齐并播放音频片段。 */
  const syncAudio = () => {
    const at = T - 1 - HOLD;
    if (!soundOn() || !playing || at < 0 || at >= N) {
      if (!audio.paused) audio.pause();
      audioStarted = false;
      return;
    }
    if (!audioStarted) {
      audio.currentTime = at;
      audio.play().catch(() => {});
      audioStarted = true;
    }
  };

  /**
   * 动画帧。
   * @param {number} now rAF 时间戳
   */
  const frame = (now) => {
    if (!playing) return;
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    if (audioStarted && !audio.paused && !audio.ended) T = 1 + HOLD + audio.currentTime;
    else T += dt;
    syncAudio();
    render(T);
    if (T >= END) {
      playing = false;
      audio.pause();
      audioStarted = false;
      setPlayUi(false);
      return;
    }
    requestAnimationFrame(frame);
  };

  /** 开始或继续播放。 */
  const play = () => {
    if (T >= END) T = 0;
    playing = true;
    audioStarted = false;
    last = performance.now();
    setPlayUi(true);
    requestAnimationFrame(frame);
  };

  /** 暂停。 */
  const pause = () => {
    playing = false;
    audio.pause();
    audioStarted = false;
    setPlayUi(false);
  };

  playBtn.addEventListener('click', () => (playing ? pause() : play()));
  $('#st-replay').addEventListener('click', () => {
    pause();
    T = 0;
    render(T);
    play();
  });
  soundBtn.addEventListener('click', () => {
    const on = !soundOn();
    soundBtn.setAttribute('aria-pressed', String(on));
    $('span', soundBtn).textContent = on ? 'Sound on' : 'Sound off';
    audioStarted = false;
    if (on && !playing) {
      T = 0;
      play();
    }
  });

  window.addEventListener('resize', () => {
    layoutAxis();
    render(T);
  });
  layoutAxis();
  render(reducedMotion ? END : 0);
  if (reducedMotion) T = END;

  let started = false;
  new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting && !started && !reducedMotion) {
        started = true;
        layoutAxis();
        play();
      }
    },
    { threshold: 0.55 },
  ).observe($('#stream'));
}

/**
 * 测试时扩展（ITS）双设备流水线示意图。
 */
function initTts() {
  const panel = $('#tts-panel');
  const body = $('#tts-body');
  const note = $('#tts-note');
  const SPAN = 33;
  const U = 8;
  const pct = (x) => `${(x / SPAN) * 100}%`;

  body.innerHTML = `
    <div class="tts-lane"><div class="tts-lane-label"><strong>GPU 0</strong><span>causal video model</span></div><div class="tts-track" id="tts-video"></div></div>
    <div class="tts-lane"><div class="tts-lane-label"><strong>GPU 1</strong><span>FoleyStream</span></div><div class="tts-track" id="tts-audio"></div></div>
    <div class="tts-axis" id="tts-axis"></div>`;
  const vTrack = $('#tts-video', body);
  const aTrack = $('#tts-audio', body);
  const axis = $('#tts-axis', body);

  /**
   * 在轨道上添加一个条块。
   * @param {HTMLElement} track 轨道
   * @param {string} cls class
   * @param {number} x0 起点（时间单位）
   * @param {number} w 宽度（时间单位）
   * @param {string} html 内容
   * @param {{top?: number, height?: number}} [box] 纵向位置
   */
  const bar = (track, cls, x0, w, html, box) => {
    const b = el('div', `tts-bar ${cls}`);
    b.style.left = pct(x0);
    b.style.width = pct(w);
    if (box) {
      b.style.top = `${box.top}px`;
      b.style.height = `${box.height}px`;
    }
    b.innerHTML = html;
    track.appendChild(b);
  };

  for (let k = 0; k < 4; k++) bar(vTrack, 'video', k * U + 0.15, U - 0.3, `render v${SUP[k]}`);
  for (let k = 1; k <= 4; k++) {
    const s = el('span');
    s.style.left = `calc(${pct(k * U)})`;
    s.innerHTML = `v${SUP[k - 1]} ready`;
    axis.appendChild(s);
  }

  const notes = {
    single:
      'One sample per chunk: audio for v<sup>k</sup> is done in about an eighth of the interval, and then the audio GPU waits.',
    its: 'Best of 4: four candidates fill the slack, the reward <i>R</i> keeps the best one, and it is emitted before v<sup>k+1</sup> is ready.',
  };
  const winners = [2, 0, 3];

  /**
   * 按模式重绘 GPU 1 轨道。
   * @param {'single' | 'its'} mode 采样模式
   */
  const render = (mode) => {
    panel.dataset.mode = mode;
    for (const b of $$('.seg button', panel)) b.setAttribute('aria-pressed', String(b.dataset.mode === mode));
    note.innerHTML = notes[mode];
    aTrack.innerHTML = '';
    for (let k = 1; k <= 3; k++) {
      const x = k * U;
      const h = el('i', 'tts-handoff');
      h.style.left = pct(x);
      aTrack.appendChild(h);
      if (mode === 'single') {
        bar(aTrack, 'cand', x + 0.1, 0.9, `a${SUP[k - 1]}`, { top: 12, height: 40 });
        bar(aTrack, 'idle', x + 1.1, U - 1.25, 'idle');
      } else {
        for (let m = 0; m < 4; m++) {
          const win = m === winners[k - 1];
          bar(aTrack, `cand${win ? '' : ' loser'}`, x + 0.1, 3.9, win ? '✓' : '', {
            top: 4 + m * 14.5,
            height: 12,
          });
        }
        bar(aTrack, 'pick', x + 4.1, 1.1, `a${SUP[k - 1]}`);
        bar(aTrack, 'idle', x + 5.3, U - 5.45, 'slack');
      }
    }
  };

  for (const b of $$('.seg button', panel)) b.addEventListener('click', () => render(b.dataset.mode));
  render('its');
}

/**
 * 主结果的分面柱状图（表 1）。
 */
function initCharts() {
  const host = $('#charts');
  const methods = [
    { name: 'MMAudio-L', cls: '' },
    { name: 'ThinkSound', cls: '' },
    { name: 'HY-Foley', cls: '' },
    { name: 'Ours', cls: 'ours' },
    { name: 'Ours + ITS', cls: 'its' },
  ];
  const metrics = [
    { title: 'IS', sub: 'audio quality · higher is better', v: [17.19, 11.83, 15.06, 16.81, 17.35] },
    { title: 'IB-Score', sub: 'semantic consistency · higher is better', v: [0.3, 0.26, 0.34, 0.37, 0.38] },
    { title: 'DeSync', sub: 'temporal offset · lower is better', v: [0.51, 0.57, 0.55, 0.47, 0.45], low: true },
    { title: 'CLAP', sub: 'text–audio alignment · higher is better', v: [0.23, 0.19, 0.22, 0.24, 0.25] },
    { title: 'MOS-Q', sub: 'human rating: quality · higher is better', v: [3.28, 3.02, 3.42, 4.07, 4.15] },
    { title: 'MOS-S', sub: 'human rating: semantics · higher is better', v: [3.04, 3.32, 3.65, 4.28, 4.37] },
    { title: 'MOS-T', sub: 'human rating: timing · higher is better', v: [3.15, 3.26, 3.54, 4.21, 4.3] },
    {
      title: 'Runtime',
      sub: 'seconds · lower is better',
      v: [3.2, 2.8, 15.1, 3.8, 15.2],
      low: true,
      digits: 1,
      unit: ' s',
    },
  ];
  for (const m of metrics) {
    const card = el('div', 'chart');
    card.innerHTML = `<h3>${m.title}</h3><span class="chart-sub">${m.sub}</span>`;
    const max = Math.max(...m.v);
    const best = m.low ? Math.min(...m.v) : Math.max(...m.v);
    m.v.forEach((v, i) => {
      const row = el('div', `bar-row ${methods[i].cls}${v === best ? ' best' : ''}`);
      row.innerHTML = `<span class="bar-name">${methods[i].name}</span><span class="bar-track"><i style="--w:${(
        (v / max) *
        0.98
      ).toFixed(3)};--d:${i}"></i></span><span class="bar-val">${v.toFixed(m.digits ?? 2)}${m.unit ?? ''}</span>`;
      card.appendChild(row);
    });
    host.appendChild(card);
  }
  if (reducedMotion) {
    host.classList.add('shown');
    return;
  }
  const io = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      host.classList.add('shown');
      io.disconnect();
    },
    { threshold: 0.25 },
  );
  io.observe(host);
}

/**
 * BibTeX 复制按钮。
 */
function initCopy() {
  for (const btn of $$('[data-copy]')) {
    btn.addEventListener('click', async () => {
      const text = $(`#${btn.dataset.copy}`).textContent;
      try {
        await navigator.clipboard.writeText(text);
      } catch (error) {
        const range = document.createRange();
        range.selectNodeContents($(`#${btn.dataset.copy}`));
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        document.execCommand('copy');
        sel.removeAllRanges();
      }
      btn.classList.add('done');
      $('span', btn).textContent = 'Copied';
      setTimeout(() => {
        btn.classList.remove('done');
        $('span', btn).textContent = 'Copy';
      }, 1600);
    });
  }
}

/**
 * 点击论文图片后在对话框中放大显示。
 */
function initLightbox() {
  const dialog = $('#lightbox');
  const img = $('#lightbox-img');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  for (const btn of $$('.zoomable')) {
    btn.addEventListener('click', () => {
      const src = $('img', btn);
      img.src = src.currentSrc || src.src;
      img.alt = src.alt;
      dialog.showModal();
    });
  }
  $('.lightbox-close', dialog).addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
}

initLinks();
initTheme();
initTopbar();
initToc();
initOverview();
initGallery();
initStreamDemo();
initTts();
initCharts();
initCopy();
initLightbox();
