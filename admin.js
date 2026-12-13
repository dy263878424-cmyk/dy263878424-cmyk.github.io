/* ============================================================
   九歌 · 作品集在线编辑后台
   登录(GitHub Token) / 图片文字增删改排序 / 保存发布 / 交互反馈
   依赖 app.js 全局：data groups catalog editing admin before undo baseText
                    $ draw change mark group esc say savingTimer reduced
   ============================================================ */

const GH = window.__GH_API__ || 'https://api.github.com';
const CFG = {
  owner:  sessionStorage.getItem('dy_owner')  || 'dy263878424-cmyk',
  repo:   sessionStorage.getItem('dy_repo')   || 'dy263878424-cmyk.github.io',
  branch: sessionStorage.getItem('dy_branch') || 'main',
  file: 'site-data.json'
};
let ghToken = sessionStorage.getItem('dy_token') || '';
const BASE_CATALOG_LEN = catalog.length;
let fileSha = null;
let authed = false;

/* ---------- 基础工具 ---------- */
const q  = s => document.querySelector(s);
const qa = s => [...document.querySelectorAll(s)];

function b64encode(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  bytes.forEach(b => bin += String.fromCharCode(b));
  return btoa(bin);
}
function b64decode(b64) {
  const bin = atob((b64 || '').replace(/\s/g, ''));
  const bytes = Uint8Array.from(bin, c => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}
async function api(path, opt = {}) {
  const res = await fetch(GH + path, {
    ...opt,
    headers: {
      'Authorization': 'Bearer ' + ghToken,
      'Accept': 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      ...(opt.headers || {})
    }
  });
  const text = await res.text();
  let json = {};
  try { json = JSON.parse(text); } catch (_) {}
  if (!res.ok) {
    const err = new Error(json.message || ('GitHub ' + res.status));
    err.status = res.status;
    throw err;
  }
  return json;
}
function toast(msg, kind = 'ok') {
  let t = q('#dyToast');
  if (!t) { t = document.createElement('div'); t.id = 'dyToast'; document.body.append(t); }
  t.className = 'show ' + kind;
  t.textContent = msg;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => { t.className = ''; }, 2800);
}
function notice(msg) { const n = q('#notice'); if (n) n.textContent = msg || ''; }

