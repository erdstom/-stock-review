/* ============================================
   Stock Review — Shared Utilities (Static Version)
   GitHub Pages compatible — localStorage + public APIs
   ============================================
   数据隔离策略：
   - 所有用户数据存储在浏览器 localStorage 中
   - 每个浏览器拥有完全独立的数据空间
   - 数据永远不会离开用户设备
   - 无服务器、无数据库、无用户追踪
   ============================================ */

/* ── Config ── */
const CONFIG = {
  // localStorage 键名前缀（每个浏览器独立）
  STORAGE_PREFIX: 'sr_',
  // 行情 API（腾讯财经，仅用于获取公开行情，不传输用户数据）
  QUOTE_API: 'https://qt.gtimg.cn/q=',
  // 版本号
  VERSION: '2.6-static',
};

/* ── Browser Isolation ID ── */
// 每个浏览器生成唯一 ID，确保数据完全隔离
const BrowserID = {
  get() {
    let id = localStorage.getItem(CONFIG.STORAGE_PREFIX + 'browser_id');
    if (!id) {
      id = 'browser_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
      localStorage.setItem(CONFIG.STORAGE_PREFIX + 'browser_id', id);
    }
    return id;
  },
};

/* ── Built-in Stock List (for search) ── */
const STOCK_LIST = [
  { code: 'sh600519', name: '贵州茅台', market: 'sh' },
  { code: 'sh601318', name: '中国平安', market: 'sh' },
  { code: 'sh600036', name: '招商银行', market: 'sh' },
  { code: 'sh600276', name: '恒瑞医药', market: 'sh' },
  { code: 'sh601166', name: '兴业银行', market: 'sh' },
  { code: 'sh600030', name: '中信证券', market: 'sh' },
  { code: 'sh600900', name: '长江电力', market: 'sh' },
  { code: 'sh601398', name: '工商银行', market: 'sh' },
  { code: 'sh600887', name: '伊利股份', market: 'sh' },
  { code: 'sh600809', name: '山西汾酒', market: 'sh' },
  { code: 'sh601012', name: '隆基绿能', market: 'sh' },
  { code: 'sh603259', name: '药明康德', market: 'sh' },
  { code: 'sh688981', name: '中芯国际', market: 'sh' },
  { code: 'sh600585', name: '海螺水泥', market: 'sh' },
  { code: 'sh601888', name: '中国中免', market: 'sh' },
  { code: 'sh600031', name: '三一重工', market: 'sh' },
  { code: 'sh601899', name: '紫金矿业', market: 'sh' },
  { code: 'sh600436', name: '片仔癀', market: 'sh' },
  { code: 'sz000651', name: '格力电器', market: 'sz' },
  { code: 'sz000858', name: '五粮液', market: 'sz' },
  { code: 'sz000333', name: '美的集团', market: 'sz' },
  { code: 'sz002714', name: '牧原股份', market: 'sz' },
  { code: 'sz300750', name: '宁德时代', market: 'sz' },
  { code: 'sz002594', name: '比亚迪', market: 'sz' },
  { code: 'sz300059', name: '东方财富', market: 'sz' },
  { code: 'sz000568', name: '泸州老窖', market: 'sz' },
  { code: 'sz002304', name: '洋河股份', market: 'sz' },
  { code: 'sz300015', name: '爱尔眼科', market: 'sz' },
  { code: 'sz002475', name: '立讯精密', market: 'sz' },
  { code: 'sz000725', name: '京东方A', market: 'sz' },
  { code: 'sz300274', name: '阳光电源', market: 'sz' },
  { code: 'sz002352', name: '顺丰控股', market: 'sz' },
  { code: 'sz300760', name: '迈瑞医疗', market: 'sz' },
  { code: 'sz002049', name: '紫光国微', market: 'sz' },
  { code: 'sh688036', name: '传音控股', market: 'sh' },
  { code: 'sh600745', name: '闻泰科技', market: 'sh' },
  { code: 'sz002230', name: '科大讯飞', market: 'sz' },
  { code: 'sz300498', name: '温氏股份', market: 'sz' },
  { code: 'sh601919', name: '中远海控', market: 'sh' },
  { code: 'sh600050', name: '中国联通', market: 'sh' },
  { code: 'sh601628', name: '中国人寿', market: 'sh' },
  { code: 'sh600000', name: '浦发银行', market: 'sh' },
  { code: 'sh600016', name: '民生银行', market: 'sh' },
  { code: 'sh601668', name: '中国建筑', market: 'sh' },
  { code: 'sh601857', name: '中国石油', market: 'sh' },
  { code: 'sh600028', name: '中国石化', market: 'sh' },
  { code: 'sh601088', name: '中国神华', market: 'sh' },
  { code: 'sh600010', name: '包钢股份', market: 'sh' },
  { code: 'sz000001', name: '平安银行', market: 'sz' },
  { code: 'sz000002', name: '万科A', market: 'sz' },
  { code: 'sz002415', name: '海康威视', market: 'sz' },
  { code: 'sz300124', name: '汇川技术', market: 'sz' },
  { code: 'sh688111', name: '金山办公', market: 'sh' },
  { code: 'sh603501', name: '韦尔股份', market: 'sh' },
  { code: 'sz002371', name: '北方华创', market: 'sz' },
  { code: 'sz300408', name: '三环集团', market: 'sz' },
  { code: 'sh600438', name: '通威股份', market: 'sh' },
  { code: 'sz002241', name: '歌尔股份', market: 'sz' },
  { code: 'sh601138', name: '工业富联', market: 'sh' },
  { code: 'sz000977', name: '浪潮信息', market: 'sz' },
];

