{
const T = window.TEXT, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const by = (list, id) => list.find(x => x.id === id), rnd = n => Math.floor(Math.random() * n), pickOne = a => a[rnd(a.length)];
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches, small = () => innerWidth <= 760;
const wait = ms => new Promise(r => setTimeout(r, calm ? 0 : ms));
const STEPS = ["cover", "fall", "who", "skill", "weak", "astro", "item", "night", "edict"];
let U = T.ui, LABEL = U.labels, redo = null;
const KEY = "osman-20th-v3", MAX = 6, BAG = 3;
const fresh = () => ({ step: 0, max: 0, name: "", g: "f", age: "20", hair: "", eyes: "", body: "", trait: "", color: "saffron", safe: U.safe,
  sk: [], wk: [], st: Object.fromEntries(T.stats.map(s => [s.id, 1])), it: [], bag: {}, ev: null, seen: [], log: [], boost: 0, nights: 0, sealed: false, brief: false });
let S = fresh(), beat = 0, page = 0, busy = false, hold = null;
try { const o = JSON.parse(localStorage.getItem(KEY)); if (o && o.st) { S = Object.assign(fresh(), o); const was = o.lang || "zh"; if (was !== T.lang) T.carry(S, was, T.lang); } } catch (e) {}
const save = () => { S.lang = T.lang; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const G = () => by(T.genders, S.g), C = () => by(T.colors, S.color), who = () => S.name || U.noname;
const pool = () => 12 + S.wk.length * 2, left = () => pool() - Object.values(S.st).reduce((a, b) => a + b - 1, 0);

/* ---------- 共用 ---------- */
let artKey = "";
function art(img, pos = "50% 40%", key = img, vids) {
  if (key === artKey) return; artKey = key;
  const box = $("#art"), old = [...box.children], el = document.createElement("div"); el.className = "pic k-" + (S.step ? STEPS[S.step] === "fall" ? "fall" : "split" : "cover");
  el.innerHTML = `<i class="bk" style="background-image:url(img/${img}.webp)"></i><i class="fg" style="background-image:url(img/${img}.webp);background-position:${pos}"></i>`;
  if (vids && !calm) {
    const v = document.createElement("video"); v.muted = true; v.playsInline = true; v.setAttribute("playsinline", ""); v.preload = "auto"; let k = 0; v.src = `vid/${vids[0]}.mp4`;
    v.onended = () => { if (++k < vids.length) { v.src = `vid/${vids[k]}.mp4`; v.play().catch(() => {}); } }; v.onerror = () => v.remove(); el.append(v); v.play().catch(() => v.remove());
  }
  reveal(box, el, old);
}
// 換頁：拱門推開。同一頁換圖：由右往左擦出。
let gate = false;
function arch(w, h, half, top, grow = 0) { // 尖拱外形，單位 px
  const c = w / 2, a = half + grow, y0 = top - grow * 1.6, rise = Math.min(h * .9, a * .95), P = [[c - a, h + 9]]; const side = d => Array.from({ length: 13 }, (_, k) => { const t = k / 12, u = 1 - t, X = u * u * u + 3 * u * u * t * 1.0 + 3 * u * t * t * .5, Y = u * u * u + 3 * u * u * t * .45 + 3 * u * t * t * .42; return [c + d * a * X, y0 + rise * Y]; });
  return `polygon(${[...P, ...side(-1), ...side(1).reverse(), [c + a, h + 9]].map(p => p.map(n => n.toFixed(1) + "px").join(" ")).join(",")})`;
}
function reveal(box, el, old) {
  el.classList.remove("r"); if (!old.length || calm) { old.forEach(o => o.remove()); return box.append(el); }
  const w = box.clientWidth, h = box.clientHeight, T0 = gate ? 1250 : 850, ease = "cubic-bezier(.55,0,.18,1)"; let fr = [];
  if (gate) { const f = g => [{ clipPath: arch(w, h, 0, h * .36) }, { clipPath: arch(w, h, Math.min(w * .2, h * .27), h * .17, g), offset: .4 }, { clipPath: arch(w, h, w * 1.25, -Math.max(w * 1.25, h), g) }]; fr = [f(0), f(3)]; const e = document.createElement("div"); e.className = "edge"; box.append(e); e.animate(fr[1], { duration: T0, easing: ease, fill: "both" }); old = [...old, e]; }
  else fr = [[{ clipPath: "inset(0 0 0 100%)" }, { clipPath: "inset(0 0 0 0)" }]];
  box.append(el); const an = el.animate(fr[0], { duration: T0, easing: ease, fill: "both" }); el.querySelectorAll(".fg").forEach(x => x.animate([{ scale: "1.16" }, { scale: "1" }], { duration: T0 + 500, easing: "cubic-bezier(.2,.7,.2,1)" }));
  setTimeout(() => { old.forEach(o => o.remove()); an.cancel(); }, T0 + 40);
}
const noArt = () => { artKey = "sky"; const box = $("#art"), old = [...box.children], el = document.createElement("div"); el.className = "pic k-split sky"; reveal(box, el, old); }, over = h => { $("#over").innerHTML = h; };
const preload = (...n) => n.forEach(i => { new Image().src = `img/${i}.webp`; });
let tt; function toast(t) { const e = $("#toast"); e.textContent = t; e.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => e.classList.remove("on"), 2800); }
function dye() { document.documentElement.style.setProperty("--me", C().c); document.documentElement.style.setProperty("--mef", C().f); }
function foot(o) {
  $("#foot").innerHTML = o ? `<button class="ghost" id="bk" type="button">${U.back}</button>${o.luck ? `<button class="ghost" id="lk" type="button">${U.random}</button>` : ""}<span class="gap" id="hint"></span><button class="btn" id="nx" type="button">${o.next || U.next}</button>` : "";
  if (!o) return; $("#bk").onclick = () => go(S.step - 1); $("#nx").onclick = o.go || (() => go(S.step + 1)); if (o.luck) $("#lk").onclick = () => { Snd.play("gem"); o.luck(); };
}
function ready(ok, hint) { $("#nx").disabled = !ok; $("#hint").textContent = hint || ""; }
function lamps() {
  $("#lamps").innerHTML = S.step ? STEPS.map((s, i) => i ? `<button type="button" class="${i < S.step ? "past" : ""}" ${i > S.max ? "disabled" : ""} ${i === S.step ? 'aria-current="step"' : ""} title="${LABEL[i]}" aria-label="${LABEL[i]}" data-i="${i}"><i></i></button>` : "").join("") : "";
  $$("#lamps button").forEach(b => b.onclick = () => +b.dataset.i !== S.step && go(+b.dataset.i));
}
async function go(n) {
  if (busy || n < 0 || n >= STEPS.length) return; busy = true; Snd.play("veil");
  document.body.classList.add("leave"); await wait(360);
  S.step = n; S.max = Math.max(S.max, n); save(); gate = true; render(); gate = false; document.body.classList.remove("leave"); document.body.classList.add("enter"); await wait(1150); document.body.classList.remove("enter"); busy = false;
}
function render() {
  const s = STEPS[S.step]; redo = null; document.body.className = s + (["cover", "fall"].includes(s) ? " full" : " split"); $("#tray").hidden = true;
  dye(); lamps(); over(""); foot(null); $("#panel").innerHTML = ""; $("#panel").onclick = null; V[s](); $("#panel").scrollTop = 0; $("#main").scrollTop = 0; $("#panel").focus({ preventScroll: true }); Dust.set(true);
}
const press = (sel, f) => $$(sel).forEach(b => b.setAttribute("aria-pressed", f(b)));
const X = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7L17 17M17 7L7 17"/></svg>`;
const clr = h => `<span class="clr">${h}<button class="cx" type="button" tabindex="-1" aria-label="${U.clear}">${X}</button></span>`; // 輸入欄右側的清除鍵
const tags = (src, ids) => ids.map(i => `<button type="button" class="chip" data-rm="${i}" aria-label="${esc(U.remove(by(src, i).n))}">${by(src, i).n}${X}</button>`).join("");
document.addEventListener("click", e => { const b = e.target.closest(".cx"); if (!b) return; const i = b.previousElementSibling; i.value = ""; i.dispatchEvent(new Event("input", { bubbles: true })); i.focus(); });
const cap = (t, small) => `<div class="cap"><p>${t}</p>${small ? `<small>${small}</small>` : ""}</div>`;

/* 金粉 */
const Dust = (() => { const c = $("#dust"), x = c.getContext("2d"); let P = [], on = false, last = 0;
  const f = t => { if (!on) return; requestAnimationFrame(f); if (t - last < 32) return; last = t; const w = c.width = c.clientWidth, h = c.height = c.clientHeight; while (P.length < Math.min(70, w * h / 9000)) P.push({ x: Math.random(), y: Math.random(), r: .5 + Math.random() ** 3 * 2.4, v: .0002 + Math.random() * .0007, a: Math.random() * 6.3 });
    P.forEach(p => { p.y -= p.v; p.a += .012; if (p.y < -.02) { p.y = 1.02; p.x = Math.random(); } x.globalAlpha = .35 + .35 * Math.sin(p.a); x.fillStyle = "#ffdf8e"; x.beginPath(); x.arc((p.x + Math.sin(p.a * .6) * .012) * w, p.y * h, p.r, 0, 6.3); x.fill(); }); };
  return { set(v) { c.hidden = !v || calm; if (v && !on && !calm) { on = true; requestAnimationFrame(f); } if (!v) on = false; } }; })();

/* ---------- 編年史 ---------- */
const spreads = [{ k: "title" }, ...T.cast.map(c => ({ k: "man", c }))];
const orn = `<svg class="orn" viewBox="0 0 200 20" aria-hidden="true"><path d="M4 10H74M126 10H196" stroke="#a06a1c" stroke-width="1.6"/><path d="M100 18C91 13 91 5 94 1L100 7 106 1C109 5 109 13 100 18Z" fill="#a3122c"/><path d="M88 12C82 5 78 6 74 10 78 14 84 15 88 12ZM112 12C118 5 122 6 126 10 122 14 116 15 112 12Z" fill="#17806f"/></svg>`;
function half(s, side) {
  if (s.k === "title") return side ? `<div class="pg ttl"><h1>${U.bookT}</h1>${orn}<p>${U.bookS}</p><p class="s">${U.bookN}</p></div>` : `<div class="pg pl"><i style="background-image:url(img/palace.webp);background-position:50% 50%"></i></div>`;
  const c = s.c; return side ? `<div class="pg man"><h2>${c.n}</h2><p class="o">${c.o}</p><p class="r">${c.r}</p>${orn}<blockquote>${/^[（(]/.test(c.q) ? c.q : U.quote(c.q)}</blockquote><p class="b">${c.b}</p><p class="tag">${c.img === "sayeh" ? U.tagCat : c.love ? U.tagYes : U.tagNo}</p></div>` : `<div class="pg pl"><i style="background-image:url(img/${c.img}.webp);background-position:${c.pos}"></i></div>`;
}
let turning = false;
// 內文太長時縮小字級，避免碰到頁底
const fit = () => $$("#codex .man").forEach(m => { const one = $("#one"), tag = m.querySelector(".tag"), body = m.querySelector(".b"), over = () => one ? m.offsetTop + tag.offsetTop + tag.offsetHeight > one.clientHeight * .885 : body.offsetTop + body.offsetHeight > tag.offsetTop - 2; let z = 1; m.style.removeProperty("--z"); while (over() && z > .72) m.style.setProperty("--z", z -= .03); });
new MutationObserver(fit).observe($("#codex"), { childList: true, subtree: true }); document.fonts.addEventListener("loadingdone", fit);
async function flip(n) {
  if (turning || $("#codex").hidden || n < 0 || n >= spreads.length || n === page) return; const a = spreads[page], b = spreads[n], fwd = n > page; page = n; Snd.play("page");
  const L = $("#bkL"), R = $("#bkR"), F = $("#leaf");
  if (small() || calm) { const o = $("#one"); if (o) { o.innerHTML = half(b, 0) + half(b, 1); o.classList.remove("in", "back"); o.offsetWidth; o.classList.add("in"); if (!fwd) o.classList.add("back"); } else { L.innerHTML = half(b, 0); R.innerHTML = half(b, 1); } return marks(); }
  turning = true; F.innerHTML = `<div class="f">${half(a, 1).replace(/ id="\w+"/g, "")}</div><div class="k">${half(b, 0)}</div>`; if (!fwd) F.innerHTML = `<div class="f">${half(b, 1).replace(/ id="\w+"/g, "")}</div><div class="k">${half(a, 0)}</div>`;
  F.className = fwd ? "leaf" : "leaf turned"; if (fwd) R.innerHTML = half(b, 1); else L.innerHTML = half(b, 0); F.offsetWidth; F.classList.add("mv"); F.classList.toggle("turned"); marks();
  await wait(1050); L.innerHTML = half(b, 0); R.innerHTML = half(b, 1); F.className = "leaf"; F.innerHTML = ""; turning = false; marks();
}
function marks() {
  press(".idx button", b => +b.dataset.p === page); const cur = $(`.idx [data-p="${page}"]`), box = $(".idx"); if (cur) box.scrollTo({ left: cur.offsetLeft - box.clientWidth / 2 + 20, behavior: calm ? "auto" : "smooth" });
  $("#pv").disabled = page === 0; $("#nxp").disabled = page === spreads.length - 1;
}
function openBook() {
  const s = spreads[page], X = $("#codex"); turning = false; X.hidden = false; Snd.play("page"); preload(...T.cast.map(c => c.img));
  X.innerHTML = `<button class="ic x" id="shutb" type="button" aria-label="${U.close}"><svg viewBox="0 0 24 24"><path d="M6 6L18 18M18 6L6 18"/></svg></button><div class="desk">${small() ? `<div class="book one"><div id="one">${half(s, 0)}${half(s, 1)}</div></div>` : `<div class="book"><div class="cv"></div><div class="side" id="bkL">${half(s, 0)}</div><div class="side rt" id="bkR">${half(s, 1)}</div><div class="leaf" id="leaf"></div><div class="spine"></div></div>`}
    <div class="nav"><button class="arr" id="pv" type="button" aria-label="${U.prevP}">‹</button><div class="idx">${spreads.map((p, i) => { const n = p.k === "man" ? p.c.n : U.fly; return `<button type="button" data-p="${i}" aria-label="${n}" title="${n}" style="${p.k === "man" ? `background-image:url(img/${p.c.img}.webp);background-position:${p.c.pos};background-size:${p.c.img === "sayeh" ? "cover" : "185%"}` : ""}">${p.k === "man" ? "" : U.flyS}</button>`; }).join("")}</div><button class="arr" id="nxp" type="button" aria-label="${U.nextP}">›</button></div></div>`;
  X.offsetWidth; X.classList.add("on"); $("#shutb").onclick = shutBook; $("#shutb").focus({ preventScroll: true });
  $("#pv").onclick = () => flip(page - 1); $("#nxp").onclick = () => flip(page + 1); $$(".idx button").forEach(b => b.onclick = () => flip(+b.dataset.p)); marks();
  let sx = null; const d = $(".book"); d.onpointerdown = e => { sx = e.clientX; }; d.onpointerup = e => { if (sx === null) return; const m = e.clientX - sx; sx = null; if (Math.abs(m) > 40) flip(page + (m < 0 ? 1 : -1)); else if (!small()) { const r = d.getBoundingClientRect(); flip(page + (e.clientX > r.left + r.width / 2 ? 1 : -1)); } };
}
async function shutBook() { const X = $("#codex"); X.classList.remove("on"); await wait(480); if (!X.classList.contains("on")) { X.hidden = true; X.innerHTML = ""; } }

/* ---------- 各頁 ---------- */
const V = {
  cover() {
    art("coverend", "50% 30%", "coverv", ["cover"]);
    $("#panel").innerHTML = `<h1>${U.h1}</h1><p class="lead">${U.lead}</p><div class="row"><button class="btn big" id="open" type="button">${S.max > 1 ? U.restart : U.start}</button>${S.max > 1 ? `<button class="btn big alt" id="cont" type="button">${U.cont}</button>` : ""}<button class="ghost big" id="meet" type="button">${U.people}</button></div>`;
    $("#open").onclick = () => { beat = 0; go(1); }; $("#meet").onclick = openBook; if ($("#cont")) $("#cont").onclick = () => go(S.max); preload("desk", "library", "palace", "throne", "tunnel", "wake", "veil"); new Image().src = "ui/page.webp";
  },
  fall() {
    const f = T.fall[beat], last = beat === T.fall.length - 1; art(f.img, f.pos, "fall" + beat, f.vid); if (last) over(`<div class="veil"><i></i><i></i></div>`);
    $("#panel").innerHTML = `<p>${f.t}</p>${f.name ? `<div class="pen">${clr(`<input id="name" maxlength="16" autocomplete="off" placeholder="${U.namePh}" aria-label="${U.namePh}" value="${esc(S.name)}">`)}</div>` : ""}<div class="row"><button class="btn" id="n" type="button">${f.name ? U.write : last ? U.draw : U.go}</button>${f.name ? `<button class="ghost" id="any" type="button">${U.anyName}</button>` : last ? "" : `<button class="ghost" id="skip" type="button">${U.skip}</button>`}</div>`;
    if ($("#skip")) $("#skip").onclick = () => go(2);
    if (f.name) { const inp = $("#name"); inp.oninput = () => { S.name = inp.value.trim(); save(); }; inp.onkeydown = e => e.key === "Enter" && !e.isComposing && $("#n").click(); $("#any").onclick = () => { let n; do n = pickOne(T.names); while (n === S.name); S.name = inp.value = n; Snd.play("gem"); save(); }; }
    $("#n").onclick = async () => {
      if (f.name && !S.name) { toast(U.needName); return $("#name").focus(); }
      if (!last) { beat++; Snd.play("page"); return V.fall(); }
      Snd.play("veil"); $(".veil").classList.add("open"); $("#n").remove(); await wait(1900); if (STEPS[S.step] !== "fall") return;
      $("#panel").innerHTML = `<p>${f.after}</p><div class="row"><button class="btn" id="n" type="button">${U.go}</button></div>`; $("#n").onclick = () => { beat = 0; go(2); };
    };
  },
  who() {
    art("who", "92% 40%");
    const f = (id, l, ph, sm = "") => `<div class="fld"><label for="${id}">${l}</label>${clr(`<input id="${id}" maxlength="80" autocomplete="off" placeholder="${ph}" value="${esc(S[id])}">`)}${sm ? `<small>${sm}</small>` : ""}</div>`;
    $("#panel").innerHTML = `<h2>${LABEL[2]}</h2><p class="sub">${U.whoSub}</p>
      <div class="two">${f("name", U.fName, U.namePh)}<div class="fld"><label for="age">${U.fAge}</label>${clr(`<input id="age" type="number" inputmode="numeric" min="18" max="99" placeholder="20" value="${esc(S.age)}">`)}<small>${U.ageNote}</small></div></div>
      <div class="fld"><span>${U.fGender}</span><div class="seg" id="g">${T.genders.map(x => `<button type="button" data-g="${x.id}">${x.n}</button>`).join("")}</div><small id="gn"></small></div>
      <div class="fld"><span>${U.fColor}</span><div class="cloth">${T.colors.map(c => `<button type="button" style="--c:${c.c}" data-c="${c.id}" aria-label="${c.n}" title="${c.n}"></button>`).join("")}</div><small id="cn"></small></div>
      ${f("hair", U.fHair, U.phHair)}<div class="two">${f("eyes", U.fEyes, U.phEyes)}${f("body", U.fBody, U.phBody)}</div>${f("trait", U.fTrait, U.phTrait)}
      ${f("safe", U.fSafe, U.safe, U.safeNote)}`;
    const upd = () => { save(); dye(); press("#g button", b => b.dataset.g === S.g); press(".cloth button", b => b.dataset.c === S.color); $("#gn").textContent = U.gnote(G().short, G().note); $("#cn").textContent = C().n;
      const line = U.cap(who(), G().short, C().n), now = $("#over .cap p"); if (!now) over(cap(esc(line))); else if (now.textContent !== line) now.textContent = line; const a = +S.age >= 18 && +S.age <= 99; ready(!!S.name && a, !S.name ? U.noNameYet : a ? "" : U.ageBad); };
    foot({ luck: () => { if (!S.name) S.name = pickOne(T.names); S.hair = pickOne(T.hairs); S.eyes = pickOne(T.eyesList); S.body = pickOne(T.bodies); S.trait = pickOne(T.traits); S.color = pickOne(T.colors).id; ["name", "hair", "eyes", "body", "trait"].forEach(k => $("#" + k).value = S[k]); upd(); } });
    ["name", "age", "hair", "eyes", "body", "trait", "safe"].forEach(k => $("#" + k).oninput = e => { S[k] = e.target.value.trim(); upd(); });
    $("#g").onclick = e => { const b = e.target.closest("button"); if (b) { S.g = b.dataset.g; Snd.play("tick"); upd(); } }; $(".cloth").onclick = e => { const b = e.target.closest("button"); if (b) { S.color = b.dataset.c; Snd.play("gem"); upd(); } }; upd();
  },
  skill() { choose({ list: T.skills, key: "sk", max: 2, min: 2, title: LABEL[3], sub: U.skillSub, idle: ["palace", "50% 50%"], other: "wk", olist: T.weak, clash: (k, o) => (o.not || []).includes(k.id),
    show: k => `<div class="note"><blockquote>${k.line}</blockquote><small>${k.who}</small><p><b>${U.good}</b>${k.good}</p><p><b>${U.cost}</b>${k.cost}</p></div>` }); },
  weak() { choose({ list: T.weak, key: "wk", max: 2, min: 1, title: LABEL[4], sub: U.weakSub, idle: ["crown", "50% 45%"], other: "sk", olist: T.skills, clash: (k, o) => (k.not || []).includes(o.id),
    show: k => `<div class="note"><blockquote>${k.h}</blockquote><p><b>${U.effect}</b>${U.effectT(by(T.stats, k.st).n)}</p></div>`, after: () => { while (left() < 0) { const t = T.stats.map(s => s.id).sort((a, b) => S.st[b] - S.st[a])[0]; S.st[t]--; } } }); },
  astro() {
    noArt(); let turn = 0; const R = 262, c = 550, ang = i => -Math.PI / 2 + i * Math.PI / 3, P = (i, r) => [c + Math.cos(ang(i)) * r, c + Math.sin(ang(i)) * r];
    over(`<div class="astro-w"><img src="ui/astro_sky.webp" alt=""><img class="base" src="ui/astro_base.webp" alt=""><img class="rete" src="ui/astro_rete.webp" alt="">
      <svg id="astro" viewBox="0 0 1100 1100"><defs><radialGradient id="pearl" cx=".36" cy=".3"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#ff8f9d"/><stop offset=".7" stop-color="#c30f33"/><stop offset="1" stop-color="#4a0312"/></radialGradient><linearGradient id="gl" x2="0" y2="1"><stop offset="0" stop-color="#fff1b8"/><stop offset=".5" stop-color="#e2a93f"/><stop offset="1" stop-color="#8d560f"/></linearGradient><filter id="glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="14"/></filter></defs>
      ${[1, 2, 3, 4, 5, 6].map(v => `<polygon points="${T.stats.map((_, i) => P(i, R * v / MAX)).join(" ")}" fill="none" stroke="#e9c06a" stroke-opacity="${v === 6 ? .9 : .32}" stroke-width="${v === 6 ? 3 : 1.4}"/>`).join("")}${T.stats.map((_, i) => `<path d="M${c} ${c}L${P(i, R)}" stroke="#e9c06a" stroke-opacity=".45" stroke-width="1.4"/>`).join("")}
      <polygon class="pol" fill="var(--me)" fill-opacity=".55" filter="url(#glow)"/><polygon class="pol" fill="var(--me)" fill-opacity=".45" stroke="url(#gl)" stroke-width="6" stroke-linejoin="round"/>
      ${T.stats.map((s, i) => { const [x, y] = P(i, 337); return `<g transform="translate(${x} ${y})"><circle r="54" fill="#10134f"/><text y="13">${s.n}</text></g>`; }).join("")}
      ${T.stats.map((_, i) => `<g class="knob" data-i="${i}"><circle r="46" fill="transparent"/><circle r="21" fill="url(#gl)"/><circle r="16" fill="url(#pearl)"/></g>`).join("")}</svg></div>`);
    $("#panel").innerHTML = `<h2>${LABEL[5]}</h2><p class="sub">${U.abSub}</p><p class="pool"><b id="pool"></b>${U.ptsLeft}</p>${T.stats.map((s, i) => `<div class="stat"><div><b>${s.n}</b><span>${s.d}</span><div class="pips"></div></div><div class="stp"><button type="button" data-i="${i}" data-d="-1" aria-label="${U.minus(s.n)}">−</button><output></output><button type="button" data-i="${i}" data-d="1" aria-label="${U.plus(s.n)}">+</button></div></div>`).join("")}`;
    const upd = () => { save(); const v = T.stats.map(s => S.st[s.id]), l = left(); $$(".pol").forEach(p => p.setAttribute("points", v.map((x, i) => P(i, R * x / MAX)).join(" ")));
      $$(".knob").forEach((k, i) => k.setAttribute("transform", `translate(${P(i, R * v[i] / MAX).join(" ")})`));
      $$(".stat").forEach((r, i) => { r.querySelector("output").textContent = v[i]; r.querySelector(".pips").innerHTML = Array.from({ length: MAX }, (_, k) => `<i class="${k < v[i] ? "on" : ""}"></i>`).join(""); const [a, b] = r.querySelectorAll("button"); a.disabled = v[i] <= 1; b.disabled = v[i] >= MAX || !l; });
      $("#pool").textContent = l; $(".rete").style.transform = `rotate(${turn}deg)`; $(".base").style.transform = `rotate(${-turn / 3}deg)`; ready(!l, l ? U.hintPts(l) : ""); };
    const set = (i, n) => { const id = T.stats[i].id, was = S.st[id]; n = Math.min(Math.max(1, Math.min(MAX, n)), was + left()); if (n === was) return; turn += (n - was) * 30; S.st[id] = n; Snd.play("ring"); upd(); };
    foot({ luck: () => { T.stats.forEach(s => S.st[s.id] = 1); while (left()) { const s = pickOne(T.stats).id; if (S.st[s] < MAX) S.st[s]++; } turn += 180; upd(); } });
    $("#panel").onclick = e => { const b = e.target.closest(".stp button"); if (b) set(+b.dataset.i, S.st[T.stats[b.dataset.i].id] + +b.dataset.d); };
    const svg = $("#astro"); let drag = null; const at = e => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse()); return [p.x - c, p.y - c]; };
    svg.onpointerdown = e => { const [x, y] = at(e); if (Math.hypot(x, y) > R + 50) return; drag = (Math.round((Math.atan2(y, x) + Math.PI / 2) / (Math.PI / 3)) + 6) % 6; svg.setPointerCapture(e.pointerId); };
    svg.onpointermove = e => { if (drag === null) return; const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse()); set(drag, Math.round(((p.x - c) * Math.cos(ang(drag)) + (p.y - c) * Math.sin(ang(drag))) / R * MAX)); }; svg.onpointerup = svg.onpointercancel = () => drag = null; upd();
  },
  item() {
    art("casket", "50% 55%");
    $("#panel").innerHTML = `<h2>${LABEL[6]}</h2><p class="sub">${U.itemSub}</p><div class="things">${T.items.map(k => `<button type="button" class="thing" data-k="${k.id}"><b>${k.n}</b><em>${U.uses(k.u)}</em><span>${k.t}</span></button>`).join("")}</div>`;
    const upd = () => { save(); over(S.it.length ? `<div class="held tags">${tags(T.items, S.it)}</div>` : ""); $$("#over [data-rm]").forEach(b => b.onclick = () => { S.it = S.it.filter(x => x !== b.dataset.rm); Snd.play("tick"); upd(); }); press(".thing", b => S.it.includes(b.dataset.k)); $$(".thing").forEach(b => b.classList.toggle("dim", S.it.length >= BAG && !S.it.includes(b.dataset.k))); const l = BAG - S.it.length; ready(!l, l ? U.moreN(l) : ""); };
    foot({ next: U.startNight, go: () => { S.ev = null; go(7); }, luck: () => { S.it = [...T.items].sort(() => Math.random() - .5).slice(0, BAG).map(x => x.id); upd(); } });
    $(".things").onclick = e => { const b = e.target.closest(".thing"); if (!b) return; const id = b.dataset.k; if (S.it.includes(id)) { S.it = S.it.filter(x => x !== id); Snd.play("tick"); } else if (S.it.length < BAG) { S.it.push(id); Snd.play("item"); } else toast(U.itemFull); upd(); }; upd(); Dice.init();
  },
  night() {
    if (!S.ev || S.log.length >= T.nights.length) { const old = S.seen; S.ev = T.nights.map((p, i) => { let n; do n = rnd(p.length); while ((old[i] || []).includes(n) && (old[i] || []).length < p.length); return n; }); S.seen = S.ev.map((n, i) => { const o = (old[i] || []).concat(n); return o.length >= T.nights[i].length ? [n] : o; }); S.log = []; S.boost = 0; S.bag = Object.fromEntries(S.it.map(i => [i, by(T.items, i).u])); }
    S.sealed = false; save(); trial();
  },
  edict: () => edict()
};
function choose(o) {
  $("#panel").innerHTML = `<h2>${o.title}</h2><p class="sub">${o.sub}</p><div class="tags" id="tags"></div><div class="cards">${o.list.map(k => `<button type="button" class="card" data-k="${k.id}"><i style="background-image:url(img/${k.img}.webp);background-position:${k.pos}"></i><b>${k.n}</b></button>`).join("")}</div>`;
  const sel = () => S[o.key], bad = k => S[o.other].map(i => by(o.olist, i)).find(x => o.clash(k, x)); let look = sel().at(-1), shown = null;
  const drop = id => { S[o.key] = sel().filter(x => x !== id); look = sel().at(-1); Snd.play("tick"); };
  const upd = () => { save(); const k = by(o.list, look); if (look !== shown) { shown = look; if (k) { art(k.img, k.pos); over(o.show(k)); } else { art(...o.idle); over(""); } } $("#tags").innerHTML = tags(o.list, sel()); $$("#tags button").forEach(b => b.onclick = () => { drop(b.dataset.rm); o.after && o.after(); upd(); }); press(".card", b => sel().includes(b.dataset.k)); $$(".card").forEach(b => { const k = by(o.list, b.dataset.k); b.classList.toggle("dim", !sel().includes(k.id) && (sel().length >= o.max || !!bad(k))); });
    const n = sel().length; ready(n >= o.min, n < o.min ? U.needN(o.min - n) : o.key === "wk" ? U.plusPts(n * 2) : ""); };
  foot({ luck: () => { const a = o.list.filter(k => !bad(k)).sort(() => Math.random() - .5); S[o.key] = a.slice(0, o.min + (o.max > o.min ? rnd(2) : 0)).map(k => k.id); o.after && o.after(); look = sel()[0]; upd(); } });
  $(".cards").onclick = e => { const b = e.target.closest(".card"); if (!b) return; const k = by(o.list, b.dataset.k), c = bad(k); if (sel().includes(k.id)) drop(k.id); else { look = k.id; if (c) toast(U.clash(c.n)); else if (sel().length >= o.max) toast(U.maxN(o.max)); else { sel().push(k.id); Snd.play("gem"); } } o.after && o.after(); upd(); };
  upd(); preload(...o.list.map(k => k.img));
}