/* ---------- 样式注入 ---------- */
(function injectStyle() {
  const css = `
  .dy-admin-btn{position:fixed;left:16px;bottom:18px;z-index:95;width:40px;height:40px;border-radius:50%;border:1px solid #ffffff3d;background:#1b1824d9;color:#cbb6ff;font-size:17px;cursor:pointer;backdrop-filter:blur(8px);transition:transform .3s,background .3s,color .3s;box-shadow:0 4px 18px #0005}
  .dy-admin-btn:hover{background:#6b3fd0;transform:rotate(60deg);color:#fff}
  body.editing .dy-admin-btn{background:#7242dd;color:#fff;transform:none}
  .dy-login{border:1px solid #4a4260;border-radius:20px;background:#17151f;color:#f4f0ff;padding:28px;max-width:min(92vw,440px);width:100%;box-shadow:0 24px 70px #000a}
  .dy-login::backdrop{background:#000b;backdrop-filter:blur(5px)}
  .dy-login h2{font-size:26px;margin:0 0 8px;letter-spacing:-.03em}
  .dy-login label{display:block;font-size:12px;color:#b9aacf;margin:12px 0 5px;letter-spacing:.03em}
  .dy-login input,.dy-login select{width:100%;box-sizing:border-box;background:#0e0d13;border:1px solid #3b3650;color:#fff;border-radius:9px;padding:11px 12px;font:inherit;outline:none}
  .dy-login input:focus,.dy-login select:focus{border-color:#9b73ff;box-shadow:0 0 0 3px #8b5cff30}
  .dy-hint{font-size:12px;line-height:1.6;color:#9186a5;margin:8px 0}
  .dy-err{color:#ff9b9b;font-size:13px;min-height:18px;margin:10px 0 0}
  .dy-row{display:flex;gap:10px;align-items:center;margin-top:15px;flex-wrap:wrap}
  .dy-btn,.dy-login button{background:#2c2740;color:#fff;border:1px solid #4b4468;border-radius:9px;padding:10px 16px;cursor:pointer;font:inherit;transition:.2s}
  .dy-btn:hover,.dy-login button:hover{background:#3a3356;border-color:#7a68a8}
  .dy-btn.primary,#dyGo{background:#7242dd;border-color:#a07bff}
  .dy-btn.primary:hover,#dyGo:hover{background:#8252ee}
  #dyToast{position:fixed;left:50%;top:22px;transform:translate(-50%,-18px);z-index:200;background:#241f34ef;border:1px solid #6d5aa0;color:#f3efff;padding:11px 22px;border-radius:99px;font-size:14px;opacity:0;pointer-events:none;transition:opacity .3s,transform .3s;backdrop-filter:blur(10px);box-shadow:0 8px 30px #0006;max-width:90vw;text-align:center}
  #dyToast.show{opacity:1;transform:translate(-50%,0)}
  #dyToast.err{border-color:#c05a6a;color:#ffd9dd}
  #manager{border:1px solid #4a4260;color:#f2edff}
  #manager h2{font-size:24px;margin:0 0 6px}
  #manager .dy-wall-item{display:flex;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid #ffffff1a;font-size:14px}
  #manager .dy-wall-item span{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  #manager button{padding:5px 10px;font-size:12px}
  body.editing [data-t][contenteditable="true"]{outline:2px solid #a678ff!important;outline-offset:3px;background:#a678ff12;border-radius:3px}
  body.editing .pill{cursor:pointer}
  `;
  const st = document.createElement('style');
  st.id = 'dyStyle';
  st.textContent = css;
  document.head.append(st);
})();

/* ---------- 登录 ---------- */
function buildEntry() {
  if (q('#dyAdminBtn')) return;
  const b = document.createElement('button');
  b.id = 'dyAdminBtn';
  b.className = 'dy-admin-btn';
  b.title = '管理作品集';
  b.textContent = '⚙';
  b.onclick = openLogin;
  document.body.append(b);
}
function openLogin() {
  let d = q('#dyLogin');
  if (!d) {
    d = document.createElement('dialog');
    d.id = 'dyLogin';
    d.className = 'dy-login';
    d.innerHTML = `
      <form method="dialog">
        <h2>作品集管理</h2>
        <p class="dy-hint">用 GitHub 的 Fine-grained Token 登录，即可在线编辑图片与文字并发布。Token 仅保存在本次会话，不会写入网站。</p>
        <label>Personal Access Token</label>
        <input id="dyTok" type="password" placeholder="github_pat_…" autocomplete="off">
        <label>仓库 owner</label><input id="dyOwner">
        <label>仓库名</label><input id="dyRepo">
        <label>分支</label><input id="dyBranch">
        <p class="dy-err" id="dyErr"></p>
        <p class="dy-hint">Token 权限：仅勾选本仓库，Contents = Read and write。</p>
        <div class="dy-row">
          <button value="cancel" class="dy-btn">取消</button>
          <button type="button" id="dyGo" class="dy-btn primary">登录</button>
        </div>
      </form>`;
    document.body.append(d);
    q('#dyTok').value = ghToken;
    q('#dyOwner').value = CFG.owner;
    q('#dyRepo').value = CFG.repo;
    q('#dyBranch').value = CFG.branch;
    q('#dyGo').onclick = doLogin;
  }
  q('#dyErr').textContent = '';
  d.showModal();
}
async function doLogin() {
  const tok = q('#dyTok').value.trim();
  if (!tok) { q('#dyErr').textContent = '请输入 Token'; return; }
  ghToken = tok;
  const go = q('#dyGo');
  go.textContent = '验证中…'; go.disabled = true;
  try {
    const user = await api('/user');
    CFG.owner  = q('#dyOwner').value.trim() || user.login;
    CFG.repo   = q('#dyRepo').value.trim();
    CFG.branch = q('#dyBranch').value.trim() || 'main';
    if (!CFG.repo) throw new Error('请填写仓库名');
    sessionStorage.setItem('dy_token', ghToken);
    sessionStorage.setItem('dy_owner', CFG.owner);
    sessionStorage.setItem('dy_repo', CFG.repo);
    sessionStorage.setItem('dy_branch', CFG.branch);
    authed = true; admin = true; editing = false;
    q('#dyLogin').close();
    updateEntry();
    draw();
    toast('已登录：' + user.login);
  } catch (e) {
    q('#dyErr').textContent = '登录失败：' + e.message;
  } finally {
    if (go) { go.textContent = '登录'; go.disabled = false; }
  }
}
function logout() {
  ['dy_token'].forEach(k => sessionStorage.removeItem(k));
  ghToken = ''; authed = false; admin = false; editing = false;
  updateEntry(); draw(); toast('已退出登录');
}
function updateEntry() {
  const b = q('#dyAdminBtn');
  if (!b) return;
  b.textContent = authed ? '↩' : '⚙';
  b.title = authed ? '退出登录' : '管理作品集';
  b.onclick = authed ? logout : openLogin;
}

