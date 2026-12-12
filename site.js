(function () {
  var root = document.documentElement;

  // theme toggle
  document.querySelector('.theme').addEventListener('click', function () {
    var dark = root.dataset.theme ? root.dataset.theme === 'dark'
      : matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = dark ? 'light' : 'dark';
    localStorage.setItem('theme', root.dataset.theme);
  });

  // trace spans <-> role cards
  var spans = document.querySelectorAll('.span');
  var roles = document.querySelectorAll('.roles li');
  function mark(role) {
    spans.forEach(function (s) { s.classList.toggle('on', s.dataset.role === role); });
    roles.forEach(function (r) { r.classList.toggle('on', r.dataset.role === role); });
  }
  spans.forEach(function (s) {
    s.addEventListener('mouseenter', function () { mark(s.dataset.role); });
    s.addEventListener('focus', function () { mark(s.dataset.role); });
    s.addEventListener('click', function () {
      mark(s.dataset.role);
      if (matchMedia('(max-width: 960px)').matches) {
        document.getElementById('role-' + s.dataset.role).scrollIntoView({ block: 'center' });
      }
    });
  });
  roles.forEach(function (r) {
    r.addEventListener('mouseenter', function () { mark(r.dataset.role); });
  });
  mark('kuaishou');

  // animate charts when they scroll into view
  var els = document.querySelectorAll('.trace, .bars');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('reveal'); io.unobserve(e.target); }
      });
    }, { threshold: 0.35 });
    els.forEach(function (el) { io.observe(el); });
  }

  // copy email
  var btn = document.querySelector('.copy');
  btn.addEventListener('click', function () {
    navigator.clipboard.writeText(btn.dataset.copy).then(function () {
      btn.textContent = 'Copied';
      setTimeout(function () { btn.textContent = 'Copy'; }, 1600);
    });
  });
})();