/* ---------- 第一夜 ---------- */
const bagHtml = () => S.it.map(i => { const k = by(T.items, i), n = S.bag[i] || 0; return `<button type="button" class="slot ${n ? "" : "gone"}" data-k="${i}">${k.n}<u>${n}</u></button>`; }).join("");
function odds(st) { let p = 18 + S.st[st] * 11 + S.boost; if (S.sk.some(k => by(T.skills, k).st === st)) p += 10; S.wk.forEach(k => { if (by(T.weak, k).st === st) p -= 15; }); return Math.max(5, Math.min(95, p)); }
const track = i => `<ol class="track">${T.slots.map((s, k) => `<li class="${S.log[k] ? S.log[k].ok ? "ok" : "no" : k === i ? "now" : ""}">${s}</li>`).join("")}</ol>`;
function hud() { over(`<div class="inv" aria-label="${U.bag}">${bagHtml()}</div>`); $$(".inv .slot").forEach(b => b.onclick = () => useBox(b.dataset.k)); }
function useBox(id) {
  const k = by(T.items, id), n = S.bag[id] || 0; $(".usebox")?.remove(); if (!k) return; const d = document.createElement("div"); d.className = "usebox";
  const why = !n ? U.iEmpty : hold === "dice" ? U.iWait : hold === "done" ? U.iDone : hold === "fail" ? U.iFail : S.boost ? U.iOnce : U.iUse, can = n && (hold === "fail" || (!hold && !S.boost));
  d.innerHTML = `<div><b>${k.n}</b><p>${k.t}</p><p class="w">${why}</p><div class="row">${can ? `<button class="btn" id="use" type="button">${U.use}</button>` : ""}<button class="ghost" id="shut" type="button">${U.cancel}</button></div></div>`; $("#over").append(d); Snd.play("tick");
  $("#shut").onclick = () => d.remove(); if (can) $("#use").onclick = () => { S.bag[id]--; S.boost = 25; const txt = pickOne(k.use); Snd.play("item"); if (hold === "fail") { S.log.pop(); hold = null; } save(); trial(txt); };
}
function trial(used) {
  hold = null; redo = null; const i = S.log.length, e = T.nights[i][S.ev[i]]; art(e.img, e.pos, e.n + i); hud();
  $("#panel").innerHTML = `${track(i)}<h2>${e.n}</h2>${used ? `<p class="t used">${used}</p>` : `<p class="t">${e.t}</p>`}<div class="pick">${e.c.map((c, k) => { const p = odds(c[0]); return `<button type="button" data-k="${k}"><b>${c[1]}</b><span>${by(T.stats, c[0]).n}<em>${p}%</em></span><i style="width:${p}%"></i></button>`; }).join("")}</div>${used ? "" : `<p class="mini">${U.tip}</p>`}`; $("#panel").scrollTop = 0; if (small()) $("#main").scrollTop = 0;
  const nx = T.nights[i + 1]; if (nx) preload(nx[S.ev[i + 1]].img);
  $(".pick").onclick = async ev => { const b = ev.target.closest("button"); if (!b || hold) return; hold = "dice"; $(".usebox")?.remove(); Snd.boot();
    const c = e.c[+b.dataset.k], p = odds(c[0]), r = rnd(100) + 1, ok = r <= p, crit = ok && r <= 5, bad = !ok && r > 95, at = S.step; S.log.push({ ok: +ok, m: p - r, r }); S.boost = 0; save();
    const tr = $("#tray"); tr.hidden = false; tr.className = ""; $("#call").innerHTML = `<p>${c[1]}</p><small>${U.within(p)}</small>`; tr.offsetWidth; tr.classList.add("on"); await wait(420);
    const real = await Dice.roll(r, calm); if (!real) await wait(700); if (S.step !== at) return; tr.classList.add(ok ? "win" : "lose"); Snd.play(crit ? "crit" : ok ? "win" : "lose");
    $("#call").innerHTML = `<p>${crit ? U.crit : ok ? U.win : bad ? U.fumble : U.lose}</p><small>${U.rolled(r, p)}</small>`; await wait(1700); if (S.step !== at) return; tr.classList.remove("on"); await wait(500); tr.hidden = true; outcome(e, c, { r, p, ok, crit, bad }); };
}
function outcome(e, c, d) {
  const i = S.log.length - 1, done = S.log.length >= T.nights.length, some = Object.values(S.bag).some(n => n > 0); hold = d.ok ? "done" : "fail"; hud(); redo = () => outcome(e, c, d);
  $("#panel").innerHTML = `${track(i)}<h2>${c[1]}</h2><p class="verd ${d.ok ? "win" : "lose"}">${d.crit ? U.crit : d.ok ? U.win : d.bad ? U.fumble : U.lose}<small>${d.r}／${d.p}</small></p><p class="t">${d.ok ? c[2] : c[3]}</p><div class="row"><button class="btn" id="n" type="button">${done ? U.result : U.go}</button></div>${!d.ok && some ? `<p class="mini">${U.tipFail}</p>` : ""}`; if (small()) $("#main").scrollTop = 0;
  $("#n").onclick = () => { if (!done) { Snd.play("page"); return trial(); } let n = 2 + rnd(4); S.log.forEach(l => n += l.ok ? 4 + Math.max(0, Math.floor(l.m / 13)) + (l.r <= 5 ? 5 : 0) : l.r > 95 ? 0 : 1); S.nights = n; save(); go(8); };
}

