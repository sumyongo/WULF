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
