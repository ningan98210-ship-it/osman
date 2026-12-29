{
const T = window.TEXT, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const by = (list, id) => list.find(x => x.id === id), rnd = n => Math.floor(Math.random() * n), pickOne = a => a[rnd(a.length)];
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches, small = () => innerWidth <= 760;
const wait = ms => new Promise(r => setTimeout(r, calm ? 0 : ms));
const STEPS = ["cover", "fall", "who", "skill", "weak", "astro", "item", "night", "edict"];
const LABEL = ["封面", "穿越", "身分", "專長", "弱點", "能力", "隨身物品", "第一夜", "入宮敕令"];
const KEY = "osman-20th-v3", MAX = 6, BAG = 3;
const fresh = () => ({ step: 0, max: 0, name: "", g: "f", age: "20", hair: "", eyes: "", body: "", trait: "", color: "saffron", safe: "石榴",
  sk: [], wk: [], st: Object.fromEntries(T.stats.map(s => [s.id, 1])), it: [], bag: {}, ev: null, seen: [], log: [], boost: 0, nights: 0, sealed: false, brief: false });
let S = fresh(), beat = 0, page = 0, busy = false, hold = null;
try { const o = JSON.parse(localStorage.getItem(KEY)); if (o && o.st) S = Object.assign(fresh(), o); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const G = () => by(T.genders, S.g), C = () => by(T.colors, S.color), who = () => S.name || "無名氏";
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
  $("#foot").innerHTML = o ? `<button class="ghost" id="bk" type="button">上一步</button>${o.luck ? `<button class="ghost" id="lk" type="button">隨機</button>` : ""}<span class="gap" id="hint"></span><button class="btn" id="nx" type="button">${o.next || "下一步"}</button>` : "";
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
  const s = STEPS[S.step]; document.body.className = s + (["cover", "fall"].includes(s) ? " full" : " split"); $("#tray").hidden = true;
  dye(); lamps(); over(""); foot(null); $("#panel").innerHTML = ""; $("#panel").onclick = null; V[s](); $("#panel").scrollTop = 0; $("#main").scrollTop = 0; $("#panel").focus({ preventScroll: true }); Dust.set(true);
}
const press = (sel, f) => $$(sel).forEach(b => b.setAttribute("aria-pressed", f(b)));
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
  if (s.k === "title") return side ? `<div class="pg ttl"><h1>奧斯曼帝國<br>編年史</h1>${orn}<p>一六四九年一月抄本</p><p class="s">第四庫藏書閣，不得攜出</p></div>` : `<div class="pg pl"><i style="background-image:url(img/palace.webp);background-position:50% 50%"></i></div>`;
  const c = s.c; return side ? `<div class="pg man"><h2>${c.n}</h2><p class="o">${c.o}</p><p class="r">${c.r}</p>${orn}<blockquote>${c.q.startsWith("（") ? c.q : `「${c.q}」`}</blockquote><p class="b">${c.b}</p><p class="tag">${c.n === "Sayeh" ? "願意親近的人不多" : c.love ? "可攻略" : "不可攻略"}</p></div>` : `<div class="pg pl"><i style="background-image:url(img/${c.img}.webp);background-position:${c.pos}"></i></div>`;
}
let turning = false;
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
  X.innerHTML = `<button class="ic x" id="shutb" type="button" aria-label="關閉人物介紹"><svg viewBox="0 0 24 24"><path d="M6 6L18 18M18 6L6 18"/></svg></button><div class="desk">${small() ? `<div class="book one"><div id="one">${half(s, 0)}${half(s, 1)}</div></div>` : `<div class="book"><div class="cv"></div><div class="side" id="bkL">${half(s, 0)}</div><div class="side rt" id="bkR">${half(s, 1)}</div><div class="leaf" id="leaf"></div><div class="spine"></div></div>`}
    <div class="nav"><button class="arr" id="pv" type="button" aria-label="上一頁">‹</button><div class="idx">${spreads.map((p, i) => { const n = p.k === "man" ? p.c.n : "扉頁"; return `<button type="button" data-p="${i}" aria-label="${n}" title="${n}" style="${p.k === "man" ? `background-image:url(img/${p.c.img}.webp);background-position:${p.c.pos};background-size:${p.c.img === "sayeh" ? "cover" : "185%"}` : ""}">${p.k === "man" ? "" : "扉"}</button>`; }).join("")}</div><button class="arr" id="nxp" type="button" aria-label="下一頁">›</button></div></div>`;
  X.offsetWidth; X.classList.add("on"); $("#shutb").onclick = shutBook; $("#shutb").focus({ preventScroll: true });
  $("#pv").onclick = () => flip(page - 1); $("#nxp").onclick = () => flip(page + 1); $$(".idx button").forEach(b => b.onclick = () => flip(+b.dataset.p)); marks();
  let sx = null; const d = $(".book"); d.onpointerdown = e => { sx = e.clientX; }; d.onpointerup = e => { if (sx === null) return; const m = e.clientX - sx; sx = null; if (Math.abs(m) > 40) flip(page + (m < 0 ? 1 : -1)); else if (!small()) { const r = d.getBoundingClientRect(); flip(page + (e.clientX > r.left + r.width / 2 ? 1 : -1)); } };
}
async function shutBook() { const X = $("#codex"); X.classList.remove("on"); await wait(480); if (!X.classList.contains("on")) { X.hidden = true; X.innerHTML = ""; } }

