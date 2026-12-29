// 音效全部即時合成，不需要音檔。
window.Snd = (() => {
  let ac, out, on = true;
  const boot = () => { if (ac) return ac.state === "suspended" && ac.resume(); const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ac = new A(); out = ac.createDynamicsCompressor(); const g = ac.createGain(); g.gain.value = .6; out.connect(g).connect(ac.destination); };
  const noise = d => { const b = ac.createBuffer(1, ac.sampleRate * d, ac.sampleRate), x = b.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; const s = ac.createBufferSource(); s.buffer = b; return s; };
  const env = (t, v, d) => { const g = ac.createGain(); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0008, t + d); g.connect(out); return g; };
  const tap = (t, v, f = 2600) => { // 骰子敲在木盤上
    const n = noise(.05), b = ac.createBiquadFilter(); b.type = "bandpass"; b.frequency.value = f * (.85 + Math.random() * .3); b.Q.value = 3; n.connect(b).connect(env(t, v * 1.5, .045)); n.start(t);
    const o = ac.createOscillator(); o.type = "triangle"; o.frequency.setValueAtTime(f / 6, t); o.frequency.exponentialRampToValueAtTime(f / 14, t + .06); o.connect(env(t, v * .7, .08)); o.start(t); o.stop(t + .1);
  };
  const oud = (t, f, v = .5, d = 1.3) => { // 撥弦
    const sr = ac.sampleRate, N = Math.round(sr / f), L = Math.round(sr * d), b = ac.createBuffer(1, L, sr), x = b.getChannelData(0), r = new Float32Array(N); let p = 0;
    for (let i = 0; i < N; i++) { p = .5 * p + .5 * (Math.random() * 2 - 1); r[i] = p; }
    for (let i = 0; i < L; i++) { const k = i % N; x[i] = r[k]; r[k] = .4982 * (r[k] + r[(k + 1) % N]); }
    const s = ac.createBufferSource(); s.buffer = b; s.connect(env(t, v * 1.6, d)); s.start(t);
  };
  const drum = (t, v = .8, f = 120) => { const o = ac.createOscillator(); o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * .42, t + .25); o.connect(env(t, v, .5)); o.start(t); o.stop(t + .6); };
  const air = (t, a, z, v, d) => { const n = noise(d), b = ac.createBiquadFilter(); b.type = "bandpass"; b.Q.value = .8; b.frequency.setValueAtTime(a, t); b.frequency.exponentialRampToValueAtTime(z, t + d); const g = ac.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + d * .35); g.gain.linearRampToValueAtTime(.0001, t + d); n.connect(b).connect(g).connect(out); n.start(t); };
  const S = {
    tick: t => tap(t, .16, 3400), gem: t => { oud(t, 880, .16, .5); }, page: t => { air(t, 700, 3600, .22, .34); air(t + .2, 2400, 900, .13, .25); },
    veil: t => air(t, 300, 1500, .16, 1.1), ring: t => { tap(t, .25, 1500); oud(t, 294, .14, .6); }, item: t => { [587, 740, 880].forEach((f, i) => oud(t + i * .07, f, .24, .9)); },
    win: t => [294, 370, 440, 587].forEach((f, i) => oud(t + i * .11, f, .42, 1.6)), crit: t => [294, 370, 392, 440, 587, 740, 880].forEach((f, i) => oud(t + i * .085, f, .42, 1.8)),
    lose: t => { drum(t, .8, 105); drum(t + .24, .5, 82); oud(t + .06, 147, .32, 1.4); oud(t + .3, 139, .3, 1.6); }, seal: t => { drum(t, 1, 150); tap(t, .5, 900); air(t + .05, 500, 160, .25, .3); oud(t + .3, 147, .4, 2); oud(t + .3, 220, .3, 2); }
  };
  return { boot, get on() { return on; }, set on(v) { on = v; }, play(k) { if (!on) return; try { boot(); ac && S[k](ac.currentTime + .01); } catch (e) {} },
    hits(list) { if (!on) return; try { boot(); if (ac) list.forEach(([s, v]) => tap(ac.currentTime + s, v, 1900 + Math.random() * 1200)); } catch (e) {} } };
})();