/* ---------- 数据快照 / 读取 / 保存 ---------- */
function snapshot() {
  const d = JSON.parse(JSON.stringify(data));
  d.groups = JSON.parse(JSON.stringify(groups));
  return {
    v: 1,
    savedAt: new Date().toISOString(),
    data: d,
    catalogExtra: catalog.slice(BASE_CATALOG_LEN)
  };
}
async function loadRemote() {
  try {
    const url = `${GH}/repos/${CFG.owner}/${CFG.repo}/contents/${CFG.file}?ref=${encodeURIComponent(CFG.branch)}`;
    const res = await fetch(url, { headers: { 'Accept': 'application/vnd.github+json' } });
    if (!res.ok) return false;
    const j = await res.json();
    fileSha = j.sha;
    const obj = JSON.parse(b64decode(j.content));
    if (obj && obj.data) {
      Object.assign(data, obj.data);
      if (Array.isArray(obj.data.groups)) groups = obj.data.groups;
      if (Array.isArray(obj.catalogExtra)) obj.catalogExtra.forEach(x => catalog.push(x));
    }
    return true;
  } catch (_) { return false; }
}
async function commit() {
  if (!ghToken) { toast('请先登录', 'err'); return false; }
  try {
    notice('☁ 正在保存…');
    const body = {
      message: '作品集内容更新 · ' + new Date().toLocaleString('zh-CN'),
      content: b64encode(JSON.stringify(snapshot())),
      branch: CFG.branch
    };
    if (fileSha) body.sha = fileSha;
    const j = await api(`/repos/${CFG.owner}/${CFG.repo}/contents/${CFG.file}`, {
      method: 'PUT', body: JSON.stringify(body)
    });
    fileSha = j.content && j.content.sha;
    notice('');
    toast('已发布到线上 ✓');
    return true;
  } catch (e) {
    notice('');
    toast('保存失败：' + e.message, 'err');
    return false;
  }
}
function save() {
  clearTimeout(savingTimer);
  savingTimer = setTimeout(commit, 900);
}
window.save = save; // app.js 的 change() 会调用

/* ---------- 图片 ---------- */
function pickFile(accept = 'image/*') {
  return new Promise(res => {
    const inp = document.createElement('input');
    inp.type = 'file'; inp.accept = accept;
    inp.onchange = () => res(inp.files[0] || null);
    inp.click();
  });
}
async function uploadImage(file) {
  if (!file) return null;
  const ext = (file.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '') || 'jpg';
  const name = 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6) + '.' + ext;
  const b64 = await new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = () => res(r.result.split(',')[1]);
    r.onerror = rej;
    r.readAsDataURL(file);
  });
  await api(`/repos/${CFG.owner}/${CFG.repo}/contents/assets/${name}`, {
    method: 'PUT',
    body: JSON.stringify({ message: '上传图片 ' + name, content: b64, branch: CFG.branch })
  });
  const dim = await new Promise(res => {
    const im = new Image();
    im.onload = () => res({ w: im.naturalWidth, h: im.naturalHeight });
    im.onerror = () => res({ w: 1200, h: 1600 });
    im.src = URL.createObjectURL(file);
  });
  const rel = 'assets/' + name;
  catalog.push({ w: dim.w || 1200, h: dim.h || 1600, url: rel, preview: rel });
  return catalog.length - 1;
}