/* ---------- 敕令 ---------- */
const tier = () => T.tiers.find(t => S.nights <= t.max), score = id => S.st[id] + (S.sk.some(k => by(T.skills, k).st === id) ? .5 : 0);
const verdict = () => [T.verdict[T.stats.map(s => s.id).sort((a, b) => score(b) - score(a))[0]], ...S.wk.map(k => by(T.weak, k).h), tier().t];
const list = (src, ids) => ids.map(i => by(src, i).n).join(U.sep) || U.none;
function persona(brief) {
  const g = G(), take = (src, ids) => ids.map(i => by(src, i));
  return U.persona({ brief, name: who(), g: S.g, gn: g.n, title: g.title, age: S.age, hair: S.hair, eyes: S.eyes, body: S.body, trait: S.trait, looks: [S.hair, S.eyes, S.body].filter(Boolean), color: C().n, safe: S.safe || U.safe,
    stats: T.stats.map(s => ({ n: s.n, rank: T.rank[S.st[s.id] - 1], lv: s.lv[S.st[s.id] - 1] })), sk: take(T.skills, S.sk), wk: take(T.weak, S.wk), it: take(T.items, S.it) }).filter(x => x === "" || x).join("\n");
}
let url = "";
function edict() {
  if (!S.nights) { S.nights = 5 + rnd(6); save(); } const t = tier();
  const pic = Edict.draw({ img: t.img, pos: t.pos, wide: t.img === "cover", name: who(), title: G().title, nights: String(S.nights), rows: [list(T.skills, S.sk), list(T.weak, S.wk), list(T.items, S.it)].map((v, i) => [U.rows[i], v]), pre: U.pre, post: U.post(S.nights), sep: U.sep, lang: T.lang, stats: T.stats.map(s => [s.n, S.st[s.id]]), verdict: verdict() }).then(b => { if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(b); });
  pic.catch(() => toast(U.imgFail));
  const unroll = async quick => { try { await pic; } catch (e) { return bind(); } if (STEPS[S.step] !== "edict") return; document.body.classList.add("done"); art(t.img, "50% 20%", "edbg"); $("#art").lastElementChild.classList.add("amb"); over(`<div class="scroll ${quick ? "open" : ""}"><div class="sheetimg"><img src="${url}" alt="${esc(U.edAlt(who(), S.nights))}"></div><span class="rod"></span><span class="rod b"></span></div>`); $(".scroll").offsetWidth; if (!quick) Snd.play("page"); $(".scroll").classList.add("open"); await wait(quick ? 0 : 900); if (STEPS[S.step] === "edict") bind(); };
  if (S.sealed) return unroll(true);
  art("stamp", "50% 60%"); $("#panel").innerHTML = `<h2>${U.edH}</h2><p class="t">${U.ed1}</p><p class="t">${U.ed2}</p><div class="row"><button class="btn big" id="stamp" type="button">${U.stamp}</button></div>`;
  $("#stamp").onclick = async () => { $("#stamp").disabled = true; over(`<img class="wax" src="ui/seal.webp" alt="">`); await wait(560); Snd.play("seal"); await wait(1300); S.sealed = true; save(); unroll(false); };
}
function bind() {
  $("#panel").innerHTML = `<p class="nightn"><small>${U.pre}</small>${S.nights}<small>${U.post(S.nights)}</small></p><p class="say">${verdict().map(esc).join("<br>")}</p>
  <div class="seg" id="ver"><button type="button">${U.full}</button><button type="button">${U.brief}</button></div><div class="sheet" id="sheet" tabindex="0"></div><p class="mini" id="cnt"></p>
  <div class="row"><button class="btn" id="copy" type="button">${U.copy}</button><a class="ghost" id="dl" download="${U.file}">${U.saveImg}</a>${T.cardUrl ? `<a class="btn" href="${esc(T.cardUrl)}" target="_blank" rel="noopener">${U.goCard}</a>` : ""}</div>
  <div class="row"><button class="ghost" id="again" type="button">${U.again}</button><button class="ghost" id="edit" type="button">${U.edit}</button><button class="ghost" id="new" type="button">${U.neu}</button></div><p class="mini">${U.note}</p>`;
  const upd = () => { const p = persona(S.brief); $("#sheet").textContent = p; $("#sheet").scrollTop = 0; $("#cnt").textContent = U.count([...p].length); $$("#ver button").forEach((b, i) => b.setAttribute("aria-pressed", !!i === S.brief)); save(); };
  $$("#ver button").forEach((b, i) => b.onclick = () => { S.brief = !!i; Snd.play("tick"); upd(); });
  $("#copy").onclick = async () => { const p = persona(S.brief); let ok = false; try { await navigator.clipboard.writeText(p); ok = true; } catch (e) {}
    if (!ok) { const a = document.createElement("textarea"); a.value = p; a.style.cssText = "position:fixed;top:0;opacity:0"; document.body.append(a); a.select(); try { ok = document.execCommand("copy"); } catch (e) {} a.remove(); }
    if (!ok) { const r = document.createRange(); r.selectNodeContents($("#sheet")); getSelection().removeAllRanges(); getSelection().addRange(r); } Snd.play("gem"); toast(ok ? U.copied : U.selected); };
  $("#dl").href = url || "#"; $("#dl").onclick = e => { if (!url) { e.preventDefault(); return toast(U.writing); } toast(U.dlHint); };
  $("#again").onclick = () => { S.ev = null; go(7); }; $("#edit").onclick = () => go(2); $("#new").onclick = () => { const n = S.seen; S = fresh(); S.seen = n; beat = 0; save(); go(1); }; upd();
}

