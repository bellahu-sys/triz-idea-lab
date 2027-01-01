/* 待用素材：列出「我的素材收藏資料庫」裡用途有 TRIZ、還沒用過的素材，按「加入」放進專案。
   素材留在原處，這裡只把標題、連結、筆記帶進專案，並在素材上記錄「用在哪個專案」。
   用到主檔的 h、db、main、applyCapture、getProj、liveProjects、rootOf、platformOf、ytId、saveLocal、render。 */
window.MatPick = (() => {
  'use strict';
  const M = Cloud.MAT, USE = 'TRIZ', PRE = 'material:', BUCKET = 'game-images';
  const PAGE = 'https://playcraft-lab.github.io/design-db/' + encodeURIComponent('素材收藏.html');
  const KINDS = [['media', '靈感素材'], ['pool', '點子池'], ['insight', '思路紀錄']];
  let list = [], status = 'idle', at = 0, bars = [], dlgEl = null, redraw = null, pics = {};
  const c = () => Cloud.client(M.url, M.key);
  const must = r => { if (r.error) throw r.error; return r.data; };
  const arr = v => Array.isArray(v) ? v : [];
  const web = u => /^https?:\/\//i.test(u || '') ? u : '';
  const usedHere = m => m.used.filter(x => x && x.db === USE);
  const fresh = () => list.filter(m => !usedHere(m).length);
  const nameOf = m => m.title || (m.url ? platformOf(m.url) + ' 的' + m.kind : '沒有標題的' + m.kind);

  async function load() {
    if (status === 'loading') return;
    status = 'loading';
    try {
      if (!await Cloud.signedIn(M.url, M.key)) { status = 'login'; list = []; return; }
      let rows = [];
      for (let n = 0; ; n += 1000) {
        const d = must(await c().from('app_settings').select('key,value').like('key', PRE + '%').order('key').range(n, n + 999));
        rows = rows.concat(d); if (d.length < 1000) break;
      }
      list = rows.map(r => { const v = r.value || {}; return {id: r.key.slice(PRE.length), title: String(v.title || ''), url: web(v.url), note: String(v.note || ''), kind: String(v.kind || '網頁'), at: Number(v.at) || 0,
        uses: arr(v.uses).length ? v.uses : [v.use], used: arr(v.used), images: arr(v.images).map(String)}; })
        .filter(m => m.uses.includes(USE)).sort((a, b) => b.at - a.at);
      status = 'ok'; at = Date.now();
    } catch (e) { console.warn(e); status = 'error'; }
    finally { paint(); if (redraw) redraw(); }
  }
  async function covers() {
    const need = list.map(m => m.images[0]).filter(p => p && !pics[p]);
    for (let i = 0; i < need.length; i += 200) must(await c().storage.from(BUCKET).createSignedUrls(need.slice(i, i + 200), 21600)).forEach(x => { if (x.signedUrl) pics[x.path] = x.signedUrl; });
  }
  // 讀最新的一筆再改，不蓋掉素材收藏那邊剛改的內容
  async function setUsed(m, change) {
    const key = PRE + m.id, d = must(await c().from('app_settings').select('value').eq('key', key));
    if (!d.length) throw new Error('這筆素材已經刪除');
    const used = change(arr(d[0].value.used));
    if (!must(await c().from('app_settings').update({value: Object.assign({}, d[0].value, {used})}).eq('key', key).select('key')).length) throw new Error('沒有存成功');
    m.used = used;
  }

  /* ---------- 畫面上的一行提示 ---------- */
  function bar() {
    const b = h('div', {class: 'noprint matbar'}); bars = bars.filter(x => x.isConnected); bars.push(b); paint();
    if (status === 'idle') load();
    return b;
  }
  function paint() {
    bars.forEach(b => {
      b.innerHTML = '';
      const n = fresh().length;
      if (status === 'login') b.append(h('span', null, '登入素材收藏，就能在這裡看到標了 TRIZ 的素材。'), h('button', {class: 'small', onclick: login}, '登入素材收藏'));
      else if (status === 'error') b.append(h('span', null, '讀不到素材收藏。'), h('button', {class: 'small', onclick: load}, '再試一次'));
      else if (status === 'ok') b.append(h('b', null, '待用素材 ' + n + ' 筆'), h('button', {class: 'small' + (n ? ' primary' : ''), onclick: open}, n ? '打開來用' : '打開'));
      else b.append(h('span', null, '讀取待用素材…'));
    });
  }
  async function login() {
    if (await Cloud.ask(M.url, M.key, '登入素材收藏', '用「我的素材收藏資料庫」的帳號和密碼。在這台電腦登入一次就會記住。')) { status = 'idle'; await load(); open(); }
  }

  /* ---------- 挑選視窗 ---------- */
  function open() {
    if (dlgEl) return;
    const ps = liveProjects().filter(p => !p.locked), here = state.pid && ps.find(p => p.id === state.pid);
    let tab = 'new', q = '';
    const proj = h('select', null, h('option', {value: ''}, '請選專案'), ps.map(p => h('option', {value: p.id}, (p.parentId ? '　' : '') + p.name)));
    proj.value = here ? here.id : '';
    const kind = h('select', null, KINDS.map(([v, t]) => h('option', {value: v}, t)));
    const find = h('input', {type: 'search', placeholder: '找標題或筆記', 'aria-label': '找標題或筆記'});
    const tabs = h('div', {class: 'row'}), msg = h('p', {class: 'matmsg', role: 'status'}), box = h('div', {class: 'matlist'});
    const say = (t, bad) => { msg.textContent = t; msg.style.color = bad ? 'var(--bad)' : 'var(--good)'; };
    find.addEventListener('input', () => { q = find.value.trim().toLowerCase(); redraw(); });
    dlgEl = h('dialog', {class: 'matdlg', 'aria-label': '待用素材'},
      h('div', {class: 'mathead'}, h('h3', null, '待用素材'), h('button', {onclick: () => dlgEl.close()}, '關閉')),
      h('div', {class: 'matto'}, h('label', null, '加入到哪個專案', proj), h('label', null, '放在哪裡', kind)),
      h('div', {class: 'mattools'}, tabs, find), msg, box);
    dlgEl.addEventListener('close', () => { dlgEl.remove(); dlgEl = redraw = null; render(); });

    async function add(m, btn) {
      const p = getProj(proj.value);
      if (!p) { say('請先在上面選一個專案。', true); return proj.focus(); }
      const dst = kind.value === 'pool' ? rootOf(p) || p : p, label = KINDS.find(k => k[0] === kind.value)[1];
      if (usedHere(m).some(x => x.id === dst.id && x.kind === kind.value)) return say('這筆已經加入過「' + dst.name + '」的' + label + '。', true);
      btn.disabled = true;
      // 先記錄再加入：記錄失敗就什麼都不做，不會變成「已加入但還顯示待用」
      try { await setUsed(m, u => u.concat({db: USE, id: dst.id, name: dst.name, kind: kind.value, at: Date.now()})); }
      catch (e) { console.warn(e); btn.disabled = false; return say('沒有加入，請確認網路後再按一次。', true); }
      applyCapture({text: nameOf(m), url: m.url || PAGE + '#m=' + m.id, note: m.note, from: '素材收藏'}, p.id, kind.value);
      saveLocal(); say('已加入「' + dst.name + '」的' + label + '。'); paint(); redraw();
    }
    async function back(m, btn) {
      btn.disabled = true;
      try { await setUsed(m, u => u.filter(x => !x || x.db !== USE)); say('已改回待用。專案裡已經加入的內容沒有刪除。'); paint(); redraw(); }
      catch (e) { console.warn(e); btn.disabled = false; say('沒有改成功，請確認網路後再按一次。', true); }
    }
    redraw = () => {
      const a = fresh(), b = list.filter(m => usedHere(m).length);
      tabs.innerHTML = ''; [['new', '待用 ' + a.length], ['used', '用過 ' + b.length]].forEach(([k, t]) => tabs.append(h('button', {class: 'small' + (tab === k ? ' primary' : ''), 'aria-pressed': String(tab === k), onclick: () => { tab = k; redraw(); }}, t)));
      const r = (tab === 'new' ? a : b).filter(m => !q || (m.title + '\n' + m.note).toLowerCase().includes(q));
      box.innerHTML = '';
      if (!r.length) box.append(h('p', {class: 'hint'}, q ? '沒有找到，換個字看看。' : tab === 'used' ? '還沒有用過的素材。' : '沒有待用的素材。在素材收藏把用途選成 TRIZ，就會出現在這裡。'));
      r.forEach(m => {
        const y = ytId(m.url), img = pics[m.images[0]] || (y ? 'https://i.ytimg.com/vi/' + y + '/hqdefault.jpg' : '');
        box.append(h('div', {class: 'matcard'},
          img ? h('img', {src: img, alt: '', loading: 'lazy', referrerpolicy: 'no-referrer'}) : h('div', {class: 'matno'}, m.kind),
          h('div', {class: 'matbody'}, h('b', null, nameOf(m)), m.note ? h('p', null, m.note) : null,
            tab === 'used' ? h('p', {class: 'hint'}, '用在：' + usedHere(m).map(x => '「' + x.name + '」').join('、')) : null,
            h('div', {class: 'row'}, h('button', {class: 'small primary', onclick: e => add(m, e.target)}, tab === 'used' ? '再加入一次' : '加入'),
              tab === 'used' ? h('button', {class: 'small', onclick: e => back(m, e.target)}, '改回待用') : null,
              h('a', {href: m.url || PAGE + '#m=' + m.id, target: '_blank', rel: 'noopener'}, m.url ? '看原本的內容' : '看圖片')))));
      });
    };
    document.body.append(dlgEl); redraw(); dlgEl.showModal();
    const pull = () => covers().catch(e => console.warn(e)).then(() => { if (redraw) redraw(); });
    if (Date.now() - at > 60000) load().then(pull); else pull();
  }
  // 從素材收藏切回這個分頁時更新；一分鐘最多一次
  document.addEventListener('visibilitychange', () => { if (!document.hidden && status === 'ok' && Date.now() - at > 60000) load(); });
  return {bar, signOut: async () => { await Cloud.signOut(M.url, M.key); status = 'login'; list = []; pics = {}; paint(); }, connected: () => status === 'ok'};
})();
