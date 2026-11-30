/* app.js — Demo Mail (Gmail-style clone). Vanilla JS, localStorage persistence. All data is fictional. */
(() => {
'use strict';
const D = window.DATA, ME = D.ME, KEY = 'demomail.v1';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const IC = {
  menu: 'M3 6h18M3 12h18M3 18h18', search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
  inbox: 'M22 12h-6l-2 3h-4l-2-3H2M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z',
  star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
  send: 'M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z', trash: 'M3 6h18M8 6V4h8v2m-9 0l1 14h8l1-14', archive: 'M21 8v13H3V8M1 3h22v5H1zM10 12h4',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>', file: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6',
  mail: 'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 6l-10 7L2 6',
  alert: '<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>', info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  tag: 'M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82zM7 7h.01', back: 'M19 12H5M12 19l-7-7 7-7', plus: 'M12 5v14M5 12h14',
  more: '<path d="M12 5h.01M12 12h.01M12 19h.01" stroke-width="3"/>', clip: 'M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48',
  x: 'M18 6L6 18M6 6l12 12', reply: 'M9 17l-5-5 5-5M20 18v-2a4 4 0 0 0-4-4H4', fwd: 'M15 17l5-5-5-5M4 18v-2a4 4 0 0 1 4-4h12',
  help: '<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
  sliders: 'M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6', check: 'M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11',
  folder: 'M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z', down: 'M6 9l6 6 6-6', chart: 'M18 20V10M12 20V4M6 20v-6',
  edit: 'M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4z', ok: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14M22 4L12 14.01l-3-3"/>',
  grid: '<path d="M5 5h.01M12 5h.01M19 5h.01M5 12h.01M12 12h.01M19 12h.01M5 19h.01M12 19h.01M19 19h.01" stroke-width="3"/>', min: 'M5 12h14',
  user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>', dl: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3',
  refresh: 'M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15', left: 'M15 18l-6-6 6-6', right: 'M9 18l6-6-6-6'
};
const ico = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IC[n].startsWith('<') ? IC[n] : `<path d="${IC[n]}"/>`}</svg>`;

/* ---------- State ---------- */
const LAB0 = [['course', 'Course', '#1a73e8'], ['attendance', 'Attendance', '#188038'], ['assessments', 'Assessments', '#e37400'], ['codingmarathon', 'Coding Marathon', '#a142f4'], ['admissions', 'Admissions', '#d93025'], ['personal', 'Personal', '#e8710a'], ['work', 'Work', '#5f6368']];
const def = () => ({ ov: {}, added: [], del: [], labels: LAB0.map(([id, name, color]) => ({ id, name, color })), forms: JSON.parse(JSON.stringify(D.forms)), att: {}, sim: D.sim, side: 1, tasks: [], n: 0 });
let S; try { S = Object.assign(def(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { S = def(); }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage unavailable */ } };
const NOW = () => new Date(S.sim);
const sub = f => S.forms.find(x => x.form === f);
const labName = id => (S.labels.find(l => l.id === id) || {}).name || id, labCol = id => (S.labels.find(l => l.id === id) || {}).color || '#999';
const nk = s => String(s).toLowerCase().replace(/[\s_-]/g, '');
let ALL = [], TC = {};
const build = () => {
  ALL = [...D.emails, ...S.added].filter(m => !S.del.includes(m.id)).map(m => ({ ...m, ...(S.ov[m.id] || {}) }))
    .filter(m => !(m.needs && !(sub(m.needs) && sub(m.needs).seeded))).sort((a, b) => new Date(b.date) - new Date(a.date) || b.id.localeCompare(a.id));
  TC = {}; ALL.forEach(m => { TC[m.tid] = (TC[m.tid] || 0) + 1; });
};
const thOf = tid => ALL.filter(m => m.tid === tid).reverse();
const groups = list => { const g = new Map(); list.forEach(m => { if (!g.has(m.tid)) g.set(m.tid, []); g.get(m.tid).push(m); }); return [...g.values()]; };
const upd = (ids, p) => ids.forEach(id => { S.ov[id] = { ...S.ov[id], ...p }; });
const live = m => m.folder !== 'trash' && m.folder !== 'spam';
const FOLD = { inbox: m => m.folder === 'inbox' && !m.snooze, starred: m => m.starred && live(m), snoozed: m => m.snooze && live(m), important: m => m.important && live(m), sent: m => m.mine && m.folder === 'sent', drafts: m => m.folder === 'draft', all: live, spam: m => m.folder === 'spam', trash: m => m.folder === 'trash' };
const FOLDERS = [['inbox', 'Inbox', 'inbox'], ['starred', 'Starred', 'star'], ['snoozed', 'Snoozed', 'clock'], ['important', 'Important', 'tag'], ['sent', 'Sent', 'send'], ['drafts', 'Drafts', 'file'], ['all', 'All Mail', 'mail'], ['spam', 'Spam', 'alert'], ['trash', 'Trash', 'trash']];
const TABS = [['primary', 'Primary', 'inbox'], ['promotions', 'Promotions', 'tag'], ['social', 'Social', 'user'], ['updates', 'Updates', 'info']];
const unreadT = f => new Set(ALL.filter(m => f(m) && m.unread).map(m => m.tid)).size;

/* ---------- Formatting ---------- */
const fdate = (iso, full) => {
  const d = new Date(iso), n = NOW();
  if (full) return d.toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' });
  if (d.toDateString() === n.toDateString()) return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  return d.getFullYear() === n.getFullYear() ? d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : d.toLocaleDateString('en-US', { month: 'numeric', day: 'numeric', year: '2-digit' });
};
const longD = s => new Date(String(s).length <= 10 ? s + 'T00:00:00' : s).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
const longDT = s => new Date(s).toLocaleString('en-US', { month: 'long', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' });
const toIso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}T${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}:${String(d.getSeconds()).padStart(2, '0')}`;
const hue = s => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 360, 7);
const avatar = (p, cls = '') => `<span class="av ${cls}" style="background:hsl(${hue(p.n)} 55% 42%)" aria-hidden="true">${esc(p.n[0].toUpperCase())}</span>`;
const clean = t => String(t).replace(/\[\[btn:.*?\]\]/g, '');
function fb(t) {
  const out = []; let q = []; const fl = () => { if (q.length) { out.push(`<blockquote>${q.join('<br>')}</blockquote>`); q = []; } };
  String(t).split('\n').forEach(l => { if (l.startsWith('>')) q.push(esc(l.replace(/^>\s?/, ''))); else { fl(); out.push(esc(l).replace(/\[\[btn:(.+?)\|(.+?)\]\]/g, (_, a, h) => `<a class="bt" href="${h}">${a}</a>`) + '<br>'); } });
  fl(); return out.join('');
}