/* ---------- 各頁 ---------- */
const V = {
  cover() {
    art("coverend", "50% 30%", "coverv", ["cover"]);
    $("#panel").innerHTML = `<h1>第二十個名字</h1><p class="lead">他登基那天，史書劃掉了十九個人。<wbr>下一個，會是你嗎？</p><div class="row"><button class="btn big" id="open" type="button">${S.max > 1 ? "重新開始" : "開始"}</button>${S.max > 1 ? `<button class="btn big alt" id="cont" type="button">繼續</button>` : ""}<button class="ghost big" id="meet" type="button">人物介紹</button></div>`;
    $("#open").onclick = () => { beat = 0; go(1); }; $("#meet").onclick = openBook; if ($("#cont")) $("#cont").onclick = () => go(S.max); preload("desk", "library", "palace", "throne", "tunnel", "wake", "veil"); new Image().src = "ui/page.webp";
  },
  fall() {
    const f = T.fall[beat], last = beat === T.fall.length - 1; art(f.img, f.pos, "fall" + beat, f.vid); if (last) over(`<div class="veil"><i></i><i></i></div>`);
    $("#panel").innerHTML = `<p>${f.t}</p>${f.name ? `<label class="pen"><input id="name" maxlength="16" autocomplete="off" placeholder="寫下你的名字" aria-label="寫下你的名字" value="${esc(S.name)}"></label>` : ""}<div class="row"><button class="btn" id="n" type="button">${f.name ? "落筆" : last ? "掀開紗帳" : "繼續"}</button>${f.name ? `<button class="ghost" id="any" type="button">隨機取名</button>` : last ? "" : `<button class="ghost" id="skip" type="button">跳過</button>`}</div>`;
    if ($("#skip")) $("#skip").onclick = () => go(2);
    if (f.name) { const inp = $("#name"); inp.oninput = () => { S.name = inp.value.trim(); save(); }; inp.onkeydown = e => e.key === "Enter" && !e.isComposing && $("#n").click(); $("#any").onclick = () => { let n; do n = pickOne(T.names); while (n === S.name); S.name = inp.value = n; Snd.play("gem"); save(); }; }
    $("#n").onclick = async () => {
      if (f.name && !S.name) { toast("請先寫下名字"); return $("#name").focus(); }
      if (!last) { beat++; Snd.play("page"); return V.fall(); }
      Snd.play("veil"); $(".veil").classList.add("open"); $("#n").remove(); await wait(1900); if (STEPS[S.step] !== "fall") return;
      $("#panel").innerHTML = `<p>${f.after}</p><div class="row"><button class="btn" id="n" type="button">繼續</button></div>`; $("#n").onclick = () => { beat = 0; go(2); };
    };
  },
  who() {
    art("who", "92% 40%");
    const f = (id, l, ph, sm = "") => `<div class="fld"><label for="${id}">${l}</label><input id="${id}" maxlength="80" autocomplete="off" placeholder="${ph}" value="${esc(S[id])}">${sm ? `<small>${sm}</small>` : ""}</div>`;
    $("#panel").innerHTML = `<h2>身分</h2><p class="sub">除了名字以外，其他欄位都可以留白。</p>
      <div class="two">${f("name", "名字", "寫下你的名字")}<div class="fld"><label for="age">年齡</label><input id="age" type="number" inputmode="numeric" min="18" max="99" value="${esc(S.age)}"><small>需年滿十八歲</small></div></div>
      <div class="fld"><span>性別</span><div class="seg" id="g">${T.genders.map(x => `<button type="button" data-g="${x.id}">${x.n}</button>`).join("")}</div><small id="gn"></small></div>
      <div class="fld"><span>衣著顏色</span><div class="cloth">${T.colors.map(c => `<button type="button" style="--c:${c.c}" data-c="${c.id}" aria-label="${c.n}" title="${c.n}"></button>`).join("")}</div><small id="cn"></small></div>
      ${f("hair", "頭髮", "例如：黑色長髮，髮尾微捲")}<div class="two">${f("eyes", "眼睛", "例如：琥珀色")}${f("body", "身形", "例如：中等身高，身形勻稱")}</div>${f("trait", "個性", "例如：嘴硬心軟，生氣時會先笑")}
      ${f("safe", "安全暗語", "石榴", "說出這個詞，BDSM 情節會立刻暫停，親密互動不會中斷。留白則使用「石榴」。")}`;
    const upd = () => { save(); dye(); press("#g button", b => b.dataset.g === S.g); press(".cloth button", b => b.dataset.c === S.color); $("#gn").textContent = `${G().short}。${G().note}`; $("#cn").textContent = C().n;
      over(cap(`第二十人，${esc(who())}，${G().short}，身披${C().n}薄紗。`)); const a = +S.age >= 18 && +S.age <= 99; ready(!!S.name && a, !S.name ? "還沒有名字" : a ? "" : "年齡需滿十八歲"); };
    foot({ luck: () => { if (!S.name) S.name = pickOne(T.names); S.hair = pickOne(T.hairs); S.eyes = pickOne(T.eyesList); S.body = pickOne(T.bodies); S.trait = pickOne(T.traits); S.color = pickOne(T.colors).id; ["name", "hair", "eyes", "body", "trait"].forEach(k => $("#" + k).value = S[k]); upd(); } });
    ["name", "age", "hair", "eyes", "body", "trait", "safe"].forEach(k => $("#" + k).oninput = e => { S[k] = e.target.value.trim(); upd(); });
    $("#g").onclick = e => { const b = e.target.closest("button"); if (b) { S.g = b.dataset.g; Snd.play("tick"); upd(); } }; $(".cloth").onclick = e => { const b = e.target.closest("button"); if (b) { S.color = b.dataset.c; Snd.play("gem"); upd(); } }; upd();
  },
  skill() { choose({ list: T.skills, key: "sk", max: 2, min: 2, title: "專長", sub: "選擇兩項。每項專長都有好處，也會引來某個人的注意。", idle: ["palace", "50% 50%"], other: "wk", olist: T.weak, clash: (k, o) => (o.not || []).includes(k.id),
    show: k => `<div class="note"><blockquote>${k.line}</blockquote><small>${k.who}</small><p><b>好處</b>${k.good}</p><p><b>代價</b>${k.cost}</p></div>` }); },
  weak() { choose({ list: T.weak, key: "wk", max: 2, min: 1, title: "弱點", sub: "選擇一到兩項。每項可以多得 2 點能力，但相關的判定會變難。", idle: ["crown", "50% 45%"], other: "sk", olist: T.skills, clash: (k, o) => (k.not || []).includes(o.id),
    show: k => `<div class="note"><blockquote>${k.h}</blockquote><p><b>影響</b>${by(T.stats, k.st).n}判定成功率 −15%</p></div>`, after: () => { while (left() < 0) { const t = T.stats.map(s => s.id).sort((a, b) => S.st[b] - S.st[a])[0]; S.st[t]--; } } }); },
  astro() {
    noArt(); let turn = 0; const R = 262, c = 550, ang = i => -Math.PI / 2 + i * Math.PI / 3, P = (i, r) => [c + Math.cos(ang(i)) * r, c + Math.sin(ang(i)) * r];
    over(`<div class="astro-w"><img src="ui/astro_sky.webp" alt=""><img class="base" src="ui/astro_base.webp" alt=""><img class="rete" src="ui/astro_rete.webp" alt="">
      <svg id="astro" viewBox="0 0 1100 1100"><defs><radialGradient id="pearl" cx=".36" cy=".3"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#ff8f9d"/><stop offset=".7" stop-color="#c30f33"/><stop offset="1" stop-color="#4a0312"/></radialGradient><linearGradient id="gl" x2="0" y2="1"><stop offset="0" stop-color="#fff1b8"/><stop offset=".5" stop-color="#e2a93f"/><stop offset="1" stop-color="#8d560f"/></linearGradient><filter id="glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="14"/></filter></defs>
      ${[1, 2, 3, 4, 5, 6].map(v => `<polygon points="${T.stats.map((_, i) => P(i, R * v / MAX)).join(" ")}" fill="none" stroke="#e9c06a" stroke-opacity="${v === 6 ? .9 : .32}" stroke-width="${v === 6 ? 3 : 1.4}"/>`).join("")}${T.stats.map((_, i) => `<path d="M${c} ${c}L${P(i, R)}" stroke="#e9c06a" stroke-opacity=".45" stroke-width="1.4"/>`).join("")}
      <polygon class="pol" fill="var(--me)" fill-opacity=".55" filter="url(#glow)"/><polygon class="pol" fill="var(--me)" fill-opacity=".45" stroke="url(#gl)" stroke-width="6" stroke-linejoin="round"/>
      ${T.stats.map((s, i) => { const [x, y] = P(i, 337); return `<g transform="translate(${x} ${y})"><circle r="54" fill="#10134f"/><text y="13">${s.n}</text></g>`; }).join("")}
      ${T.stats.map((_, i) => `<g class="knob" data-i="${i}"><circle r="46" fill="transparent"/><circle r="21" fill="url(#gl)"/><circle r="16" fill="url(#pearl)"/></g>`).join("")}</svg></div>`);
    $("#panel").innerHTML = `<h2>能力</h2><p class="sub">拖曳星盤上的寶石，或用加減分配點數。</p><p class="pool"><b id="pool"></b>剩餘點數</p>${T.stats.map((s, i) => `<div class="stat"><div><b>${s.n}</b><span>${s.d}</span><div class="pips"></div></div><div class="stp"><button type="button" data-i="${i}" data-d="-1" aria-label="${s.n}減一">−</button><output></output><button type="button" data-i="${i}" data-d="1" aria-label="${s.n}加一">+</button></div></div>`).join("")}`;
    const upd = () => { save(); const v = T.stats.map(s => S.st[s.id]), l = left(); $$(".pol").forEach(p => p.setAttribute("points", v.map((x, i) => P(i, R * x / MAX)).join(" ")));
      $$(".knob").forEach((k, i) => k.setAttribute("transform", `translate(${P(i, R * v[i] / MAX).join(" ")})`));
      $$(".stat").forEach((r, i) => { r.querySelector("output").textContent = v[i]; r.querySelector(".pips").innerHTML = Array.from({ length: MAX }, (_, k) => `<i class="${k < v[i] ? "on" : ""}"></i>`).join(""); const [a, b] = r.querySelectorAll("button"); a.disabled = v[i] <= 1; b.disabled = v[i] >= MAX || !l; });
      $("#pool").textContent = l; $(".rete").style.transform = `rotate(${turn}deg)`; $(".base").style.transform = `rotate(${-turn / 3}deg)`; ready(!l, l ? `還有 ${l} 點` : ""); };
    const set = (i, n) => { const id = T.stats[i].id, was = S.st[id]; n = Math.min(Math.max(1, Math.min(MAX, n)), was + left()); if (n === was) return; turn += (n - was) * 30; S.st[id] = n; Snd.play("ring"); upd(); };
    foot({ luck: () => { T.stats.forEach(s => S.st[s.id] = 1); while (left()) { const s = pickOne(T.stats).id; if (S.st[s] < MAX) S.st[s]++; } turn += 180; upd(); } });
    $("#panel").onclick = e => { const b = e.target.closest(".stp button"); if (b) set(+b.dataset.i, S.st[T.stats[b.dataset.i].id] + +b.dataset.d); };
    const svg = $("#astro"); let drag = null; const at = e => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse()); return [p.x - c, p.y - c]; };
    svg.onpointerdown = e => { const [x, y] = at(e); if (Math.hypot(x, y) > R + 50) return; drag = (Math.round((Math.atan2(y, x) + Math.PI / 2) / (Math.PI / 3)) + 6) % 6; svg.setPointerCapture(e.pointerId); };
    svg.onpointermove = e => { if (drag === null) return; const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse()); set(drag, Math.round(((p.x - c) * Math.cos(ang(drag)) + (p.y - c) * Math.sin(ang(drag))) / R * MAX)); }; svg.onpointerup = svg.onpointercancel = () => drag = null; upd();
  },
  item() {
    art("casket", "50% 55%");
    $("#panel").innerHTML = `<h2>隨身物品</h2><p class="sub">選擇三樣帶在身上。第一夜可以隨時拿出來使用。</p><div class="things">${T.items.map(k => `<button type="button" class="thing" data-k="${k.id}"><b>${k.n}</b><em>${k.u} 次</em><span>${k.t}</span></button>`).join("")}</div>`;
    const upd = () => { save(); over(S.it.length ? `<div class="held">${S.it.map(i => `<p>${by(T.items, i).n}</p>`).join("")}</div>` : ""); press(".thing", b => S.it.includes(b.dataset.k)); $$(".thing").forEach(b => b.classList.toggle("dim", S.it.length >= BAG && !S.it.includes(b.dataset.k))); const l = BAG - S.it.length; ready(!l, l ? `還能選 ${l} 樣` : ""); };
    foot({ next: "開始第一夜", go: () => { S.ev = null; go(7); }, luck: () => { S.it = [...T.items].sort(() => Math.random() - .5).slice(0, BAG).map(x => x.id); upd(); } });
    $(".things").onclick = e => { const b = e.target.closest(".thing"); if (!b) return; const id = b.dataset.k; if (S.it.includes(id)) { S.it = S.it.filter(x => x !== id); Snd.play("tick"); } else if (S.it.length < BAG) { S.it.push(id); Snd.play("item"); } else toast("最多三樣，請先取消一樣"); upd(); }; upd(); Dice.init();
  },
  night() {
    if (!S.ev || S.log.length >= T.nights.length) { const old = S.seen; S.ev = T.nights.map((p, i) => { let n; do n = rnd(p.length); while ((old[i] || []).includes(n) && (old[i] || []).length < p.length); return n; }); S.seen = S.ev.map((n, i) => { const o = (old[i] || []).concat(n); return o.length >= T.nights[i].length ? [n] : o; }); S.log = []; S.boost = 0; S.bag = Object.fromEntries(S.it.map(i => [i, by(T.items, i).u])); }
    S.sealed = false; save(); trial();
  },
  edict: () => edict()
};
function choose(o) {
  $("#panel").innerHTML = `<h2>${o.title}</h2><p class="sub">${o.sub}</p><div class="cards">${o.list.map(k => `<button type="button" class="card" data-k="${k.id}"><i style="background-image:url(img/${k.img}.webp);background-position:${k.pos}"></i><b>${k.n}</b></button>`).join("")}</div>`;
  const sel = () => S[o.key], bad = k => S[o.other].map(i => by(o.olist, i)).find(x => o.clash(k, x)); let look = sel().at(-1);
  const upd = () => { save(); const k = by(o.list, look); if (k) { art(k.img, k.pos); over(o.show(k)); } else { art(...o.idle); over(""); } press(".card", b => sel().includes(b.dataset.k)); $$(".card").forEach(b => { const k = by(o.list, b.dataset.k); b.classList.toggle("dim", !sel().includes(k.id) && (sel().length >= o.max || !!bad(k))); });
    const n = sel().length; ready(n >= o.min, n < o.min ? `還需選擇 ${o.min - n} 項` : o.key === "wk" ? `能力點數 +${n * 2}` : ""); };
  foot({ luck: () => { const a = o.list.filter(k => !bad(k)).sort(() => Math.random() - .5); S[o.key] = a.slice(0, o.min + (o.max > o.min ? rnd(2) : 0)).map(k => k.id); o.after && o.after(); look = sel()[0]; upd(); } });
  $(".cards").onclick = e => { const b = e.target.closest(".card"); if (!b) return; const k = by(o.list, b.dataset.k), c = bad(k); look = k.id; if (sel().includes(k.id)) { S[o.key] = sel().filter(x => x !== k.id); Snd.play("tick"); } else if (c) toast(`和「${c.n}」互相衝突，只能擇一`); else if (sel().length >= o.max) toast(`最多 ${o.max} 項，請先取消一項`); else { sel().push(k.id); Snd.play("gem"); } o.after && o.after(); upd(); };
  upd(); preload(...o.list.map(k => k.img));
}

