/* Glauber Moreira | Portfólio: interações */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root = document.documentElement;

  /* ---------- Menu ---------- */
  var menu = document.querySelector('.menu');
  if (menu) {
    var toggle = function (e) {
      if (e && e.target.closest('.menu-links a')) { menu.classList.remove('open'); return; }
      menu.classList.toggle('open');
      menu.setAttribute('aria-expanded', menu.classList.contains('open'));
    };
    menu.addEventListener('click', toggle);
    menu.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(e); }
    });
  }

  /* ---------- Efeitos ligados ao scroll ---------- */
  var logo = document.querySelector('.menu-logo svg');
  var heroImg = document.querySelector('.hero-img');
  var wordmark = document.querySelector('.wordmark');
  var ticking = false;

  var lastY = window.scrollY || window.pageYOffset;
  function setMenu(open) {
    if (!menu || menu.classList.contains('open') === open) return;
    menu.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', open);
  }
  function onScroll() {
    ticking = false;
    var y = window.scrollY || window.pageYOffset;
    /* menu: abre no topo e ao rolar para cima, fecha ao rolar para baixo */
    var dy = y - lastY;
    if (y <= 40) { setMenu(true); lastY = y; }
    else if (Math.abs(dy) > 6) { setMenu(dy < 0); lastY = y; }
    var max = Math.max(1, root.scrollHeight - window.innerHeight);
    if (logo) logo.style.transform = 'rotate(' + (1000 * y / max).toFixed(2) + 'deg)';
    if (heroImg && !reduce) {
      var s = 1 + 0.0001374 * y;
      heroImg.style.transform = 'translateY(' + (-0.0258 * y).toFixed(2) + 'px) scale(' + s.toFixed(4) + ')';
    }
    if (wordmark) {
      var p = Math.min(1, Math.max(0, (y - (max - 380)) / 380));
      if (reduce) p = 1;
      var rx = 10 * (1 - p), ty = 30 * (1 - p);
      wordmark.style.transform = 'translateY(' + ty.toFixed(2) + 'px) rotateX(' + rx.toFixed(2) + 'deg)';
    }
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ---------- Revelar ao entrar na tela ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.01 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }
  /* elementos do topo animam logo ao carregar */
  setTimeout(function () {
    document.querySelectorAll('.reveal.on-load').forEach(function (el) { el.classList.add('in'); });
  }, 80);

  /* ---------- Experiências (acordeão) ---------- */
  document.querySelectorAll('.xp').forEach(function (xp) {
    var head = xp.querySelector('.xp-head');
    if (!xp.querySelector('.xp-body p')) return;
    head.addEventListener('click', function () {
      xp.classList.toggle('open');
      head.setAttribute('aria-expanded', xp.classList.contains('open'));
    });
  });

  /* ---------- Cursor personalizado ---------- */
  var cursor = document.querySelector('.cursor');
  if (cursor && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    var mx = -100, my = -100, cx = -100, cy = -100, size = 32;
    document.addEventListener('mousemove', function (e) {
      mx = e.clientX; my = e.clientY;
      cursor.classList.add('on');
    });
    document.addEventListener('mouseleave', function () { cursor.classList.remove('on'); });
    document.querySelectorAll('[data-cursor="view"]').forEach(function (el) {
      el.addEventListener('mouseenter', function () { cursor.classList.add('view'); });
      el.addEventListener('mouseleave', function () { cursor.classList.remove('view'); });
    });
    (function loop() {
      cx += (mx - cx) * 0.22; cy += (my - cy) * 0.22;
      size = cursor.classList.contains('view') ? 80 : 32;
      cursor.style.transform = 'translate(' + (cx - size / 2).toFixed(1) + 'px,' + (cy - (size === 80 ? size / 2 : 0)).toFixed(1) + 'px)';
      requestAnimationFrame(loop);
    })();
  } else if (cursor) {
    cursor.remove();
  }

  /* ---------- Rastro de imagens no hero (Visual Colection) ---------- */
  var trailHost = document.querySelector('[data-trail]');
  if (trailHost && !reduce && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    var srcs = trailHost.getAttribute('data-trail').split(',');
    srcs.forEach(function (s) { var i = new Image(); i.src = s; });
    var n = 0, lx = null, ly = null, STEP = 140;
    var spawn = function (x, y) {
      var img = document.createElement('img');
      img.src = srcs[n++ % srcs.length];
      img.className = 'trail-img';
      img.alt = '';
      img.style.left = x + 'px';
      img.style.top = y + 'px';
      trailHost.appendChild(img);
      requestAnimationFrame(function () { requestAnimationFrame(function () { img.classList.add('in'); }); });
      setTimeout(function () { img.classList.add('out'); }, 650);
      setTimeout(function () { img.remove(); }, 1500);
    };
    trailHost.addEventListener('mousemove', function (e) {
      var r = trailHost.getBoundingClientRect();
      var x = e.clientX - r.left, y = e.clientY - r.top;
      if (lx === null) { lx = x; ly = y; spawn(x, y); return; }
      if (Math.hypot(x - lx, y - ly) >= STEP) { lx = x; ly = y; spawn(x, y); }
    });
    trailHost.addEventListener('mouseleave', function () { lx = null; ly = null; });
  }

  /* ---------- PitStop: etapas do processo ---------- */
  var steps = document.querySelectorAll('.ps-step');
  if (steps.length && 'IntersectionObserver' in window) {
    steps.forEach(function (s) {
      var mk = s.querySelector('.mk');
      new IntersectionObserver(function (en) {
        s.classList.toggle('on', en[0].isIntersecting);
      }, { threshold: 0.6 }).observe(mk);
    });
  }

  /* ---------- PitStop: barras de resultado + contadores ---------- */
  var bars = document.querySelectorAll('.ps-barrow');
  function runBar(row) {
    var fill = row.querySelector('.fill');
    var val = row.querySelector('.val');
    var target = parseFloat(row.getAttribute('data-value'));
    var width = row.getAttribute('data-width');
    fill.style.width = width;
    if (reduce) { val.textContent = target + '%'; return; }
    var t0 = null, dur = 1600;
    (function step(t) {
      if (!t0) t0 = t;
      var k = Math.min(1, (t - t0) / dur);
      var e = 1 - Math.pow(1 - k, 3);
      val.textContent = Math.round(target * e) + '%';
      if (k < 1) requestAnimationFrame(step);
    })(performance.now());
  }
  if (bars.length) {
    if ('IntersectionObserver' in window) {
      var bo = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { runBar(en.target); bo.unobserve(en.target); }
        });
      }, { threshold: 0.4 });
      bars.forEach(function (b) { bo.observe(b); });
    } else { bars.forEach(runBar); }
  }
})();
