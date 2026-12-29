// 兩顆十面骰：紅寶石是十位數，青金石是個位數。
window.Dice = (() => {
  let R, scene, cam, dice = [], ok = false, raf = 0, far = 7;
  const T3 = window.THREE;
  function geo() {
    const h = .105, V = []; for (let i = 0; i < 10; i++) { const b = i * Math.PI / 5; V.push([Math.cos(b), Math.sin(b), h * (i % 2 ? 1 : -1)]); } V.push([0, 0, -1], [0, 0, 1]);
    const F = [[5, 7, 11], [4, 2, 10], [1, 3, 11], [0, 8, 10], [7, 9, 11], [8, 6, 10], [9, 1, 11], [2, 0, 10], [3, 5, 11], [6, 4, 10]];
    const pos = [], uv = [], faces = [], v3 = i => new T3.Vector3(...V[i]);
    F.forEach(([a, b, ap], k) => {
      const m = [...Array(10).keys()].find(i => i % 2 !== a % 2 && [1, 9].includes((i - a + 10) % 10) && [1, 9].includes((i - b + 10) % 10));
      const A = v3(a), B = v3(b), P = v3(ap), M = v3(m), n = B.clone().sub(P).cross(A.clone().sub(P)).normalize(); let l = A, r = B; if (n.dot(P) < 0) { n.negate(); l = B; r = A; }
      const up = P.clone().sub(M).normalize(), rt = up.clone().cross(n).normalize(), c = P.clone().multiplyScalar(.34).add(A.clone().multiplyScalar(.2)).add(B.clone().multiplyScalar(.2)).add(M.clone().multiplyScalar(.26));
      const q = p => { const d = p.clone().sub(c); return [d.dot(rt) / 2.1 + .5, d.dot(up) / 2.1 + .5]; }, cell = u => [(k % 4 + u[0]) / 4, 1 - (Math.floor(k / 4) + 1 - u[1]) / 3];
      const quad = [P, r, M, l]; const tri = (x, y, z) => { const nn = y.clone().sub(x).cross(z.clone().sub(x)); const o = nn.dot(n) > 0 ? [x, y, z] : [x, z, y]; o.forEach(p => { pos.push(p.x, p.y, p.z); uv.push(...cell(q(p))); }); };
      tri(P, l, M); tri(P, M, r); faces.push({ n, up, poly: quad.map(q) });
    });
    const g = new T3.BufferGeometry(); g.setAttribute("position", new T3.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new T3.Float32BufferAttribute(uv, 2)); g.computeVertexNormals(); return { g, faces };
  }
  function skin(faces, tens, c1, c2) {
    const S = 256, mk = () => { const c = document.createElement("canvas"); c.width = S * 4; c.height = S * 3; return c; }, A = mk(), M = mk(), a = A.getContext("2d"), m = M.getContext("2d");
    a.fillStyle = c1; a.fillRect(0, 0, S * 4, S * 3); m.fillStyle = "rgb(0,55,0)"; m.fillRect(0, 0, S * 4, S * 3);
    for (let i = 0; i < 260; i++) { a.strokeStyle = c2; a.globalAlpha = .10 + Math.random() * .2; a.lineWidth = 1 + Math.random() * 7; a.beginPath(); let x = Math.random() * S * 4, y = Math.random() * S * 3; a.moveTo(x, y); a.bezierCurveTo(x + 60 * (Math.random() - .5), y + 60, x + 120 * (Math.random() - .5), y + 40, x + 150 * (Math.random() - .5), y + 110); a.stroke(); } a.globalAlpha = 1;
    faces.forEach((f, k) => { const ox = k % 4 * S, oy = Math.floor(k / 4) * S, P = f.poly.map(p => [ox + p[0] * S, oy + (1 - p[1]) * S]);
      const line = (c, col, w, s) => { const cx = P.reduce((q, p) => q + p[0], 0) / 4, cy = P.reduce((q, p) => q + p[1], 0) / 4; c.strokeStyle = col; c.lineWidth = w; c.lineJoin = "round"; c.beginPath(); P.forEach(p => c.lineTo(cx + (p[0] - cx) * s, cy + (p[1] - cy) * s)); c.closePath(); c.stroke(); };
      line(a, "#f3c765", 11, 1); line(m, "rgb(0,60,255)", 11, 1); line(a, "#f3c765", 2.5, .84); line(m, "rgb(0,60,255)", 2.5, .84);
      const t = tens ? k + "0" : "" + k, dot = !tens && (k === 6 || k === 9);
      [[a, "#ffe29a"], [m, "rgb(0,50,255)"]].forEach(([c, col]) => { c.fillStyle = col; c.font = `900 ${tens ? 74 : 92}px "Noto Serif TC","Times New Roman",serif`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(t, ox + S / 2, oy + S * .52); if (dot) c.fillRect(ox + S / 2 - 20, oy + S * .70, 40, 5); }); });
    const tx = c => { const t = new T3.CanvasTexture(c); t.anisotropy = 4; return t; }, map = tx(A); map.encoding = T3.sRGBEncoding; const mr = tx(M);
    return new T3.MeshPhysicalMaterial({ map, metalnessMap: mr, roughnessMap: mr, metalness: 1, roughness: 1, clearcoat: .6, clearcoatRoughness: .42, envMapIntensity: 1.05, flatShading: true });
  }
  function init() {
    if (ok || !T3) return ok;
    try {
      const cv = document.getElementById("dice"); R = new T3.WebGLRenderer({ canvas: cv, alpha: true, antialias: true }); R.outputEncoding = T3.sRGBEncoding; R.setPixelRatio(Math.min(2, devicePixelRatio));
      scene = new T3.Scene(); cam = new T3.PerspectiveCamera(30, 1, .1, 60); cam.position.set(0, 11.6, 3.6); cam.lookAt(0, 0, 0);
      const e = document.createElement("canvas"); e.width = 512; e.height = 256; const c = e.getContext("2d"), g = c.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, "#fff0cf"); g.addColorStop(.35, "#b8752a"); g.addColorStop(.55, "#2a1250"); g.addColorStop(1, "#080718"); c.fillStyle = g; c.fillRect(0, 0, 512, 256);
      [[60, 30, 90, 40, "#fff"], [250, 50, 40, 70, "#ffd9a0"], [400, 24, 70, 36, "#cfe0ff"], [330, 120, 26, 40, "#ff9e60"]].forEach(([x, y, w, h, f]) => { c.fillStyle = f; c.fillRect(x, y, w, h); });
      const et = new T3.CanvasTexture(e); et.mapping = T3.EquirectangularReflectionMapping; et.encoding = T3.sRGBEncoding; scene.environment = new T3.PMREMGenerator(R).fromEquirectangular(et).texture;
      const k = new T3.DirectionalLight(0xffe2b0, .8); k.position.set(-4, 8, 3); scene.add(k, new T3.AmbientLight(0x8890ff, .25));
      const { g: G, faces } = geo(), sc = document.createElement("canvas"); sc.width = sc.height = 128; const s = sc.getContext("2d"), rg = s.createRadialGradient(64, 64, 4, 64, 64, 62); rg.addColorStop(0, "rgba(0,0,0,.75)"); rg.addColorStop(1, "rgba(0,0,0,0)"); s.fillStyle = rg; s.fillRect(0, 0, 128, 128); const st = new T3.CanvasTexture(sc);
      [[true, "#6d0016", "#d81f3d"], [false, "#0f1a86", "#3f7ce8"]].forEach(a => { const mesh = new T3.Mesh(G, skin(faces, ...a)); mesh.scale.setScalar(1.12); const sh = new T3.Mesh(new T3.PlaneGeometry(3.6, 3.6), new T3.MeshBasicMaterial({ map: st, transparent: true, depthWrite: false })); sh.rotation.x = -Math.PI / 2; sh.position.y = -1.0; scene.add(sh, mesh); dice.push({ mesh, sh, faces }); });
      ok = true;
    } catch (e) { console.warn(e); } return ok;
  }
  function size() { const c = R.domElement, w = c.clientWidth, h = c.clientHeight; R.setSize(w, h, false); 
    // 畫布鋪滿螢幕，鏡頭對準圓盤中心，骰子滾到哪裡都不會被切掉
    const p = document.querySelector("#tray .plate"), s = p.offsetWidth || Math.min(w, h), cy = p.offsetTop + p.offsetHeight / 2, cx = p.offsetLeft + p.offsetWidth / 2;
    cam.fov = 2 * Math.atan(Math.tan(Math.PI / 12) * h / s) * 180 / Math.PI; cam.aspect = w / h; cam.setViewOffset(w, h, w / 2 - cx, h / 2 - cy, w, h); cam.updateProjectionMatrix(); far = 3.2 * w / s + 2.4; }
  function qFor(f, tilt) { // 骰面朝上、數字朝向玩家
    const z = new T3.Vector3(0, 1, .22).normalize(), x0 = new T3.Vector3(Math.cos(tilt), 0, Math.sin(tilt)), y = z.clone().cross(x0).normalize(), x = y.clone().cross(z).normalize();
    const from = new T3.Matrix4().makeBasis(f.up.clone().cross(f.n).normalize(), f.up, f.n), to = new T3.Matrix4().makeBasis(x, y, z); return new T3.Quaternion().setFromRotationMatrix(to.multiply(from.transpose()));
  }
  const B = [[0, .42, 3.4], [.42, .72, 1.5], [.72, .92, .6], [.92, 1.04, .18]]; // 彈跳：起、落、高度
  function roll(v, fast) {
    if (!init()) return Promise.resolve(false); size(); cancelAnimationFrame(raf); const n = v % 100, D = 1.75;
    const plan = [Math.floor(n / 10), n % 10].map((d, i) => ({ q: qFor(dice[i].faces[d], (Math.random() - .5) * .35), ax: new T3.Vector3(Math.random() - .5, Math.random() - .5, i ? 1 : -1).normalize(), turn: 13 + Math.random() * 5, x: i ? 1.3 : -1.3, z: (Math.random() - .5) * .5, sx: i ? far : -far, sz: 4 - i * 6, lag: i * .11 }));
    if (!fast) Snd.hits([.12, .19, .25].map(t => [t, .12]).concat(plan.flatMap(p => B.map((b, k) => [p.lag + b[1] * D * .92, [.75, .5, .3, .14][k]])), [[1.02, .35]]));
    return new Promise(done => { const t0 = performance.now(); const step = () => { const el = fast ? 9 : (performance.now() - t0) / 1000; let live = false;
      plan.forEach((p, i) => { const u = Math.min(1.04, Math.max(0, (el - p.lag) / (D * .92))), e = 1 - Math.pow(1 - Math.min(1, u / 1.04), 2.6); if (u < 1.04) live = true; const b = B.find(q => u < q[1]) || B[3], w = Math.min(1, (u - b[0]) / (b[1] - b[0])), y = u >= 1.04 ? 0 : b === B[0] ? b[2] * (1 - w * w) : b[2] * 4 * w * (1 - w), m = dice[i];
        m.mesh.position.set(p.sx + (p.x - p.sx) * e, y - .1, p.sz + (p.z - p.sz) * e); m.mesh.quaternion.copy(p.q).premultiply(new T3.Quaternion().setFromAxisAngle(p.ax, (1 - e) * p.turn)); m.sh.position.x = m.mesh.position.x + .25 + y * .3; m.sh.position.z = m.mesh.position.z + .2; m.sh.material.opacity = 1 / (1 + y * .8); m.sh.scale.setScalar(1 + y * .16); });
      R.render(scene, cam); if (live) raf = requestAnimationFrame(step); else done(true); }; step(); });
  }
  return { init, roll };
})();