/* ---------- 第一夜 ---------- */
const bagHtml = () => S.it.map(i => { const k = by(T.items, i), n = S.bag[i] || 0; return `<button type="button" class="slot ${n ? "" : "gone"}" data-k="${i}">${k.n}<u>${n}</u></button>`; }).join("");
function odds(st) { let p = 18 + S.st[st] * 11 + S.boost; if (S.sk.some(k => by(T.skills, k).st === st)) p += 10; S.wk.forEach(k => { if (by(T.weak, k).st === st) p -= 15; }); return Math.max(5, Math.min(95, p)); }
const track = i => `<ol class="track">${T.slots.map((s, k) => `<li class="${S.log[k] ? S.log[k].ok ? "ok" : "no" : k === i ? "now" : ""}">${s}</li>`).join("")}</ol>`;
function hud() { over(`<div class="inv" aria-label="物品欄">${bagHtml()}</div>`); $$(".inv .slot").forEach(b => b.onclick = () => useBox(b.dataset.k)); }
function useBox(id) {
  const k = by(T.items, id), n = S.bag[id] || 0; $(".usebox")?.remove(); if (!k) return; const d = document.createElement("div"); d.className = "usebox";
  const why = !n ? "已經用完" : hold === "dice" ? "請等骰子停下" : hold === "done" ? "這一回已經結束，可以留到下一回" : hold === "fail" ? "使用後可以重擲一次，成功率 +25%" : S.boost ? "本回合已經使用過物品" : "使用後，本回合所有選項成功率 +25%", can = n && (hold === "fail" || (!hold && !S.boost));
  d.innerHTML = `<div><b>${k.n}</b><p>${k.t}</p><p class="w">${why}</p><div class="row">${can ? `<button class="btn" id="use" type="button">使用</button>` : ""}<button class="ghost" id="shut" type="button">取消</button></div></div>`; $("#over").append(d); Snd.play("tick");
  $("#shut").onclick = () => d.remove(); if (can) $("#use").onclick = () => { S.bag[id]--; S.boost = 25; const txt = pickOne(k.use); Snd.play("item"); if (hold === "fail") { S.log.pop(); hold = null; } save(); trial(txt); };
}
function trial(used) {
  hold = null; const i = S.log.length, e = T.nights[i][S.ev[i]]; art(e.img, e.pos, e.n + i); hud();
  $("#panel").innerHTML = `${track(i)}<h2>${e.n}</h2>${used ? `<p class="t used">${used}</p>` : `<p class="t">${e.t}</p>`}<div class="pick">${e.c.map((c, k) => { const p = odds(c[0]); return `<button type="button" data-k="${k}"><b>${c[1]}</b><span>${by(T.stats, c[0]).n}<em>${p}%</em></span><i style="width:${p}%"></i></button>`; }).join("")}</div>${used ? "" : `<p class="mini">可以先使用物品，提高成功率。</p>`}`; $("#panel").scrollTop = 0; if (small()) $("#main").scrollTop = 0;
  const nx = T.nights[i + 1]; if (nx) preload(nx[S.ev[i + 1]].img);
  $(".pick").onclick = async ev => { const b = ev.target.closest("button"); if (!b || hold) return; hold = "dice"; $(".usebox")?.remove(); Snd.boot();
    const c = e.c[+b.dataset.k], p = odds(c[0]), r = rnd(100) + 1, ok = r <= p, crit = ok && r <= 5, bad = !ok && r > 95, at = S.step; S.log.push({ ok: +ok, m: p - r, r }); S.boost = 0; save();
    const tr = $("#tray"); tr.hidden = false; tr.className = ""; $("#call").innerHTML = `<p>${c[1]}</p><small>擲出 ${p} 以內就算成功</small>`; tr.offsetWidth; tr.classList.add("on"); await wait(420);
    const real = await Dice.roll(r, calm); if (!real) await wait(700); if (S.step !== at) return; tr.classList.add(ok ? "win" : "lose"); Snd.play(crit ? "crit" : ok ? "win" : "lose");
    $("#call").innerHTML = `<p>${crit ? "天意" : ok ? "成功" : bad ? "大失敗" : "失敗"}</p><small>擲出 ${r}，${p} 以內算成功</small>`; await wait(1700); if (S.step !== at) return; tr.classList.remove("on"); await wait(500); tr.hidden = true; outcome(e, c, { r, p, ok, crit, bad }); };
}
function outcome(e, c, d) {
  const i = S.log.length - 1, done = S.log.length >= T.nights.length, some = Object.values(S.bag).some(n => n > 0); hold = d.ok ? "done" : "fail"; hud();
  $("#panel").innerHTML = `${track(i)}<h2>${c[1]}</h2><p class="verd ${d.ok ? "win" : "lose"}">${d.crit ? "天意" : d.ok ? "成功" : d.bad ? "大失敗" : "失敗"}<small>${d.r}／${d.p}</small></p><p class="t">${d.ok ? c[2] : c[3]}</p><div class="row"><button class="btn" id="n" type="button">${done ? "查看結果" : "繼續"}</button></div>${!d.ok && some ? `<p class="mini">使用一件物品，可以重擲一次。</p>` : ""}`; if (small()) $("#main").scrollTop = 0;
  $("#n").onclick = () => { if (!done) { Snd.play("page"); return trial(); } let n = 2 + rnd(4); S.log.forEach(l => n += l.ok ? 4 + Math.max(0, Math.floor(l.m / 13)) + (l.r <= 5 ? 5 : 0) : l.r > 95 ? 0 : 1); S.nights = n; save(); go(8); };
}

