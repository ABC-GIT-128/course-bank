/* 刷题页逻辑（依赖 window.OC 课程数据） */
const COURSE = window.OC.course;
const STATUS = window.OC_STATUS || { questions: {}, courses: {} };

/* 下架的题目不进入练习，但数据仍在，可随时恢复 */
const BANK = window.OC.questions.filter(function (q) {
  const s = STATUS.questions && STATUS.questions[q.id];
  return !(s && s.status === 'hidden');
});

/* 头部信息 */
(function(){
  document.title = COURSE.title + ' · 刷题';
  const n = document.getElementById('cname');
  if(n) n.textContent = COURSE.title;
  const t = document.getElementById('cterm');
  if(t){
    const id = (COURSE.terms || [])[0];
    t.textContent = id ? (COURSE.termLabels && COURSE.termLabels[id] || id) : '';
  }
  /* 课程状态提示（归档 / 下架） */
  const ov = (STATUS.courses && STATUS.courses[COURSE.id]) || null;
  const meta = (window.OC_COURSES || []).filter(function (c) { return c.id === COURSE.id; })[0];
  const st = (ov && ov.status) || (meta && meta.status) || 'active';
  const list = document.getElementById('list');
  if(st === 'archived' && list){
    const b = document.createElement('div');
    b.className = 'banner';
    b.textContent = '这是一门往期课程（' + ((COURSE.terms || [])[0] || '') + '），内容已归档，可能与本学期考试范围不一致。';
    list.parentNode.insertBefore(b, list);
  }
  if(st === 'hidden' && list){
    window.__OC_BLOCKED = true;
    const qs = document.getElementById('qsearchWrap'); if(qs) qs.style.display = 'none';
    list.innerHTML = '<div class="empty">本课程已下架' + (ov && ov.reason ? '（' + esc(ov.reason) + '）' : '') +
      '<br><a href="index.html">返回全部课程</a></div>';
  }
})();


/* ============================ 状态 ============================ */
const LS = 'oc_' + COURSE.id;   // 每门课独立存储，互不干扰
const state = { mode:'all', kind:'all', doc:'all', year:'all', q:'', shuffled:false, seed:1, list:[], rec:{}, wrongSet:{}, open:{} };
const byId = {};
BANK.forEach(q => byId[q.id] = q);
/* 未提交的作答草稿（搜索/切筛选会重绘卡片，先把输入框里的内容存下来） */
let drafts = {};

const $ = s => document.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

/* 题库内容一律当纯文本处理：先转义，再只放行这几个无属性标签。
 * 这样 <img onerror=…> 会原样显示成文本，而 <b> 加粗、<p> 分段仍然保留。 */
const ALLOWED_TAG = /&lt;(\/?)(p|br|b|i|sub|sup)(\/?)&gt;/gi;
const rich = s => esc(s).replace(ALLOWED_TAG, (m, close, tag, slash) => '<' + close + tag.toLowerCase() + slash + '>');
const QT = window.OCQTypes || { meta: t => ({ name: t, chip: t, tag: 't-note' }) };
const TYPE_NAME = new Proxy({ note:'待确认' }, { get: (o, k) => o[k] || QT.meta(k).name });
const TYPE_KEY  = new Proxy({ note:'t-note' }, { get: (o, k) => o[k] || QT.meta(k).tag });

