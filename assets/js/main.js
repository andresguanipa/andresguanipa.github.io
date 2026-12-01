(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  function store(key, val) {
    try { localStorage.setItem(key, val); } catch (e) { }
  }

  /* ---------------- i18n ---------------- */
  var i18nNodes = document.querySelectorAll('[data-i18n]');
  var english = {};
  i18nNodes.forEach(function (el) {
    var k = el.getAttribute('data-i18n');
    if (!(k in english)) english[k] = el.innerHTML;
  });

  function applyLang(lang) {
    var dict = lang === 'es' ? window.I18N.es : english;
    i18nNodes.forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (dict[k] != null) el.innerHTML = dict[k];
    });
    root.setAttribute('lang', lang);
    document.title = window.I18N.ui[lang].title;
    typer.setWords(window.I18N.roles[lang]);
  }

  /* ---------------- Typewriter ---------------- */
  var typer = (function () {
    var el = document.getElementById('typedRole');
    var words = [], wi = 0, ci = 0, deleting = false, timer = null;

    function tick() {
      var w = words[wi] || '';
      if (reduceMotion) { el.textContent = w; return; }
      if (!deleting) {
        ci++;
        el.textContent = w.slice(0, ci);
        if (ci === w.length) { deleting = true; timer = setTimeout(tick, 1900); return; }
        timer = setTimeout(tick, 55 + Math.random() * 50);
      } else {
        ci--;
        el.textContent = w.slice(0, ci);
        if (ci === 0) { deleting = false; wi = (wi + 1) % words.length; timer = setTimeout(tick, 350); return; }
        timer = setTimeout(tick, 28);
      }
    }

    return {
      setWords: function (list) {
        clearTimeout(timer);
        words = list; wi = 0; ci = 0; deleting = false;
        el.textContent = '';
        tick();
      }
    };
  })();

  var langBtn = document.getElementById('langToggle');
  langBtn.addEventListener('click', function () {
    var next = root.getAttribute('lang') === 'es' ? 'en' : 'es';
    store('lang', next);
    if (reduceMotion) { applyLang(next); return; }
    document.body.classList.add('is-swapping');
    setTimeout(function () {
      applyLang(next);
      document.body.classList.remove('is-swapping');
    }, 220);
  });

  applyLang(root.getAttribute('lang') === 'es' ? 'es' : 'en');

  /* ---------------- Theme ---------------- */
  document.getElementById('themeToggle').addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    store('theme', next);
  });

  /* ---------------- Nav: scroll state, hide on scroll, active link ---------------- */
  var nav = document.getElementById('nav');
  var progress = document.querySelector('.scroll-progress');
  var lastY = window.scrollY;
  var navLinks = document.getElementById('navLinks');
  var burger = document.getElementById('burger');

  function onScroll() {
    var y = window.scrollY;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = 'scaleX(' + (max > 0 ? y / max : 0) + ')';
    nav.classList.toggle('is-scrolled', y > 20);
    var menuOpen = navLinks.classList.contains('is-open');
    nav.classList.toggle('is-hidden', !menuOpen && y > lastY && y > 400);
    lastY = y;
    updateTimeline();
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  function closeMenu() {
    navLinks.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
  }
  burger.addEventListener('click', function () {
    var open = navLinks.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(open));
  });
  navLinks.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeMenu); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  var sections = ['about', 'experience', 'projects', 'skills', 'contact'].map(function (id) {
    return document.getElementById(id);
  });
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      navLinks.querySelectorAll('a').forEach(function (a) {
        a.classList.toggle('is-active', a.getAttribute('href') === '#' + entry.target.id);
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(function (s) { if (s) spy.observe(s); });

  /* ---------------- Reveal on scroll ---------------- */
  var revealer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(function (el) { revealer.observe(el); });

  /* ---------------- Timeline progress line ---------------- */
  var timeline = document.querySelector('.timeline');
  function updateTimeline() {
    if (!timeline) return;
    var r = timeline.getBoundingClientRect();
    var p = (window.innerHeight * 0.6 - r.top) / r.height;
    timeline.style.setProperty('--tl', Math.max(0, Math.min(1, p)).toFixed(3));
  }

  /* ---------------- Counters ---------------- */
  var counter = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var el = entry.target;
      var target = +el.getAttribute('data-count');
      var suffix = el.getAttribute('data-suffix') || '';
      counter.unobserve(el);
      if (reduceMotion) { el.textContent = target + suffix; return; }
      var start = null, dur = 1600;
      function step(ts) {
        if (!start) start = ts;
        var t = Math.min(1, (ts - start) / dur);
        var eased = 1 - Math.pow(1 - t, 4);
        el.textContent = Math.round(target * eased) + (t === 1 ? suffix : '');
        if (t < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }, { threshold: 0.6 });
  document.querySelectorAll('[data-count]').forEach(function (el) { counter.observe(el); });

  /* ---------------- Project filters ---------------- */
  var filters = document.querySelectorAll('.filter');
  var projects = document.querySelectorAll('.project');
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = btn.getAttribute('data-filter');
      filters.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
      projects.forEach(function (p) {
        var show = f === 'all' || p.getAttribute('data-cat') === f;
        p.classList.remove('is-filtering-in');
        p.classList.toggle('is-filtered-out', !show);
        if (show) {
          p.classList.add('is-visible');
          void p.offsetWidth;
          p.classList.add('is-filtering-in');
        }
      });
    });
  });

  /* ---------------- Copy email ---------------- */
  var toast = document.getElementById('toast');
  var toastTimer;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('is-visible'); }, 2200);
  }
  document.getElementById('copyEmail').addEventListener('click', function () {
    var email = this.getAttribute('data-email');
    var lang = root.getAttribute('lang') === 'es' ? 'es' : 'en';
    var done = function () { showToast(window.I18N.ui[lang].copied); };
    if (navigator.clipboard) {
      navigator.clipboard.writeText(email).then(done, function () { window.location.href = 'mailto:' + email; });
    } else {
      window.location.href = 'mailto:' + email;
    }
  });

  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------------- Pointer effects (desktop only) ---------------- */
  if (finePointer && !reduceMotion) {
    document.body.classList.add('has-pointer');
    var glow = document.querySelector('.cursor-glow');
    var gx = 0, gy = 0, tx = 0, ty = 0, glowRaf = null;
    window.addEventListener('pointermove', function (e) {
      tx = e.clientX; ty = e.clientY;
      if (!glowRaf) glowRaf = requestAnimationFrame(moveGlow);
    });
    function moveGlow() {
      gx += (tx - gx) * 0.18; gy += (ty - gy) * 0.18;
      glow.style.transform = 'translate(' + gx + 'px,' + gy + 'px)';
      glowRaf = (Math.abs(tx - gx) + Math.abs(ty - gy) > 0.5) ? requestAnimationFrame(moveGlow) : null;
    }

    // card spotlight
    document.querySelectorAll('.card').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        card.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });

    // 3D tilt
    document.querySelectorAll('.tilt').forEach(function (el) {
      var max = el.classList.contains('avatar') ? 10 : 5;
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = 'perspective(900px) rotateX(' + (-py * max) + 'deg) rotateY(' + (px * max) + 'deg) translateY(-4px)';
      });
      el.addEventListener('pointerleave', function () { el.style.transform = ''; });
    });

    // magnetic buttons
    document.querySelectorAll('.magnetic').forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        var x = e.clientX - r.left - r.width / 2;
        var y = e.clientY - r.top - r.height / 2;
        el.style.transform = 'translate(' + x * 0.18 + 'px,' + y * 0.28 + 'px)';
      });
      el.addEventListener('pointerleave', function () { el.style.transform = ''; });
    });
  }

  /* ---------------- Hero canvas: particle network ---------------- */
  (function () {
    var canvas = document.getElementById('heroCanvas');
    if (!canvas || reduceMotion) return;
    var ctx = canvas.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W, H, pts = [], mouse = { x: -9999, y: -9999 }, running = true, raf;

    function resize() {
      W = canvas.offsetWidth; H = canvas.offsetHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(90, (W * H) / 16000));
      pts = [];
      for (var i = 0; i < n; i++) {
        pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35 });
      }
    }

    function color(a) {
      return root.getAttribute('data-theme') === 'light'
        ? 'rgba(79,70,229,' + a + ')'
        : 'rgba(150,160,255,' + a + ')';
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);
      var link = 130;
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;

        var dxm = p.x - mouse.x, dym = p.y - mouse.y, dm = Math.sqrt(dxm * dxm + dym * dym);
        if (dm < 140) { p.x += dxm / dm * 1.2; p.y += dym / dm * 1.2; }

        ctx.fillStyle = color(.7);
        ctx.beginPath(); ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2); ctx.fill();

        for (var j = i + 1; j < pts.length; j++) {
          var q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d = dx * dx + dy * dy;
          if (d < link * link) {
            ctx.strokeStyle = color((1 - Math.sqrt(d) / link) * .35);
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
      }
      if (running) raf = requestAnimationFrame(draw);
    }

    var hero = document.querySelector('.hero');
    hero.addEventListener('pointermove', function (e) {
      var r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    });
    hero.addEventListener('pointerleave', function () { mouse.x = mouse.y = -9999; });

    new IntersectionObserver(function (entries) {
      running = entries[0].isIntersecting && !document.hidden;
      cancelAnimationFrame(raf);
      if (running) raf = requestAnimationFrame(draw);
    }).observe(hero);

    var rt;
    window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(resize, 150); });
    resize();
  })();

  onScroll();
})();