/* ---------- Search ---------- */
function parseQ(q) {
  const toks = [], re = /(-?\w+):("[^"]*"|\S+)|"[^"]*"|\S+/g; let m, last = null;
  while ((m = re.exec(q))) {
    if (m[1]) { const neg = m[1][0] === '-'; last = { op: m[1].replace('-', '').toLowerCase(), v: m[2].replace(/"/g, ''), neg }; toks.push(last); }
    else { const w = m[0].replace(/"/g, ''); if (last && ['subject', 'from', 'to'].includes(last.op) && m[0][0] !== '"') last.v += ' ' + w; else { last = null; toks.push({ op: '', v: w }); } }
  }
  return toks;
}
function match(m, t) {
  const v = t.v.toLowerCase(), x = s => String(s || '').toLowerCase(), dd = s => new Date(s.replace(/\//g, '-') + 'T00:00:00');
  switch (t.op) {
    case 'from': return (x(m.from.n) + ' ' + x(m.from.e)).includes(v);
    case 'to': return m.to.some(r => (x(r.n) + ' ' + x(r.e)).includes(v));
    case 'subject': return x(m.subject).includes(v);
    case 'is': return v === 'unread' ? m.unread : v === 'read' ? !m.unread : v === 'starred' ? m.starred : v === 'important' ? m.important : v === 'snoozed' ? !!m.snooze : true;
    case 'has': return v.startsWith('attach') ? m.attach.length > 0 : true;
    case 'after': return new Date(m.date) >= dd(v);
    case 'before': return new Date(m.date) < dd(v);
    case 'in': return v === 'anywhere' || (v === 'all' ? live(m) : v === 'sent' ? m.folder === 'sent' : v === 'drafts' ? m.folder === 'draft' : v === 'starred' ? m.starred : m.folder === v);
    case 'label': return m.labels.some(l => nk(l) === nk(t.v) || nk(labName(l)) === nk(t.v));
    default: return (x(m.from.n) + x(m.from.e) + x(m.subject) + x(m.body)).includes(v);
  }
}

/* ---------- UI primitives ---------- */
function closeMenus() { $$('.menu').forEach(m => m.remove()); }
function menu(anchor, items) {
  closeMenus(); const r = anchor.getBoundingClientRect(), m = document.createElement('div');
  m.className = 'menu'; m.setAttribute('role', 'menu');
  m.innerHTML = items.map((it, i) => it === '-' ? '<hr>' : `<button role="menuitem" data-mi="${i}">${it.ic ? ico(it.ic) : ''}<span>${esc(it.t)}</span>${it.chk !== undefined ? `<span class="ck2">${it.chk ? '✓' : ''}</span>` : ''}</button>`).join('');
  document.body.appendChild(m);
  m.style.left = Math.max(8, Math.min(innerWidth - m.offsetWidth - 8, r.left)) + 'px';
  m.style.top = Math.max(8, Math.min(r.bottom + 4, innerHeight - m.offsetHeight - 8)) + 'px';
  m.addEventListener('click', e => { const b = e.target.closest('[data-mi]'); if (!b) return; const it = items[b.dataset.mi]; closeMenus(); if (it.fn) it.fn(); });
  const f = $('button', m); if (f) f.focus();
}
const closeModal = () => $$('.modal').forEach(m => m.remove());
function modal(title, html, btns = [['Close']], onOpen) {
  closeModal(); const o = document.createElement('div'); o.className = 'modal';
  o.innerHTML = `<div class="dlg" role="dialog" aria-modal="true" aria-label="${esc(title)}"><h3>${esc(title)}</h3><div class="db">${html}</div><div class="df">${btns.map((b, i) => `<button class="${b[2] || 'tbtn'}" data-bi="${i}">${esc(b[0])}</button>`).join('')}</div></div>`;
  document.body.appendChild(o);
  o.addEventListener('click', e => { if (e.target === o) closeModal(); const b = e.target.closest('[data-bi]'); if (b) { const f = btns[b.dataset.bi][1]; if (!f || f(o) !== false) closeModal(); } });
  if (onOpen) onOpen(o); const f = $('input,select,button.pri', o); if (f) f.focus();
}
const confirmD = (msg, ok, fn) => modal('Please confirm', `<p>${esc(msg)}</p>`, [['Cancel'], [ok, fn, 'tbtn pri']]);
let tt, undoFn = null;
function toast(msg, undo, link) {
  const t = $('#toast'); undoFn = undo || null;
  t.innerHTML = `<span>${esc(msg)}</span>${undo ? '<button data-a="undo">Undo</button>' : ''}${link ? `<a href="${link}">View</a>` : ''}<button class="ib sm" data-a="toastx" aria-label="Dismiss">${ico('x')}</button>`;
  t.className = 'show'; clearTimeout(tt); tt = setTimeout(() => { t.className = ''; }, 6000);
}

/* ---------- Routing & rendering ---------- */
let sel = new Set(), page = 0, tab = 'primary', lastList = 'inbox', lastKey = '', expState = {};
const route = () => { const h = decodeURIComponent(location.hash.slice(1)) || 'inbox', [a, ...r] = h.split('/'); return { a, b: r.join('/') }; };
function render() {
  build(); const R = route(), key = R.a + '/' + R.b;
  if (key !== lastKey) { sel.clear(); page = 0; lastKey = key; }
  if (!['thread', 'dash', 'forms'].includes(R.a)) lastList = location.hash.slice(1) || 'inbox';
  closeMenus(); renderSide(R);
  if (R.a === 'thread') renderThread(R.b); else if (R.a === 'dash') renderDash(R.b); else if (R.a === 'forms') renderForms(R.b); else renderList(R);
  $('#q').value = R.a === 'search' ? R.b : '';
}
function renderSide(R) {
  const cur = R.a === 'label' ? 'label/' + R.b : R.a === 'dash' ? 'dash/' + R.b : R.a === 'forms' ? 'forms' : R.a;
  const li = (h, t, i, c) => `<a class="nav${cur === h ? ' on' : ''}" href="#${h}" title="${t}">${ico(i)}<span class="lbl">${t}</span>${c ? `<span class="cnt">${c}</span>` : ''}</a>`;
  $('#side').innerHTML = `<button class="compose" data-a="compose" title="Compose">${ico('edit')}<span class="lbl">Compose</span></button>` +
    FOLDERS.map(([k, t, i]) => li(k, t, i, k === 'drafts' ? (ALL.filter(FOLD.drafts).length || '') : (k === 'inbox' || k === 'spam') ? (unreadT(FOLD[k]) || '') : '')).join('') +
    `<div class="sh"><span class="lbl">Labels</span><button class="ib sm" data-a="addLab" aria-label="Create new label" title="Create new label">${ico('plus')}</button><button class="ib sm" data-a="manLab" aria-label="Manage labels" title="Manage labels">${ico('sliders')}</button></div>` +
    S.labels.map(l => { const c = unreadT(m => live(m) && m.labels.includes(l.id)); return `<a class="nav${cur === 'label/' + l.id ? ' on' : ''}" href="#label/${l.id}" title="${esc(l.name)}"><span class="dot" style="background:${l.color}"></span><span class="lbl">${esc(l.name)}</span>${c ? `<span class="cnt">${c}</span>` : ''}</a>`; }).join('') +
    `<div class="sh"><span class="lbl">Dashboards</span></div>` + li('dash/attendance', 'Attendance', 'chart') + li('dash/assessments', 'Assessments', 'check') + li('dash/admissions', 'Admissions', 'ok') + li('forms', 'Forms & Responses', 'file') +
    `<p class="note lbl">Fictional demo — no real people, institutions or documents.</p>`;
  const lab = R.a === 'label' ? labName(R.b) : R.a === 'search' ? 'Search' : (FOLDERS.find(f => f[0] === R.a) || ['', R.a === 'dash' ? 'Dashboard' : R.a === 'forms' ? 'Forms' : 'Mail'])[1];
  const n = unreadT(FOLD.inbox); document.title = `${lab}${n && R.a === 'inbox' ? ` (${n})` : ''} — Demo Mail (fictional)`;
}
function listFor(R) {
  if (R.a === 'search') { const toks = parseQ(R.b), hasIn = toks.some(t => t.op === 'in'); return ALL.filter(m => (hasIn || live(m)) && toks.every(t => t.neg ? !match(m, t) : match(m, t))); }
  if (R.a === 'label') return ALL.filter(m => live(m) && m.labels.includes(R.b));
  let l = ALL.filter(FOLD[R.a] || FOLD.inbox); if (R.a === 'inbox' || !FOLD[R.a]) l = l.filter(m => m.cat === tab); return l;
}
function renderList(R) {
  const st = $('.list') ? $('.list').scrollTop : 0, gs = groups(listFor(R)), total = gs.length, per = 50, pages = Math.max(1, Math.ceil(total / per));
  page = Math.min(page, pages - 1); const sl = gs.slice(page * per, page * per + per), all = sl.length && sl.every(g => sel.has(g[0].tid)), inInbox = R.a === 'inbox' || !FOLD[R.a] && R.a !== 'search' && R.a !== 'label';
  const bk = (op, ic, t) => `<button class="ib" data-a="bulk" data-op="${op}" aria-label="${t}" title="${t}">${ico(ic)}</button>`;
  let h = `<div class="tb"><label class="ib"><input type="checkbox" id="selAll" ${all ? 'checked' : ''} aria-label="Select all conversations"></label>`;
  if (sel.size) {
    h += (R.a === 'trash' ? bk('restore', 'refresh', 'Move to Inbox') + bk('del', 'trash', 'Delete forever') : R.a === 'spam' ? bk('notspam', 'inbox', 'Not spam') + bk('del', 'trash', 'Delete forever') : bk('archive', 'archive', 'Archive') + bk('spam', 'alert', 'Report spam') + bk('trash', 'trash', 'Delete')) +
      '<span class="vr"></span>' + bk('markunread', 'mail', 'Mark as unread') + bk('markread', 'ok', 'Mark as read') + bk('snooze', 'clock', 'Snooze') + '<span class="vr"></span>' + bk('move', 'folder', 'Move to') + bk('label', 'tag', 'Labels') + bk('more', 'more', 'More') + `<span class="selc">${sel.size} selected</span>`;
  } else h += `<button class="ib" data-a="refresh" aria-label="Refresh" title="Refresh">${ico('refresh')}</button>` + (total && (R.a === 'trash' || R.a === 'spam') ? `<button class="tbtn" data-a="empty">Delete all ${R.a === 'trash' ? 'trash' : 'spam'} messages now</button>` : '');
  h += `<span class="sp"></span><span class="pg">${total ? `${page * per + 1}–${Math.min(total, page * per + per)} of ${total}` : '0 of 0'}</span><button class="ib" data-a="prev" aria-label="Newer" ${page ? '' : 'disabled'}>${ico('left')}</button><button class="ib" data-a="next" aria-label="Older" ${page < pages - 1 ? '' : 'disabled'}>${ico('right')}</button></div>`;
  if (inInbox) h += `<div class="tabs" role="tablist">${TABS.map(([k, t, i]) => { const c = new Set(ALL.filter(m => FOLD.inbox(m) && m.cat === k && m.unread).map(m => m.tid)).size; return `<button role="tab" aria-selected="${k === tab}" class="${k === tab ? 'on' : ''}" data-a="tab" data-k="${k}">${ico(i)}<span>${t}</span>${c ? `<em>${c} new</em>` : ''}</button>`; }).join('')}</div>`;
  if (R.a === 'search') h += `<div class="sbar">Search results for <b>${esc(R.b)}</b> <a href="#inbox">Clear search</a></div>`;
  if (R.a === 'trash' || R.a === 'spam') h += `<div class="sbar">Messages in ${R.a === 'trash' ? 'Trash' : 'Spam'} can be restored. Use "Delete forever" to remove them permanently.</div>`;
  h += `<div class="list" role="list">` + (sl.length ? sl.map(g => rowHtml(g, R)).join('') : `<div class="empty">${ico('inbox')}<p>${R.a === 'search' ? 'No messages matched your search.' : 'Nothing here — no conversations in this view.'}</p></div>`) + `</div>`;
  $('#main').innerHTML = h; const l = $('.list'); if (l) l.scrollTop = st;
}
function rowHtml(g, R) {
  const m = g[0], tid = m.tid, un = g.some(x => x.unread), stt = g.some(x => x.starred), imp = g.some(x => x.important), n = TC[tid];
  let who; if (R.a === 'sent' || R.a === 'drafts') who = (R.a === 'drafts' ? '<span class="dr">Draft</span> ' : '') + 'To: ' + esc(m.to.map(t => t.n).join(', ') || '(no recipient)');
  else { const o = [...g].reverse(), names = [...new Set(o.map(x => x.mine ? 'me' : (n > 1 ? x.from.n.split(' ')[0] : x.from.n)))]; who = esc(names.join(', ')) + (n > 1 ? ` <span class="cn">${n}</span>` : ''); }
  const labs = [...new Set(g.flatMap(x => x.labels))].map(l => `<span class="chip" style="--c:${labCol(l)}">${esc(labName(l))}</span>`).join('');
  const snip = clean(m.body).replace(/\s+/g, ' ').slice(0, 120), atts = g.some(x => x.attach.length);
  return `<div class="row ${un ? 'unread' : 'read'}${sel.has(tid) ? ' sel' : ''}" role="listitem" tabindex="0" data-t="${tid}" data-d="${m.folder === 'draft' ? m.id : ''}" aria-label="${esc(m.from.n)}: ${esc(m.subject)}">
    <input type="checkbox" class="ck" ${sel.has(tid) ? 'checked' : ''} aria-label="Select conversation: ${esc(m.subject)}">
    <button class="star${stt ? ' on' : ''}" data-a="rstar" data-t="${tid}" aria-label="${stt ? 'Starred' : 'Not starred'}" aria-pressed="${stt}">${ico('star')}</button>
    <button class="imp${imp ? ' on' : ''}" data-a="rimp" data-t="${tid}" aria-label="${imp ? 'Important' : 'Not important'}" aria-pressed="${imp}">${ico('tag')}</button>
    <span class="snd">${who}</span><span class="sub">${labs}<b>${esc(m.subject)}</b><span class="snip"> – ${esc(snip)}</span></span>
    <span class="att">${atts ? ico('clip') : ''}</span><span class="dt">${m.snooze ? ico('clock') + ' ' : ''}${fdate(m.date)}</span>
    <span class="ra"><button class="ib sm" data-a="ract" data-op="archive" data-t="${tid}" aria-label="Archive" title="Archive">${ico('archive')}</button><button class="ib sm" data-a="ract" data-op="trash" data-t="${tid}" aria-label="Delete" title="Delete">${ico('trash')}</button><button class="ib sm" data-a="ract" data-op="${un ? 'markread' : 'markunread'}" data-t="${tid}" aria-label="${un ? 'Mark as read' : 'Mark as unread'}" title="${un ? 'Mark as read' : 'Mark as unread'}">${ico('mail')}</button><button class="ib sm" data-a="ract" data-op="snooze" data-t="${tid}" aria-label="Snooze" title="Snooze">${ico('clock')}</button></span></div>`;
}

/* ---------- Actions ---------- */
const snapUndo = () => { const s = JSON.stringify({ ov: S.ov, added: S.added, del: S.del }); return () => { const o = JSON.parse(s); S.ov = o.ov; S.added = o.added; S.del = o.del; save(); render(); }; };
function act(a, tids, arg, back) {
  const ms = ALL.filter(m => tids.includes(m.tid)), ids = ms.map(m => m.id), u = snapUndo(), nn = tids.length > 1 ? `${tids.length} conversations` : 'Conversation'; let msg = null;
  switch (a) {
    case 'archive': ms.filter(m => m.folder === 'inbox').forEach(m => upd([m.id], { folder: 'archive' })); msg = nn + ' archived'; break;
    case 'spam': upd(ids, { folder: 'spam' }); msg = nn + ' reported as spam'; break;
    case 'notspam': case 'restore': ms.filter(m => m.folder === 'spam' || m.folder === 'trash').forEach(m => upd([m.id], { folder: m.mine ? 'sent' : 'inbox' })); msg = nn + ' moved to Inbox'; break;
    case 'trash': upd(ids, { folder: 'trash' }); msg = nn + ' moved to Trash'; break;
    case 'markread': upd(ids, { unread: false }); msg = 'Marked as read'; break;
    case 'markunread': upd(ids, { unread: true }); msg = 'Marked as unread'; break;
    case 'star': upd([ms[0].id], { starred: true }); break;
    case 'unstar': upd(ids, { starred: false }); break;
    case 'imp': upd(ids, { important: true }); break; case 'unimp': upd(ids, { important: false }); break;
    case 'snooze': upd(ids, { snooze: arg }); msg = 'Snoozed until ' + arg; break;
    case 'move': ms.forEach(m => upd([m.id], { folder: arg === 'inbox' ? (m.mine ? 'sent' : 'inbox') : arg, snooze: null })); msg = 'Moved to ' + (arg === 'archive' ? 'All Mail' : arg[0].toUpperCase() + arg.slice(1)); break;
    case 'label': ms.forEach(m => { const s = new Set(m.labels); arg.on ? s.add(arg.id) : s.delete(arg.id); upd([m.id], { labels: [...s] }); }); msg = `Label "${labName(arg.id)}" ${arg.on ? 'applied' : 'removed'}`; break;
    case 'task': S.tasks.push({ subject: ms[0].subject, tid: tids[0] }); msg = 'Added to Tasks'; break;
    case 'del': ms.forEach(m => S.del.push(m.id)); msg = nn + ' deleted forever'; break;
  }
  save(); sel.clear();
  if (back && location.hash.slice(1) !== lastList) location.hash = lastList; else render();
  if (msg) toast(msg, u);
}
function op(o, tids, anchor, back) {
  const ms = ALL.filter(m => tids.includes(m.tid));
  if (o === 'snooze') {
    const mk = (off, h) => { const d = new Date(NOW()); d.setDate(d.getDate() + off); d.setHours(h, 0, 0, 0); return d.toLocaleString('en-US', { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric' }); }, wk = NOW().getDay();
    return menu(anchor, [['Later today', 0, 18], ['Tomorrow', 1, 8], ['This weekend', (6 - wk + 7) % 7 || 7, 8], ['Next week', (8 - wk) % 7 || 7, 8]].map(([t, off, h]) => ({ t: `${t} · ${mk(off, h)}`, ic: 'clock', fn: () => act('snooze', tids, mk(off, h), back) })));
  }
  if (o === 'move') return menu(anchor, [['inbox', 'Inbox'], ['archive', 'All Mail (archive)'], ['spam', 'Spam'], ['trash', 'Trash']].map(([k, t]) => ({ t, ic: 'folder', fn: () => act('move', tids, k, back) })));
  if (o === 'label') return menu(anchor, [...S.labels.map(l => { const has = ms.length && ms.every(m => m.labels.includes(l.id)); return { t: l.name, chk: has, fn: () => act('label', tids, { id: l.id, on: !has }, false) }; }), '-', { t: 'Create new label', ic: 'plus', fn: () => newLabel(tids) }, { t: 'Manage labels', ic: 'sliders', fn: manageLabels }]);
  if (o === 'more') return menu(anchor, [{ t: 'Mark as important', ic: 'tag', fn: () => act('imp', tids) }, { t: 'Mark as not important', ic: 'tag', fn: () => act('unimp', tids) }, { t: 'Add star', ic: 'star', fn: () => act('star', tids) }, { t: 'Remove star', ic: 'star', fn: () => act('unstar', tids) }, { t: 'Add to Tasks', ic: 'check', fn: () => act('task', tids) }, { t: 'Move to Inbox (unsnooze)', ic: 'inbox', fn: () => act('move', tids, 'inbox') }]);
  if (o === 'del') return confirmD('Delete the selected conversation(s) forever? This cannot be undone.', 'Delete forever', () => act('del', tids, null, back));
  act(o, tids, null, back);
}
function newLabel(tids) {
  modal('New label', '<label class="fl">Label name<input id="ln" maxlength="30" placeholder="e.g. Finance"></label>', [['Cancel'], ['Create', () => {
    const name = $('#ln').value.trim(); if (!name) return false; if (S.labels.some(l => nk(l.name) === nk(name))) { toast('That label already exists'); return false; }
    const id = 'l' + Date.now(); S.labels.push({ id, name, color: ['#1a73e8', '#188038', '#e37400', '#a142f4', '#d93025', '#00897b'][S.labels.length % 6] }); save();
    if (tids && tids.length) act('label', tids, { id, on: true }, false); else render(); toast(`Label "${name}" created`);
  }, 'tbtn pri']]);
}
function manageLabels() {
  const body = () => S.labels.map(l => `<div class="mrow"><span class="dot" style="background:${l.color}"></span><input value="${esc(l.name)}" data-id="${l.id}" aria-label="Rename label"><button class="tbtn" data-ml="${l.id}">Delete</button></div>`).join('');
  modal('Manage labels', `<div id="mlw">${body()}</div>`, [['Done', o => { $$('input[data-id]', o).forEach(i => { const l = S.labels.find(x => x.id === i.dataset.id); if (l && i.value.trim()) l.name = i.value.trim(); }); save(); render(); }, 'tbtn pri']], o => {
    o.addEventListener('click', e => { const b = e.target.closest('[data-ml]'); if (!b) return; const id = b.dataset.ml; S.labels = S.labels.filter(l => l.id !== id); [...D.emails, ...S.added].forEach(m => { const cur = (S.ov[m.id] || {}).labels || m.labels; if (cur.includes(id)) upd([m.id], { labels: cur.filter(x => x !== id) }); }); save(); $('#mlw', o).innerHTML = body(); });
  });
}

/* ---------- Thread view ---------- */
function renderThread(tid) {
  let ms = thOf(tid); if (!ms.length) { location.hash = lastList; return; }
  const wasUn = new Set(ms.filter(m => m.unread).map(m => m.id));
  if (wasUn.size) { upd([...wasUn], { unread: false }); save(); build(); ms = thOf(tid); renderSide(route()); }
  const last = ms[ms.length - 1], first = ms[0], subj = first.subject.replace(/^((re|fwd?):\s*)+/i, '');
  const inTrash = ms.every(m => m.folder === 'trash'), inSpam = ms.every(m => m.folder === 'spam'), labs = [...new Set(ms.flatMap(m => m.labels))];
  const stt = ms.some(m => m.starred), imp = ms.some(m => m.important);
  if (!expState[tid]) expState[tid] = new Set(ms.filter(m => m === last || wasUn.has(m.id)).map(m => m.id));
  const E = expState[tid], tb = (op, ic, t) => `<button class="ib" data-a="top" data-op="${op}" data-t="${tid}" aria-label="${t}" title="${t}">${ico(ic)}</button>`;
  $('#main').innerHTML = `<div class="tb"><button class="ib" data-a="back" aria-label="Back to list" title="Back">${ico('back')}</button>` +
    (inTrash ? tb('restore', 'refresh', 'Move to Inbox') + tb('del', 'trash', 'Delete forever') : inSpam ? tb('notspam', 'inbox', 'Not spam') + tb('del', 'trash', 'Delete forever') : tb('archive', 'archive', 'Archive') + tb('spam', 'alert', 'Report spam') + tb('trash', 'trash', 'Delete')) +
    '<span class="vr"></span>' + tb('markunread', 'mail', 'Mark as unread') + tb('snooze', 'clock', 'Snooze') + tb('task', 'check', 'Add to tasks') + '<span class="vr"></span>' + tb('move', 'folder', 'Move to') + tb('label', 'tag', 'Labels') + tb('more', 'more', 'More actions') +
    `<span class="sp"></span><button class="tbtn" data-a="expall" data-t="${tid}">${E.size === ms.length ? 'Collapse all' : 'Expand all'}</button></div>
    <div class="thread"><h2 class="ts">${esc(subj)} ${labs.map(l => `<span class="chip" style="--c:${labCol(l)}">${esc(labName(l))}</span>`).join('')}<button class="imp${imp ? ' on' : ''}" data-a="rimp" data-t="${tid}" aria-label="Important">${ico('tag')}</button></h2>` +
    ms.map(m => msgCard(m, E.has(m.id), ms.length)).join('') +
    `<div class="rbar"><button class="rbtn" data-a="reply" data-id="${last.id}">${ico('reply')} Reply</button><button class="rbtn" data-a="replyall" data-id="${last.id}">${ico('reply')} Reply all</button><button class="rbtn" data-a="fwd" data-id="${last.id}">${ico('fwd')} Forward</button></div></div>`;
}
function msgCard(m, open, n) {
  const toTxt = m.to.map(t => t.e === ME.e ? 'me' : esc(t.n)).join(', ') + (m.cc.length ? ', ' + m.cc.map(t => esc(t.n)).join(', ') : '');
  if (!open) return `<div class="msg" data-id="${m.id}"><button class="mc" data-a="tog" data-id="${m.id}" data-t="${m.tid}" aria-expanded="false">${avatar(m.from, 'sm')}<b>${m.mine ? 'me' : esc(m.from.n)}</b><span class="snip">${esc(clean(m.body).replace(/\s+/g, ' ').slice(0, 110))}</span><span class="dt">${fdate(m.date, 1)}</span></button></div>`;
  return `<div class="msg open" data-id="${m.id}"><div class="mh">${avatar(m.from)}<div class="mi"><button class="nm" data-a="tog" data-id="${m.id}" data-t="${m.tid}" aria-expanded="true"><b>${esc(m.from.n)}</b> <span class="em">&lt;${esc(m.from.e)}&gt;</span></button><button class="tome" data-a="det" data-id="${m.id}">to ${toTxt} ${ico('down')}</button>
    <div class="det" id="det-${m.id}" hidden><table><tr><td>from:</td><td>${esc(m.from.n)} &lt;${esc(m.from.e)}&gt;</td></tr><tr><td>to:</td><td>${m.to.map(t => esc(t.e)).join(', ')}</td></tr>${m.cc.length ? `<tr><td>cc:</td><td>${m.cc.map(t => esc(t.e)).join(', ')}</td></tr>` : ''}<tr><td>date:</td><td>${fdate(m.date, 1)}</td></tr><tr><td>subject:</td><td>${esc(m.subject)}</td></tr></table></div></div>
    <span class="dt">${fdate(m.date, 1)}</span><button class="star${m.starred ? ' on' : ''}" data-a="mstar" data-id="${m.id}" aria-label="Star message" aria-pressed="${!!m.starred}">${ico('star')}</button><button class="ib sm" data-a="reply" data-id="${m.id}" aria-label="Reply" title="Reply">${ico('reply')}</button><button class="ib sm" data-a="mmore" data-id="${m.id}" aria-label="More">${ico('more')}</button></div>
    <div class="mb">${fb(m.body)}</div>${m.attach.length ? `<div class="atts"><p>${m.attach.length} attachment${m.attach.length > 1 ? 's' : ''}</p>${m.attach.map((a, i) => `<button class="atc" data-a="dl" data-id="${m.id}" data-i="${i}" aria-label="Download ${esc(a.name)}">${ico('file')}<span><b>${esc(a.name)}</b><small>${8 + ((a.name.length * 7) % 60)} KB · HTML document</small></span>${ico('dl')}</button>`).join('')}</div>` : ''}</div>`;
}

/* ---------- Compose ---------- */
let cmp = null, saveT;
const parseRec = s => s.split(/[,;]/).map(x => x.trim()).filter(Boolean).map(e => { const k = Object.values(D.P).find(p => p.e === e); return k ? { n: k.n, e } : { n: e.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, c => c.toUpperCase()), e }; });
function openCompose(o = {}) {
  if (cmp) closeCompose(); const d = o.draft;
  cmp = { id: d ? d.id : null, tid: o.tid || (d && d.tid) || null, att: o.attach || (d ? d.attach : []) || [] };
  $('#cmp-host').innerHTML = `<div id="cmpw" class="cw" role="dialog" aria-label="New message"><div class="ch"><span>${o.subject ? esc(o.subject) : 'New Message'}</span><span class="sp"></span><button class="ib sm" data-a="cmin" aria-label="Minimize">${ico('min')}</button><button class="ib sm" data-a="cclose" aria-label="Save and close">${ico('x')}</button></div>
    <div class="cbd"><div class="cr"><label for="cto">To</label><input id="cto" autocomplete="off" value="${esc(d ? d.to.map(t => t.e).join(', ') : o.to || '')}"><button class="lnk" data-a="ccc">Cc</button></div>
    <div class="cr" id="ccrow" ${o.cc ? '' : 'hidden'}><label for="ccc">Cc</label><input id="ccc" value="${esc(o.cc || '')}"></div>
    <div class="cr"><input id="csub" placeholder="Subject" aria-label="Subject" value="${esc(d ? d.subject : o.subject || '')}"></div>
    <textarea id="cbody" aria-label="Message body">${esc(d ? d.body : o.body || '')}</textarea>${cmp.att.length ? `<div class="catts">${cmp.att.map(a => `<span class="chip2">${ico('clip')}${esc(a.name)}</span>`).join('')}</div>` : ''}</div>
    <div class="cf"><button class="send" data-a="csend">Send</button><span id="csaved" class="mut"></span><span class="sp"></span><button class="ib" data-a="cdisc" aria-label="Discard draft" title="Discard draft">${ico('trash')}</button></div></div>`;
  $('#cmpw').addEventListener('input', () => { clearTimeout(saveT); $('#csaved').textContent = 'Saving…'; saveT = setTimeout(() => { saveDraft(); $('#csaved') && ($('#csaved').textContent = 'Draft saved'); }, 600); });
  (o.to ? $('#cbody') : $('#cto')).focus(); if (o.to) $('#cbody').setSelectionRange(0, 0);
}
function draftObj() {
  const v = id => ($(id) ? $(id).value : '');
  return { to: parseRec(v('#cto')), cc: parseRec(v('#ccc')), subject: v('#csub').trim(), body: v('#cbody') };
}
function saveDraft() {
  if (!cmp || !$('#cmpw')) return; const o = draftObj(); if (!o.to.length && !o.cc.length && !o.subject && !o.body.trim()) return;
  if (!cmp.id) { cmp.id = 'd' + Date.now(); cmp.tid = cmp.tid || cmp.id; }
  const msg = { id: cmp.id, tid: cmp.tid, from: ME, ...o, date: toIso(new Date(NOW().getTime() + (++S.n) * 60000)), labels: [], cat: 'primary', folder: 'draft', unread: false, starred: false, important: false, mine: true, attach: cmp.att };
  const i = S.added.findIndex(x => x.id === cmp.id); if (i >= 0) { msg.date = S.added[i].date; S.added[i] = msg; } else S.added.push(msg);
  save(); if (route().a === 'drafts') { build(); renderList(route()); renderSide(route()); }
}
function closeCompose(quiet) { clearTimeout(saveT); saveDraft(); const had = cmp && cmp.id; $('#cmp-host').innerHTML = ''; cmp = null; if (had && !quiet) toast('Draft saved'); build(); renderSide(route()); if (route().a === 'drafts') renderList(route()); }
function removeDraft() { if (cmp && cmp.id) { S.added = S.added.filter(x => x.id !== cmp.id); S.ov[cmp.id] && delete S.ov[cmp.id]; save(); } }
function send() {
  const o = draftObj(); if (!o.to.length || o.to.some(r => !/^\S+@\S+\.\S+$/.test(r.e))) { toast('Please specify at least one valid recipient'); $('#cto').focus(); return; }
  const go = () => {
    const id = 'u' + Date.now(), tid = cmp.tid && !String(cmp.tid).startsWith('d') ? cmp.tid : id, att = cmp.att; removeDraft();
    const m = { id, tid, from: ME, ...o, subject: o.subject || '(no subject)', date: toIso(new Date(NOW().getTime() + (++S.n) * 60000)), labels: [], cat: 'primary', folder: 'sent', unread: false, starred: false, important: false, mine: true, attach: att };
    S.added.push(m); save(); $('#cmp-host').innerHTML = ''; cmp = null; render();
    toast('Message sent', () => { S.added = S.added.filter(x => x.id !== id); save(); openCompose({ ...o, to: o.to.map(t => t.e).join(', '), cc: o.cc.map(t => t.e).join(', '), tid: m.tid, attach: att }); render(); }, '#thread/' + tid);
  };
  if (!o.subject) confirmD('Send this message without a subject?', 'Send anyway', go); else go();
}
function replyTo(m, mode) {
  let to = m.mine ? m.to : [m.from], cc = [];
  if (mode === 'all') cc = [...m.to, ...m.cc].filter(x => x.e !== ME.e && !to.some(t => t.e === x.e));
  const q = `\n\nOn ${fdate(m.date, 1)}, ${m.from.n} <${m.from.e}> wrote:\n` + clean(m.body).split('\n').filter(l => !l.startsWith('>') && l.trim()).slice(0, 8).map(l => '> ' + l).join('\n');
  openCompose({ to: to.map(x => x.e).join(', '), cc: cc.map(x => x.e).join(', '), subject: /^re:/i.test(m.subject) ? m.subject : 'Re: ' + m.subject, body: q, tid: m.tid });
}
const forward = m => openCompose({ to: '', subject: /^fwd:/i.test(m.subject) ? m.subject : 'Fwd: ' + m.subject, attach: m.attach, body: `\n\n---------- Forwarded message ---------\nFrom: ${m.from.n} <${m.from.e}>\nDate: ${fdate(m.date, 1)}\nSubject: ${m.subject}\nTo: ${m.to.map(x => x.e).join(', ')}\n\n${clean(m.body)}` });

/* ---------- Attendance / assessment helpers ---------- */
const attRecs = () => D.att.map(a => ({ ...a, status: S.att[a.date] || a.status }));
function attStats(r) { const c = { P: 0, L: 0, A: 0, E: 0, C: 0 }; r.forEach(x => c[x.status]++); const den = r.length - c.E, att = c.P + c.L + c.C; return { c, total: r.length, den, att, pct: den ? Math.round(att / den * 1000) / 10 : 0 }; }
const SN = { P: 'Present', L: 'Late', A: 'Absent', E: 'Excused', C: 'Corrected (present)' };

/* ---------- Dashboards ---------- */
function renderDash(k) {
  const m = $('#main'); let h = '<div class="pg2">';
  if (k === 'attendance') {
    const r = attRecs(), s = attStats(r), mo = {};
    r.forEach(a => { (mo[a.date.slice(0, 7)] = mo[a.date.slice(0, 7)] || []).push(a); });
    h += `<h2>Attendance dashboard</h2><p class="mut">Product Management with Generative &amp; Agentic AI · LearnBridge Institute (fictional) · Feb 1 – Jul 31, 2025. Percentage = (present + late + corrected) ÷ (total days − excused), calculated from ${s.total} daily records.</p>
    <div class="dg"><div class="card ringc"><div class="ring" style="--p:${s.pct}"><b>${s.pct}%</b></div><span>Overall attendance</span></div>
    ${[['Present', s.c.P, 'P'], ['Late', s.c.L, 'L'], ['Absent', s.c.A, 'A'], ['Excused', s.c.E, 'E'], ['Corrected', s.c.C, 'C']].map(([t, v, c]) => `<div class="card stat"><i class="hd ${c}"></i><b>${v}</b><span>${t}</span></div>`).join('')}</div>
    <div class="card"><h3>Monthly attendance</h3><div class="bars">${Object.entries(mo).map(([ym, a]) => { const x = attStats(a); return `<div class="bar"><span style="height:${x.pct}%"></span><b>${x.pct}%</b><small>${new Date(ym + '-01T00:00:00').toLocaleDateString('en-US', { month: 'short' })}</small></div>`; }).join('')}</div></div>
    <div class="card"><h3>Every session</h3><div class="heat">${r.map(a => `<i class="hd ${a.status}" title="${longD(a.date)} — ${SN[a.status]}"></i>`).join('')}</div><p class="legend">${Object.entries(SN).map(([c, t]) => `<span><i class="hd ${c}"></i>${t}</span>`).join('')}</p></div>
    <div class="card"><h3>Absences &amp; late arrivals</h3><table class="tbl"><tr><th>Date</th><th>Session</th><th>Status</th><th></th></tr>${r.filter(a => a.status === 'A' || a.status === 'L').map(a => `<tr><td>${longD(a.date)}</td><td>${esc(a.topic)}</td><td><i class="hd ${a.status}"></i> ${SN[a.status]}</td><td>${a.status === 'A' ? '<a href="#forms/attendance">Request correction</a>' : ''}</td></tr>`).join('')}</table></div>`;
  } else if (k === 'assessments') {
    const T = D.tests, avg = Math.round(T.reduce((a, t) => a + t.score, 0) / T.length * 10) / 10, aa = Math.round(D.asg.reduce((a, b) => a + b, 0) / D.asg.length * 10) / 10;
    h += `<h2>Assessment dashboard</h2><p class="mut">Test series and weekly assignments (fictional results).</p><div class="dg">${[['Average test score', avg + '/100'], ['Best score', Math.max(...T.map(t => t.score))], ['Best rank', '#' + Math.min(...T.map(t => t.rank))], ['Avg assignment score', aa]].map(([t, v]) => `<div class="card stat"><b>${v}</b><span>${t}</span></div>`).join('')}</div>
    <div class="card"><h3>Test series</h3><table class="tbl"><tr><th>Test</th><th>Date</th><th>Score</th><th style="width:30%"></th><th>Rank</th></tr>${T.map(t => `<tr><td>${esc(t.name)}</td><td>${longD(t.date)}</td><td>${t.score}/${t.max}</td><td><div class="pb"><span style="width:${t.score}%"></span></div></td><td>${t.rank}/${t.of}</td></tr>`).join('')}</table></div>
    <div class="card"><h3>Weekly assignment scores</h3><div class="bars sm">${D.asg.map((v, i) => `<div class="bar" title="Week ${i + 1}: ${v}"><span style="height:${v}%"></span><small>${i + 1}</small></div>`).join('')}</div></div>`;
  } else {
    const us = sub('university'), jn = sub('joining'), sim = NOW(), done = (d) => d && new Date(d) <= sim;
    const steps = [['Application received', '2025-09-08T10:30:00', 'EVIT-' + D.ref.slice(5)], ['University selected', us && us.date, us ? us.data.university : 'Not yet submitted'], ['Joining date confirmed', jn && jn.date, jn ? longD(jn.data.choice) : 'Not yet submitted'], ['Enrollment processing', jn && jn.seeded ? '2025-11-26T10:00:00' : jn && toIso(new Date(new Date(jn.date).getTime() + 864e5)), 'Processing started'], ['Document verification', jn && '2025-12-09T15:45:00', 'Documents verified'], ['Joining preparation', jn && '2025-12-22T09:30:00', 'Checklist sent'], ['Joining day', jn && jn.data.choice + 'T09:00:00', jn ? longD(jn.data.choice) : '—']];
    const days = jn ? Math.ceil((new Date(jn.data.choice + 'T00:00:00') - sim) / 864e5) : null;
    h += `<h2>Admissions dashboard</h2><p class="mut">Eastern Valley Institute of Technology, Guwahati (fictional institution). Updates automatically when forms are submitted.</p>
    <div class="dg"><div class="card stat"><b>${esc(us ? us.data.university.split(',')[0] : '—')}</b><span>University</span></div><div class="card stat"><b>${esc(D.ref)}</b><span>Application reference</span></div><div class="card stat"><b>${jn ? longD(jn.data.choice) : 'Not selected'}</b><span>Joining date</span></div><div class="card stat"><b>${days === null ? '—' : days > 0 ? days + ' days' : 'Joined'}</b><span>${days > 0 ? 'Until joining' : 'Status'}</span></div></div>
    <div class="card"><h3>Progress</h3><ol class="tl">${steps.map(([t, d, sub2]) => `<li class="${done(d) ? 'done' : ''}"><i></i><b>${t}</b><span>${esc(sub2)}</span><small>${d && done(d) ? longDT(d) : 'Pending'}</small></li>`).join('')}</ol></div>
    <div class="card"><h3>Joining-date options</h3><p>${D.JOIN.map(x => `<span class="chip2${jn && jn.data.choice === x ? ' ok' : ''}">${longD(x)}${jn && jn.data.choice === x ? ' ✓ selected' : ''}</span>`).join(' ')}</p><p><a class="bt" href="#forms/joining">Open joining-date form</a></p></div>`;
  }
  m.innerHTML = h + '</div>';
}

/* ---------- Forms ---------- */
const uniSel = () => sub('university') ? sub('university').data.university : D.UNIS[0];
const OP = o => Array.isArray(o) ? o : [o, o];
const FD = {
  university: { t: 'University selection', d: 'Choose your institute for further studies.', lock: 1, from: 'adm', lab: ['admissions'], att: [{ name: 'University-Selection.html', doc: 'univ' }],
    fields: () => [{ k: 'university', l: 'University', type: 'select', o: D.UNIS }, { k: 'ref', l: 'Application reference number', type: 'text', ro: 1, v: D.ref }, { k: 'confirm', l: 'I confirm this is my final choice.', type: 'check' }],
    subj: d => `University selection received — ${d.university}`, body: d => `Dear Demo Student,\n\nWe have recorded your university selection: ${d.university}.\nApplication reference: ${d.ref}.\n\nNo further action is needed at this stage.` },
  joining: { t: 'Joining date selection', d: 'Confirm your joining date before the deadline.', lock: 1, dl: 1, from: 'adm', lab: ['admissions'], att: [{ name: 'Joining-Date-Confirmation.html', doc: 'joining' }],
    fields: () => [{ k: 'university', l: 'Selected university', type: 'text', ro: 1, v: uniSel() }, { k: 'ref', l: 'Application reference number', type: 'text', ro: 1, v: D.ref }, { k: 'choice', l: 'Joining date', type: 'radio', o: D.JOIN.map(x => [x, longD(x)]) }, { k: 'confirm', l: 'I confirm my joining date and understand it cannot be changed after submission.', type: 'check' }],
    subj: d => `Joining date confirmation received — ${longD(d.choice)}`, body: d => `Dear Demo Student,\n\nThank you. We have received your response.\n\nSelected joining date: ${longD(d.choice)}\nUniversity: ${d.university}\nReference: ${d.ref}` },
  attendance: { t: 'Attendance correction', d: 'Dispute an absence or late mark.', from: 'att', lab: ['attendance'], cat: 'updates',
    fields: () => [{ k: 'date', l: 'Day to correct', type: 'select', o: attRecs().filter(a => a.status === 'A' || a.status === 'L').map(a => [a.date, `${longD(a.date)} (${SN[a.status]})`]) }, { k: 'reason', l: 'Reason / evidence', type: 'textarea', opt: 1 }],
    subj: d => `Attendance correction approved — ${longD(d.date)}`, body: d => `Hello Demo,\n\nYour correction request for ${longD(d.date)} has been reviewed and approved. The day now counts as present.`, after: d => { S.att[d.date] = 'C'; } },
  test: { t: 'Test registration', d: 'Register for an upcoming test.', from: 'test', lab: ['assessments'], cat: 'updates',
    fields: () => [{ k: 'test', l: 'Test', type: 'select', o: D.tests.map(t => [t.id, `${t.name} — ${longD(t.date)}`]) }, { k: 'mode', l: 'Mode', type: 'select', o: ['Online proctored', 'Centre-based'] }],
    subj: d => `Test registration confirmed: ${(D.tests.find(t => t.id === d.test) || {}).name}`, body: d => `Hello Demo,\n\nYou are registered for "${(D.tests.find(t => t.id === d.test) || {}).name}" (${d.mode}). Admit card will be shared 24 hours before the test.` },
  marathon: { t: 'Coding marathon registration', d: 'Join a CodeSprint track.', from: 'code', lab: ['codingmarathon'], cat: 'updates', att: [{ name: 'CodeSprint-Participation.html', doc: 'marathon' }],
    fields: () => [{ k: 'track', l: 'Track', type: 'select', o: ['Beginner (Python)', 'Intermediate (Python + SQL)', 'Advanced (Algorithms)'] }, { k: 'team', l: 'Team name (optional)', type: 'text', opt: 1 }],
    subj: d => `CodeSprint registration confirmed — ${d.track}`, body: d => `Hi Demo,\n\nYou are registered for the ${d.track} track${d.team ? ` as team "${d.team}"` : ''}. Round 1 problems unlock at 10:00 AM IST on the start date.` },
  docs: { t: 'Document verification', d: 'Submit a document for verification.', from: 'adm', lab: ['admissions'], att: [{ name: 'Application-Processing-Status.html', doc: 'appproc' }],
    fields: () => [{ k: 'doc', l: 'Document', type: 'select', o: ['Identity proof (fictional)', 'Class 12 marksheet (fictional)', 'Course completion letter', 'Passport-size photograph'] }, { k: 'note', l: 'Notes', type: 'textarea', opt: 1 }],
    subj: d => `Document received for verification: ${d.doc}`, body: d => `Dear Demo Student,\n\nWe have received "${d.doc}" and queued it for verification. You will be notified within 3 working days.` }
};
const joinClosed = () => NOW() > new Date(D.deadline);
function clockBar() {
  return `<div class="clock">${ico('clock')}<b>Simulation clock</b><input type="datetime-local" id="simIn" value="${S.sim.slice(0, 16)}" aria-label="Simulation clock"><button class="tbtn pri" data-a="setsim">Apply</button><button class="tbtn" data-a="preset" data-v="2025-11-25T10:00:00">Nov 25, 2025 · 10:00 AM (before deadline)</button><button class="tbtn" data-a="preset" data-v="2025-11-26T09:00:00">Nov 26, 2025 (after deadline)</button><button class="tbtn" data-a="preset" data-v="2026-11-30T12:00:00">Reset to Nov 30, 2026</button></div>`;
}
function renderForms(id) {
  const cur = FD[id] ? id : null, status = k => { const f = FD[k], s = sub(k); return f.lock ? (s ? '✓ Submitted' : f.dl && joinClosed() ? 'Closed' : 'Not submitted') : `${S.forms.filter(x => x.form === k).length} submitted`; };
  let h = `<div class="pg2"><h2>Forms &amp; Responses</h2><p class="mut">Submissions are saved in this browser (localStorage) and generate a simulated email in your inbox.</p>${clockBar()}<div class="fgrid">` +
    Object.entries(FD).map(([k, f]) => `<a class="fc${k === cur ? ' on' : ''}" href="#forms/${k}"><b>${f.t}</b><span>${f.d}</span><em>${status(k)}</em></a>`).join('') + '</div>';
  if (cur) {
    const F = FD[cur], ex = F.lock && sub(cur), closed = F.dl && !ex && joinClosed(), dis = ex || closed ? 'disabled' : '', val = k => ex ? ex.data[k] : undefined;
    h += `<div class="card"><h3>${F.t}</h3>`;
    if (F.dl) h += `<div class="ban ${ex ? 'ok' : closed ? 'bad' : ''}">Response deadline: <b>${longDT(D.deadline)}</b> · Simulation clock: <b>${longDT(S.sim)}</b> · ${ex ? `Submitted ${longDT(ex.date)}` : closed ? 'Deadline passed — this form is closed.' : 'Open'}</div>`;
    h += `<form id="ff" data-f="${cur}" novalidate>` + F.fields().map(f => {
      const v = val(f.k) !== undefined ? val(f.k) : f.v;
      if (f.type === 'select') return `<label class="fl">${f.l}<select name="${f.k}" ${dis}><option value="">Choose…</option>${f.o.map(OP).map(([a, b]) => `<option value="${esc(a)}" ${v === a ? 'selected' : ''}>${esc(b)}</option>`).join('')}</select></label>`;
      if (f.type === 'radio') return `<fieldset class="fl" ${dis}><legend>${f.l}</legend>${f.o.map(([a, b]) => `<label class="rd"><input type="radio" name="${f.k}" value="${a}" ${v === a ? 'checked' : ''} ${dis}> ${b}${v === a ? ' <em class="selt">Selected</em>' : ''}</label>`).join('')}</fieldset>`;
      if (f.type === 'check') return `<label class="rd"><input type="checkbox" name="${f.k}" ${v ? 'checked' : ''} ${dis}> ${f.l}</label>`;
      if (f.type === 'textarea') return `<label class="fl">${f.l}<textarea name="${f.k}" rows="3" ${dis}>${esc(v || '')}</textarea></label>`;
      return `<label class="fl">${f.l}<input name="${f.k}" value="${esc(v || '')}" ${f.ro ? 'readonly' : ''} ${dis}></label>`;
    }).join('') + `<div class="fb"><button class="tbtn pri" type="submit" ${dis}>Submit response</button>${ex ? `<button class="tbtn" type="button" data-a="resetForm" data-k="${cur}">Reset this response (demo)</button>` : ''}</div></form>`;
    const hist = S.forms.filter(x => x.form === cur);
    h += `<h3>Your submissions</h3>` + (hist.length ? `<table class="tbl"><tr><th>Submitted</th><th>Response</th></tr>${hist.map(x => `<tr><td>${longDT(x.date)}</td><td>${Object.entries(x.data).filter(([k, v]) => v !== '' && v !== false).map(([k, v]) => `${k}: ${esc(k === 'choice' || k === 'date' ? longD(v) : v === true ? 'yes' : v)}`).join(' · ')}</td></tr>`).join('')}</table>` : '<p class="mut">No submissions yet.</p>') + '</div>';
  }
  $('#main').innerHTML = h + '</div>';
}
function submitForm(k, fd) {
  const F = FD[k], data = {};
  if (F.dl && joinClosed() && !sub(k)) return toast('The response deadline has passed. This form is closed.');
  if (F.lock && sub(k)) return toast('You have already submitted this form.');
  for (const f of F.fields()) {
    const v = f.type === 'check' ? fd.get(f.k) === 'on' : String(fd.get(f.k) ?? f.v ?? '').trim();
    if (!f.opt && !v) return toast(`Please complete: ${f.l}`);
    data[f.k] = v;
  }
  S.forms.push({ form: k, date: S.sim, data }); if (F.after) F.after(data);
  const mail = (subject, body, when, extra = {}) => { const id = 'f' + Date.now() + Math.random().toString(36).slice(2, 5); S.added.push({ id, tid: id, form: k, from: D.P[F.from], to: [ME], cc: [], subject, body: body + `\n\nRegards,\n${D.P[F.from].n}`, date: toIso(when), labels: F.lab, cat: F.cat || 'primary', folder: 'inbox', unread: true, starred: false, important: true, mine: false, attach: [], ...extra }); };
  mail(F.subj(data), F.body(data), new Date(NOW().getTime() + 60000), { attach: F.att || [], starred: k === 'joining' });
  if (k === 'joining') mail('Enrollment processing has begun', 'Dear Demo Student,\n\nYour enrollment processing has started. Next you will receive instructions for document verification.', new Date(NOW().getTime() + 864e5));
  save(); render(); toast('Response submitted — a confirmation email was added to your inbox', null, '#inbox');
}

/* ---------- Documents (watermarked, downloadable) ---------- */
const WM = 'FICTIONAL TRAINING DOCUMENT — NOT VALID FOR OFFICIAL USE';
const tbl = (h, rows) => `<table><tr>${h.map(x => `<th>${x}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const wrap = (title, body) => `<!doctype html><html><head><meta charset="utf-8"><title>${esc(title)}</title><style>body{font:15px/1.55 Georgia,serif;max-width:780px;margin:40px auto;padding:0 24px;color:#222}h1{font:600 24px Arial,sans-serif;border-bottom:3px solid #1a73e8;padding-bottom:8px}table{border-collapse:collapse;width:100%;margin:14px 0}td,th{border:1px solid #bbb;padding:6px 10px;text-align:left;font-size:14px}th{background:#f1f3f4}.wm{position:fixed;top:42%;left:-5%;width:110%;text-align:center;transform:rotate(-24deg);font:700 30px Arial;color:rgba(200,0,0,.14);pointer-events:none}.top{background:#fdecea;color:#b3261e;font:700 12px Arial;padding:6px;text-align:center;letter-spacing:.5px}small{color:#777;font-family:Arial}</style></head><body><div class="wm">${WM}</div><div class="top">${WM}</div>${body}<p><small>Generated by the Demo Mail educational project. All institutions, people, numbers and references are fictional. This document has no signature, seal or official letterhead.</small></p></body></html>`;
const DOCS = {
  enrollment: () => ['Course Enrollment Confirmation', `<h1>Course Enrollment Confirmation</h1>${tbl(['Item', 'Detail'], [['Provider', 'LearnBridge Institute (fictional)'], ['Programme', 'Product Management with Generative &amp; Agentic AI'], ['Learner', ME.n], ['Start – End', 'February 1, 2025 – July 31, 2025'], ['Schedule', 'Weekdays, 9:00 AM IST (live online)'], ['Status', 'Enrolled']])}`],
  attsum: () => { const s = attStats(attRecs()); return ['Attendance Summary', `<h1>Attendance Summary</h1><p>Learner: ${ME.n} · Programme: Product Management with Generative &amp; Agentic AI</p>${tbl(['Metric', 'Value'], [['Total sessions', s.total], ['Present', s.c.P], ['Late', s.c.L], ['Absent', s.c.A], ['Excused', s.c.E], ['Corrected', s.c.C], ['Attendance %', `<b>${s.pct}%</b>`]])}`]; },
  assess: () => ['Assessment Results', `<h1>Assessment Results</h1><p>Learner: ${ME.n}</p>${tbl(['Test', 'Date', 'Score', 'Rank'], D.tests.map(t => [esc(t.name), longD(t.date), `${t.score}/${t.max}`, `${t.rank}/${t.of}`]))}<p>Average: <b>${(D.tests.reduce((a, t) => a + t.score, 0) / D.tests.length).toFixed(1)}</b></p>`],
  marathon: () => ['Coding Marathon Participation', `<h1>CodeSprint Marathon — Participation Record</h1>${tbl(['Round', 'Outcome'], [['Round 1', '4 of 5 solved · rank 31/212'], ['Round 2', 'Rank 18/60 · qualified'], ['Final', 'Placed 9th of 20 finalists']])}<p>Participant: ${ME.n}. This is a training record, not a certificate.</p>`],
  univ: () => ['University Selection', `<h1>University Selection Record</h1>${tbl(['Item', 'Detail'], [['Applicant', ME.n], ['Reference', D.ref], ['Selected university', esc(uniSel())], ['Submitted', sub('university') ? longDT(sub('university').date) : '—']])}`],
  appproc: () => ['Application Processing Status', `<h1>Application Processing Status</h1>${tbl(['Stage', 'Status'], [['Application received', 'Complete'], ['University selected', sub('university') ? 'Complete' : 'Pending'], ['Joining date confirmed', sub('joining') ? 'Complete' : 'Pending'], ['Enrollment processing', sub('joining') ? 'In progress / complete' : 'Pending'], ['Document verification', 'See dashboard']])}<p>Reference: ${D.ref}</p>`],
  joining: () => { const j = sub('joining'); return ['Joining Date Confirmation', `<h1>Joining Date Confirmation</h1>${tbl(['Item', 'Detail'], [['Applicant', ME.n], ['University', esc(uniSel())], ['Reference', D.ref], ['Selected joining date', j ? `<b>${longD(j.data.choice)}</b>` : 'Not selected'], ['Response received', j ? longDT(j.date) : '—'], ['Response deadline', longDT(D.deadline)]])}`]; },
  checklist: () => ['Enrollment Checklist', `<h1>Enrollment Checklist</h1>${tbl(['Step', 'Done'], [['Activate campus account', '☐'], ['Review fee schedule', '☐'], ['Hostel preference form', '☐'], ['Upload verified documents', '☑'], ['Print reference number: ' + D.ref, '☐']])}`],
  weekly: w => ['Weekly Report', `<h1>Weekly Report — Week ${w}</h1><p>Topic: ${esc(D.TOPICS[w - 1])}</p>${tbl(['Metric', 'Value'], [['Sessions attended', `${D.att.filter(a => a.week === w && a.status !== 'A').length}/${D.att.filter(a => a.week === w).length}`], ['Assignment score', D.asg[w - 1] + '/100']])}`],
  receipt: a => { const [v, amt] = String(a || 'Vendor|₹ 0').split('|'); return ['Receipt', `<h1>Receipt — ${esc(v)}</h1>${tbl(['Item', 'Amount'], [['Payment', esc(amt)], ['Payer', ME.n]])}`]; },
  generic: a => [String(a || 'Document'), `<h1>${esc(a || 'Document')}</h1><p>Sample attachment for the demo mailbox.</p>`]
};
function download(m, i) {
  const a = m.attach[i], [t, b] = (DOCS[a.doc] || DOCS.generic)(a.arg), blob = new Blob([wrap(t, b)], { type: 'text/html' }), u = URL.createObjectURL(blob), l = document.createElement('a');
  l.href = u; l.download = a.name.endsWith('.html') ? a.name : a.name + '.html'; document.body.appendChild(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(u), 1000); toast('Downloaded ' + a.name);
}

/* ---------- Events ---------- */
const getM = id => ALL.find(m => m.id === id);
const H = {
  compose: () => openCompose(), addLab: () => newLabel(), manLab: manageLabels, refresh: () => { render(); toast('Refreshed'); },
  prev: () => { page = Math.max(0, page - 1); render(); }, next: () => { page++; render(); },
  tab: b => { tab = b.dataset.k; sel.clear(); page = 0; render(); },
  bulk: b => op(b.dataset.op, [...sel], b), ract: b => op(b.dataset.op, [b.dataset.t], b),
  top: b => op(b.dataset.op, [b.dataset.t], b, true), back: () => { location.hash = lastList; },
  rstar: b => { const g = ALL.filter(m => m.tid === b.dataset.t); act(g.some(m => m.starred) ? 'unstar' : 'star', [b.dataset.t]); },
  rimp: b => { const g = ALL.filter(m => m.tid === b.dataset.t); act(g.some(m => m.important) ? 'unimp' : 'imp', [b.dataset.t]); },
  mstar: b => { const m = getM(b.dataset.id); upd([m.id], { starred: !m.starred }); save(); render(); },
  tog: b => { const s = expState[b.dataset.t], id = b.dataset.id; s.has(id) ? s.delete(id) : s.add(id); render(); },
  expall: b => { const ms = thOf(b.dataset.t); expState[b.dataset.t] = expState[b.dataset.t].size === ms.length ? new Set([ms[ms.length - 1].id]) : new Set(ms.map(m => m.id)); render(); },
  det: b => { const d = $('#det-' + b.dataset.id); d.hidden = !d.hidden; },
  reply: b => replyTo(getM(b.dataset.id)), replyall: b => replyTo(getM(b.dataset.id), 'all'), fwd: b => forward(getM(b.dataset.id)),
  mmore: b => { const m = getM(b.dataset.id); menu(b, [{ t: 'Reply', ic: 'reply', fn: () => replyTo(m) }, { t: 'Reply all', ic: 'reply', fn: () => replyTo(m, 'all') }, { t: 'Forward', ic: 'fwd', fn: () => forward(m) }, '-', { t: 'Delete this message', ic: 'trash', fn: () => { const u = snapUndo(); upd([m.id], { folder: 'trash' }); save(); render(); toast('Message moved to Trash', u); } }]); },
  dl: b => download(getM(b.dataset.id), +b.dataset.i),
  cmin: () => $('#cmpw').classList.toggle('min'), cclose: () => closeCompose(), csend: send, ccc: () => { $('#ccrow').hidden = false; $('#ccc').focus(); },
  cdisc: () => { const o = draftObj(); const go = () => { removeDraft(); $('#cmp-host').innerHTML = ''; cmp = null; render(); toast('Draft discarded'); }; (o.to.length || o.subject || o.body.trim()) ? confirmD('Discard this draft?', 'Discard', go) : go(); },
  undo: () => { const f = undoFn; $('#toast').className = ''; if (f) f(); }, toastx: () => { $('#toast').className = ''; },
  empty: () => { const R = route(); confirmD(`Permanently delete all messages in ${R.a}? This cannot be undone.`, 'Delete all', () => act('del', groups(listFor(R)).map(g => g[0].tid))); },
  setsim: b => { const v = b.parentElement.querySelector('input').value; if (!v) return; S.sim = v.length === 16 ? v + ':00' : v; save(); render(); toast('Simulation clock set to ' + longDT(S.sim)); },
  preset: b => { S.sim = b.dataset.v; save(); render(); toast('Simulation clock set to ' + longDT(S.sim)); },
  resetForm: b => confirmD('Remove this response so you can submit it again? (demo only)', 'Reset', () => { const k = b.dataset.k; S.forms = S.forms.filter(x => x.form !== k); S.added = S.added.filter(m => m.form !== k); save(); render(); toast('Response reset'); })
};
document.addEventListener('click', e => {
  if (!e.target.closest('.menu') && !e.target.closest('#adv,#opts')) closeMenus();
  if (!e.target.closest('#sform')) { $('#adv').hidden = true; $('#opts').setAttribute('aria-expanded', 'false'); }
  const b = e.target.closest('[data-a]'); if (b && H[b.dataset.a]) { e.preventDefault(); return H[b.dataset.a](b, e); }
  const row = e.target.closest('.row'); if (row && !e.target.closest('button,input,label,a')) { if (row.dataset.d) openCompose({ draft: getM(row.dataset.d) }); else location.hash = 'thread/' + row.dataset.t; }
  if (e.target.closest('#shade')) document.body.classList.remove('drawer');
  if (e.target.closest('#side a')) document.body.classList.remove('drawer');
});
document.addEventListener('change', e => {
  if (e.target.id === 'selAll') { const R = route(); groups(listFor(R)).slice(page * 50, page * 50 + 50).forEach(g => e.target.checked ? sel.add(g[0].tid) : sel.delete(g[0].tid)); render(); }
  else if (e.target.classList.contains('ck')) { const t = e.target.closest('.row').dataset.t; e.target.checked ? sel.add(t) : sel.delete(t); render(); }
});
document.addEventListener('submit', e => { if (e.target.id === 'ff') { e.preventDefault(); submitForm(e.target.dataset.f, new FormData(e.target)); } });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeMenus(); closeModal(); document.body.classList.remove('drawer'); $('#adv').hidden = true; }
  const t = e.target; if (/INPUT|TEXTAREA|SELECT/.test(t.tagName) || t.isContentEditable || e.metaKey || e.ctrlKey) return;
  if (e.key === '/') { e.preventDefault(); $('#q').focus(); } else if (e.key === 'c') { e.preventDefault(); openCompose(); }
  else if ((e.key === 'Enter') && t.classList.contains('row')) t.click();
  else if (e.key === 'u' && route().a === 'thread') location.hash = lastList;
});
window.addEventListener('hashchange', render);

/* ---------- Header wiring ---------- */
$$('[data-i]').forEach(e => { e.innerHTML = ico(e.dataset.i); });
$('#menuBtn').onclick = () => { if (innerWidth <= 900) document.body.classList.toggle('drawer'); else { S.side = S.side ? 0 : 1; save(); document.body.classList.toggle('mini', !S.side); } };
document.body.classList.toggle('mini', !S.side);
$('#sform').addEventListener('submit', e => { e.preventDefault(); const q = $('#q').value.trim(); $('#adv').hidden = true; if (q) location.hash = 'search/' + encodeURIComponent(q); else location.hash = 'inbox'; });
$('#opts').onclick = () => { const a = $('#adv'); a.hidden = !a.hidden; $('#opts').setAttribute('aria-expanded', String(!a.hidden)); };
$('#adv').addEventListener('submit', e => e.preventDefault());
$('#adv').addEventListener('click', e => {
  if (e.target.id === 'a-clear') $$('#adv input,#adv select').forEach(i => { i.type === 'checkbox' ? i.checked = false : i.value = ''; });
  if (e.target.matches('.advb .pri')) {
    const v = id => $(id).value.trim(), p = [];
    if (v('#a-from')) p.push('from:' + v('#a-from')); if (v('#a-to')) p.push('to:' + v('#a-to')); if (v('#a-sub')) p.push('subject:"' + v('#a-sub') + '"'); if (v('#a-words')) p.push(v('#a-words'));
    if (v('#a-in')) p.push('in:' + v('#a-in')); if (v('#a-after')) p.push('after:' + v('#a-after').replace(/-/g, '/')); if (v('#a-before')) p.push('before:' + v('#a-before').replace(/-/g, '/'));
    if ($('#a-att').checked) p.push('has:attachment'); if ($('#a-unr').checked) p.push('is:unread');
    $('#adv').hidden = true; location.hash = 'search/' + encodeURIComponent(p.join(' '));
  }
});
const resetAll = () => confirmD('Reset all demo data (emails, forms, labels, drafts) to the original state?', 'Reset everything', () => { S = def(); save(); expState = {}; location.hash = 'inbox'; render(); toast('Demo data reset'); });
$('#helpBtn').onclick = () => modal('Search tips & shortcuts', `<p>Try these in the search box:</p><ul class="ul"><li><code>from:admissions@northstar-institute.example</code></li><li><code>subject:joining date</code></li><li><code>is:unread</code> · <code>is:starred</code> · <code>has:attachment</code></li><li><code>after:2025/11/01</code> · <code>before:2025/12/01</code></li><li><code>in:spam</code> · <code>in:trash</code> · <code>label:attendance</code></li></ul><p>Shortcuts: <kbd>/</kbd> search · <kbd>c</kbd> compose · <kbd>u</kbd> back · <kbd>Esc</kbd> close.</p><p class="mut">This is an educational project. All people, institutions and documents are fictional and unaffiliated with any real organisation.</p>`);
$('#setBtn').onclick = () => modal('Settings', `${clockBar()}<p class="mut">The simulation clock decides what “now” is: it dates new emails, formats timestamps and enforces the joining-date deadline (Nov 25, 2025, 11:59 PM).</p><button class="tbtn" id="rs">Reset all demo data</button>`, [['Close']], o => { $('#rs', o).onclick = () => { closeModal(); resetAll(); }; });
$('#appsBtn').onclick = e => menu(e.currentTarget, [['Attendance dashboard', 'dash/attendance', 'chart'], ['Assessment dashboard', 'dash/assessments', 'check'], ['Admissions dashboard', 'dash/admissions', 'ok'], ['Forms & Responses', 'forms', 'file']].map(([t, h, i]) => ({ t, ic: i, fn: () => { location.hash = h; } })));
$('#avBtn').onclick = e => menu(e.currentTarget, [{ t: `${ME.n} · ${ME.e}`, ic: 'user' }, { t: 'Reset demo data', ic: 'refresh', fn: resetAll }]);
if (!location.hash) location.hash = 'inbox';
render();
})();
