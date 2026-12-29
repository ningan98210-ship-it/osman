// 敕令：將花邊、拱窗裡的畫像、花押與文字合成一張圖。
window.Edict = (() => {
/* ---------- 花押：依名字與能力畫出不同的弧度 ---------- */
function brush(pts, w, nib = -.7) { // 三次貝茲曲線加上斜口筆的粗細
  const L = [], Q = []; let n = (pts.length - 2) / 6;
  for (let s = 0; s < n; s++) { const p = pts.slice(s * 6, s * 6 + 8);
    for (let k = 0; k <= 26; k++) { const t = k / 26, u = 1 - t, f = o => u * u * u * p[o] + 3 * u * u * t * p[o + 2] + 3 * u * t * t * p[o + 4] + t * t * t * p[o + 6], g = o => 3 * u * u * (p[o + 2] - p[o]) + 6 * u * t * (p[o + 4] - p[o + 2]) + 3 * t * t * (p[o + 6] - p[o + 4]);
      const x = f(0), y = f(1), dx = g(0), dy = g(1), m = Math.hypot(dx, dy) || 1, all = (s + t) / n, th = w * (.22 + .78 * Math.abs(Math.sin(Math.atan2(dy, dx) - nib))) * Math.min(1, .15 + 5 * all, .1 + 5 * (1 - all));
      L.push([x - dy / m * th / 2, y + dx / m * th / 2]); Q.unshift([x + dy / m * th / 2, y - dx / m * th / 2]); } }
  return "M" + [...L, ...Q].map(a => a.map(b => b.toFixed(1)).join(" ")).join("L") + "Z";
}
function tughra(name) { // 640 × 420
  let h = 2166136261; for (const c of name) h = Math.imul(h ^ c.codePointAt(0), 16777619) >>> 0;
  const r = (a, b) => { h = Math.imul(h ^ h >>> 15, 2246822507) >>> 0; h ^= h >>> 13; h >>>= 0; return a + (h % 1000) / 1000 * (b - a); };
  const out = [], bx = r(24, 60), by_ = r(150, 200), n = 3;
  for (let k = 0; k < n; k++) { const x = 322 + k * r(42, 54), top = r(18, 74) + (k === 1 ? -8 : 0);
    out.push(brush([x + 12, 330, x + 18, 240, x - 8, 160, x, top], 15, 0));
    out.push(brush([x, top, x + r(34, 60), top + 34, x - 12, top + 78, x + r(30, 58), top + r(120, 160)], 11)); }
  out.push(brush([470, 300, 400, 210, 250, r(110, 150), 130, by_ - 20, bx, by_ + 20, bx - 10, 330, 130, 340, 260, 350, 380, 290, 440, 236, 500, 190, 560, 190, 622, r(196, 236)], 18));
  out.push(brush([452, 316, 400, 250, 280, 190, 180, by_ + 40, 110, by_ + 76, 120, 312, 190, 312, 280, 312, 380, 270, 440, 262, 500, 254, 560, 250, 612, r(256, 290)], 14));
  out.push(brush([300, 330, 340, 372, 470, 372, 500, 318], 16)); 
  for (let k = 0; k < 5; k++) { const x = r(170, 290), y = r(215, 300), s = r(5, 8); out.push(`M${x} ${y - s}L${x + s} ${y}L${x} ${y + s}L${x - s} ${y}Z`); }
  return out;
}


const load = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
async function draw(d) {
  const W = 1200, H = 1900, cv = document.createElement("canvas"); cv.width = W; cv.height = H; const c = cv.getContext("2d");
  const txt = Object.values(d).flat(3).join("") + "0123456789";
  const HF = { ja: '"Noto Serif JP"', ko: '"Noto Serif KR"', en: '"Cormorant Garamond"' }[d.lang] || '"Noto Serif TC"', TF = { ja: '"Klee One"', ko: '"Gowun Batang"', en: '"Cormorant Garamond"' }[d.lang] || '"LXGW WenKai TC"', up = d.lang === "en" ? 1.12 : 1;
  try { await Promise.race([Promise.resolve(window.TEXT.fontReady).then(() => Promise.all([document.fonts.load(`900 60px ${HF}`, txt), document.fonts.load(`700 30px ${TF}`, txt), document.fonts.load('900 60px "Noto Serif TC"', "0123456789")])), new Promise(r => setTimeout(r, 5000))]); } catch (e) {}
  const [im, fr, seal] = await Promise.all([load(`img/${d.img}.webp`), load("ui/edict.webp"), load("ui/seal.webp")]);
  const x0 = 190, y0 = 170, w = 820, h = 766, s = Math.max(w / im.width, h / im.height) * (d.wide ? 1 : 1), dw = im.width * s, dh = im.height * s;
  c.save(); c.beginPath(); c.rect(x0, y0, w, h); c.clip(); c.drawImage(im, x0 + (w - dw) * (d.wide ? .54 : .5), y0 + (h - dh) * d.pos, dw, dh); c.restore(); c.drawImage(fr, 0, 0);
  const F = z => c.font = `900 ${z}px ${HF},"Noto Serif TC","Noto Serif CJK TC",serif`, K = z => c.font = `700 ${z * up}px ${TF},"Noto Serif TC","Noto Serif CJK TC",serif`;
  const gold = (y, z) => { const g = c.createLinearGradient(0, y, 0, y + z); g.addColorStop(0, "#c8922c"); g.addColorStop(.35, "#8a5312"); g.addColorStop(.55, "#e6b850"); g.addColorStop(1, "#7a4508"); return g; };
  // 花押：青金石底、金邊
  c.save(); c.translate(574, 1040); c.scale(.69, .69); const P = tughra(d.name).map(p => new Path2D(p));
  c.lineJoin = "round"; c.strokeStyle = gold(0, 380); c.lineWidth = 9; P.forEach(p => c.stroke(p)); c.fillStyle = "#1b2191"; P.forEach(p => c.fill(p)); c.restore();
  c.textBaseline = "alphabetic"; c.fillStyle = "#1a1c6e"; let z = 104; F(z); while (c.measureText(d.name).width > 330 && z > 38) F(z -= 4); c.fillText(d.name, 196, 1140);
  let tz = 36; K(tz); while (c.measureText(d.title).width > 380 && tz > 22) K(--tz); c.fillStyle = "#a3122c"; c.fillText(d.title, 200, 1196);
  K(38); c.fillStyle = "#3a1d12"; c.fillText(d.pre, 200, 1318); let x = 200 + c.measureText(d.pre).width + 16; c.font = `900 ${d.lang === "en" ? 108 : 124}px "Noto Serif TC","Noto Serif CJK TC",serif`; c.fillStyle = "#b0132f"; c.fillText(d.nights, x, 1334); x += c.measureText(d.nights).width + 14; K(38); c.fillStyle = "#3a1d12"; c.fillText(d.post, x, 1318);
  c.fillStyle = gold(1366, 5); c.fillRect(196, 1366, 808, 4); c.fillRect(196, 1373, 808, 1.5);
  K(33); const lx = Math.max(318, 218 + Math.max(...d.rows.map(r => c.measureText(r[0]).width)));
  d.rows.forEach(([k, v], i) => { K(33); c.fillStyle = "#a3122c"; c.fillText(k, 200, 1426 + i * 50); c.fillStyle = "#2b1710"; const room = 772 - lx, wide = s => c.measureText(s).width; let q = 34; K(q); while (wide(v) > room && q > 27) K(--q); if (wide(v) <= room) return c.fillText(v, lx, 1426 + i * 50);
    const p = v.split(d.sep), a = []; let n = p.length - 1; while (n > 1 && wide(p.slice(0, n).join(d.sep) + d.sep) > room) n--; a.push(p.slice(0, n).join(d.sep) + d.sep.trimEnd(), p.slice(n).join(d.sep)); while (a.some(s => wide(s) > room) && q > 18) K(--q); a.forEach((s, j) => c.fillText(s, lx, 1426 + i * 50 + (i < 2 ? -13 : -3) + j * 29)); });
  const mx = 906, my = 1460, mr = 62, pt = (i, r) => [mx + Math.cos(-Math.PI / 2 + i * Math.PI / 3) * r, my + Math.sin(-Math.PI / 2 + i * Math.PI / 3) * r], poly = f => { c.beginPath(); d.stats.forEach((q, i) => c.lineTo(...pt(i, f(q)))); c.closePath(); };
  c.strokeStyle = "#8a5312"; [2, 4, 6].forEach(v => { c.lineWidth = v === 6 ? 3 : 1.2; poly(() => mr * v / 6); c.stroke(); }); poly(q => mr * q[1] / 6); c.fillStyle = "#1b2191"; c.globalAlpha = .85; c.fill(); c.globalAlpha = 1;
  K(d.lang === "zh" ? 23 : 20); c.textAlign = "center"; c.fillStyle = "#3a1d12"; d.stats.forEach((q, i) => { const [a, b] = pt(i, mr + (i % 3 ? 38 : 20)); c.fillText(q[0] + (d.lang === "zh" || d.lang === "ja" ? "" : " ") + q[1], a, b + 8); }); c.textAlign = "left";
  c.fillStyle = "#1a1c6e"; const V = d.verdict.slice(0, 4); let vq = 32; K(vq); while (V.some(v => c.measureText(v).width > 640) && vq > 22) K(--vq); V.forEach((v, i) => { c.fillText(v, 200, 1602 + i * 45); });
  c.save(); c.translate(936, 1676); c.rotate(-.12); c.drawImage(seal, -106, -106, 212, 212); c.restore();
  return new Promise(r => cv.toBlob(r, "image/png"));
}
return { draw };
})();
