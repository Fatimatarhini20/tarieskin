(function () {
  var h = document.querySelector('.site-header');
  if (!h || h.querySelector('.nav-toggle')) return;
  // Bjælken bliver lavere ved scroll. Forskellen lægges i margin, så siden under ikke flytter sig (ellers ryster bjælken).
  var on = false;
  function setStuck(v) {
    if (v === on) return;
    var full = h.offsetHeight;
    on = v;
    h.style.marginBottom = '';
    h.classList.toggle('is-stuck', v);
    if (v) h.style.marginBottom = (full - h.offsetHeight) + 'px';
  }
  function stuck() { setStuck(window.innerWidth > 760 && window.scrollY > (on ? 10 : 40)); }
  window.addEventListener('scroll', stuck, { passive: true });
  window.addEventListener('resize', function () { setStuck(false); stuck(); });
  stuck();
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