/* ---------- 敕令 ---------- */
const tier = () => T.tiers.find(t => S.nights <= t.max), score = id => S.st[id] + (S.sk.some(k => by(T.skills, k).st === id) ? .5 : 0);
const verdict = () => [T.verdict[T.stats.map(s => s.id).sort((a, b) => score(b) - score(a))[0]], ...S.wk.map(k => by(T.weak, k).h), tier().t];
const list = (src, ids) => ids.map(i => by(src, i).n).join("、") || "無";
function persona(brief) {
  const g = G(), sk = S.sk.map(k => by(T.skills, k)), wk = S.wk.map(k => by(T.weak, k)), it = S.it.map(k => by(T.items, k)), safe = S.safe || "石榴", stats = T.stats.map(s => `${s.n}${T.rank[S.st[s.id] - 1]}`).join("、");
  if (brief) return [`姓名：${who()}｜${S.g === "x" ? "" : g.n + "，"}${S.age} 歲｜${g.title}`, "背景：現代大學歷史系學生，穿越到黃金宮，使用原主的身體", (S.hair || S.eyes || S.body) && `外貌：${[S.hair, S.eyes && "眼睛" + S.eyes, S.body].filter(Boolean).join("；")}`, S.trait && `個性：${S.trait}`, `能力：${stats}`, `擅長：${list(T.skills, S.sk)}`, `弱點：${list(T.weak, S.wk)}`, `隨身物：${it.map(k => k.n + (k.id === "phone" ? "（剩12%電）" : "")).join("、")}`, `暗語：${safe}（說出口時暫停 BDSM 情節，親密互動轉為溫和，後續由玩家決定）`].filter(Boolean).join("\n");
  return ["【基本】", `姓名：${who()}`, `性別：${S.g === "x" ? "未說明，請保持中性描寫" : g.n}`, `年齡：${S.age} 歲`, `身分：${g.title}。原為現代大學歷史系學生，在圖書館讀《奧斯曼帝國編年史》時穿越到一六四九年一月的黃金宮，使用原主的身體，聽得懂也說得出宮裡的語言。`,
    !!S.hair && `頭髮：${S.hair}`, !!S.eyes && `眼睛：${S.eyes}`, !!S.body && `身形：${S.body}`, `衣著：常穿${C().n}的薄紗與衣料`, !!S.trait && `個性：${S.trait}`, "", "【能力】", ...T.stats.map(s => `${s.n}：${s.lv[S.st[s.id] - 1]}。`), "",
    "【擅長】", ...sk.map(k => `${k.n}：${k.p}`), "", "【弱點】", ...wk.map(k => `${k.n}：${k.p}`), "", "【隨身物】", ...it.map(k => `・${k.p}`), "", "【暗語】", `${safe}。說出口時，BDSM 情節立即暫停：解開束縛、放下道具、停止支配與命令。親密互動不會因此中斷，轉為溫和的方式，後續由玩家決定。`].filter(x => x === "" || x).join("\n");
}
let url = "";
function edict() {
  if (!S.nights) { S.nights = 5 + rnd(6); save(); } const t = tier();
  const pic = Edict.draw({ img: t.img, pos: t.pos, wide: t.img === "cover", name: who(), title: G().title, nights: String(S.nights), rows: [["擅長", list(T.skills, S.sk)], ["弱點", list(T.weak, S.wk)], ["隨身物", list(T.items, S.it)]], stats: T.stats.map(s => [s.n, S.st[s.id]]), verdict: verdict() }).then(b => { if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(b); });
  pic.catch(() => toast("敕令圖片沒有畫出來，人設文字仍可複製"));
  const unroll = async quick => { try { await pic; } catch (e) { return bind(); } if (STEPS[S.step] !== "edict") return; document.body.classList.add("done"); art(t.img, "50% 20%", "edbg"); $("#art").lastElementChild.classList.add("amb"); over(`<div class="scroll ${quick ? "open" : ""}"><div class="sheetimg"><img src="${url}" alt="${esc(who())}的入宮敕令，預計可活 ${S.nights} 夜"></div><span class="rod"></span><span class="rod b"></span></div>`); $(".scroll").offsetWidth; if (!quick) Snd.play("page"); $(".scroll").classList.add("open"); await wait(quick ? 0 : 900); if (STEPS[S.step] === "edict") bind(); };
  if (S.sealed) return unroll(true);
  art("stamp", "50% 60%"); $("#panel").innerHTML = `<h2>入宮敕令</h2><p class="t">他握住你的手，移到還溫熱的火漆上方。</p><p class="t">「蓋下去，」他說，「你就是第二十個。」</p><div class="row"><button class="btn big" id="stamp" type="button">蓋下火漆</button></div>`;
  $("#stamp").onclick = async () => { $("#stamp").disabled = true; over(`<img class="wax" src="ui/seal.webp" alt="">`); await wait(560); Snd.play("seal"); await wait(1300); S.sealed = true; save(); unroll(false); };
}
function bind() {
  $("#panel").innerHTML = `<p class="nightn"><small>預計可活</small>${S.nights}<small>夜</small></p><p class="say">${verdict().map(esc).join("<br>")}</p>
  <div class="seg" id="ver"><button type="button">完整人設</button><button type="button">精簡人設</button></div><div class="sheet" id="sheet" tabindex="0"></div><p class="mini" id="cnt"></p>
  <div class="row"><button class="btn" id="copy" type="button">複製人設</button><a class="ghost" id="dl" download="入宮敕令.png">儲存敕令</a>${T.cardUrl ? `<a class="btn" href="${esc(T.cardUrl)}" target="_blank" rel="noopener">帶著人設去見他</a>` : ""}</div>
  <div class="row"><button class="ghost" id="again" type="button">重玩第一夜</button><button class="ghost" id="edit" type="button">修改人設</button><button class="ghost" id="new" type="button">建立新角色</button></div><p class="mini">夜數僅供娛樂，不影響遊玩。資料只儲存在這台裝置。</p>`;
  const upd = () => { const p = persona(S.brief); $("#sheet").textContent = p; $("#sheet").scrollTop = 0; $("#cnt").textContent = `共 ${[...p].length} 字。貼進 Caveduck 的玩家設定就能開始。`; $$("#ver button").forEach((b, i) => b.setAttribute("aria-pressed", !!i === S.brief)); save(); };
  $$("#ver button").forEach((b, i) => b.onclick = () => { S.brief = !!i; Snd.play("tick"); upd(); });
  $("#copy").onclick = async () => { const p = persona(S.brief); let ok = false; try { await navigator.clipboard.writeText(p); ok = true; } catch (e) {}
    if (!ok) { const a = document.createElement("textarea"); a.value = p; a.style.cssText = "position:fixed;top:0;opacity:0"; document.body.append(a); a.select(); try { ok = document.execCommand("copy"); } catch (e) {} a.remove(); }
    if (!ok) { const r = document.createRange(); r.selectNodeContents($("#sheet")); getSelection().removeAllRanges(); getSelection().addRange(r); } Snd.play("gem"); toast(ok ? "人設已複製" : "文字已選取，請長按或按 Ctrl+C 複製"); };
  $("#dl").href = url || "#"; $("#dl").onclick = e => { if (!url) { e.preventDefault(); return toast("敕令還在寫，稍等一下"); } toast("若沒有開始下載，長按或右鍵圖片也能儲存"); };
  $("#again").onclick = () => { S.ev = null; go(7); }; $("#edit").onclick = () => go(2); $("#new").onclick = () => { const n = S.seen; S = fresh(); S.seen = n; beat = 0; save(); go(1); }; upd();
}

/* ---------- 啟動 ---------- */
$("#music").onclick = async () => { const a = $("#bgm"), b = $("#music"); if (a.paused) { a.volume = .4; try { await a.play(); b.setAttribute("aria-pressed", "true"); } catch (e) { toast("瀏覽器沒有播放音樂"); } } else { a.pause(); b.setAttribute("aria-pressed", "false"); } };
$("#people").onclick = openBook;
$("#sfx").onclick = () => { Snd.on = !Snd.on; $("#sfx").setAttribute("aria-pressed", Snd.on); Snd.play("gem"); };
addEventListener("pointerdown", () => Snd.on && Snd.boot(), { once: true });
addEventListener("keydown", e => { if (!$("#codex").hidden) { if (e.key === "Escape") shutBook(); if (e.key === "ArrowRight") flip(page + 1); if (e.key === "ArrowLeft") flip(page - 1); } });
let wasS = small(); addEventListener("resize", () => { if (small() !== wasS) { wasS = small(); if (!$("#codex").hidden) openBook(); if (STEPS[S.step] !== "cover") render(); } });
if (STEPS[S.step] === "edict" && !S.sealed || S.step >= STEPS.length) S.step = Math.min(S.step, 8); render();
}