/* ---------- 啟動 ---------- */
$("#music").onclick = async () => { const a = $("#bgm"), b = $("#music"); if (a.paused) { a.volume = .4; try { await a.play(); b.setAttribute("aria-pressed", "true"); } catch (e) { toast(U.noMusic); } } else { a.pause(); b.setAttribute("aria-pressed", "false"); } };
$("#people").onclick = openBook;
/* 語言 */
const NAMES = { zh: "繁體中文", en: "English", ja: "日本語", ko: "한국어" }, menu = $("#langs");
function chrome() {
  const lab = (id, t) => { const e = $(id); e.setAttribute("aria-label", t); if (e.title !== undefined && id !== "#codex") e.title = t; };
  lab("#people", U.people); lab("#music", U.music); lab("#sfx", U.sfx); lab("#lang", U.language); $("#lamps").setAttribute("aria-label", U.progress); $("#codex").setAttribute("aria-label", U.people); $("#people span").textContent = U.people; $("#lang span").textContent = NAMES[T.lang];
  menu.innerHTML = ["zh", "en", "ja", "ko"].map(l => `<button type="button" lang="${l}" data-l="${l}" aria-pressed="${l === T.lang}">${NAMES[l]}</button>`).join("");
}
const shutMenu = () => { menu.hidden = true; $("#lang").setAttribute("aria-expanded", "false"); };
$("#lang").onclick = e => { e.stopPropagation(); menu.hidden = !menu.hidden; $("#lang").setAttribute("aria-expanded", !menu.hidden); Snd.play("tick"); };
addEventListener("click", e => { if (!menu.contains(e.target)) shutMenu(); });
menu.onclick = e => { const b = e.target.closest("button"); if (!b) return; const l = b.dataset.l; shutMenu(); $("#lang").focus({ preventScroll: true }); if (l === T.lang || busy || hold === "dice" && S.step === 7) return;
  const again = S.step === 7 && redo; T.carry(S, T.lang, l); T.setLang(l); U = T.ui; LABEL = U.labels; save(); chrome(); Snd.play("gem"); if (again) again(); else render(); };
chrome();
$("#sfx").onclick = () => { Snd.on = !Snd.on; $("#sfx").setAttribute("aria-pressed", Snd.on); Snd.play("gem"); };
addEventListener("pointerdown", () => Snd.on && Snd.boot(), { once: true });
addEventListener("keydown", e => { if (e.key === "Escape" && !menu.hidden) { shutMenu(); $("#lang").focus(); } if (!$("#codex").hidden) { if (e.key === "Escape") shutBook(); if (e.key === "ArrowRight") flip(page + 1); if (e.key === "ArrowLeft") flip(page - 1); } });
let wasS = small(); addEventListener("resize", () => { if (small() !== wasS) { wasS = small(); if (!$("#codex").hidden) openBook(); if (STEPS[S.step] !== "cover") render(); } });
if (STEPS[S.step] === "edict" && !S.sealed || S.step >= STEPS.length) S.step = Math.min(S.step, 8); render();
}