/* ---------- 编辑命令 ---------- */
function moveItem(path, i, dir) {
  const g = group(path), j = i + dir;
  if (j < 0 || j >= g.length) return;
  change(() => { [g[i], g[j]] = [g[j], g[i]]; });
}
function newWork(c) {
  const n = data.names.length;
  change(() => {
    data.names[n] = '未命名作品 ' + (n + 1);
    data.photos[n] = [];
    groups[c].push(n);
  });
  location.hash = 'p' + n;
  toast('已新建作品，去上传图片吧');
}
function openManager() {
  const d = q('#manager');
  const opts = data.photos.map((p, i) => p.length
    ? `<option value="${i}">${esc(data.names[i] || '#' + i)}</option>` : '').join('');
  d.innerHTML = `
    <h2>作品墙管理</h2>
    <p class="dy-hint">这里控制首页滚动展示的作品。</p>
    <div>${data.wall.map((n, i) => `
      <div class="dy-wall-item">
        <span>${esc(data.names[n] || '#' + n)}</span>
        <button data-cmd="wallup:${i}">↑</button>
        <button data-cmd="walldown:${i}">↓</button>
        <button data-cmd="wallrm:${i}">删除</button>
      </div>`).join('')}</div>
    <div class="dy-row">
      <select id="wallAdd">${opts}</select>
      <button id="wallAddBtn" class="dy-btn">添加</button>
    </div>
    <div class="dy-row"><button data-cmd="closeManager" class="dy-btn">关闭</button></div>`;
  d.showModal();
  q('#wallAddBtn').onclick = () => {
    const v = +q('#wallAdd').value;
    if (Number.isNaN(v)) return;
    change(() => data.wall.push(v));
    openManager();
  };
}
async function handleCmd(raw) {
  const [cmd, p1, p2] = raw.split(':');
  switch (cmd) {
    case 'edit':
      if (!authed) { openLogin(); return; }
      editing = true; before = structuredClone(data); undo = [];
      draw(true); toast('编辑模式：双击文字修改 · 图片可增删改排序'); return;
    case 'undo':
      if (undo.length) { data = undo.pop(); draw(true); toast('已撤销'); }
      return;
    case 'cancel':
      if (before) { data = before; before = null; }
      editing = false; draw(true); toast('已取消修改'); return;
    case 'done':
      editing = false; draw(true); await commit(); return;
    case 'logout':
      logout(); return;
    case 'face':
    case 'swap': {
      toast('正在上传…');
      const f = await pickFile(); if (!f) return;
      try {
        const idx = await uploadImage(f);
        change(() => { if (cmd === 'face') data.face = idx; else group(p1)[+p2] = idx; });
        toast(cmd === 'face' ? '头像已更换' : '图片已替换');
      } catch (e) { toast('上传失败：' + e.message, 'err'); }
      return;
    }
    case 'add': {
      toast('正在上传…');
      const f = await pickFile(); if (!f) return;
      try {
        const idx = await uploadImage(f);
        change(() => {
          const g = group(p1), at = p2 === undefined ? g.length : +p2;
          g.splice(at, 0, idx);
        });
        toast('图片已添加');
      } catch (e) { toast('上传失败：' + e.message, 'err'); }
      return;
    }
    case 'write': {
      const key = 'txt' + Date.now().toString(36);
      change(() => {
        const g = group(p1), at = p2 === undefined ? g.length : +p2;
        g.splice(at, 0, { key });
        data.text[key] = '双击输入文字';
      });
      toast('双击新文字即可编辑'); return;
    }
    case 'remove':
      change(() => group(p1).splice(+p2, 1)); toast('已删除'); return;
    case 'up': moveItem(p1, +p2, -1); return;
    case 'down': moveItem(p1, +p2, 1); return;
    case 'reset': change(() => { data.face = null; }); toast('头像已恢复'); return;
    case 'manage': openManager(); return;
    case 'new': newWork(+p1); return;
  }
}

