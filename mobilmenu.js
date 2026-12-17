(function () {
  var h = document.querySelector('.site-header');
  if (!h || h.querySelector('.nav-toggle')) return;
  var bk = h.querySelector('.nav a.btn');
  function float() { document.documentElement.classList.toggle('book-float', !!bk && window.innerWidth > 760 && window.scrollY > h.offsetHeight); }
  window.addEventListener('scroll', float, { passive: true }); window.addEventListener('resize', float); float();
  var lang = (document.documentElement.lang || 'da').slice(0, 2);
  var label = { da: 'Menu', en: 'Menu', sv: 'Meny', ar: 'القائمة' }[lang] || 'Menu';
  var b = document.createElement('button');
  b.type = 'button'; b.className = 'nav-toggle'; b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-label', label);
  b.innerHTML = '<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"></path></svg>';
  h.insertBefore(b, h.firstChild);
  h.classList.add('has-toggle');
  function set(open) { h.classList.toggle('is-open', open); b.setAttribute('aria-expanded', open ? 'true' : 'false'); }
  b.addEventListener('click', function () { set(!h.classList.contains('is-open')); });
  h.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a'); if (a && !a.classList.contains('btn')) set(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
})();
