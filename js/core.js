/* Gemeinsames: Texte, Schnittstelle, Dialoge, Export */
export const P = window.Plan, LANG = window.LANG, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'), pad = n => String(n).padStart(2, '0'), clone = o => JSON.parse(JSON.stringify(o));
export const ls = (k, v) => { try { if (v === undefined) return localStorage.getItem('sp.' + k); localStorage.setItem('sp.' + k, v) } catch (e) { return null } };
export const A = { me: null, lang: LANG[ls('lang')] ? ls('lang') : 'de' }; // Startsprache ist Deutsch
export const LL = (lang, k, ...v) => String(LANG[lang][k] ?? k).replace(/\{(\d)\}/g, (_, i) => v[i] ?? ''), L = (k, ...v) => LL(A.lang, k, ...v), DE = (k, ...v) => LL('de', k, ...v), has = k => k in LANG[A.lang];
export const can = r => ({ viewer: 1, admin: 2, super: 3 })[A.me?.role] >= ({ viewer: 1, admin: 2, super: 3 })[r];
const bz = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit' });
export const today = () => bz.format(new Date());
export const f = d => d.slice(8, 10) + '.' + d.slice(5, 7), fd = d => f(d) + '.' + d.slice(0, 4), W2 = d => LANG[A.lang].W2[P.dow(d)], MO = (m, l = A.lang) => LANG[l].MO[+m.slice(5, 7) - 1] + ' ' + m.slice(0, 4);
export const ts = ms => new Date(ms).toLocaleString('de-DE', { timeZone: 'Europe/Berlin', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
const loc = { de: 'de-DE', en: 'en-GB', ru: 'ru-RU', ar: 'ar-u-nu-latn' };
export const num = n => n.toLocaleString(loc[A.lang], { maximumFractionDigits: 2 }), h = min => num(min / 60) + ' ' + L('std'), hn = min => num(min / 60);
export const TAG = t => `<span class="tg ${t}">${L(t)}</span>`;
let tm; export const say = t => { const m = $('#msg'); m.textContent = t; m.hidden = false; clearTimeout(tm); tm = setTimeout(() => m.hidden = true, 5000) };
export class ApiError extends Error { constructor(code, info, status) { super(code); this.code = code; this.info = info; this.status = status } }
export const errText = e => { const i = e.info || {}, k = 'e_' + e.code; if (!(e instanceof ApiError)) { console.error(e); return L('e_server') } if (e.code === 'taken') return L(k, i.object, fd(i.date), i.staff || ''); if (e.code === 'inactive') return L(k, i.staff); return has(k) ? L(k) : L('e_server') };
export const hooks = { login() { }, must() { } };
export async function api(method, path, body) {
  let r, j; try { r = await fetch('/api/' + path, { method, headers: method === 'GET' ? {} : { 'content-type': 'application/json', 'x-sp': '1' }, body: method === 'GET' ? undefined : JSON.stringify(body ?? {}), credentials: 'same-origin' }); j = await r.json() } catch (e) { throw new ApiError('net') }
  if (r.ok) return j; if (r.status === 401 && j.error === 'login') hooks.login(); if (j.error === 'must_change') hooks.must(); throw new ApiError(j.error, j.info, r.status);
}
export const get = p => api('GET', p), qs = o => new URLSearchParams(Object.entries(o).filter(([, v]) => v !== '' && v != null)).toString();
/* ---------- Dialoge ---------- */
export const dlg = $('#dlg'); let closed = null; dlg.addEventListener('close', () => { const c = closed; closed = null; dlg.innerHTML = ''; c?.() });
export function show(html, onclose) { closed = null; dlg.innerHTML = html; closed = onclose || null; $$('[data-close]', dlg).forEach(b => b.onclick = () => dlg.close()); if (!dlg.open) dlg.showModal() }
export const ask = (title, text, ok, danger = true) => new Promise(res => { let v = false; show(`<h2>${esc(title)}</h2><p>${esc(text)}</p><div class="row"><button id="ok" class="${danger ? 'dng' : 'gold'}">${esc(ok)}</button><button data-close>${L('cancel')}</button></div>`, () => res(v)); $('#ok').onclick = () => { v = true; dlg.close() } });
/* Formular im Dialog: speichert erst, schliesst dann; Fehler bleiben sichtbar */
export const form = (title, fields, ok, fn, after = '') => { show(`<form class="fm" novalidate><h2>${esc(title)}</h2>${fields}<p class="err" hidden role="alert"></p><div class="row"><button class="gold">${esc(ok)}</button><button type="button" data-close>${L('cancel')}</button>${after}</div></form>`); wire($('form', dlg), fn, () => dlg.close()) };
export function wire(fm, fn, done) { fm.onsubmit = async e => { e.preventDefault(); const er = $('.err', fm), b = $('button.gold', fm); er.hidden = true; b.disabled = true; try { await fn(Object.fromEntries(new FormData(fm))); done?.() } catch (x) { er.textContent = x.text || errText(x); er.hidden = false } b.disabled = false } }
export const run = async (fn, ok) => { try { const r = await fn(); if (ok) say(ok); return r ?? true } catch (e) { say(errText(e)); return false } };
/* ---------- Export ---------- */
const libs = {}; const lib = u => libs[u] ??= new Promise((ok, no) => { const x = document.createElement('script'); x.src = u; x.onload = ok; x.onerror = () => { delete libs[u]; no(new Error('lib')) }; document.head.append(x) });
export const save = (blob, name) => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 6e4) };
export const excelJs = async () => { await lib('vendor/exceljs.min.js'); return window.ExcelJS }, XT = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
/* cols: [{t, w, n}], rows: [[..]]; Zahlen bleiben Zahlen, Summen sind Formeln */
export async function toExcel(name, title, sub, sheets) {
  const X = await excelJs(), wb = new X.Workbook();
  for (const s of sheets) {
    const ws = wb.addWorksheet(s.name, { views: [{ state: 'frozen', ySplit: 4, showGridLines: false }], pageSetup: { orientation: 'landscape', fitToPage: true, fitToWidth: 1, fitToHeight: 0 } }), z = s.cols.length;
    ws.columns = s.cols.map(c => ({ width: c.w || 14 })); ws.addRow([title]).font = { bold: true, size: 16 }; ws.addRow([sub]).font = { color: { argb: 'FF5A6473' } }; ws.addRow([]);
    const hd = ws.addRow(s.cols.map(c => c.t)); hd.eachCell((c, i) => { c.font = { bold: true }; c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF2EBD8' } }; c.alignment = { horizontal: s.cols[i - 1].n ? 'right' : 'left' } });
    for (const r of s.rows) ws.addRow(r).eachCell({ includeEmpty: true }, (c, i) => { c.border = { bottom: { style: 'thin', color: { argb: 'FFE1E5EB' } } }; if (s.cols[i - 1]?.n) c.numFmt = s.cols[i - 1].n === 'h' ? '0.00' : '0' });
    if (s.rows.length) { const a = 5, b = 4 + s.rows.length, tr = ws.addRow(s.cols.map((c, i) => { if (!i) return DE('sum'); if (!c.n) return ''; const l = ws.getColumn(i + 1).letter; return { formula: `SUM(${l}${a}:${l}${b})`, result: s.rows.reduce((x, r) => x + (r[i] || 0), 0) } })); tr.eachCell((c, i) => { c.font = { bold: true }; c.border = { top: { style: 'medium' } }; if (s.cols[i - 1].n) c.numFmt = s.cols[i - 1].n === 'h' ? '0.00' : '0' }); ws.autoFilter = { from: { row: 4, column: 1 }, to: { row: b, column: z } } }
  }
  save(new Blob([await wb.xlsx.writeBuffer()], { type: XT }), name + '.xlsx');
}
const b64 = async u => { const b = new Uint8Array(await (await fetch(u)).arrayBuffer()); let s = ''; for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode(...b.subarray(i, i + 8192)); return btoa(s) };
export async function toPdf(name, title, sub, sheets) {
  await lib('vendor/jspdf.umd.min.js'); await lib('vendor/autotable.min.js'); const [r, b] = await Promise.all([b64('vendor/pdf-Regular.ttf'), b64('vendor/pdf-Bold.ttf')]);
  const land = sheets.some(s => s.cols.length > 7), d = new window.jspdf.jsPDF({ orientation: land ? 'landscape' : 'portrait', unit: 'mm', format: 'a4' }), W = d.internal.pageSize.getWidth(), H = d.internal.pageSize.getHeight(), F = 'SP', de = n => n.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  d.addFileToVFS('r.ttf', r); d.addFont('r.ttf', F, 'normal'); d.addFileToVFS('b.ttf', b); d.addFont('b.ttf', F, 'bold');
  d.setFont(F, 'bold').setFontSize(17).text(title, 14, 19); d.setFont(F, 'normal').setFontSize(10).setTextColor(90).text(d.splitTextToSize(sub, W - 28), 14, 26); let y = 33;
  for (const s of sheets) {
    if (sheets.length > 1) { if (y > H - 45) { d.addPage(); y = 18 } d.setFont(F, 'bold').setFontSize(12).setTextColor(20).text(s.name, 14, y + 3); y += 6 }
    const cell = (v, c) => typeof v === 'number' ? (c.n === 'h' ? de(v) : String(v)) : String(v ?? ''), al = Object.fromEntries(s.cols.map((c, i) => [i, { halign: c.n ? 'right' : 'left' }]));
    d.autoTable({ startY: y, margin: { left: 14, right: 14, bottom: 16 }, head: [s.cols.map(c => c.t)], body: s.rows.map(r => r.map((v, i) => cell(v, s.cols[i]))), foot: s.rows.length ? [s.cols.map((c, i) => !i ? DE('sum') : c.n ? cell(s.rows.reduce((x, r) => x + (r[i] || 0), 0), c) : '')] : [], showFoot: 'lastPage', styles: { font: F, fontSize: 9, cellPadding: 1.9, textColor: 30, lineColor: 225 }, headStyles: { fillColor: [242, 235, 216], textColor: 30, fontStyle: 'bold' }, footStyles: { fillColor: 255, textColor: 20, fontStyle: 'bold', lineWidth: { top: .4 }, lineColor: 60 }, alternateRowStyles: { fillColor: [250, 250, 248] }, columnStyles: al, didParseCell: x => { if (x.section !== 'body') x.cell.styles.halign = al[x.column.index].halign } }); y = d.lastAutoTable.finalY + 10;
  }
  const n = d.getNumberOfPages(); for (let i = 1; i <= n; i++) { d.setPage(i); d.setFont(F, 'normal').setFontSize(8).setTextColor(120).text(`Security Planer, erstellt am ${ts(Date.now())}`, 14, H - 8); d.text(`Seite ${i} von ${n}`, W - 14, H - 8, { align: 'right' }) }
  save(d.output('blob'), name + '.pdf');
}
export const exporter = (btn, fn) => { if (btn) btn.onclick = async () => { btn.disabled = true; try { await fn() } catch (e) { console.error(e); say(L('export_e')) } btn.disabled = false } };
/* Zweimal eingegebenes neues Passwort */
export const newPw = () => `<label>${L('pw_new')}<input name="password" type="password" autocomplete="new-password" required></label><label>${L('pw_rep')}<input name="again" type="password" autocomplete="new-password" required></label><p class="mut" style="margin:10px 0 0">${L('pw_hint')}</p>`, samePw = v => { if (v.password !== v.again) throw Object.assign(new Error(), { text: L('pw_diff') }) };
/* Objekte nach Nummer aufsteigend, bei gleicher Nummer nach Buchstaben */
export const byNumber = (a, b) => (parseInt(a.replace(/\D/g, '')) || 0) - (parseInt(b.replace(/\D/g, '')) || 0) || a.localeCompare(b);
