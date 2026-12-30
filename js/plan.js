/* Dienstplanung: Tabelle Objekte x Tage. Speichern laeuft als Differenz einzelner Zellen gegen den Server. */
import { byNumber, P, LANG, $, $$, esc, pad, clone, ls, A, L, can, today, f, fd, W2, say, errText, api, get, dlg, show, form, run, excelJs, save, XT, exporter } from './core.js';
const S = { cfg: { start: 6, posts: [], top: [] }, staff: {}, plan: {}, lock: new Set(), week: P.monday(today()), find: '', undo: [], ready: false, rev: 0, from: '', to: '' }, nm = i => S.staff[i]?.n || i;
const app = document.createElement('div'); let busy = 0, epoch = 0, q = Promise.resolve(), stat = 'saved';
const dm = d => +d.slice(8) + (A.lang === 'de' ? '. ' : ' ') + LANG[A.lang].MO[+d.slice(5, 7) - 1], status = k => { stat = k; const e = $('#save', app); if (e) { e.textContent = can('admin') ? L(k) : ''; e.className = k === 'savefail' ? 'bad' : '' } };
const locked = (i, k) => S.lock.has(i + ' ' + k) && !can('super');
/* ---------- Laden: Woche plus Vor- und Folgewochen ---------- */
async function load(w = S.week) {
  const from = P.addDays(w, -14), to = P.addDays(w, 48), r = await get(`plan?from=${from}&to=${to}`), staff = {}, plan = {}, lock = new Set(); if (busy) return;
  for (const p of r.staff) staff[p.id] = { n: p.name, tel: p.phone, note: p.note, on: !!p.active, av: {}, pin: p.pin };
  for (const x of r.shifts) { const p = staff[x.s]; if (!p) continue; p.av[x.d] = [...(p.av[x.d] || '') + x.t].sort().join(''); if (x.o) (plan[x.d + x.t] ||= { a: [] }).a.push({ id: x.s, post: x.o }); if (x.c === 'bestaetigt') lock.add(x.s + ' ' + x.d + x.t) }
  for (const x of r.marks) if (staff[x.s] && !staff[x.s].av[x.d]) staff[x.s].av[x.d] = 'X';
  Object.assign(S, { staff, plan, lock, from, to, rev: r.rev, ready: true }); S.cfg.posts = r.objects.sort(byNumber); S.cfg.top = r.staff.filter(p => p.pin < 99).sort((a, b) => a.pin - b.pin).map(p => p.id);
}
const ensure = async () => { if (P.addDays(S.week, -7) >= S.from && P.addDays(S.week, 6) <= S.to) return; await q; const w = S.week; await run(() => load(w)); draw() };
/* ---------- Speichern und Rueckgaengig ---------- */
const cellOf = (st, i, d) => { const v = P.val(st, i, d); return { D: v.includes('D') ? P.at(st, i, d + 'D') : null, N: v.includes('N') ? P.at(st, i, d + 'N') : null, X: v === 'X' } }, canon = c => `${c.D ?? '-'}|${c.N ?? '-'}|${c.X ? 1 : 0}`;
const snap = () => ({ plan: clone(S.plan), staff: clone(S.staff) });
/* Unterschiede zweier Staende, in beide Richtungen */
function diff(a, b) { const out = [], n = P.num(S.to) - P.num(S.from) + 1; for (const i in b.staff) if (a.staff[i]) for (let j = 0; j < n; j++) { const d = P.addDays(S.from, j), x = cellOf(a, i, d), y = cellOf(b, i, d); if (canon(x) !== canon(y)) out.push({ s: i, d, ...y, was: canon(x) }) } return out }
function send(cells) { if (!cells.length) return; const ep = epoch; busy++; status('saving'); q = q.then(async () => { if (ep !== epoch) return; try { await api('POST', 'plan', { cells }); busy--; if (!busy) status('saved') } catch (e) { epoch++; busy = 0; S.undo = []; say(errText(e)); await load().catch(() => { }); draw(); status(e.code === 'net' ? 'savefail' : 'saved') } }) }
function act(fn, focus) { const o = snap(); fn(); const n = { plan: S.plan, staff: S.staff }, fw = diff(o, n); if (fw.length) { S.undo.push({ cells: diff(n, o) }); if (S.undo.length > 40) S.undo.shift(); send(fw) } draw(); if (focus) document.getElementById(focus)?.focus({ preventScroll: true }) }
function put(c) { const p = S.staff[c.s]; if (!p || c.d < S.from || c.d > S.to) return; for (const t of 'DN') S.plan[c.d + t] = { a: P.list(S, c.d + t).filter(x => x.id !== c.s) }; p.av[c.d] = c.X ? 'X' : (c.D !== null ? 'D' : '') + (c.N !== null ? 'N' : ''); for (const t of 'DN') if (c[t]) S.plan[c.d + t].a.push({ id: c.s, post: c[t] }) }
function undo() { const u = S.undo.pop(); if (!u) return; u.cells.forEach(put); send(u.cells); draw(); say(L('undone')) }
/* ---------- Tabelle ---------- */
const pin = i => { const x = (S.cfg.top || []).indexOf(i); return x < 0 ? 99 : x };
const order = (a, b) => pin(a) - pin(b) || nm(a).localeCompare(nm(b)); // cfg.top: кто закреплён вверху
/* Schmale Ansicht (Handy): Objekt ueber den sieben Tagen, die ganze Woche passt ohne Schieben */
const SLIM = 620, narrow = () => app.isConnected && app.clientWidth <= SLIM; let slim = false;
new ResizeObserver(() => { if (app.isConnected && narrow() !== slim) draw() }).observe(app);
const here = i => S.staff[i].on !== false, inWeek = i => P.keys(S.week).some(k => P.at(S, i, k)), people = () => Object.keys(S.staff).filter(i => here(i) || inWeek(i)).sort(order);
const count = k => P.list(S, k).filter(x => S.cfg.posts.includes(x.post)).length;
/* ---------- 22 Objekte als Zeilen, je Tag ein Platz fuer Tag und Nacht ---------- */
/* Name immer ganz: lange Woerter bekommen weiche Trennstellen, die nur bei Platzmangel greifen */
const V = /[aeiouyäöüаеёиоуыэюя]/i, cut = w => { if (w.length < 7) return w; const m = w.length / 2; let b = 0; for (let i = 3; i <= w.length - 3; i++) if (!V.test(w[i]) && (V.test(w[i + 1]) || /h/i.test(w[i + 1])) && (!/h/i.test(w[i]) || V.test(w[i - 1])) && (!b || Math.abs(i - m) < Math.abs(b - m))) b = i; b ||= Math.floor(m); return cut(w.slice(0, b)) + '\u00AD' + cut(w.slice(b)) };
const soft = n => n.split(' ').map(w => `<span>${esc(cut(w))}</span>`).join(' ');
const slot = (o, k, ro) => { const t = k[10], w = P.who(S, k, o), lk = S.lock.has(w + ' ' + k), no = ro || (lk && !can('super')); return `<button class="sl s${t}${w ? ' set' : ''}${lk ? ' lk' : ''}${!w && !P.needed(k) ? ' opt' : ''}" data-slot="${esc(o)} ${k}" id="p-${esc(o)}-${k}" ${no ? 'disabled' : ''} title="${esc(w ? nm(w) + (lk ? ', ' + L('lock') : '') : '')}" aria-label="${esc(o)}, ${W2(k.slice(0, 10))} ${f(k)}, ${L(t)}: ${esc(w ? nm(w) : L('none'))}"><bdi>${w ? soft(nm(w)) : L(t)}</bdi></button>` };
const objRows = (ds, ro) => { const q = S.find.toLowerCase(); return S.cfg.posts.filter(o => !q || o.toLowerCase().includes(q) || P.keys(S.week).some(k => { const w = P.who(S, k, o); return w && nm(w).toLowerCase().includes(q) })).map(o => `<tr><td class="name"><b>${esc(o)}</b></td>${ds.map(d => `<td class="${d === today() ? 'td' : ''}"><div class="sls">${slot(o, d + 'D', ro)}${slot(o, d + 'N', ro)}</div></td>`).join('')}</tr>`).join('') };
/* Person aus einer Schicht nehmen oder hineinsetzen; die andere Schicht des Tages bleibt */
const drop = (i, k) => { const d = k.slice(0, 10); P.choose(S, i, d, P.val(S, i, d).replace(k[10], '').replace('X', '')) };
const place = (i, k, o) => { const d = k.slice(0, 10), t = k[10], w = P.who(S, k, o); if (w === i) return; if (w) drop(w, k); const v = P.val(S, i, d).replace('X', ''); if (!v.includes(t)) P.choose(S, i, d, [...v + t].sort().join('')); P.put(S, i, k, o) };
function pick(o, k) {
  const d = k.slice(0, 10), t = k[10], w = P.who(S, k, o), week = P.days(S.week).map(x => x + t).filter(P.needed), hrs = i => P.hours(S, i, S.week);
  const kind = i => { const v = P.val(S, i, d); return i !== w && P.at(S, i, k) ? 'busy' : v === 'X' ? 'off' : v.includes(t) && i !== w ? 'want' : 'free' };
  const list = q => ['want', 'free', 'off', 'busy'].map(g => { const l = Object.keys(S.staff).filter(i => here(i) && i !== w && kind(i) === g && nm(i).toLowerCase().includes(q.toLowerCase())).sort(order); return l.length ? `<h3>${L('g_' + g)}</h3>` + l.map(i => `<button type="button" class="pk" data-pick="${i}" ${g === 'busy' ? 'disabled' : ''}><bdi>${esc(nm(i))}</bdi><small>${g === 'busy' ? esc(P.at(S, i, k)) : hrs(i) + ' ' + L('std')}</small></button>`).join('') : '' }).join('') || `<p class="mut">${L('empty')}</p>`;
  show(`<div class="dh"><div><h2>${esc(o)}</h2><p class="mut">${W2(d)} ${fd(d)} <span class="tg ${t}">${L(t)}</span></p></div><button data-close>${L('close')}</button></div>${w ? `<div class="now"><b><bdi>${esc(nm(w))}</bdi></b><button class="dng" id="clr">${L('clear_s')}</button></div>` : ''}<input id="pq" type="search" placeholder="${L('find')}" aria-label="${L('find')}"><label class="cb"><input type="checkbox" id="all">${L('week_' + t)}</label><div class="pks">${list('')}</div>`);
  const bind = () => $$('[data-pick]', dlg).forEach(b => b.onclick = () => { const i = b.dataset.pick, all = $('#all').checked; let y = 0, z = 0; const ks = all ? [...new Set([k, ...week])] : [k]; dlg.close();
    act(() => ks.forEach(x => { const c = P.who(S, x, o), at = P.at(S, i, x); if (at === o) return; if (at || (x !== k && (c || P.val(S, i, x.slice(0, 10)) === 'X')) || locked(c, x)) return z++; place(i, x, o); y++ }), `p-${o}-${k}`); if (all) say(L('put_n', nm(i), y, z)) });
  bind(); $('#pq').oninput = e => { $('.pks', dlg).innerHTML = list(e.target.value.trim()); bind() }; if (w) $('#clr').onclick = () => { dlg.close(); act(() => drop(w, k), `p-${o}-${k}`) };
  dlg.focus(); dlg.scrollTop = 0;
}
function draw() {
  if (!S.ready || !app.isConnected) return; slim = narrow(); const ro = !can('admin'), ds = P.days(S.week), n = S.cfg.posts.length, old = $('.mx', app), pos = old ? [old.scrollLeft, old.scrollTop] : [0, 0];
  const wk = Array.from({ length: 4 }, (_, j) => P.addDays(P.monday(today()), 7 * j));
  app.innerHTML = `<div class="hd"><h1>${L('plan')}</h1><div class="row"><span id="save" role="status"></span>${ro ? `<span class="tg">${L('ro')}</span>` : `<button id="undo" ${S.undo.length ? '' : 'disabled'}>${L('undo')}</button>`}<button id="wa">${L('wa')}</button><button id="xls">${L('xls')}</button></div></div>
  <div class="wks" role="group" aria-label="${L('week')}">${wk.map(w => `<button data-week="${w}" class="${w === S.week ? 'on' : ''}" aria-pressed="${w === S.week}">${slim ? `${f(w)} – ${f(P.addDays(w, 6))}` : `${dm(w)} – ${dm(P.addDays(w, 6))}`}</button>`).join('')}</div>
  <div class="tl"><div class="row"><button id="prev" aria-label="${L('prev')}">‹</button><b class="rg">${dm(ds[0])} – ${dm(ds[6])}</b><button id="next" aria-label="${L('next')}">›</button></div><div class="row"><input id="find" placeholder="${L('find_o')}" aria-label="${L('find_o')}" value="${esc(S.find)}">${ro ? '' : `<button id="last">${L('last')}</button>`}</div></div>
  ${ro ? '' : `<p class="mut">${L('legend_o')}</p>`}
  <div class="mx" tabindex="0" aria-label="${L('h')}"><table class="pt v-o"><thead><tr><th class="name">${L('obj')}</th>${ds.map(d => `<th class="${P.dow(d) > 4 ? 'we ' : ''}${d === today() ? 'td' : ''}"><b>${W2(d)} <u>${f(d)}</u></b><span>${['D', 'N'].filter(t => P.needed(d + t) || count(d + t)).map(t => { const c = count(d + t); return `<em class="k${t}${c >= n && n ? ' full' : ''}"><i>${L(t)}</i> ${c}/${n}</em>` }).join('')}</span></th>`).join('')}</tr></thead><tbody>${objRows(ds, ro) || `<tr><td colspan="8" class="no">${L('empty')}</td></tr>`}</tbody></table></div>`;
  status(stat); const m = $('.mx', app); m.scrollLeft = pos[0]; m.scrollTop = pos[1]; const on = (s, fn) => app.querySelectorAll(s).forEach(fn), go = w => { S.week = w; ls('week', w); draw(); ensure() };
  $('#prev').onclick = () => go(P.addDays(S.week, -7)); $('#next').onclick = () => go(P.addDays(S.week, 7)); if (!ro) { $('#undo').onclick = undo; $('#last').onclick = lastWeek } $('#wa').onclick = () => copy(weekText()); exporter($('#xls'), excel);
  $('#find').oninput = e => { S.find = e.target.value; const c = e.target.selectionStart; draw(); const x = $('#find'); x.focus(); x.setSelectionRange(c, c) };
  on('[data-slot]', b => b.onclick = () => { const x = b.dataset.slot.split(' '); pick(x[0], x[1]) }); on('[data-week]', b => b.onclick = () => go(b.dataset.week));
}
function lastWeek() { let y = 0, z = 0; act(() => { for (const i in S.staff) if (here(i)) for (const d of P.days(S.week)) { if (P.val(S, i, d)) continue; const e = P.addDays(d, -7), v = P.val(S, i, e); if (!v) continue; P.choose(S, i, d, v); for (const t of 'DN') { const o = P.at(S, i, e + t); if (o) { if (P.who(S, d + t, o)) z++; else { P.put(S, i, d + t, o); y++ } } } } }); say(L('lastd', y, z)) }
/* ---------- WhatsApp und Excel ---------- */
const hrs = t => { const a = S.cfg.start, b = (a + 12) % 24; return t === 'D' ? pad(a) + '–' + pad(b) : pad(b) + '–' + pad(a) };
const weekText = () => `Security Planer, ${f(S.week)}. – ${f(P.addDays(S.week, 6))}.\n` + P.keys(S.week).filter(k => P.list(S, k).length).map(k => `\n*${LANG.de.W2[P.dow(k.slice(0, 10))]} ${f(k)}. ${k[10] === 'D' ? 'Tagschicht' : 'Nachtschicht'} ${hrs(k[10])} Uhr*\n` + [...new Set([...S.cfg.posts, ...P.list(S, k).map(x => x.post)])].filter(p => P.who(S, k, p)).map(p => p + ' ' + nm(P.who(S, k, p))).join('\n')).join('\n');
const copy = t => navigator.clipboard.writeText(t).then(() => say(L('copied')), () => say(L('nocopy')));
async function excel() {
  const ds = P.days(S.week);
    const X = await excelJs(), wb = new X.Workbook(), fill = c => ({ type: 'pattern', pattern: 'solid', fgColor: { argb: c } }), ws = wb.addWorksheet(L('plan'), { views: [{ rightToLeft: A.lang === 'ar', showGridLines: false, state: 'frozen', xSplit: 1, ySplit: 4 }], pageSetup: { orientation: 'landscape', fitToPage: true, fitToWidth: 1, fitToHeight: 0 } });
    ws.columns = [{ width: 28 }, ...ds.map(() => ({ width: 17 })), { width: 10 }]; ws.addRow(['Security Planer']).font = { bold: true, size: 16 }; ws.addRow([`${f(ds[0])}. – ${f(ds[6])}.${ds[6].slice(0, 4)}   ${L('D')} ${hrs('D')}, ${L('N')} ${hrs('N')}`]); ws.addRow([]);
    const h = ws.addRow([L('emp'), ...ds.map(d => W2(d) + ' ' + f(d)), L('std')]); h.eachCell((c, n) => { c.font = { bold: true }; c.fill = fill(n > 6 && n < 9 ? 'FFDFEBF1' : 'FFF2F2F2'); if (n > 1) c.alignment = { horizontal: 'center' } });
    for (const i of people()) { const r = ws.addRow([nm(i), ...ds.map(d => { const v = P.val(S, i, d); return !v ? '' : v === 'X' ? L('X') : [...v].map(t => (L(t) + ' ' + P.at(S, i, d + t)).trim()).join('\n') }), P.hours(S, i, S.week)]); r.eachCell({ includeEmpty: true }, (c, n) => { c.border = { bottom: { style: 'thin', color: { argb: 'FFD9D9D9' } } }; c.alignment = { wrapText: true, vertical: 'middle', horizontal: n > 1 ? 'center' : 'left' }; if (n > 1 && n < 9) { const v = P.val(S, i, ds[n - 2]); if (v && v !== 'X') c.fill = fill({ D: 'FFFFF2CC', N: 'FFE0E0F5', DN: 'FFE2F0D9' }[v]) } }) }
    save(new Blob([await wb.xlsx.writeBuffer()], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }), `Dienstplan_${ds[0]}.xlsx`);
}
/* ---------- Mitarbeiter anlegen und bearbeiten ---------- */
export const staffForm = (p, done) => form(p ? p.n : L('add'), `<label>${L('name')}<input name="name" required value="${esc(p?.n)}"></label><label>${L('phone')}<input name="phone" type="tel" value="${esc(p?.tel)}"></label><label>${L('note')}<input name="note" value="${esc(p?.note)}"></label>`, L('save'), async v => { if (p) await api('PATCH', 'staff/' + p.id, v); else await api('POST', 'staff', v); say(p ? L('saved_ok') : L('added', v.name.trim())); await done() });
/* ---------- Seite ---------- */
let poll; export async function page(root) { root.append(app); if (/^\d{4}-/.test(ls('week') || '') && !S.ready) S.week = P.monday(ls('week')) < P.monday(today()) ? P.monday(today()) : ls('week'); if (!busy) await load(); draw(); status(stat); clearInterval(poll); poll = setInterval(sync, 15000) }
/* Aenderungen anderer Geraete: nur wenn hier nichts mehr gespeichert wird */
async function sync() { if (!app.isConnected) return clearInterval(poll); if (document.hidden || busy || dlg.open || document.activeElement?.id === 'find') return; try { const { rev } = await get('rev'); if (rev === S.rev || busy) return; const o = snap(), n = S.lock.size; await load(); if (busy) return; if (JSON.stringify(o) !== JSON.stringify(snap()) || n !== S.lock.size) { const id = document.activeElement?.id; draw(); if (id) document.getElementById(id)?.focus({ preventScroll: true }) } } catch (e) { } }
document.addEventListener('visibilitychange', () => { if (!document.hidden) sync() }); export const redraw = () => { draw(); status(stat) }; export const settled = () => q;
export const reset = () => { S.ready = false; S.undo = [] };