const norm = s => String(s == null ? '' : s)
  .replace(/\s+/g,'').replace(/[（）]/g, m => m === '（' ? '(' : ')')
  .replace(/[，、；：,;:]/g, ',').replace(/[。．.]/g,'.')
  .replace(/[－—–−]/g,'-').replace(/×/g,'*').replace(/÷/g,'/')
  .replace(/[“”"'‘’]/g,'').toLowerCase();

function saveNow(){
  try{ localStorage.setItem(LS, JSON.stringify({
    rec:state.rec, mode:state.mode, shuffled:state.shuffled, seed:state.seed,
    kind:state.kind, doc:state.doc, year:state.year, y:Math.round(window.scrollY)
  })); }catch(e){}
}

/* 答题 / 滚动 / 切筛选都会触发保存：合并成一次写盘，避免频繁 JSON.stringify + 同步 IO 卡顿。
 * 关页面、切到后台时立刻补一次，保证不丢进度。 */
let saveTimer = null;
let saveDirty = false;
function save(){
  saveDirty = true;
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => { saveTimer = null; saveDirty = false; saveNow(); }, 260);
}
function saveFlush(){
  if(saveTimer){ clearTimeout(saveTimer); saveTimer = null; }
  if(saveDirty || !saveTimer){ saveDirty = false; saveNow(); }
}
function load(){
  let d = {};
  try{ d = JSON.parse(localStorage.getItem(LS) || '{}'); }catch(e){}
  if(d.rec) state.rec = d.rec;
  if(d.mode && d.mode !== 'wrong') state.mode = d.mode;
  if(d.kind) state.kind = d.kind;
  if(d.doc) state.doc = d.doc;
  if(d.year) state.year = d.year;
  if(typeof d.shuffled === 'boolean') state.shuffled = d.shuffled;
  if(typeof d.seed === 'number' && d.seed > 1) state.seed = d.seed;
  Object.keys(state.rec).forEach(k => { if(!state.rec[k].ok) state.wrongSet[k] = 1; });
  state._y = d.y || 0;
}

/* ============================ 判分 ============================ */
function judgeChoice(q, i){ return i === q.ans; }
function judgeFill(q, vals){
  return q.blanks.map((acc, i) => acc.some(a => norm(a) === norm(vals[i])));
}
function judgeTerm(q, text){
  const t = norm(text);
  const hit = q.kw.map(g => g.some(k => t.indexOf(norm(k)) >= 0));
  const need = Math.max(2, Math.ceil(q.kw.length * 0.55));
  return {ok: hit.filter(Boolean).length >= need, hit};
}
function judgeCalc(q, raw){
  const s = String(raw).trim()
    .replace(/[×xX\*]\s*10\s*\^?\s*\(?([+\-]?\d+)\)?/g, 'e$1')
    .replace(/[，,]/g,'')
    .replace(/[^0-9eE+\-.]/g,'');
  if(!s) return false;
  const v = parseFloat(s);
  if(isNaN(v)) return false;
  const tol = q.tol || .03;
  return Math.abs(v - q.value) <= Math.abs(q.value) * tol + Math.abs(q.value) * .005 + 1e-12;
}

function toast(ok, msg){
  const t = $('#toast');
  $('#ti').textContent = ok ? '✓' : '✕';
  $('#tt').textContent = msg;
  t.classList.toggle('good', !!ok);
  t.classList.add('show');
  clearTimeout(t._t);
  t._t = setTimeout(() => t.classList.remove('show'), 1900);
}

/* ============================ 列表构建 ============================ */
function hashStr(s){ let h = 2166136261; for(let i=0;i<s.length;i++){ h ^= s.charCodeAt(i); h = Math.imul(h,16777619); } return h >>> 0; }
/* 资料层：年份 → 大类 → 具体资料（对题库做的一层筛选） */
function scopedList(){
  return BANK.filter(q => {
    const s = q.doc ? srcOf(q) : null;
    if(state.kind !== 'all'){
      if(!s) return false;
      if((s.kind || 'doc') !== state.kind) return false;
    }
    if(state.doc !== 'all' && q.doc !== state.doc &&
       !((q.also || []).indexOf(state.doc) >= 0)) return false;
    if(state.year !== 'all'){
      const y = (s && s.year) || ((window.OC && window.OC.course && window.OC.course.terms) || [])[0];
      if(y !== state.year) return false;
    }
    return true;
  });
}

/* ---------- 课程内搜索（题干 / 选项 / 解析 / 知识点 / 答案） ---------- */
const HAY = new Map();
function plainText(s){
  return String(s == null ? '' : s)
    .replace(/<\/(?:p|div|li|tr|h[1-6])>|<br\s*\/?>/gi, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'");
}
function hayOf(q){
  let h = HAY.get(q.id);
  if(h != null) return h;
  h = plainText([
    q.q, (q.opts || []).join(' '), q.ansText, (q.points || []).join(' '),
    (q.sol || []).join(' '), (q.kw || []).map(g => g.join(' ')).join(' '),
    (q.blanks || []).map(b => b.join(' ')).join(' '), q.exp, q.ref, q.why
  ].join(' ')).toLowerCase().replace(/\s+/g, '');
  HAY.set(q.id, h);
  return h;
}
function termsOf(s){ return String(s || '').toLowerCase().split(/[\s\u3000]+/).filter(Boolean); }
function hitQuery(q){
  const terms = termsOf(state.q);
  if(!terms.length) return true;
  const h = hayOf(q);
  return terms.every(t => h.indexOf(t) >= 0);
}
function filteredScope(){ return scopedList().filter(hitQuery); }

function buildList(){
  let arr = filteredScope();
  if(state.mode === 'wrong') arr = arr.filter(q => state.wrongSet[q.id]);
  else if(state.mode === 'ppt') arr = arr.filter(q => q.src === 'ppt');
  else if(state.mode === 'key') arr = arr.filter(q => q.src === 'key');
  else if(state.mode !== 'all') arr = arr.filter(q => q.type === state.mode);
  if(state.mode === 'key'){
    const ord = {fill:0, term:1, note:2};
    arr.sort((a,b) => (ord[a.type] == null ? 9 : ord[a.type]) - (ord[b.type] == null ? 9 : ord[b.type]));
  }
  if(state.shuffled) arr.sort((a,b) => hashStr(a.id + '#' + state.seed) - hashStr(b.id + '#' + state.seed));
  state.list = arr;
}

function stats(){
  let ans = 0, ok = 0, total = 0;
  state.list.forEach(q => {
    if(q.type === 'note' || q.type === 'kp') return;   // 待确认 / 知识点 不计入进度与正确率
    total++;
    const r = state.rec[q.id]; if(r){ ans++; if(r.ok) ok++; }
  });
  return {ans, ok, bad:ans-ok, total};
}
function refreshStats(){
  const s = stats();
  const rate = s.ans ? Math.round(s.ok/s.ans*100) + '%' : '—';
  $('#stat').innerHTML = window.innerWidth < 600
    ? '已答 <b>' + s.ans + '</b>/' + s.total + ' · 正确 <b class="ok">' + s.ok + '</b> · <b>' + rate + '</b>'
    : '已答 <b>' + s.ans + '</b>/' + s.total +
      ' · 正确 <b class="ok">' + s.ok + '</b> · 错误 <b class="bad">' + s.bad + '</b>' +
      ' · 正确率 <b>' + rate + '</b>';
  $('#bar').style.width = (s.total ? s.ans/s.total*100 : 0) + '%';
  $('#wrongN').textContent = Object.keys(state.wrongSet).length;

  /* 必须放在 innerHTML 之后：否则刚插进去的按钮会被整段覆盖掉 */
  syncRetryAll();
}

/* 错题本模式下的「重练全部错题」入口：只清错题记录，不影响其他进度 */
let retryArm = 0;
function syncRetryAll(){
  const wrongN = Object.keys(state.wrongSet || {}).length;
  const show = state.mode === 'wrong' && wrongN > 0;
  let btn = document.getElementById('retryAllBtn');

  if(!show){
    if(btn) btn.remove();
    return;
  }
  if(!btn){
    btn = document.createElement('button');
    btn.id = 'retryAllBtn';
    btn.className = 'tg retry';
    btn.style.marginLeft = '10px';
    btn.addEventListener('click', () => {
      const n = Object.keys(state.wrongSet || {}).length;
      if(!n) return;
      /* 原生 confirm 在内嵌浏览器 / 部分手机 WebView 里会被拦，改成「再点一次」二次确认 */
      if(Date.now() - retryArm > 3000){
        retryArm = Date.now();
        btn.textContent = '再点一次确认重练（' + n + '）';
        toast(true, '再点一次，清空这 ' + n + ' 道错题的记录');
        return;
      }
      retryArm = 0;
      Object.keys(state.wrongSet).forEach(k => { delete state.rec[k]; });
      state.wrongSet = {};
      save(); buildList(); renderAll();
      toast(true, '错题已重置，开始重练');
    });
    const bar = document.getElementById('stat');
    if(bar) bar.appendChild(btn);
  } else if(!btn.isConnected){
    /* innerHTML 重绘后节点被摘掉，重新挂回去 */
    const bar = document.getElementById('stat');
    if(bar) bar.appendChild(btn);
  }
  btn.textContent = (Date.now() - retryArm <= 3000 ? '再点一次确认重练（' : '重练全部错题（') + wrongN + '）';
}
const CHIP_LABEL = new Proxy({}, { get: (o, k) => QT.meta(k).chip || k });

function yearLabel(y){
  const t = (window.OC && window.OC.course && window.OC.course.termLabels) || {};
  return t[y] || y;
}

/* 资料层筛选：年份（多学期才出现） + 大类 + 具体资料 */
function renderSrcBar(){
  const box = document.getElementById('srcbar');
  if(!box) return;
  const course = (window.OC && window.OC.course) || {};
  const sources = course.sources || [];
  if(!sources.length){ box.innerHTML = ''; box.style.display = 'none'; return; }
  box.style.display = '';

  const years = [...new Set(sources.map(s => s.year || ((course.terms || [])[0])).filter(Boolean))];
  const kinds = [...new Set(sources.map(s => s.kind || 'doc'))];
  /* 只列出当前题库里真的用到的资料，避免出现「0 题」的空选项 */
  const used = {};
  BANK.forEach(q => {
    if(q.doc) used[q.doc] = 1;
    (q.also || []).forEach(d => { used[d] = 1; });
  });
  /* 某份资料下的题量 = 主来源是它 + 也收录在它里面的题 */
  const countOf = id => BANK.filter(q => q.doc === id || (q.also || []).indexOf(id) >= 0).length;
  const docs = sources.filter(s => used[s.id] && (state.kind === 'all' || (s.kind || 'doc') === state.kind));

  let h = '';
  if(years.length > 1){
    h += '<select class="srcsel" data-sel="year"><option value="all">全部年份</option>' +
      years.map(y => '<option value="' + esc(y) + '"' + (state.year === y ? ' selected' : '') + '>' +
        esc(yearLabel(y)) + '</option>').join('') + '</select>';
  }
  h += '<div class="kindbar">' + [['all','全部'],['doc','文档'],['book','课本']]
    .filter(([k]) => k === 'all' || kinds.includes(k))
    .map(([k,l]) => '<button class="kchip' + (state.kind === k ? ' on' : '') + '" data-k="' + k + '">' + l + '</button>')
    .join('') + '</div>';

  const total = BANK.filter(q => docs.some(x =>
    q.doc === x.id || (q.also || []).indexOf(x.id) >= 0)).length;
  h += '<select class="srcsel" data-sel="doc"><option value="all">全部资料（' + total + ' 题）</option>' +
    docs.map(x => {
      const n = countOf(x.id);
      return '<option value="' + esc(x.id) + '"' + (state.doc === x.id ? ' selected' : '') + '>' +
        esc(x.name) + ' · ' + n + ' 题</option>';
    }).join('') + '</select>';

  box.innerHTML = h;
}

function syncScopeChange(){
  if(state.doc !== 'all'){
    const s = srcOf({ doc: state.doc });
    if(!s || (state.kind !== 'all' && (s.kind || 'doc') !== state.kind)) state.doc = 'all';
  }
  if(state.mode !== 'all' && state.mode !== 'wrong' && state.mode !== 'ppt' && state.mode !== 'key'){
    if(!scopedList().some(q => q.type === state.mode)) state.mode = 'all';
  }
  save(); renderSrcBar(); renderChips(); buildList(); renderAll();
  window.scrollTo({ top: 0 });
}

function renderChips(){
  const sc = filteredScope();
  const c = {all: sc.length};
  sc.forEach(q => { c[q.type] = (c[q.type] || 0) + 1; });
  const pptN = sc.filter(q => q.src === 'ppt').length;
  const keyN = sc.filter(q => q.src === 'key').length;
  const wrongN = sc.filter(q => state.wrongSet[q.id]).length;

  /* 只列出"当前范围内有题"的题型，避免一排 0 */
  const items = [['all','全部',c.all]];
  if(keyN) items.push(['key','重点',keyN]);
  /* 用注册表的顺序，新增题型不用改这里 */
  QT.ORDER.forEach(t => { if(c[t]) items.push([t, CHIP_LABEL[t], c[t]]); });
  if(pptN) items.push(['ppt','PPT 专节',pptN]);
  items.push(['wrong','错题本',wrongN]);
  $('#chips').innerHTML = items.map(([k,l,n]) =>
    '<div class="chip' + (state.mode===k?' on':'') + '" data-m="' + k + '">' + l + '<span class="n">' + n + '</span></div>').join('');
  $('#chips').querySelectorAll('.chip').forEach(el => {
    el.onclick = () => { state.mode = el.dataset.m; if(!window.__OC_BLOCKED){ renderChips(); buildList(); renderAll(); } save(); window.scrollTo({top:0}); };
  });
}

/* ============================ 渲染单题 ============================ */
function solHTML(q){
  let h = '';
  if(q.type === 'note' || q.type === 'kp'){
    h += rich(q.exp || '');
  } else if(q.type === 'choice'){
    h += '<h5>正确答案</h5><div class="answ">' + 'ABCD'[q.ans] + '. ' + rich(q.opts[q.ans]) + '</div>';
    h += '<h5>解析</h5>' + rich(q.exp);
  } else if(q.type === 'fill'){
    h += '<h5>标准答案</h5><div class="answ">' +
      q.blanks.map((b,i) => '第' + (i+1) + '空：' + esc(b[0])).join('　　') + '</div>';
    h += '<h5>解析</h5>' + rich(q.exp);
  } else if(q.type === 'term'){
    h += '<h5>参考要点</h5>' + rich(q.exp);
    const rec = state.rec[q.id];
    if(rec && rec.detail){
      h += '<div class="kw">' + q.kw.map((g,i) =>
        '<span class="kwt ' + (rec.detail[i]?'hit':'miss') + '">' + (rec.detail[i]?'✓ ':'✕ ') + esc(g[0]) + '</span>').join('') + '</div>';
    } else {
      h += '<div class="kw">' + q.kw.map(g => '<span class="kwt">' + esc(g[0]) + '</span>').join('') + '</div>';
    }
  } else if(q.type === 'essay' || q.type === 'comp' || q.type === 'big'){
    if(q.ansText) h += '<h5>参考答案</h5><div class="refans">' + rich(q.ansText) + '</div>';
    if(q.points && q.points.length){
      h += '<div class="kw">' + q.points.map(x => '<span class="kwt">' + esc(x) + '</span>').join('') + '</div>';
    }
    h += '<h5>解析</h5>' + rich(q.exp);
  } else if(q.type === 'tf'){
    h += '<h5>正确答案</h5><div class="answ">' + (q.ans ? '正确' : '错误') + '</div>';
    h += '<h5>解析</h5>' + rich(q.exp);
  } else if(q.type === 'calc'){
    h += '<h5>正确答案</h5><div class="answ">' + rich(q.ansText) + '</div>';
    h += '<h5>解析</h5>' + rich(q.exp);
    if(q.sol) h += '<h5>解题步骤</h5>' + q.sol.map(s => '<div class="step">' + rich(s) + '</div>').join('');
  }
  return h;
}

/* ---------- 资料出处（course.sources + q.doc） ---------- */
const FMT_LABEL = { ppt:'PPT', word:'Word', pdf:'PDF', image:'图片', book:'课本' };
let SRC_MAP = null;
function srcOf(q){
  if(!SRC_MAP){
    SRC_MAP = {};
    ((window.OC && window.OC.course && window.OC.course.sources) || []).forEach(x => { SRC_MAP[x.id] = x; });
  }
  return q.doc ? SRC_MAP[q.doc] : null;
}
/* 位置描述清洗：PPT 标签已表明形式，图片类去掉"重点标注 ·"前缀和文件名 */
function cleanRef(q){
  let r = String(q.ref == null ? '' : q.ref).trim();
  if(!r) return '';
  return r
    .replace(/\bPPT\b/gi, ' ')
    .replace(/^重点标注\s*[·・]\s*/, '')
    .replace(/\s*[0-9a-f]{16,}\.(?:jpe?g|png|webp|gif)\b/gi, '')
    .replace(/\s*[·・]\s*$/, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

/* 课本类按章节定位（题目自带 ch，配 chapterNames 里的章名） */
function chapterLabel(q){
  const cn = (window.OC && window.OC.course && window.OC.course.chapterNames) || {};
  if(q.ch == null || q.ch === '') return '';
  const name = cn[q.ch] || '';
  return '第' + q.ch + '章' + (name ? ' ' + name : '');
}

function srcLine(q){
  const src = srcOf(q);
  const isBook = !!(src && src.kind === 'book');
  /* 文档 → 原名 + 具体位置；课本 → 原名 + 章节 */
  const ref = isBook ? chapterLabel(q) : cleanRef(q);
  if(!src && !ref) return '';
  const fmt = src ? src.format : 'doc';
  /* 课本类统一标「课本」，其它按文件形式标 */
  const tag = src && src.kind === 'book' ? '课本' : (FMT_LABEL[fmt] || '资料');
  const cls = src && src.kind === 'book' ? 'book' : fmt;
  const tail = [src ? '《' + src.name + '》' : '', ref].filter(Boolean).join(' ');
  return '<div class="srcline"><span class="srcfmt sf-' + cls + '">' + tag + '</span>' +
         '<span class="srctext">出处：' + rich(tail) + '</span></div>';
}

function cardHTML(q, i){
  const rec = state.rec[q.id];
  const isOpen = state.open[q.id] || (rec && !rec.ok) || q.type === 'kp';
  const chLabel = (COURSE.chapterNames && COURSE.chapterNames[q.ch]) || ('第' + q.ch + '章');
  let h = '<article class="card' + (rec ? (rec.ok ? ' is-ok ansd' : ' is-bad ansd') : '') + (isOpen ? ' open' : '') + '" data-id="' + q.id + '">';
  h += '<div class="qmeta"><span class="idx">Q' + (i+1) + '</span>' +
       '<span class="tag ' + TYPE_KEY[q.type] + '">' + TYPE_NAME[q.type] + '</span>' +
       '<span class="tag ch">' + esc(chLabel) + '</span>' +
       (q.src === 'ppt' ? '<span class="tag t-ppt">PPT 专节</span>' : '') +
       (q.src === 'key' ? '<span class="tag t-note">重点</span>' : '') + '</div>';
  h += '<div class="qtext">' + rich(q.q).replace(/＿{3}/g, '<span class="bk"></span>') + '</div>';
  h += srcLine(q);

  if(q.type === 'note' || q.type === 'kp'){
    if(q.type === 'note') h += '<div class="notebox"><b>待确认：</b>' + esc(q.why || '这条内容暂不参与判分。') + '</div>';
    h += '<div class="solbar"><button class="tg" data-act="toggle">' + (q.type === 'kp' ? '知识点内容' : '提示与解析') + ' <i>▼</i></button></div>';


    h += '<div class="sol' + (isOpen ? ' open' : '') + '">' + solHTML(q) + '</div>';
    h += '</article>';
    return h;
  }

  if(q.type === 'choice'){
    h += '<div class="opts">';
    q.opts.forEach((o, k) => {
      let cls = 'opt';
      if(rec){
        if(k === q.ans) cls += ' ok';
        else if(rec.user === k) cls += ' bad';
      }
      const mk = rec ? (k === q.ans ? '<span class="mk">✓</span>' : (rec.user === k ? '<span class="mk">✕</span>' : '')) : '';
      h += '<div class="' + cls + '" data-i="' + k + '"><span class="k">' + 'ABCD'[k] + '</span><span>' + rich(o) + '</span>' + mk + '</div>';
    });
    h += '</div>';
  }

  if(q.type === 'tf'){
    h += '<div class="opts tfopts">';
    [{v:true, l:'正确', ic:'✓'}, {v:false, l:'错误', ic:'✗'}].forEach(o => {
      let cls = 'opt tfopt';
      if(rec){
        if(o.v === q.ans) cls += ' ok';
        else if(rec.user === o.v) cls += ' bad';
      }
      const mk = rec ? (o.v === q.ans ? '<span class="mk">✓</span>' : (rec.user === o.v ? '<span class="mk">✕</span>' : '')) : '';
      h += '<button class="' + cls + '" data-tf="' + o.v + '"><span class="k">' + o.ic + '</span><span>' + o.l + '</span>' + mk + '</button>';
    });
    h += '</div>';
  }

  if(q.type === 'fill'){
    h += '<div class="fillrow">';
    q.blanks.forEach((acc, k) => {
      const okk = rec && rec.detail ? rec.detail[k] : null;
      const dk = !rec && drafts[q.id] && drafts[q.id].fill ? drafts[q.id].fill[k] : '';
      const val = rec && Array.isArray(rec.user) ? (rec.user[k] || '') : (dk || '');
      h += '<div class="fillitem"><span class="fillno">第' + (k+1) + '空</span>' +
        '<input class="fillinput ' + (rec ? (okk ? 'ok' : 'bad') : '') + '" data-b="' + k + '" value="' + esc(val) + '"' +
        (rec ? ' readonly' : '') + ' placeholder="填写答案…" autocomplete="off"></div>';
    });
    h += '</div>';
  }

  if(q.type === 'term' || q.type === 'essay' || q.type === 'comp' || q.type === 'big'){
    const selfJudge = (q.type === 'essay' || q.type === 'comp' || q.type === 'big');
    const hint = selfJudge
      ? '主观题：先把要点写下来，提交后对照参考答案自评'
      : '写出要点即可，系统按关键词自动判分（命中 ' +
        Math.max(2, Math.ceil(q.kw.length*.55)) + '/' + q.kw.length + ' 个要点算正确）';
    h += '<div class="hintline">' + hint + '</div>' +
      '<textarea class="big" id="ta-' + q.id + '" placeholder="在这里写下你的答案…"' + (rec ? ' readonly' : '') + '>' +
      (rec ? esc(rec.user || '') : esc((drafts[q.id] && drafts[q.id].text) || '')) + '</textarea>';
  }

  if(q.type === 'calc'){
    h += '<div class="hintline">只需填写数值' + (q.unit ? '（单位 ' + esc(q.unit) + '）' : '') +
      '，允许 ' + Math.round((q.tol || .03)*100) + '% 误差</div>' +
      '<input class="numinput" id="ci-' + q.id + '" placeholder="输入计算结果…"' +
      (rec ? ' readonly value="' + esc(rec.user == null ? '' : rec.user) + '"'
           : (drafts[q.id] && drafts[q.id].num ? ' value="' + esc(drafts[q.id].num) + '"' : '')) + '>';
  }

  if(!rec && q.type !== 'choice'){
    h += '<div class="actrow"><button class="sub" data-act="submit">提交答案</button></div>';
  }

  if(rec){
    if(rec.pending){
      h += '<div class="vd wait"><span class="ic">?</span>已提交，对照下方参考答案自评' +
        '<span class="selfbtns"><button class="tg ok" data-act="self-ok">我答对了</button>' +
        '<button class="tg" data-act="self-no">没答对</button></span></div>';
    } else {
      h += rec.ok
        ? '<div class="vd ok"><span class="ic">✓</span>回答正确</div>'
        : '<div class="vd bad"><span class="ic">✕</span>' + (rec.skip ? '已看答案（记为未掌握）' : '回答错误') +
          '<span class="r">看下方解析订正</span></div>';
    }
  }

  /* 课本类：把图片序号留在解析里，便于回去核对原图（不占出处行） */
  const bs = srcOf(q);
  if(bs && bs.kind === 'book'){
    const pic = cleanRef(q);
    if(pic) h += '<div class="refmini">原图：' + esc(pic) + '</div>';
  }

  h += '<div class="solbar">' +
       (rec ? '<button class="tg retry" data-act="retry">重新作答</button>' : '') +
       '<button class="tg" data-act="toggle">提示与解析 <i>▼</i></button></div>';
  h += '<div class="sol' + (isOpen ? ' open' : '') + '">' + solHTML(q) + '</div>';
  h += '</article>';
  return h;
}

/* 重绘前把还没提交的填空 / 文本 / 数值输入存下来，避免搜索或切筛选时草稿丢失 */
function captureDrafts(){
  const list = $('#list');
  if(!list) return;
  list.querySelectorAll('.card').forEach(card => {
    const id = card.dataset.id;
    if(!id) return;
    const fi = [...card.querySelectorAll('.fillinput')];
    const ta = card.querySelector('textarea');
    const num = card.querySelector('.numinput');
    if(fi.length || ta || num){
      drafts[id] = {
        fill: fi.map(el => el.value),
        text: ta ? ta.value : '',
        num: num ? num.value : ''
      };
    }
  });
}

function renderAll(){
  captureDrafts();
  const box = $('#list');
  if(!state.list.length){
    box.innerHTML = state.q
      ? '<div class="empty">没有匹配「' + esc(state.q) + '」的题目<br>换个关键词，或点搜索框右侧 × 清空</div>'
      : '<div class="empty">这一类暂时没有题目～<br>换个分类试试吧</div>';
    refreshStats();
    const fab0 = $('#fab'); if(fab0) fab0.classList.toggle('hide', true);
    return;
  }
  if(state.mode === 'key'){
    const titles = {fill:'一、填空题', term:'二、名词解释', note:'三、待确认'};
    const subs = {fill:'按原文留空，直接默写术语', term:'按原文定义的术语，口述或写出要点', note:'无法明确归入上述两类，单列并说明原因（不计入进度与正确率）'};
    let cur = null, out = '', n = 0;
    state.list.forEach((q, i) => {
      if(q.type !== cur){
        cur = q.type; n = 0;
        out += '<div class="grp"><b>' + (titles[cur] || cur) + '</b><span>' + (subs[cur] || '') + '</span></div>';
      }
      n++;
      out += cardHTML(q, i);
    });
    box.innerHTML = out;
  } else {
    box.innerHTML = state.list.map((q,i) => cardHTML(q,i)).join('');
  }
  refreshStats();
  const fabEl = $('#fab'); if(fabEl) fabEl.classList.toggle('hide', !state.list.length);
}

/* ============================ 答题 ============================ */
function submit(ev, q, payload){
  let ok = false, detail = null;
  if(q.type === 'choice'){
    ok = judgeChoice(q, payload);
    state.rec[q.id] = {ok, user:payload};
  } else if(q.type === 'fill'){
    detail = judgeFill(q, payload);
    ok = detail.every(Boolean);
    state.rec[q.id] = {ok, user:payload, detail};
  } else if(q.type === 'tf'){
    ok = (payload === q.ans);
    detail = null;
    state.rec[q.id] = {ok, user:payload};
  } else if(q.type === 'term'){
    if(!payload.trim()){ toast(false,'先写点内容再提交哦'); return; }
    const r = judgeTerm(q, payload);
    ok = r.ok; detail = r.hit;
    state.rec[q.id] = {ok, user:payload, detail};
  } else if(q.type === 'essay' || q.type === 'comp' || q.type === 'big'){
    if(!payload.trim()){ toast(false,'先写点内容再提交哦'); return; }
    delete drafts[q.id];
    state.rec[q.id] = {ok:false, user:payload, pending:true};
    state.open[q.id] = true;
    save();
    replaceCard(q, ev);
    window.setTimeout(() => {
      const el = document.querySelector('.card[data-id="' + q.id + '"] .sol');
      if(el) el.classList.add('open');
    }, 60);
    toast(true, '已提交，展开的参考答案里点一下自评');
    return;
  } else {
    if(!String(payload).trim()){ toast(false,'先填写计算结果'); return; }
    ok = judgeCalc(q, payload);
    state.rec[q.id] = {ok, user:payload};
  }
  delete drafts[q.id];
  if(ok) delete state.wrongSet[q.id];
  else { state.wrongSet[q.id] = 1; state.open[q.id] = true; }
  save();
  replaceCard(q, ev);
  renderChips(); refreshStats();
  if(!ok){
    toast(false, '答错了，已展开解析');
  } else {
    toast(true, '回答正确');
  }
  /* 大肥鱼：答对连击升级、答错颤抖 */
  if(window.OCFish){ ok ? OCFish.correct() : OCFish.wrong(); }
}

function replaceCard(q, ev){
  const i = state.list.findIndex(x => x.id === q.id);
  const old = document.querySelector('.card[data-id="' + q.id + '"]');
  if(!old) return;
  const tmp = document.createElement('div');
  tmp.innerHTML = cardHTML(q, i);
  const nw = tmp.firstElementChild;
  old.replaceWith(nw);
  if(!state.rec[q.id].ok && !state.rec[q.id].pending){
    nw.classList.add('shake');
    setTimeout(() => {
      nw.classList.remove('shake');
      const r = nw.getBoundingClientRect();
      if(r.bottom > window.innerHeight - 20) nw.scrollIntoView({block:'center', behavior:'smooth'});
    }, 430);
  }
}

/* 事件委托 */
$('#list').addEventListener('click', e => {
  const card = e.target.closest('.card');
  if(!card) return;
  const q = byId[card.dataset.id];

  if(e.target.closest('[data-act="toggle"]')){
    const cur = card.classList.contains('open');
    state.open[q.id] = !cur;
    card.classList.toggle('open', !cur);
    card.querySelector('.sol').classList.toggle('open', !cur);
    return;
  }
  /* 单题重练：只清这一题的记录，其他题不受影响 */
  if(e.target.closest('[data-act="retry"]')){
    delete state.rec[q.id];
    delete state.open[q.id];
    delete drafts[q.id];
    save();
    const idx = state.list.findIndex(x => x.id === q.id);
    const tmp = document.createElement('div');
    tmp.innerHTML = cardHTML(q, idx);
    card.replaceWith(tmp.firstElementChild);
    renderChips(); refreshStats();
    toast(true, '已重置这一题，可以重新作答');
    return;
  }

  /* 主观题自评：必须在「已答就 return」之前处理 */
  if(e.target.closest('[data-act="self-ok"]')){
    const r = state.rec[q.id]; if(!r || !r.pending) return;
    r.pending = false; r.ok = true;
    delete state.wrongSet[q.id];
    state.open[q.id] = true;
    save(); replaceCard(q, e); renderChips(); refreshStats();
    if(window.OCFish) OCFish.selfMark(true);
    toast(true, '已记为答对');
    return;
  }
  if(e.target.closest('[data-act="self-no"]')){
    const r = state.rec[q.id]; if(!r || !r.pending) return;
    r.pending = false; r.ok = false;
    state.wrongSet[q.id] = 1;
    state.open[q.id] = true;
    save(); replaceCard(q, e); renderChips(); refreshStats();
    if(window.OCFish) OCFish.selfMark(false);
    toast(false, '已记为答错，加入错题本');
    return;
  }

  if(state.rec[q.id]) return;

  const tf = e.target.closest('[data-tf]');
  if(tf && q.type === 'tf'){ submit(e, q, tf.getAttribute('data-tf') === 'true'); return; }

  const opt = e.target.closest('.opt');
  if(opt && q.type === 'choice'){ submit(e, q, +opt.dataset.i); return; }

  if(e.target.closest('[data-act="submit"]')){
    if(q.type === 'fill'){
      const vals = [...card.querySelectorAll('.fillinput')].map(el => el.value);
      if(vals.every(v => !v.trim())){ toast(false,'先填一下答案吧'); return; }
      submit(e, q, vals);
    } else if(q.type === 'term' || q.type === 'essay' || q.type === 'comp' || q.type === 'big'){
      submit(e, q, card.querySelector('textarea').value);
    } else if(q.type === 'calc'){
      submit(e, q, card.querySelector('.numinput').value);
    }
  }
});

$('#list').addEventListener('keydown', e => {
  if(e.key !== 'Enter') return;
  const card = e.target.closest('.card');
  if(!card) return;
  const q = byId[card.dataset.id];
  if(state.rec[q.id]) return;
  if(q.type === 'fill' || q.type === 'term' || q.type === 'calc'){
    e.preventDefault();
    const b = card.querySelector('[data-act="submit"]');
    if(b) b.click();
  }
});

/* ============================ 顶部操作 ============================ */
$('#btnShuffle').onclick = () => {
  state.shuffled = !state.shuffled;
  state.seed = state.shuffled ? (Date.now() % 100000) : 1;
  $('#btnShuffle').classList.toggle('on', state.shuffled);
  buildList(); renderAll(); save();
  window.scrollTo({top:0});
  toast(true, state.shuffled ? '已打乱题目顺序' : '已恢复原顺序');
};
$('#btnWrong').onclick = () => {
  if(!Object.keys(state.wrongSet).length){ toast(true, '目前没有错题'); return; }
  state.mode = 'wrong'; if(!window.__OC_BLOCKED){ renderChips(); buildList(); renderAll(); } save();
  window.scrollTo({top:0});
};
let resetArm = 0;
$('#btnReset').onclick = () => {
  const btn = $('#btnReset');
  /* 不用原生 confirm：内嵌浏览器 / WebView 会直接拦掉，表现为「点了没反应」 */
  if(Date.now() - resetArm > 3000){
    resetArm = Date.now();
    btn.textContent = '再点一次确认';
    btn.classList.add('armed');
    toast(true, '再点一次「确认」清空全部答题记录');
    setTimeout(() => {
      if(resetArm && Date.now() - resetArm >= 3000){
        resetArm = 0;
        btn.textContent = '重置';
        btn.classList.remove('armed');
      }
    }, 3100);
    return;
  }
  resetArm = 0;
  btn.textContent = '重置';
  btn.classList.remove('armed');
  state.rec = {}; state.wrongSet = {}; state.open = {}; state.mode = 'all'; state.q = '';
  drafts = {};
  const qsInp = $('#qsearch'); if(qsInp) qsInp.value = '';
  const qsClr = $('#qclear'); if(qsClr) qsClr.hidden = true;
  if(!window.__OC_BLOCKED){ renderChips(); buildList(); renderAll(); } save();
  window.scrollTo({top:0});
  toast(true, '已重置');
};
$('#fab').onclick = () => {
  const cards = [...document.querySelectorAll('.card')];
  const y = window.scrollY;
  const askable = c => { const q = byId[c.dataset.id]; return q && q.type !== 'kp' && q.type !== 'note'; };
  const next = cards.find(c => askable(c) && !state.rec[c.dataset.id] && c.getBoundingClientRect().top > 90);
  if(next){ next.scrollIntoView({block:'start', behavior:'smooth'}); return; }
  const un = cards.find(c => askable(c) && !state.rec[c.dataset.id]);
  if(un){ un.scrollIntoView({block:'start', behavior:'smooth'}); }
  else { toast(true, '全部答完啦'); }
};

/* ============================ 启动 ============================ */
load();
$('#btnShuffle').classList.toggle('on', state.shuffled);
if(!BANK.length){
  /* 只有资料、没有题目的课程：隐藏刷题控件，说明现状 */
  const el = document.getElementById('list');
  if(el) el.innerHTML = '<div class="empty">这门课目前只有课程资料，题库还没有内容。' +
    '<br>上面的「课程资料」可以直接下载查看。' +
    '<br><a href="index.html">返回全部课程</a></div>';
  const sb = document.getElementById('srcbar'); if(sb) sb.style.display = 'none';
  const ch = document.getElementById('chips'); if(ch) ch.style.display = 'none';
  const qw = document.getElementById('qsearchWrap'); if(qw) qw.style.display = 'none';
  const fab = document.getElementById('fab'); if(fab) fab.style.display = 'none';
  const bar = document.getElementById('bar'); if(bar) bar.style.width = '0%';
  const stat = document.getElementById('stat'); if(stat) stat.textContent = '暂无题目';
} else {
  renderSrcBar();
  if(!window.__OC_BLOCKED){ renderChips(); buildList(); renderAll(); }
}

(function bindSrcBar(){
  const box = document.getElementById('srcbar');
  if(!box) return;
  box.addEventListener('click', e => {
    const b = e.target.closest('.kchip');
    if(!b) return;
    state.kind = b.getAttribute('data-k');
    syncScopeChange();
  });
  box.addEventListener('change', e => {
    const sel = e.target.closest('select[data-sel]');
    if(!sel) return;
    if(sel.getAttribute('data-sel') === 'year') state.year = sel.value;
    else state.doc = sel.value;
    syncScopeChange();
  });
})();
if(state._y) requestAnimationFrame(() => window.scrollTo({top:state._y}));

/* ---------- 课程内搜索 ---------- */
(function initSearch(){
  const inp = $('#qsearch'), clr = $('#qclear');
  if(!inp) return;
  let composing = false, timer = null;
  const syncClear = () => { if(clr) clr.hidden = !inp.value; };
  function apply(){
    const v = inp.value.trim();
    syncClear();
    if(v === state.q) return;
    state.q = v;
    renderChips(); buildList(); renderAll();
  }
  function clearAll(){
    inp.value = '';
    state.q = '';
    syncClear();
    renderChips(); buildList(); renderAll();
  }
  inp.addEventListener('compositionstart', () => { composing = true; });
  inp.addEventListener('compositionend', () => {
    composing = false;
    clearTimeout(timer);
    timer = setTimeout(apply, 80);
  });
  inp.addEventListener('input', () => {
    syncClear();
    if(composing || inp.isComposing) return;   /* 中文输入法拼写中不搜索 */
    clearTimeout(timer);
    timer = setTimeout(apply, 160);
  });
  inp.addEventListener('search', () => {
    if(!inp.value){ clearTimeout(timer); clearAll(); }
  });
  inp.addEventListener('keydown', e => {
    if(e.isComposing) return;
    if(e.key === 'Enter'){ e.preventDefault(); clearTimeout(timer); apply(); }
    if(e.key === 'Escape'){ e.preventDefault(); clearAll(); }
  });
  if(clr) clr.addEventListener('click', () => { clearAll(); inp.focus(); });
  syncClear();
})();

let st = null;
window.addEventListener('scroll', () => {
  clearTimeout(st);
  st = setTimeout(save, 400);
  const cards = document.querySelectorAll('.card');
  $('#fab').classList.toggle('hide', !cards.length);
}, {passive:true});
window.addEventListener('beforeunload', saveFlush);
document.addEventListener('visibilitychange', () => { if(document.hidden) saveFlush(); });
window.addEventListener('resize', () => refreshStats());

/* ---------- 课程资料（原文件下载） ---------- */
(function(){
  const box = document.getElementById('filesbox');
  const files = (COURSE && COURSE.files) || [];
  if(!box) return;
  if(!files.length){ box.hidden = true; return; }
  box.hidden = false;
  const size = n => n >= 1048576 ? (n / 1048576).toFixed(1) + ' MB'
                                 : Math.max(1, Math.round(n / 1024)) + ' KB';
  const icon = k => (k === 'pdf' ? 'PDF' : k === 'docx' ? 'DOC' : 'FILE');
  box.innerHTML = '<div class="filehd">课程资料 <b>' + files.length + '</b> 份' +
      '<span class="filetip">原件可直接下载</span></div>' +
    '<ul class="filelist">' + files.map(f =>
      '<li><a class="fitem" href="' + esc(f.path) + '" download rel="noopener">' +
        '<span class="fkind fk-' + esc(f.kind || 'file') + '">' + icon(f.kind) + '</span>' +
        '<span class="fmain"><span class="fname">' + esc(f.name) + '</span>' +
        (f.note ? '<span class="fnote">' + esc(f.note) + '</span>' : '') + '</span>' +
        '<span class="fmeta">' + size(f.size || 0) + (f.pages ? ' · ' + f.pages + ' 页' : '') + '</span>' +
      '</a></li>').join('') + '</ul>';
})();
