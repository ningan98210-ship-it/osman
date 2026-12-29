// 語言切換：文字原地替換，畫面與進度不變
(() => {
const T = window.TEXT, KEY = "osman-lang", FONT = {
  ja: "family=Klee+One:wght@600&family=Noto+Sans+JP:wght@400;500;700&family=Noto+Serif+JP:wght@500;600;900", ko: "family=Gowun+Batang:wght@400;700&family=Noto+Sans+KR:wght@400;500;700&family=Noto+Serif+KR:wght@500;600;900", en: "family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,600&family=Figtree:wght@400;500;600;700" };
const bySt = (a, f) => Object.fromEntries(a.map(x => [x.id, f(x)])), L = window.LANGS;
// 從中文原稿取出和其他語言相同的結構
const zh = L.zh; Object.assign(zh, { rank: T.rank, stats: bySt(T.stats, s => [s.n, s.d, s.lv]), colors: T.colors.map(c => c.n), genders: T.genders.map(g => [g.n, g.title, g.short, g.note]),
  skills: bySt(T.skills, k => [k.n, k.who, k.good, k.cost, k.line, k.p]), weak: bySt(T.weak, k => [k.n, k.d, k.p, k.h]), verdict: { ...T.verdict }, tiers: T.tiers.map(t => t.t),
  names: T.names, hairs: T.hairs, eyesList: T.eyesList, bodies: T.bodies, traits: T.traits, cast: T.cast.map(c => [c.n, c.o, c.r, c.q, c.b]), fall: T.fall.map(f => f.after ? [f.t, f.after] : f.t),
  items: bySt(T.items, k => [k.n, k.t, k.p, k.use]), slots: T.slots, nights: T.nights.map(s => s.map(e => [e.n, e.t, ...e.c.map(c => c.slice(1))])) });
T.ids = Object.keys(L);
T.guess = () => { let q = new URLSearchParams(location.search).get("lang"); if (!q) try { q = localStorage.getItem(KEY); } catch (e) {} const c = (q || navigator.language || "zh").slice(0, 2).toLowerCase(); return L[c] ? c : "en"; };
T.setLang = l => {
  const d = L[l], put = (o, ks, v) => ks.forEach((k, i) => o[k] = v[i]); T.lang = l; T.ui = d.ui;
  T.stats.forEach(s => put(s, ["n", "d", "lv"], d.stats[s.id])); T.colors.forEach((c, i) => c.n = d.colors[i]); T.genders.forEach((g, i) => put(g, ["n", "title", "short", "note"], d.genders[i]));
  T.skills.forEach(k => put(k, ["n", "who", "good", "cost", "line", "p"], d.skills[k.id])); T.weak.forEach(k => put(k, ["n", "d", "p", "h"], d.weak[k.id])); T.tiers.forEach((t, i) => t.t = d.tiers[i]);
  ["rank", "verdict", "names", "hairs", "eyesList", "bodies", "traits", "slots"].forEach(k => T[k] = d[k]);
  T.cast.forEach((c, i) => put(c, ["n", "o", "r", "q", "b"], d.cast[i])); T.fall.forEach((f, i) => { const v = d.fall[i]; if (Array.isArray(v)) { f.t = v[0]; f.after = v[1]; } else f.t = v; });
  T.items.forEach(k => put(k, ["n", "t", "p", "use"], d.items[k.id]));
  T.nights.forEach((s, i) => s.forEach((e, j) => { const v = d.nights[i][j]; e.n = v[0]; e.t = v[1]; e.c.forEach((c, k) => { for (let m = 0; m < 3; m++) c[m + 1] = v[k + 2][m]; }); }));
  const H = document.documentElement; H.lang = d.ui.html; H.dataset.lang = l; document.title = d.ui.title; try { localStorage.setItem(KEY, l); } catch (e) {}
  if (FONT[l] && !document.getElementById("font-" + l)) { const k = document.createElement("link"); k.id = "font-" + l; k.rel = "stylesheet"; k.href = `https://fonts.googleapis.com/css2?${FONT[l]}&display=swap`; document.head.append(k); T.fontReady = new Promise(r => { k.onload = k.onerror = r; setTimeout(r, 4000); }); }
};
// 切換語言時，還沒改過的隨機文字與預設暗語跟著翻譯；自己打的字不動
T.carry = (S, a, b) => { const A = L[a], B = L[b]; [["hair", "hairs"], ["eyes", "eyesList"], ["body", "bodies"], ["trait", "traits"], ["name", "names"]].forEach(([k, l]) => { const i = A[l].indexOf(S[k]); if (i >= 0) S[k] = B[l][i]; }); if (S.safe === A.ui.safe) S.safe = B.ui.safe; };
T.setLang(T.guess());
})();