/* ── Data Layer (localStorage) ── */
const Store = {
  _key(name) { return CONFIG.STORAGE_PREFIX + name; },

  get(name, fallback = null) {
    try {
      const raw = localStorage.getItem(this._key(name));
      return raw ? JSON.parse(raw) : fallback;
    } catch { return fallback; }
  },

  set(name, value) {
    try {
      localStorage.setItem(this._key(name), JSON.stringify(value));
    } catch (e) { console.error('[Store] save failed:', e); }
  },

  remove(name) {
    localStorage.removeItem(this._key(name));
  },

  // 清除所有应用数据
  clearAll() {
    const keys = Object.keys(localStorage).filter(k => k.startsWith(CONFIG.STORAGE_PREFIX));
    keys.forEach(k => localStorage.removeItem(k));
    return keys.length;
  },

  // 获取所有应用数据大小
  getSize() {
    let total = 0;
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith(CONFIG.STORAGE_PREFIX)) {
        total += (localStorage.getItem(key) || '').length;
      }
    }
    return total;
  },
};

/* ── Data Export/Import (用户数据备份) ── */
const DataBackup = {
  // 导出所有数据为 JSON
  exportAll() {
    const data = {
      version: CONFIG.VERSION,
      exportDate: new Date().toISOString(),
      browserId: BrowserID.get(),
      watchlist: WatchlistAPI.getAll(),
      pool: PoolAPI.get(),
      reports: ReportsAPI.getAll(),
    };
    return JSON.stringify(data, null, 2);
  },

  // 下载导出文件
  downloadBackup() {
    const json = this.exportAll();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `stock-review-backup-${new Date().toISOString().slice(0,10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  },

  // 导入数据
  importData(jsonString) {
    try {
      const data = JSON.parse(jsonString);
      if (!data.version) throw new Error('无效的备份文件');

      if (data.watchlist) WatchlistAPI.save(data.watchlist);
      if (data.pool) PoolAPI.save(data.pool);
      if (data.reports) ReportsAPI.save(data.reports);

      return { success: true, message: '数据导入成功' };
    } catch (e) {
      return { success: false, message: '导入失败：' + e.message };
    }
  },
};

/* ── Watchlist API ── */
const WatchlistAPI = {
  getAll() {
    return Store.get('watchlist', [
      { code: 'sh600519', name: '贵州茅台', market: 'sh' },
      { code: 'sz000651', name: '格力电器', market: 'sz' },
      { code: 'sz300750', name: '宁德时代', market: 'sz' },
    ]);
  },

  save(list) {
    Store.set('watchlist', list);
  },

  add(stock) {
    const list = this.getAll();
    if (list.find(s => s.code === stock.code)) {
      throw new Error('已在自选中');
    }
    list.push(stock);
    this.save(list);
    return list;
  },

  remove(code) {
    const list = this.getAll().filter(s => s.code !== code);
    this.save(list);
    return list;
  },
};

/* ── Pool API ── */
const PoolAPI = {
  get() {
    return Store.get('pool', { tracking: [], daily_top5: [], dropped: [] });
  },

  save(pool) {
    Store.set('pool', pool);
  },

  dismiss(code) {
    const pool = this.get();
    const stock = pool.tracking.find(s => s.code === code);
    if (stock) {
      pool.dropped.push({
        ...stock,
        dropped_date: new Date().toISOString().slice(0, 10),
        reason: '手动淘汰',
      });
      pool.tracking = pool.tracking.filter(s => s.code !== code);
      this.save(pool);
    }
    return pool;
  },
};

/* ── Reports API ── */
const ReportsAPI = {
  getAll() {
    return Store.get('reports', []);
  },

  save(reports) {
    Store.set('reports', reports);
  },

  add(report) {
    const list = this.getAll();
    list.unshift(report);
    this.save(list);
    return list;
  },

  remove(filename) {
    const list = this.getAll().filter(r => r.filename !== filename);
    this.save(list);
    return list;
  },
};

/* ── Stock Quote API ── */
const QuoteAPI = {
  // 腾讯行情接口（仅获取公开行情数据，不传输用户信息）
  async fetchTencent(codes) {
    if (!codes || codes.length === 0) return [];
    const url = CONFIG.QUOTE_API + codes.join(',');
    try {
      const resp = await fetch(url);
      const text = await resp.text();
      return this._parseTencent(text);
    } catch (e) {
      console.warn('[QuoteAPI] Tencent fetch failed:', e);
      return [];
    }
  },

  _parseTencent(text) {
    const results = [];
    const lines = text.split('\n').filter(l => l.trim());
    for (const line of lines) {
      const match = line.match(/v_(\w+)="(.+)"/);
      if (!match) continue;
      const code = match[1];
      const parts = match[2].split('~');
      if (parts.length < 50) continue;
      results.push({
        code: code,
        name: parts[1],
        price: parseFloat(parts[3]) || 0,
        change_pct: parseFloat(parts[32]) || 0,
        change: parseFloat(parts[31]) || 0,
        open: parseFloat(parts[5]) || 0,
        high: parseFloat(parts[33]) || 0,
        low: parseFloat(parts[34]) || 0,
        volume: parseFloat(parts[6]) || 0,
        amount: parseFloat(parts[37]) || 0,
        prev_close: parseFloat(parts[4]) || 0,
      });
    }
    return results;
  },

  // 获取自选股行情
  async getWatchlistQuotes() {
    const watchlist = WatchlistAPI.getAll();
    const codes = watchlist.map(s => s.code);
    const quotes = await this.fetchTencent(codes);
    return watchlist.map(stock => {
      const q = quotes.find(q => q.code === stock.code);
      return {
        ...stock,
        price: q?.price || null,
        change_pct: q?.change_pct ?? null,
        amount: q?.amount || null,
        volume: q?.volume || null,
      };
    });
  },

  // 搜索股票（本地模糊匹配）
  searchLocal(query) {
    const q = query.toLowerCase();
    const watchlist = WatchlistAPI.getAll();
    return watchlist.filter(s =>
      s.name.toLowerCase().includes(q) || s.code.toLowerCase().includes(q)
    );
  },
};

/* ── Market Index API ── */
const MarketAPI = {
  INDICES: [
    { code: 'sh000001', name: '上证指数' },
    { code: 'sz399001', name: '深证成指' },
    { code: 'sz399006', name: '创业板指' },
  ],

  async getIndices() {
    const codes = this.INDICES.map(i => i.code);
    const quotes = await QuoteAPI.fetchTencent(codes);
    return this.INDICES.map((idx, i) => {
      const q = quotes.find(q => q.code === idx.code);
      return {
        name: idx.name,
        code: idx.code,
        price: q?.price || 0,
        change_pct: q?.change_pct || 0,
      };
    });
  },

  isMarketOpen() {
    const now = new Date();
    const day = now.getDay();
    if (day === 0 || day === 6) return false;
    const h = now.getHours();
    const m = now.getMinutes();
    const t = h * 60 + m;
    return (t >= 570 && t <= 720) || (t >= 780 && t <= 900);
  },
};

/* ── API Compat Layer (for existing page code) ── */
const API = {
  async get(url) {
    if (url === '/api/watchlist') {
      return { stocks: WatchlistAPI.getAll() };
    }
    if (url === '/api/quotes') {
      const quotes = await QuoteAPI.getWatchlistQuotes();
      return { quotes };
    }
    if (url === '/api/pool') {
      return PoolAPI.get();
    }
    if (url === '/api/reports') {
      const reports = ReportsAPI.getAll();
      return { reports };
    }
    if (url.startsWith('/api/search')) {
      const params = new URLSearchParams(url.split('?')[1]);
      const q = (params.get('q') || '').toLowerCase();
      const results = STOCK_LIST.filter(s =>
        s.name.toLowerCase().includes(q) ||
        s.code.toLowerCase().includes(q) ||
        s.code.replace(/^(sh|sz)/, '').includes(q)
      ).slice(0, 20);
      return { results };
    }
    if (url === '/api/market-indices') {
      const indices = await MarketAPI.getIndices();
      return { indices, market_closed: !MarketAPI.isMarketOpen() };
    }
    if (url === '/api/review/status') {
      return { running: false, last_success: true };
    }
    if (url.startsWith('/api/report?')) {
      const params = new URLSearchParams(url.split('?')[1]);
      const file = params.get('file');
      const reports = ReportsAPI.getAll();
      const report = reports.find(r => r.filename === file);
      if (!report) return { error: '报告不存在' };
      return report;
    }
    console.warn('[API.get] unhandled:', url);
    return {};
  },

  async post(url, body) {
    if (url === '/api/watchlist/add') {
      WatchlistAPI.add(body);
      return { success: true };
    }
    if (url === '/api/send-email') {
      throw new Error('静态版本不支持邮件发送');
    }
    console.warn('[API.post] unhandled:', url);
    return {};
  },

  async del(url) {
    if (url.startsWith('/api/watchlist/')) {
      const code = url.split('/').pop();
      WatchlistAPI.remove(code);
      return { success: true };
    }
    if (url.startsWith('/api/pool/')) {
      const code = url.split('/').pop();
      PoolAPI.dismiss(code);
      return { success: true };
    }
    if (url.startsWith('/api/report/')) {
      const filename = decodeURIComponent(url.split('/').pop());
      ReportsAPI.remove(filename);
      return { success: true };
    }
    console.warn('[API.del] unhandled:', url);
    return {};
  },
};

/* ── Sound Effects ── */
const SFX = {
  _ctx: null,
  _getCtx() {
    if (!this._ctx) this._ctx = new (window.AudioContext || window.webkitAudioContext)();
    return this._ctx;
  },
  success() {
    const ctx = this._getCtx();
    this._play(ctx, 880, 0.08, 0, 0.12);
    this._play(ctx, 1100, 0.12, 0.1, 0.16);
  },
  notify() {
    const ctx = this._getCtx();
    this._play(ctx, 660, 0.08, 0, 0.1);
  },
  error() {
    const ctx = this._getCtx();
    this._play(ctx, 300, 0.12, 0, 0.15);
    this._play(ctx, 220, 0.12, 0.1, 0.15);
  },
  reviewDone() {
    const ctx = this._getCtx();
    this._play(ctx, 523, 0.08, 0, 0.12);
    this._play(ctx, 659, 0.08, 0.12, 0.12);
    this._play(ctx, 784, 0.12, 0.24, 0.16);
  },
  _play(ctx, freq, dur, delay, vol) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(vol, ctx.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime + delay);
    osc.stop(ctx.currentTime + delay + dur + 0.01);
  },
};

/* ── Toast ── */
function showToast(msg, ms = 2500) {
  let el = document.getElementById('toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'toast';
    el.className = 'toast';
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), ms);
}

/* ── Formatters ── */
function formatVol(v) {
  if (!v) return '—';
  v = Number(v);
  if (v >= 1e8) return (v / 1e8).toFixed(2) + '亿';
  if (v >= 1e4) return (v / 1e4).toFixed(0) + '万';
  return String(v);
}

function formatAmount(v) {
  if (!v) return '—';
  v = Number(v);
  if (v >= 1e8) return (v / 1e8).toFixed(2) + '亿';
  if (v >= 1e4) return (v / 1e4).toFixed(0) + '万';
  return String(Math.round(v));
}

function changeClass(val) {
  const n = parseFloat(val);
  if (isNaN(n) || n === 0) return 'text-flat';
  return n > 0 ? 'text-up' : 'text-down';
}

function changeTagClass(val) {
  const n = parseFloat(val);
  if (isNaN(n) || n === 0) return 'flat';
  return n > 0 ? 'up' : 'down';
}

function changeStr(val) {
  const n = parseFloat(val);
  if (isNaN(n)) return '—';
  return (n > 0 ? '+' : '') + n.toFixed(2) + '%';
}

function escapeHtml(text) {
  const d = document.createElement('div');
  d.textContent = text;
  return d.innerHTML;
}

/* ── Market Status ── */
function isMarketOpen() {
  return MarketAPI.isMarketOpen();
}

function updateMarketStatus() {
  const el = document.getElementById('marketStatus');
  const text = document.getElementById('marketStatusText');
  if (!el || !text) return;
  if (isMarketOpen()) {
    el.classList.remove('closed');
    text.textContent = '交易中';
  } else {
    el.classList.add('closed');
    text.textContent = '已休市';
  }
}

/* ── Date ── */
function updateNavDate() {
  const el = document.getElementById('navDate');
  if (!el) return;
  const now = new Date();
  const weekdays = ['日', '一', '二', '三', '四', '五', '六'];
  el.textContent = `${now.getMonth()+1}月${now.getDate()}日 周${weekdays[now.getDay()]}`;
}

/* ── Scroll Animations (Intersection Observer) ── */
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));
}

/* ── Common Init ── */
document.addEventListener('DOMContentLoaded', () => {
  updateMarketStatus();
  updateNavDate();
  setInterval(updateMarketStatus, 60000);
  initScrollAnimations();
  initNavScroll();
  initBackToTop();
  initMobileNav();
  initPrivacyBadge();
});

/* ── Nav Scroll Shadow ── */
function initNavScroll() {
  const nav = document.querySelector('.nav');
  if (!nav) return;
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        nav.classList.toggle('scrolled', window.scrollY > 10);
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

/* ── Back to Top ── */
function initBackToTop() {
  const btn = document.createElement('button');
  btn.className = 'back-to-top';
  btn.innerHTML = '↑';
  btn.setAttribute('aria-label', '返回顶部');
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  document.body.appendChild(btn);

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        btn.classList.toggle('visible', window.scrollY > 400);
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

/* ── Mobile Nav ── */
function initMobileNav() {
  const nav = document.querySelector('.nav');
  const links = document.querySelector('.nav-links');
  if (!nav || !links) return;

  const toggle = document.createElement('button');
  toggle.className = 'nav-toggle';
  toggle.innerHTML = '☰';
  toggle.setAttribute('aria-label', '菜单');
  toggle.addEventListener('click', () => links.classList.toggle('open'));

  const navRight = nav.querySelector('.nav-right');
  if (navRight) nav.insertBefore(toggle, navRight);

  links.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') links.classList.remove('open');
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav')) links.classList.remove('open');
  });
}

/* ── Privacy Badge ── */
function initPrivacyBadge() {
  const footer = document.querySelector('.footer');
  if (!footer) return;

  // 添加隐私标识
  const badge = document.createElement('div');
  badge.style.cssText = 'margin-top:8px;font-size:11px;color:var(--gray-400);';
  badge.innerHTML = '🔒 数据本地存储 · 隔离保护 · 无追踪';
  footer.appendChild(badge);

  // 添加数据管理按钮
  const dataBtn = document.createElement('button');
  dataBtn.textContent = '⚙ 数据管理';
  dataBtn.style.cssText = 'margin-top:8px;padding:4px 12px;font-size:11px;background:var(--gray-100);border:1px solid var(--gray-200);border-radius:6px;cursor:pointer;color:var(--gray-600);font-family:inherit;';
  dataBtn.addEventListener('click', openDataModal);
  footer.appendChild(dataBtn);
}

/* ── Data Management Modal ── */
function openDataModal() {
  // 移除已存在的 modal
  const existing = document.getElementById('dataModal');
  if (existing) existing.remove();

  const sizeKB = (Store.getSize() / 1024).toFixed(1);

  const modal = document.createElement('div');
  modal.id = 'dataModal';
  modal.className = 'modal-overlay open';
  modal.innerHTML = `
    <div class="modal" style="max-width:420px;text-align:left">
      <h3 style="text-align:center">⚙ 数据管理</h3>
      <p style="text-align:center;color:var(--gray-500);font-size:12px;margin-bottom:20px">
        所有数据仅存储在当前浏览器，不同设备/浏览器之间数据完全隔离
      </p>

      <div style="background:var(--gray-50);border-radius:10px;padding:16px;margin-bottom:16px">
        <div style="display:flex;justify-content:space-between;margin-bottom:8px">
          <span style="font-size:13px;color:var(--gray-600)">自选股</span>
          <span style="font-size:13px;font-weight:600">${WatchlistAPI.getAll().length} 只</span>
        </div>
        <div style="display:flex;justify-content:space-between;margin-bottom:8px">
          <span style="font-size:13px;color:var(--gray-600)">追踪池</span>
          <span style="font-size:13px;font-weight:600">${(PoolAPI.get().tracking || []).length} 只</span>
        </div>
        <div style="display:flex;justify-content:space-between;margin-bottom:8px">
          <span style="font-size:13px;color:var(--gray-600)">分析报告</span>
          <span style="font-size:13px;font-weight:600">${ReportsAPI.getAll().length} 份</span>
        </div>
        <div style="display:flex;justify-content:space-between;padding-top:8px;border-top:1px solid var(--gray-200)">
          <span style="font-size:13px;color:var(--gray-600)">数据大小</span>
          <span style="font-size:13px;font-weight:600">${sizeKB} KB</span>
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:8px">
        <button onclick="DataBackup.downloadBackup();showToast('✅ 备份已下载')"
          style="padding:10px;font-size:13px;font-weight:500;background:var(--blue);color:#fff;border:none;border-radius:8px;cursor:pointer;font-family:inherit">
          📥 导出备份
        </button>

        <label style="padding:10px;font-size:13px;font-weight:500;background:var(--gray-100);color:var(--gray-700);border:none;border-radius:8px;cursor:pointer;font-family:inherit;text-align:center;display:block">
          📤 导入备份
          <input type="file" accept=".json" style="display:none" onchange="handleImport(this)">
        </label>

        <button onclick="handleClearAll()"
          style="padding:10px;font-size:13px;font-weight:500;background:var(--red-50);color:var(--red);border:1px solid rgba(255,59,48,0.2);border-radius:8px;cursor:pointer;font-family:inherit">
          🗑 清除所有数据
        </button>

        <button onclick="document.getElementById('dataModal').remove()"
          style="padding:10px;font-size:13px;background:var(--gray-100);color:var(--gray-600);border:none;border-radius:8px;cursor:pointer;font-family:inherit">
          关闭
        </button>
      </div>
    </div>
  `;

  document.body.appendChild(modal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.remove();
  });
}

function handleImport(input) {
  const file = input.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (e) => {
    const result = DataBackup.importData(e.target.result);
    if (result.success) {
      showToast('✅ ' + result.message);
      setTimeout(() => location.reload(), 1000);
    } else {
      showToast('❌ ' + result.message);
    }
  };
  reader.readAsText(file);
}

function handleClearAll() {
  if (!confirm('确定要清除所有数据吗？\n\n此操作将删除：\n- 所有自选股\n- 追踪池数据\n- 分析报告\n\n此操作不可撤销！')) return;

  const count = Store.clearAll();
  showToast(`✅ 已清除 ${count} 项数据`);
  setTimeout(() => location.reload(), 1000);
}

/* ── Sort Utilities ── */
const SortUtil = {
  _state: {},

  init(tableId, onSort) {
    this._state[tableId] = { key: null, dir: 'asc', callback: onSort };
  },

  toggle(tableId, key) {
    const s = this._state[tableId];
    if (!s) return;
    if (s.key === key) {
      s.dir = s.dir === 'asc' ? 'desc' : 'asc';
    } else {
      s.key = key;
      s.dir = 'asc';
    }
    s.callback(s.key, s.dir);
  },

  indicator(tableId, key) {
    const s = this._state[tableId];
    if (!s || s.key !== key) return '';
    return s.dir === 'asc' ? ' ↑' : ' ↓';
  },
};

/* ── Static Badge ── */
function addStaticBadge() {
  const footer = document.querySelector('.footer');
  if (footer) {
    footer.innerHTML = footer.innerHTML.replace(
      'Stock Review v2.6',
      'Stock Review v2.6 Static'
    );
  }
}
document.addEventListener('DOMContentLoaded', addStaticBadge);
