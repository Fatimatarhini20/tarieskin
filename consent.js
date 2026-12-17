(function () {
  var GA = 'G-GH800CBN8J', KEY = 'tsConsent';
  var lang = (document.documentElement.lang || 'da').slice(0, 2);
  var T = {
    da: ['Vi bruger cookies til statistik', 'Med dit samtykke måler vi, hvordan siden bruges, så vi kan forbedre den. Du kan altid ændre dit valg.', 'Accepter', 'Afvis', 'Læs mere', 'cookies.html'],
    en: ['We use cookies for statistics', 'With your consent we measure how the site is used so we can improve it. You can change your choice at any time.', 'Accept', 'Decline', 'Read more', 'cookies.html'],
    sv: ['Vi använder cookies för statistik', 'Med ditt samtycke mäter vi hur sidan används så att vi kan förbättra den. Du kan alltid ändra ditt val.', 'Acceptera', 'Avvisa', 'Läs mer', 'cookies.html'],
    ar: ['نستخدم ملفات تعريف الارتباط للإحصائيات', 'بموافقتك نقيس كيفية استخدام الموقع لنتمكن من تحسينه. يمكنك تغيير اختيارك في أي وقت.', 'أوافق', 'أرفض', 'اقرأ المزيد', 'cookies.html']
  }[lang] || null;
  if (!T) return;
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function loadGtm() {
    if (window.__tsGa) return; window.__tsGa = 1;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date()); window.gtag('config', GA);
    var s = document.createElement('script'); s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA;
    document.head.appendChild(s);
  }
  function banner() {
    var b = document.createElement('div');
    b.className = 'cookie-banner'; b.setAttribute('role', 'dialog'); b.setAttribute('aria-label', T[0]);
    b.innerHTML = '<div class="cookie-banner__text"><strong></strong><p></p></div><div class="cookie-banner__btns"><button type="button" class="cookie-btn cookie-btn--ghost" data-v="no"></button><button type="button" class="cookie-btn" data-v="yes"></button></div>';
    b.querySelector('strong').textContent = T[0];
    var p = b.querySelector('p'); p.textContent = T[1] + ' ';
    var a = document.createElement('a'); a.href = T[5]; a.textContent = T[4]; p.appendChild(a);
    b.querySelector('[data-v=no]').textContent = T[3];
    b.querySelector('[data-v=yes]').textContent = T[2];
    b.addEventListener('click', function (e) {
      var v = e.target.getAttribute && e.target.getAttribute('data-v'); if (!v) return;
      set(v === 'yes' ? 'granted' : 'denied'); b.remove(); if (v === 'yes') loadGtm();
    });
    document.body.appendChild(b);
  }
  window.tsCookieReset = function () { try { localStorage.removeItem(KEY); } catch (e) {} location.reload(); };
  var c = get();
  if (c === 'granted') loadGtm(); else if (c !== 'denied') banner();
})();
