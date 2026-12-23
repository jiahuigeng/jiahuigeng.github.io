(function () {
  var root = document.documentElement;
  var btn = document.getElementById("theme");
  btn.addEventListener("click", function () {
    var dark = root.dataset.theme
      ? root.dataset.theme === "dark"
      : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
  });

  var still = matchMedia("(prefers-reduced-motion: reduce)");

  // Sections below the fold rise into place the first time they are reached.
  if ("IntersectionObserver" in window && !still.matches) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.remove("wait");
        io.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".sec").forEach(function (s) {
      if (s.getBoundingClientRect().top > innerHeight) { s.classList.add("wait"); io.observe(s); }
    });
  }

  // Homepage backdrop: a field of units that activate near the pointer and
  // then slowly forget. Drawing stops as soon as every unit is at rest.
  var cv = document.getElementById("neurons");
  if (cv && cv.getContext) (function () {
    var g = cv.getContext("2d"), hero = cv.parentNode, GAP = 26;
    var W, H, cols, rows, act, quiet, raf = 0, last = 0, wave = -1, ptr = null, base, hot;
    function colours() {
      var c = getComputedStyle(root);
      base = c.getPropertyValue("--soft"); hot = c.getPropertyValue("--accent");
    }
    function size() {
      var d = Math.min(devicePixelRatio || 1, 2);
      W = hero.clientWidth; H = hero.clientHeight;
      cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
      cols = Math.ceil(W / GAP); rows = Math.ceil(H / GAP); act = new Float32Array(cols * rows);
      clear();
    }
    // Units that would sit behind a line of text are left out.
    function clear() {
      var b = hero.getBoundingClientRect(), r = document.createRange();
      quiet = new Uint8Array(act.length);
      hero.querySelectorAll("h1, .hero-text p").forEach(function (el) {
        r.selectNodeContents(el);
        Array.prototype.forEach.call(r.getClientRects(), function (q) {
          for (var i = 0; i < quiet.length; i++) {
            var x = (i % cols + .5) * GAP + b.left, y = ((i / cols | 0) + .5) * GAP + b.top;
            if (x > q.left - 8 && x < q.right + 8 && y > q.top - 2 && y < q.bottom + 2) quiet[i] = 1;
          }
        });
      });
      draw();
    }
    function draw() {
      g.clearRect(0, 0, W, H);
      for (var i = 0; i < act.length; i++) {
        if (quiet[i]) continue;
        var a = act[i], x = (i % cols + .5) * GAP, y = ((i / cols | 0) + .5) * GAP;
        g.globalAlpha = a > .02 ? .2 + a * .5 : .2;
        g.fillStyle = a > .02 ? hot : base;
        g.beginPath(); g.arc(x, y, 1.1 + a * 3.2, 0, 7); g.fill();
      }
    }
    function excite(cx, cy, r, chance) {
      for (var i = 0; i < act.length; i++) {
        var d = Math.hypot((i % cols + .5) * GAP - cx, ((i / cols | 0) + .5) * GAP - cy);
        if (d < r && Math.random() < chance) act[i] = Math.max(act[i], 1 - d / r);
      }
    }
    function step(t) {
      var dt = Math.min(t - last, 50), busy = false; last = t;
      if (wave >= 0) {
        wave += dt * .9; busy = true;
        for (var c = 0; c < act.length; c++) {
          var off = Math.abs((c % cols) * GAP + (c / cols | 0) * 8 - wave);
          if (off < 40 && Math.random() < .12) act[c] = .85;
        }
        if (wave > W + H) wave = -1;
      }
      if (ptr) { excite(ptr.x, ptr.y, 95, .3); ptr = null; }
      var k = Math.exp(-dt / 650);
      for (var i = 0; i < act.length; i++) { act[i] *= k; if (act[i] > .02) busy = true; else act[i] = 0; }
      draw();
      raf = busy ? requestAnimationFrame(step) : 0;
    }
    function wake() { if (!raf && !still.matches) { last = performance.now(); raf = requestAnimationFrame(step); } }
    colours(); size();
    new ResizeObserver(size).observe(hero);
    if (document.fonts) document.fonts.ready.then(clear);
    hero.addEventListener("animationend", clear);
    btn.addEventListener("click", function () { colours(); draw(); });
    matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function () { colours(); draw(); });
    if (still.matches) return;
    wave = 0; wake();
    function point(e) {
      var b = hero.getBoundingClientRect();
      ptr = { x: e.clientX - b.left, y: e.clientY - b.top }; wake();
    }
    hero.addEventListener("pointermove", point);
    hero.addEventListener("pointerdown", point);
  })();

  // Topic filter on the Publications page. Without JavaScript all papers show.
  var bar = document.querySelector(".filters");
  if (!bar) return;
  bar.hidden = false;
  bar.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    bar.querySelectorAll("button").forEach(function (x) {
      x.setAttribute("aria-pressed", String(x === b));
    });
    function apply() { document.querySelectorAll(".year").forEach(function (sec) {
      sec.classList.remove("wait");
      var any = false;
      sec.querySelectorAll(".pub").forEach(function (li) {
        var show = b.value === "all" || li.dataset.topic === b.value;
        li.hidden = !show;
        any = any || show;
      });
      sec.hidden = !any;
    }); }
    if (document.startViewTransition && !still.matches) document.startViewTransition(apply).ready.catch(function () {});
    else apply();
  });
})();
