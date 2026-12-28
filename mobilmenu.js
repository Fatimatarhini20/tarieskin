(function () {
  var h = document.querySelector('.site-header');
  if (!h || h.querySelector('.nav-toggle')) return;
  // Bjælken bliver gradvist lavere i takt med scroll (--p går fra 0 til 1).
  // Forskellen lægges i margin, så siden under ikke flytter sig.
  var full = 0, range = 1, last = -1;
  function height() { return h.getBoundingClientRect().height; }
  function setP(p) {
    if (p === last) return;
    last = p;
    h.style.setProperty('--p', p);
    h.style.marginBottom = p ? (full - height()) + 'px' : '';
    h.classList.toggle('is-stuck', p === 1);
  }
  function onScroll() {
    // Browserens egen scroll-justering må ikke blande sig, mens bjælken ændrer højde
    var top = window.innerWidth > 760 && window.scrollY < range + 200;
    if (top || last !== 1) document.documentElement.style.overflowAnchor = window.innerWidth > 760 ? 'none' : '';
    else document.documentElement.style.overflowAnchor = '';
    setP(window.innerWidth > 760 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0);
  }
  function measure() {
    document.documentElement.style.overflowAnchor = 'none';
    h.style.setProperty('--p', 0); full = height();
    h.style.setProperty('--p', 1); range = Math.max(1, full - height());
    last = -1; onScroll();
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', measure);
  window.addEventListener('load', measure);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
  measure();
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
