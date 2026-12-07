(function () {
  'use strict';
  var W = [
    { s: 'books-hydrangea', t: 'Hydrangea on two books', w: 1320, h: 1394, a: 'Watercolor of a pink and cream hydrangea resting on a red book stacked on a green book, over a blue-grey draped cloth.' },
    { s: 'owl', t: 'Barn owl', w: 1076, h: 1102, a: 'Watercolor of a barn owl against green leaves and soft circles of light.' },
    { s: 'peter-4-10', t: '1 Peter 4:10', w: 1314, h: 1302, a: 'Watercolor flowers around hand-lettered scripture: As each has received a gift, use it to serve one another as good stewards of God\u2019s grace. 1 Peter 4:10.' },
    { s: 'cottage', t: 'White cottage at dusk', w: 1076, h: 1124, a: 'Watercolor of a white cottage behind wildflowers at dusk, with a thin crescent moon.' },
    { s: 'clara-nutcracker', t: 'Clara, for The Nutcracker', w: 543, h: 665, a: 'Watercolor of Clara in a white nightgown with a blue ribbon, holding a nutcracker, inside a soft blue splash.' },
    { s: 'frog', t: 'Frog under a flower', w: 716, h: 1276, a: 'Watercolor of a small frog sheltering under a yellow flower in blue rain.' },
    { s: 'road', t: 'Sunny days', w: 716, h: 772, a: 'Watercolor of a quiet road in golden evening light, the sun bursting through the trees.' }
  ];
  var tilts = ['tilt-r', 'tilt-l', 'tilt-r', 'tilt-l', 'tilt-r', 'tilt-l'];
  document.getElementById('works').innerHTML = W.slice(1).map(function (p, k) {
    return '<li><figure class="sheet ' + tilts[k] + '"><button class="open" type="button" data-i="' + (k + 1) + '" aria-label="View ' + p.t + '">' +
      '<img src="img/' + p.s + '.jpg" width="' + p.w + '" height="' + p.h + '" loading="lazy" decoding="async" alt="' + p.a.replace(/"/g, '&quot;') + '"></button></figure>' +
      '<p class="cap">' + p.t + '</p></li>';
  }).join('');

  /* routes */
  var views = {};
  [].forEach.call(document.querySelectorAll('.view'), function (v) { views[v.getAttribute('data-view')] = v; });
  function route() {
    var h = (location.hash || '#work').slice(1);
    if (!views[h]) h = 'work';
    Object.keys(views).forEach(function (k) { views[k].hidden = k !== h; });
    [].forEach.call(document.querySelectorAll('[data-nav]'), function (a) {
      if (a.getAttribute('data-nav') === h && a.parentNode.tagName === 'NAV') a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    document.title = (h === 'work' ? 'Aivi' : h === 'about' ? 'About \u00B7 Aivi' : 'Possibilities \u00B7 Aivi');
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route); route();

  /* viewer */
  var dlg = document.getElementById('viewer'), img = document.getElementById('v-img'), cap = document.getElementById('v-cap'), cur = 0;
  function show(i) { cur = (i + W.length) % W.length; var p = W[cur]; img.src = 'img/' + p.s + '.jpg'; img.alt = p.a; cap.textContent = p.t; }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.open'); if (!b) return;
    show(+b.getAttribute('data-i')); if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
  });
  dlg.querySelector('.close').addEventListener('click', function () { dlg.close(); });
  dlg.querySelector('.prev').addEventListener('click', function () { show(cur - 1); });
  dlg.querySelector('.next').addEventListener('click', function () { show(cur + 1); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') show(cur + 1); if (e.key === 'ArrowLeft') show(cur - 1); });
  var sx = 0;
  dlg.addEventListener('touchstart', function (e) { sx = e.changedTouches[0].clientX; }, { passive: true });
  dlg.addEventListener('touchend', function (e) { var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 60) show(cur + (dx < 0 ? 1 : -1)); }, { passive: true });

  /* the wish form is not wired yet: nothing is read, sent or stored */
  document.getElementById('send').addEventListener('click', function () {
    document.getElementById('msg').textContent = 'Wishes open soon. Thank you for thinking of one.';
  });
})();