/* ---------- 全局点击委托 ---------- */
document.addEventListener('click', e => {
  const btn = e.target.closest('[data-cmd]');
  if (!btn) return;
  const raw = btn.dataset.cmd;
  const head = raw.split(':')[0];
  if (['wallup', 'walldown', 'wallrm', 'closeManager'].includes(head)) {
    e.preventDefault();
    if (head === 'closeManager') { q('#manager').close(); return; }
    const i = +raw.split(':')[1];
    change(() => {
      const w = data.wall;
      if (head === 'wallrm') w.splice(i, 1);
      else {
        const j = i + (head === 'wallup' ? -1 : 1);
        if (j >= 0 && j < w.length) [w[i], w[j]] = [w[j], w[i]];
      }
    });
    openManager();
    return;
  }
  e.preventDefault();
  handleCmd(raw);
});

/* ---------- 双击文字编辑 ---------- */
document.addEventListener('dblclick', e => {
  if (!editing) return;
  const el = e.target.closest('[data-t]');
  if (!el || el.closest('#studio') || el.closest('#dyLogin')) return;
  e.preventDefault(); e.stopPropagation();
  el.contentEditable = 'true';
  el.focus();
  const range = document.createRange();
  range.selectNodeContents(el);
  const sel = getSelection();
  sel.removeAllRanges(); sel.addRange(range);
  const key = el.dataset.t;
  const finish = () => {
    el.contentEditable = 'false';
    const val = el.innerText.replace(/\u00a0/g, ' ').trim();
    if (key.startsWith('name')) change(() => { data.names[+key.slice(4)] = val; });
    else change(() => { data.text[key] = val; });
  };
  el.addEventListener('blur', finish, { once: true });
  el.addEventListener('keydown', ev => {
    if (ev.key === 'Enter' && !ev.shiftKey) { ev.preventDefault(); el.blur(); }
    if (ev.key === 'Escape') { el.blur(); }
  });
});

/* ---------- 补齐静态文字的可编辑性 ---------- */
const EXTRA_TEXT = [
  ['footer .contacts a strong', 'ctel'],
  ['footer .contacts button strong', 'cwx'],
  ['footer .contacts a small', 'ctell'],
  ['footer .contacts button small', 'cwxl'],
  ['.wallbar small', 'wallbar']
];
function patchExtra() {
  EXTRA_TEXT.forEach(([sel, key]) => {
    const el = q(sel);
    if (el && !el.dataset.t) {
      el.dataset.t = key;
      if (baseText[key] === undefined) baseText[key] = el.innerHTML;
    }
  });
}
function restoreExtra() {
  EXTRA_TEXT.forEach(([sel, key]) => {
    const el = q(sel);
    if (el && data.text[key] != null) el.innerHTML = esc(data.text[key]).replaceAll('\n', '<br>');
  });
}
const _draw = draw;
draw = function (...args) {
  const result = _draw.apply(this, args);
  patchExtra();
  restoreExtra();
  return result;
};

/* ---------- 启动 ---------- */
buildEntry();
updateEntry();
patchExtra();
restoreExtra();
(async () => {
  await loadRemote();
  draw();
  if (ghToken) {
    try {
      await api('/user');
      authed = true; admin = true;
      updateEntry(); draw();
      toast('已恢复登录');
    } catch (_) {
      sessionStorage.removeItem('dy_token');
      ghToken = ''; updateEntry();
    }
  }
})();
