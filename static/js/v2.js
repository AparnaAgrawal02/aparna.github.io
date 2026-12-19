/* Homepage 2.0 interactions. Plain JS, no dependencies. */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- scroll = playhead, frame counter, timecode ---------- */
  var fill = document.getElementById('v2-fill');
  var head = document.getElementById('v2-playhead');
  var frame = document.getElementById('v2-frame');
  var tc = document.getElementById('v2-tc');
  var keys = Array.prototype.slice.call(document.querySelectorAll('.v2-key'));
  var takes = keys.map(function (k) { return document.querySelector(k.getAttribute('href')); });
  var TOTAL = 480;

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function onScroll() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    var f = Math.round(p * TOTAL);
    if (fill) fill.style.height = (p * 100) + '%';
    if (head) head.style.top = (p * 100) + '%';
    if (frame) frame.textContent = 'f.' + ('00' + f).slice(-3);
    if (tc) {
      var secs = Math.floor(f / 24), fr = f % 24;
      tc.textContent = 'TC 00:00:' + pad(secs) + ':' + pad(fr);
    }
    var active = 0;
    takes.forEach(function (t, i) { if (t && t.getBoundingClientRect().top < window.innerHeight * 0.45) active = i; });
    if (p > 0.985) active = takes.length - 1;
    keys.forEach(function (k, i) { k.classList.toggle('on', i === active); k.classList.toggle('past', i < active); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ---------- skeleton rig ---------- */
  var svg = document.getElementById('v2-skel');
  if (svg) {
    var NS = 'http://www.w3.org/2000/svg';
    var bonesG = svg.querySelector('.bones'), jointsG = svg.querySelector('.joints'), headC = document.getElementById('j-head');
    var J = {
      neck: [60, 52], sl: [44, 58], sr: [76, 58], pel: [60, 112], hl: [50, 114], hr: [70, 114],
      kl: [47, 150], kr: [73, 150], al: [45, 188], ar: [75, 188]
    };
    var B = [['neck','sl'],['neck','sr'],['neck','pel'],['pel','hl'],['pel','hr'],['hl','kl'],['kl','al'],['hr','kr'],['kr','ar'],
             ['sl','el'],['el','wl'],['sr','er'],['er','wr']];
    var lines = B.map(function () { var l = document.createElementNS(NS, 'line'); bonesG.appendChild(l); return l; });
    var dots = {};
    ['neck','sl','sr','el','wl','er','wr','pel','hl','hr','kl','kr','al','ar'].forEach(function (k) {
      var c = document.createElementNS(NS, 'circle'); c.setAttribute('r', k === 'pel' || k === 'neck' ? 3.2 : 2.6); jointsG.appendChild(c); dots[k] = c;
    });
    // hands: 5 fingers x 2 segments per hand, plus fingertip dots
    var fingerG = document.createElementNS(NS, 'g'); fingerG.setAttribute('class', 'fingers'); svg.insertBefore(fingerG, jointsG);
    function mkHand() {
      var h = { seg: [], tips: [] };
      for (var i = 0; i < 10; i++) { var l = document.createElementNS(NS, 'line'); fingerG.appendChild(l); h.seg.push(l); }
      for (var j = 0; j < 5; j++) { var c = document.createElementNS(NS, 'circle'); c.setAttribute("r", 1.5); fingerG.appendChild(c); h.tips.push(c); }
      return h;
    }
    var handL = mkHand(), handR = mkHand();
    function setLine(l, a, b) { l.setAttribute('x1', a[0]); l.setAttribute('y1', a[1]); l.setAttribute('x2', b[0]); l.setAttribute('y2', b[1]); }
    // dir: forearm angle; spread: how open; curl: bend of the 2nd segment; side: +1/-1 to put the thumb on the correct side
    function drawHand(h, wrist, dir, spread, curl, side) {
      var fans = [-1.1, -0.45, -0.15, 0.15, 0.42];   // thumb, index, middle, ring, pinky
      var lens = [[7.5, 6], [9.5, 7.5], [10.5, 8], [9.5, 7.5], [7.5, 6]];
      for (var k = 0; k < 5; k++) {
        var ang = dir + side * fans[k] * spread;
        var base = [wrist[0] + Math.cos(dir) * 3 + Math.cos(ang) * 1.5, wrist[1] + Math.sin(dir) * 3 + Math.sin(ang) * 1.5];
        var mid = [base[0] + Math.cos(ang) * lens[k][0], base[1] + Math.sin(ang) * lens[k][0]];
        var a2 = ang + side * curl * (k === 0 ? 0.4 : 1);
        var tip = [mid[0] + Math.cos(a2) * lens[k][1], mid[1] + Math.sin(a2) * lens[k][1]];
        setLine(h.seg[k * 2], base, mid);
        setLine(h.seg[k * 2 + 1], mid, tip);
        h.tips[k].setAttribute('cx', tip[0]); h.tips[k].setAttribute('cy', tip[1]);
      }
    }
    var look = 0, t0 = performance.now(), waving = 1;
    function arm(sh, a1, a2, len1, len2) {
      var e = [sh[0] + Math.cos(a1) * len1, sh[1] + Math.sin(a1) * len1];
      var w = [e[0] + Math.cos(a1 + a2) * len2, e[1] + Math.sin(a1 + a2) * len2];
      return [e, w];
    }
    function draw(now) {
      var t = (now - t0) / 1000;
      var breathe = reduce ? 0 : Math.sin(t * 2) * 0.8;
      var P = {}; for (var k in J) P[k] = [J[k][0], J[k][1]];
      P.neck[1] += breathe; P.sl[1] += breathe; P.sr[1] += breathe;
      // left arm relaxed
      var L = arm(P.sl, Math.PI * 0.62 + (reduce ? 0 : Math.sin(t * 1.3) * 0.04), -0.25, 26, 24);
      // right arm waves
      var wave = reduce ? 0 : Math.sin(t * 6) * 0.3 * waving;
      var R = arm(P.sr, -Math.PI * 0.30, -0.55 + wave, 24, 22);
      P.el = L[0]; P.wl = L[1]; P.er = R[0]; P.wr = R[1];
      B.forEach(function (b, i) {
        var a = P[b[0]], c = P[b[1]];
        lines[i].setAttribute('x1', a[0]); lines[i].setAttribute('y1', a[1]);
        lines[i].setAttribute('x2', c[0]); lines[i].setAttribute('y2', c[1]);
      });
      for (var d in dots) { dots[d].setAttribute('cx', P[d][0]); dots[d].setAttribute('cy', P[d][1]); }
      var dirL = Math.atan2(P.wl[1] - P.el[1], P.wl[0] - P.el[0]);
      var dirR = Math.atan2(P.wr[1] - P.er[1], P.wr[0] - P.er[0]);
      drawHand(handL, P.wl, dirL, 0.55, 0.7, -1);                                   // relaxed, curled
      drawHand(handR, P.wr, dirR, 1.0 + (reduce ? 0 : Math.sin(t * 6) * 0.08), 0.08, 1); // open, waving
      headC.setAttribute('cx', 60 + look * 4); headC.setAttribute('cy', 36 + breathe);
      if (!reduce) requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
    window.addEventListener('mousemove', function (e) {
      var r = svg.getBoundingClientRect();
      look = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / 400));
    }, { passive: true });
  }

  /* ---------- photo shuffle ---------- */
  var btn = document.getElementById('photo-shuffle'), img = document.getElementById('hero-img'), shot = document.getElementById('v2-shot');
  if (btn && img) {
    var list = btn.dataset.photos.split(','), cur = 0;
    list.slice(1).forEach(function (u) { var i = new Image(); i.src = u; });
    btn.addEventListener('click', function () {
      var next; do { next = Math.floor(Math.random() * list.length); } while (next === cur && list.length > 1);
      cur = next; img.classList.add('swap');
      setTimeout(function () { img.src = list[cur]; img.classList.remove('swap'); if (shot) shot.textContent = (cur + 1) + '/' + list.length; }, 180);
    });
  }

  /* ---------- hover-to-play clips ---------- */
  document.querySelectorAll('.v2-hover-play').forEach(function (v) {
    var box = v.closest('.v2-clip') || v;
    box.addEventListener('mouseenter', function () { v.play().catch(function () {}); });
    box.addEventListener('mouseleave', function () { v.pause(); });
    box.addEventListener('click', function () { v.paused ? v.play().catch(function () {}) : v.pause(); });
  });

  if (window.matchMedia && matchMedia('(hover: none)').matches) {
    document.querySelectorAll('.v2-clip span, .v2-clip figcaption, .v2-clip .lbl').forEach(function (el) {
      if (el.children.length === 0) el.textContent = el.textContent.replace(/\bhover\b/, 'tap');
    });
  }

  /* ---------- autoplay small loops when visible ---------- */
  var autos = document.querySelectorAll('.v2-auto-play');
  if (autos.length && 'IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) e.target.play().catch(function () {}); else e.target.pause(); });
    }, { threshold: 0.3 });
    autos.forEach(function (v) { io.observe(v); });
  }

  /* ---------- Gloss-SLQA pipeline demo ---------- */
  var run = document.getElementById('slqa-run'), demo = document.getElementById('slqa-demo');
  if (run && demo) {
    var steps = Array.prototype.slice.call(demo.querySelectorAll('.v2-step'));
    var timers = [];
    function clear() { timers.forEach(clearTimeout); timers = []; }
    function reset() {
      clear();
      steps.forEach(function (s) { s.classList.remove('show'); s.querySelectorAll('.glosses i').forEach(function (g) { g.classList.remove('in'); }); });
      demo.querySelectorAll('.typed').forEach(function (p) { p.textContent = ''; });
    }
    function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
    function type(p, done) {
      var s = p.dataset.text, i = 0;
      (function tick() { p.textContent = s.slice(0, ++i); if (i < s.length) later(tick, 22); else if (done) done(); })();
    }
    function chips(step, done) {
      var g = step.querySelectorAll('.glosses i'), i = 0;
      (function tick() { if (i < g.length) { g[i++].classList.add('in'); later(tick, 140); } else if (done) done(); })();
    }
    function show(i) {
      if (i >= steps.length) { run.textContent = '↺ replay'; run.disabled = false; return; }
      var s = steps[i]; s.classList.add('show');
      var p = s.querySelector('.typed');
      if (p) type(p, function () { later(function () { show(i + 1); }, 350); });
      else if (s.querySelector('.glosses')) chips(s, function () { later(function () { show(i + 1); }, 350); });
      else later(function () { show(i + 1); }, 400);
    }
    run.addEventListener('click', function () { reset(); run.disabled = true; run.textContent = '… running'; show(0); });
    if (reduce) { steps.forEach(function (s) { s.classList.add('show'); }); demo.querySelectorAll('.glosses i').forEach(function (g) { g.classList.add('in'); }); demo.querySelectorAll('.typed').forEach(function (p) { p.textContent = p.dataset.text; }); }
  }

  /* ---------- SignWeave toggle ---------- */
  var weave = document.getElementById('weave');
  if (weave) {
    var paths = { cut: document.getElementById('w-cut'), slerp: document.getElementById('w-slerp'), weave: document.getElementById('w-weave') };
    var cap = document.getElementById('w-cap');
    function setCap() { if (cap) cap.textContent = cap.dataset[mode]; }
    var dot = document.getElementById('w-dot'), mode = 'cut', start = performance.now();
    weave.querySelectorAll('.v2-toggle button').forEach(function (b) {
      b.addEventListener('click', function () {
        mode = b.dataset.mode;
        weave.querySelectorAll('.v2-toggle button').forEach(function (x) { x.classList.toggle('on', x === b); });
        weave.dataset.mode = mode; start = performance.now(); setCap();
      });
    });
    weave.dataset.mode = mode; setCap();
    function anim(now) {
      var path = paths[mode], len = path.getTotalLength();
      var u = ((now - start) / 2200) % 1;
      // hard cut: sit at the end of sign A, then teleport to the start of sign B
      if (mode === 'cut') u = u < 0.5 ? 0 : 1;
      else if (mode === 'slerp') u = Math.min(1, u * 1.25);                 // constant speed, straight path
      else u = 0.5 - 0.5 * Math.cos(Math.min(1, u * 1.25) * Math.PI); // ease in-out, short hold at B
      var pt = path.getPointAtLength(len * u);
      dot.setAttribute('cx', pt.x); dot.setAttribute('cy', pt.y);
      requestAnimationFrame(anim);
    }
    if (!reduce) requestAnimationFrame(anim);
  }
})();
