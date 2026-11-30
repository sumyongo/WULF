/* WULF-symbols */
(function () {
  var root = document.documentElement;
  if ('scrollRestoration' in history) { history.scrollRestoration = 'manual'; }
  function top() {
    if (location.hash) { return; }
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    setTimeout(function () { root.style.scrollBehavior = ''; }, 300);
  }
  top();
  window.addEventListener('load', top);
  window.addEventListener('pageshow', top);

  var symbols = [
    '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="20" cy="20" r="15"/><circle cx="20" cy="20" r="4"/><path d="M20 5V16M20 24V35M5 20H16M24 20H35M9.4 9.4L17.2 17.2M22.8 22.8L30.6 30.6M30.6 9.4L22.8 17.2M17.2 22.8L9.4 30.6"/></svg>',
    '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="24" height="24" rx="6"/><path d="M8 14H32M8 26H32M14 8V32M26 8V32"/></svg>',
    '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6C14 14 14 24 20 32C26 24 26 14 20 6Z"/><path d="M20 32C10 30 6 22 6 16C13 17 18 22 20 32Z"/><path d="M20 32C30 30 34 22 34 16C27 17 22 22 20 32Z"/><path d="M8 35H32"/></svg>',
    '<svg viewBox="0 0 40 40" fill="currentColor"><circle cx="20" cy="12" r="6"/><path d="M8 26A12 12 0 0 0 32 26A12 8 0 0 1 8 26Z"/></svg>',
    '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8C6 22 12 27 20 27C28 27 34 22 36 8"/><path d="M20 27V35M15 35H25"/><circle cx="20" cy="19" r="2"/></svg>',
    '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="20" cy="20" r="15"/><circle cx="20" cy="20" r="9"/><path d="M20 11L22 18L29 20L22 22L20 29L18 22L11 20L18 18Z"/></svg>',
    '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 26C8 14 12 14 16 26S24 38 28 26S32 14 36 17"/><circle cx="36" cy="17" r="2"/></svg>'
  ];

  document.querySelectorAll('.weave').forEach(function (strip) {
    var one = '';
    for (var r = 0; r < 4; r++) {
      symbols.forEach(function (s) { one += '<span class="sym">' + s + '</span>'; });
    }
    strip.innerHTML = '<div class="sym-track" aria-hidden="true">' + one + one + '</div>';
  });
})();

(function () {
  var colors = ['#2a6fdb', '#f5efe0', '#c8281f', '#2f8f4e', '#f2c230'];
  var flags = document.getElementById('flags');
  if (flags) {
    var count = Math.max(14, Math.floor(window.innerWidth / 30));
    for (var i = 0; i < count; i++) {
      var s = document.createElement('span');
      s.style.background = colors[i % colors.length];
      s.style.animationDelay = (i * 0.17) + 's';
      flags.appendChild(s);
    }
  }

  var nav = document.getElementById('nav');
  window.addEventListener('scroll', function () {
    if (window.scrollY > 40) { nav.classList.add('small'); } else { nav.classList.remove('small'); }
  });

  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.15 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  document.querySelectorAll('.tilt').forEach(function (el) {
    el.addEventListener('mousemove', function (ev) {
      var r = el.getBoundingClientRect();
      var x = (ev.clientX - r.left) / r.width - 0.5;
      var y = (ev.clientY - r.top) / r.height - 0.5;
      el.style.transform = 'perspective(700px) rotateY(' + (x * 12) + 'deg) rotateX(' + (-y * 12) + 'deg)';
    });
    el.addEventListener('mouseleave', function () { el.style.transform = ''; });
  });

  document.querySelectorAll('img').forEach(function (img) {
    img.addEventListener('error', function () {
      var box = img.closest('.frame') || img.parentNode;
      box.style.display = 'none';
    });
  });

  var y = document.getElementById('year');
  if (y) { y.textContent = new Date().getFullYear(); }
})();
