/* eslint-disable */
// @ts-nocheck
// Canvas + scroll engine, ported 1:1 from the original HTML export (imperative DOM/canvas code).
import { SPRITES as SPR, SH, CH, BND, SIDE } from './data';

export function startJourney(root: HTMLElement, isDark: () => boolean): () => void {
  const cleanups: Array<() => void> = [];
  const on = (el, ev, fn, o?) => { el.addEventListener(ev, fn, o); cleanups.push(() => el.removeEventListener(ev, fn, o)); };
  const self = {};
var fsec = root.querySelector('#flow'); if (fsec) { if (typeof IntersectionObserver === 'undefined') fsec.classList.add('in'); else { var fio = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { fsec.classList.add('in'); fio.disconnect(); } }, { threshold: 0.15 }); fio.observe(fsec); } }

    var N = 340;
    var cv = root.querySelector('.cv'), ctx = cv.getContext('2d');
    var ovs = root.querySelectorAll('.ov'), secs = root.querySelectorAll('.sp'), rails = root.querySelectorAll('.rl');
    var words = [].map.call(ovs, function (o) { return o.querySelectorAll('.w'); });
    var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    var W = 0, H = 0, M = false, dpr = 1;
    var rnd = function (i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
    // sprites pre-rasterised
    var TINT = { d: [null, '#FFC2CA'], l: [null, '#F6C9CF'] };
    function duo(im, col) {
      var c = document.createElement('canvas'); c.width = c.height = 96; var x = c.getContext('2d');
      x.save(); x.beginPath(); x.arc(48, 48, 46, 0, Math.PI * 2); x.clip(); x.drawImage(im, 0, 0, 96, 96); x.restore();
      if (col) { x.globalCompositeOperation = 'multiply'; x.fillStyle = col; x.fillRect(0, 0, 96, 96); }
      x.globalCompositeOperation = 'destination-in'; x.beginPath(); x.arc(48, 48, 46, 0, Math.PI * 2); x.fill();
      x.globalCompositeOperation = 'source-over'; x.strokeStyle = 'rgba(255,255,255,.85)'; x.lineWidth = 2.5; x.beginPath(); x.arc(48, 48, 46, 0, Math.PI * 2); x.stroke();
      return c;
    }
    var imgs = SPR.map(function (src) { var im = new Image(); var o = { ok: false }; im.onload = function () { o.d = [duo(im, TINT.d[0]), duo(im, TINT.d[1])]; o.l = [duo(im, TINT.l[0]), duo(im, TINT.l[1])]; o.ok = true; }; im.src = src; return o; });
    // bubbles
    var B = [];
    for (var i = 0; i < N; i++) B.push({ x: 0, y: 0, s: 0, a: 0, acc: rnd(i + 97) < 0.1 ? 1 : 0, img: Math.floor(rnd(i + 3) * SPR.length), d: rnd(i + 11), fall: 60 + rnd(i + 19) * 160, z: rnd(i + 29) });
    var BG = [['#02573F', '#012A1F'], ['#C21A31', '#760A1A']], BGL = [['#FBF8F1', '#EFE9DC'], ['#FCEDEE', '#F4D5D8'], ['#02573F', '#012A1F']]; BG.push(['#02573F', '#012A1F']); BG.push(['#ECEBE6', '#D8D7D0']); BGL.push(['#ECEBE6', '#D8D7D0']);
    var HERO = [];
    function bub() { var f = frameOf(); return M ? Math.max(10, 21 * f.sc) : 21.5 * f.sc; }
    function size() {
      W = window.innerWidth; H = window.innerHeight; M = (W <= 900 || (H > W && W <= 1100)); dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var cy = M ? H * 0.36 : H * 0.44;
      var ovl = root.querySelector('.ovs'); ovl.style.setProperty('--cy', cy + 'px');
      ovl.style.setProperty('--ty', (M ? H * 0.6 : H * 0.7) + 'px'); ovl.style.setProperty('--sc', frameOf().sc);
      var d0 = bub() * 1.6, cells = [], cxh = W / 2, cyh = H / 2 + 10;
      var rx0 = M ? W * 0.6 : W * 0.37, ry0 = M ? H * 0.28 : H * 0.41, maxR = Math.hypot(W, H) * 0.62, ring = 0, sc0 = 1.06;
      while (cells.length < N + 600 && sc0 * Math.min(rx0, ry0) < maxR) {
        var mul = Math.min(1.55, 0.62 + ring * 0.17), dd = d0 * mul, rx = rx0 * sc0, ry = ry0 * sc0;
        var per = Math.PI * (3 * (rx + ry) - Math.sqrt((3 * rx + ry) * (rx + 3 * ry))), cnt = Math.max(8, Math.floor(per / (dd * 1.32)));
        var off = rnd(ring + 900) * Math.PI * 2;
        for (var q = 0; q < cnt && cells.length < N + 600; q++) { var aq = off + q / cnt * Math.PI * 2, px = cxh + Math.cos(aq) * rx, py = cyh + Math.sin(aq) * ry; if (M && (px < -10 || px > W + 10 || py > H + 10 || py < 70)) continue; cells.push([cxh, cyh, mul, ring, aq, rx, ry]); }
        sc0 += (dd * 1.25) / Math.min(rx0, ry0); ring++;
      }
      HERO = cells;
    }
    size(); on(window, 'resize', size);
    function frameOf(ci) {
      var sd = (ci === undefined) ? 0 : (SIDE[ci] || 0), b = (ci !== undefined && BND[CH[ci].shape]) || null, base = Math.min(W / 1440, H / 900);
      if (M) {
        var shp = b ? CH[ci].shape : '', hk = shp === 'minar' ? 0.26 : shp === 'flag' ? 0.3 : 0.42, cyk = shp === 'minar' ? 0.44 : shp === 'flag' ? 0.31 : 0.33;
        var scm = b ? Math.min(W * 0.88 / b[0], H * hk / b[1]) : Math.min(W / 760, H * 0.5 / 620);
        return { cx: W / 2 - (b ? b[2] * scm : 0), cy: H * cyk - (b ? b[3] * scm : 0), sc: scm };
      }
      if (!sd || !b) return { cx: W / 2, cy: H * 0.44, sc: base * 0.88 };
      if (sd === 2) { var s2 = Math.min(W * 0.46 / b[0], H * 0.42 / b[1]); return { cx: W / 2 - b[2] * s2, cy: H * 0.4 - b[3] * s2, sc: s2 }; }
      var shn = CH[ci].shape, s1 = Math.min(W * (shn === 'july' ? 0.52 : shn === 'soudho' ? 0.56 : shn === 'sangsad' ? 0.5 : 0.44) / b[0], H * (shn === 'soudho' ? 0.8 : 0.7) / b[1], base * (shn === 'soudho' || shn === 'sangsad' ? 1.6 : 1.3)), mn = shn === 'minar';
         if (mn) s1 *= 0.99;
      return { cx: (sd < 0 ? W * 0.68 : W * 0.32) - b[2] * s1, cy: H * (mn ? 0.63 : 0.53) - b[3] * s1, sc: s1 }; }
    function scatterPos(i) {
      var c = HERO[i];
      if (!c) return [W / 2, H + 80, 0, 0];
      var sp = M ? 0 : (c[3] % 2 ? -1 : 1) * 0.018 / (1 + c[3] * 0.35), an = c[4] + (reduce ? 0 : performance.now() / 1000 * sp);
      var x = c[0] + Math.cos(an) * c[5], y = c[1] + Math.sin(an) * c[6];
      var vis = (x > -40 && x < W + 40 && y > 70 && y < H + 40) ? Math.min(1, 0.55 + c[3] * 0.12) : 0;
      return [x, y, bub() * 1.6 * c[2], vis];
    }
    function shapePos(name, i, ci) {
      if (name === 'scatter') return scatterPos(i);
      if (name === 'side') { var f0 = frameOf(), d0 = bub(); return sideP(i, d0); }
      var f = frameOf(ci), p = SH[name][i];
      var d = Math.max(M ? 9 : 12, 21.5 * f.sc);
      if (!p) return sideP(i, d);
      return [f.cx + p[0] * f.sc, f.cy + p[1] * f.sc, d, 1, p[2] || 0];
    }
    function sideP(i, d) {
      { var g2 = d * 2.6, j = Math.floor(i / 3), col = j % 2, left = Math.floor(j / 2) % 2 === 0, row = Math.floor(j / 4) % 12; var sx = left ? 40 + col * g2 : W - 40 - col * g2, sy = 120 + row * g2;
        if (M) { sx = rnd(i + 71) * W; sy = rnd(i + 79) < 0.5 ? H * (0.1 + rnd(i + 83) * 0.08) : H * (0.9 + rnd(i + 83) * 0.08); }
        return [W / 2 + (rnd(i + 91) - 0.5) * W, H + 60, d, 0, 0, 1]; }
    }
    function mix(a, b, t) { return a + (b - a) * t; }
    function hex(c) { return [parseInt(c.substr(1, 2), 16), parseInt(c.substr(3, 2), 16), parseInt(c.substr(5, 2), 16)]; }
    function mixc(a, b, t) { var x = hex(a), y = hex(b); return 'rgb(' + Math.round(mix(x[0], y[0], t)) + ',' + Math.round(mix(x[1], y[1], t)) + ',' + Math.round(mix(x[2], y[2], t)) + ')'; }
    var cur = -1, raf = 0, t0 = performance.now(), lastAct = performance.now();
    on(window, 'scroll', function () { lastAct = performance.now(); }, { passive: true });
    on(window, 'resize', function () { lastAct = performance.now(); });
    function state() {
      var idx = 0, p = 0;
      for (var j = 0; j < secs.length; j++) { var r = secs[j].getBoundingClientRect(); if (r.top <= H * 0.001 + 1) { idx = j; p = Math.min(1, -r.top / Math.max(1, r.height - H * 0.0)); } }
      var flow = root.querySelector('.guide').getBoundingClientRect().top;
      return { i: idx, p: Math.max(0, Math.min(1, p)), flowTop: flow };
    }
    function smooth(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
    function frame(now) {
      if (now - lastAct > 4000 && root.dataset.idle === '1') { raf = requestAnimationFrame(frame); return; }
      root.dataset.idle = (now - lastAct > 4000) ? '1' : '0';
      var st = state(), i = st.i, p = st.p, last = CH.length - 1;
      var hold = i === 0 ? 0.2 : 0.62, T = i < last ? Math.max(0, (p - hold) / (1 - hold)) : 0;
      var dtS = Math.min(0.05, (now - (frame.lt || now)) / 1000); frame.lt = now;
      var Tt = (now - lastAct > 220) ? (T > 0.5 ? 1 : 0) : T;
      if (frame.Ts === undefined || Math.abs(T - frame.Ts) > 0.6) frame.Ts = T; frame.Ts += (Tt - frame.Ts) * Math.min(1, dtS * 5); T = frame.Ts;
      var A = CH[i].shape, Bn = CH[Math.min(last, i + 1)].shape;
      var dk = isDark(), pal = dk ? BG : BGL;
      var c0 = pal[CH[i].bg], c1 = pal[CH[Math.min(last, i + 1)].bg], tb = smooth(T);
      var g = ctx.createRadialGradient(W / 2, H * 0.38, 0, W / 2, H * 0.38, Math.max(W, H) * 0.8);
      g.addColorStop(0, mixc(c0[0], c1[0], tb)); g.addColorStop(1, mixc(c0[1], c1[1], tb));
      ctx.globalAlpha = 1; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      var tt = (now - t0) / 1000;
      // 1952 red sun
      var sunA = (A === 'minar' ? 1 - tb : 0) + (Bn === 'minar' ? tb : 0);
      var flA = (A === 'flag' ? 1 - tb : 0) + (Bn === 'flag' ? tb : 0);
      if (flA > 0.01) { var ff = frameOf(CH.findIndex(function (c) { return c.shape === 'flag'; })), fb = BND.flag; ctx.globalAlpha = flA; ctx.fillStyle = '#F42A41'; ctx.beginPath(); ctx.arc(ff.cx + fb[2] * ff.sc, ff.cy + fb[3] * ff.sc, (fb[0] / 2 - 4) * ff.sc, 0, Math.PI * 2); ctx.fill(); }
      if (sunA > 0.01) { var f = frameOf(CH.findIndex(function (c) { return c.shape === 'minar'; })); ctx.globalAlpha = sunA; ctx.fillStyle = '#F42A41'; ctx.beginPath(); ctx.arc(f.cx + 14 * f.sc, f.cy - 255 * f.sc, 150 * f.sc, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = sunA * 0.12; ctx.beginPath(); ctx.arc(f.cx + 14 * f.sc, f.cy - 255 * f.sc, 215 * f.sc, 0, Math.PI * 2); ctx.fill(); }
      for (var k = 0; k < N; k++) {
        var b = B[k], pa = shapePos(A, k, i), pb = shapePos(Bn, k, Math.min(last, i + 1));
        var tk = reduce ? (T > 0.5 ? 1 : 0) : smooth((T - b.d * 0.45) / 0.55);
        var x = mix(pa[0], pb[0], tk), y = mix(pa[1], pb[1], tk) + (reduce ? 0 : Math.sin(tk * Math.PI) * b.fall);
        var s = mix(pa[2], pb[2], tk), al = mix(pa[3], pb[3], tk), tint = tk < 0.5 ? (pa[4] || 0) : (pb[4] || 0);
        if (!reduce && ((A === 'scatter' && tk < 0.02) || (pa[5] && tk < 0.02) || (pb[5] && tk > 0.98))) { x += Math.sin(tt * 0.5 + k) * 7; y += Math.cos(tt * 0.4 + k * 1.3) * 9; }
        if (reduce) { b.x = x; b.y = y; b.s = s; b.a = al; }
        else { b.x += (x - b.x) * 0.18; b.y += (y - b.y) * 0.18; b.s += (s - b.s) * 0.18; b.a += (al - b.a) * 0.18; }
        if (b.s < 2 || b.a < 0.02) continue;
        var vy = y - b.y;
        if (!reduce && Math.abs(vy) > 3) { ctx.globalAlpha = Math.min(0.25, Math.abs(vy) / 60) * b.a; ctx.strokeStyle = dk ? '#FFFFFF' : '#0A2A20'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(b.x, b.y - b.s * 0.6); ctx.lineTo(b.x, b.y - b.s * 0.6 - Math.min(60, Math.abs(vy) * 3)); ctx.stroke(); }
        ctx.globalAlpha = b.a;
        var im = imgs[b.img];
        if (im.ok) ctx.drawImage((dk ? im.d : im.l)[b.acc], b.x - b.s / 2, b.y - b.s / 2, b.s, b.s);
        if (tint) { ctx.globalAlpha = b.a * (tint === 2 ? 0.62 : 0.6); ctx.fillStyle = tint === 2 ? '#006A4E' : '#F42A41'; ctx.beginPath(); ctx.arc(b.x, b.y, b.s / 2 - 1, 0, Math.PI * 2); ctx.fill(); }
      }
      var heroA = (A === 'scatter' ? 1 - tb : 0);
      if (heroA > 0.01 && !M) {
        var NX = Math.min(HERO.length, N + 600);
        for (var q = N; q < NX; q++) {
          var hp = scatterPos(q); if (!hp[3]) continue;
          var hi = imgs[Math.floor(rnd(q + 3) * SPR.length)];
          if (!hi.ok) continue;
          ctx.globalAlpha = hp[3] * heroA; ctx.drawImage((dk ? hi.d : hi.l)[rnd(q + 97) < 0.1 ? 1 : 0], hp[0] - hp[2] / 2, hp[1] - hp[2] / 2 - tb * 160, hp[2], hp[2]);
        }
      }
      ctx.globalAlpha = 1;
      // overlays and word reveal
      var showI = (i < last && T > 0.5) ? i + 1 : i;
      if (st.flowTop < H * 0.6) showI = -2;
      for (var o = 0; o < ovs.length; o++) {
        var on = o === showI; if (on !== ovs[o].classList.contains('on')) ovs[o].classList.toggle('on', on);
        if (on && words[o].length) { var lit = o !== i ? words[o].length : Math.round(Math.min(1, 0.25 + p / 0.2) * words[o].length); for (var w = 0; w < words[o].length; w++) { var L = w < lit; if (L !== words[o][w].classList.contains('lit')) words[o][w].classList.toggle('lit', L); } }
      }
      var ri = showI < 0 ? i : showI; var pg = root.querySelector('.prog i'); if (pg) { var dh = document.documentElement.scrollHeight - innerHeight; pg.style.transform = 'scaleX(' + (dh > 0 ? Math.min(1, scrollY / dh) : 0) + ')'; }
      var nu = (showI >= 0 && CH[showI] && CH[showI].bg === 3) ? '1' : '0'; if (root.dataset.neu !== nu) root.dataset.neu = nu; var ed = (showI === CH.length - 1) ? '1' : '0'; if (root.dataset.end !== ed) root.dataset.end = ed; if (ri !== cur) { cur = ri; for (var r = 0; r < rails.length; r++) rails[r].classList.toggle('on', r === ri); }
      cv.style.opacity = st.flowTop < H ? Math.max(0, st.flowTop / H) : 1;
      var inf = st.flowTop < H * 0.7; if (inf !== root.classList.contains('inflow')) root.classList.toggle('inflow', inf);
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    cleanups.push(function () { cancelAnimationFrame(raf); });
    [].forEach.call(root.querySelectorAll('[data-go]'), function (btn) { on(btn, 'click', function () { var s = secs[+btn.getAttribute('data-go')]; if (s) window.scrollTo({ top: window.scrollY + s.getBoundingClientRect().top + 2, behavior: reduce ? 'auto' : 'smooth' }); }); });
    var pmb = root.querySelector('[data-pm]');
    var pmModal = root.querySelector('[data-pmmodal]');
    var pmv = root.querySelector('[data-pmvideo]');
    function openPmModal() {
      if (!pmModal || !pmv) return;
      pmModal.hidden = false;
      document.documentElement.style.overflow = 'hidden';
      try { pmv.currentTime = 0; } catch (e) {}
      pmv.play().catch(function () {});
    }
    function closePmModal() {
      if (!pmModal || !pmv) return;
      pmModal.hidden = true;
      document.documentElement.style.overflow = '';
      try { pmv.pause(); } catch (e) {}
    }
    if (pmb) on(pmb, 'click', openPmModal);
    [].forEach.call(root.querySelectorAll('[data-pmclose]'), function (el) { on(el, 'click', closePmModal); });
    on(document, 'keydown', function (e) { if (e.key === 'Escape' && pmModal && !pmModal.hidden) closePmModal(); });
    cleanups.push(function () { document.documentElement.style.overflow = ''; try { if (pmv) pmv.pause(); } catch (e) {} });

  return () => cleanups.forEach((f) => { try { f(); } catch (e) {} });
}
