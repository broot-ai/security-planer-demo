/* Логика таблицы: у человека на день дневная смена (D), ночная (N) или обе, у каждой смены свой объект. */
(function (root) {
  const LEN = 12, pad = n => String(n).padStart(2, '0');
  const num = d => { const [y, m, x] = d.split('-').map(Number); return Math.round(Date.UTC(y, m - 1, x) / 864e5); };
  const str = n => { const d = new Date(n * 864e5); return d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate()); };
  const dow = d => (num(d) + 3) % 7, monday = d => str(num(d) - dow(d)), addDays = (d, k) => str(num(d) + k); // dow 0 = понедельник
  const days = w => [0, 1, 2, 3, 4, 5, 6].map(j => addDays(w, j)), keys = w => days(w).flatMap(d => [d + 'D', d + 'N']);
  const needed = k => k.slice(10) === 'N' || dow(k.slice(0, 10)) > 3; // обязательны: каждая ночь, а день с пятницы по воскресенье
  const list = (st, k) => (st.plan[k] || {}).a || [];
  const at = (st, i, k) => (list(st, k).find(x => x.id === i) || {}).post || '';
  const who = (st, k, post) => (list(st, k).find(x => x.post === post) || {}).id || '';
  /* Что выбрано на день: DN, D, N, X (выходной) или '' */
  function val(st, i, d) { const a = (st.staff[i].av || {})[d] || '', has = t => !!at(st, i, d + t) || (a !== 'X' && a !== 'A' && a.includes(t)); return (has('D') ? 'D' : '') + (has('N') ? 'N' : '') || (a === 'X' ? 'X' : ''); }
  /* Один объект в одной смене только у одного человека: занятый не отдаём */
  const put = (st, i, k, post) => { const w = post && who(st, k, post); if (w && w !== i) return; const a = list(st, k).filter(x => x.id !== i); if (post) a.push({ id: i, post }); st.plan[k] = { a }; };
  /* Меняет выбор смены и снимает объект с той смены, которой больше нет */
  function choose(st, i, d, v) { const p = st.staff[i]; p.av = { ...(p.av || {}) }; if (v) p.av[d] = v; else delete p.av[d]; for (const t of 'DN') if (!v.includes(t) && at(st, i, d + t)) put(st, i, d + t, ''); }
  const hours = (st, i, w) => keys(w).filter(k => at(st, i, k)).length * LEN;
  root.Plan = { LEN, num, str, dow, monday, addDays, days, keys, needed, list, at, who, val, put, choose, hours };
})(typeof window === 'undefined' ? globalThis : window);
