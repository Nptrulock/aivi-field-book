/* Aivi · Field Book v2 (local prototype). No network, no tracking, nothing is stored except the day/dusk choice. */
(function () {
  'use strict';

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var IG = 'https://www.instagram.com/art.by.aivi/';
  var REEL = function (id) { return IG + 'reel/' + id + '/'; };

  /* Titles and mediums are drafted from her posts. Notes marked "ph" are placeholders for Aivi to write.
     Notes marked "real" are her own captions. Plates 13 to 15 are new in v2. */
  var PIECES = [
    { slug: 'books-hydrangea', title: 'Hydrangea on two books', medium: 'Watercolor', mediumTbc: true, ig: null, source: 'photo',
      ph: 'A red book stacked on a green book, with a pink and cream hydrangea and one leaf on top, set on a blue-grey draped cloth.',
      alt: 'Watercolor still life of a pink and cream hydrangea with one leaf, resting on a red book stacked on a green book, on a blue-grey draped cloth.' },
    { slug: 'owl', source: 'reel', title: 'Barn owl', medium: 'Watercolor', ig: REEL('DfaqKz6Bltf'),
      ph: 'Soft green bokeh behind a barn owl, with pale circles of light drifting through the leaves.',
      alt: 'Watercolor of a barn owl with speckled chestnut wings against a green bokeh of leaves.' },
    { slug: 'cottage', source: 'reel', title: 'White cottage at dusk', medium: 'Watercolor', ig: REEL('DfWLpfAh8lo'),
      ph: 'A white cottage behind wildflowers, a thin crescent moon, and a sky going from blue to pink.',
      alt: 'Watercolor of a white cottage behind wildflowers at dusk with a crescent moon.' },
    { slug: 'pagoda', source: 'reel', title: 'Pagoda with birds', medium: 'Watercolor', ig: REEL('DbWD6UoBMNd'),
      ph: 'A blue-and-red pagoda, with a few small birds scattered into the sky.',
      alt: 'Watercolor of a blue and red pagoda with small dark birds flying above.' },
    { slug: 'portrait-boy', title: 'Portrait practice', medium: 'Watercolor', ig: null,
      real: 'Portrait practice. I always procrastinate working on painting portraits because quite frankly, they scare me. But every time I paint one I really enjoy the process.',
      realTag: 'her caption from a portrait post, to confirm which portrait',
      alt: 'Watercolor portrait of a young man looking to the side, with a white halo against blue.' },
    { slug: 'lemons', source: 'reel', title: 'Lemons', medium: 'Watercolor', ig: REEL('Da0lOfqBWy9'),
      ph: 'Two lemons, one cut open, with deep green leaves on white paper.',
      alt: 'Watercolor of whole and halved lemons with dark green leaves.' },
    { slug: 'portrait-vintage', title: 'Vintage portrait', medium: 'Watercolor', ig: null,
      ph: 'A woman in a vintage style, with a soft white halo around her against green.',
      alt: 'Watercolor portrait of a woman with dark waved hair and red lipstick against green.' },
    { slug: 'can-flowers', title: 'Crushed can, orange flowers', medium: 'Gouache', ig: null,
      ph: 'A crushed red can holding bright orange flowers, with cool blue shadows.',
      alt: 'Gouache painting of a crushed red can holding orange flowers.' },
    { slug: 'frog', source: 'reel', title: 'Frog under a flower', medium: 'Watercolor', ig: REEL('DaYw5hwhE_c'),
      ph: 'A small frog holding a flower stem like an umbrella, in blue rain.',
      alt: 'Watercolor of a green frog clinging to a flower stem in blue rain.' },
    { slug: 'road', source: 'reel', title: 'Country road at sunset', medium: 'Watercolor', ig: REEL('DagRJwhhyyH'),
      ph: 'A quiet road in low golden light, with a red burst of sun through the trees.',
      alt: 'Watercolor of a country road in golden sunset light with a red sun flare.' },
    { slug: 'cat', title: 'Cat sketch', medium: 'Oil pastel and pencil', ig: null,
      ph: 'A fluffy cat with teal eyes, drawn loosely in pencil and pastel.',
      alt: 'Pencil and oil pastel sketch of a fluffy cat with teal eyes.' },
    { slug: 'lantern', title: 'The glitching lantern', medium: 'Gouache', ig: null,
      real: 'Here is one that I painted after I dropped off the earth. Is this painting glitching? \uD83D\uDC40',
      realTag: 'her caption; matched to this piece, to confirm',
      alt: 'Gouache painting of a glowing lantern among leaves, with the right side broken into glitchy horizontal bars.' },
    { slug: 'motion-blur', title: 'Motion-blur still life', medium: null, ig: null,
      ph: 'A still life pulled into a rush of motion blur.',
      alt: 'A still life of a plant and red box dissolving into radial motion blur.' },
    /* new in v2, cropped from the grid screenshot */
    { slug: 'aivi-lettering', title: 'Her name, in lettering', medium: null, ig: null, isNew: true,
      ph: 'Her name in pink script across a deep blue night sky, with small stars and a ringed planet.',
      alt: 'Her name, Aivi, in pink lettering across a deep blue night sky with small stars and a ringed planet.' },
    { slug: 'window-study', title: 'Window, in progress', medium: null, ig: null, isNew: true, still: true,
      ph: 'A still from a process reel: a small landscape seen through a window frame, pink sky and dark leaves, partly painted.',
      alt: 'A painting in progress of a pink sky seen through a taped window frame, with dark green trees at the sides.' },
    { slug: 'wash-detail', title: 'A blue wash, up close', medium: null, ig: null, isNew: true, still: true,
      ph: 'A still from a process reel: a loaded brush laying a teal wash across textured watercolor paper.',
      alt: 'Close view of a brush laying a teal watercolor wash on textured paper.' }
  ];

  var WHISPERS = ['look closer', 'the paper has a grain', 'take your time', 'soft edges, on purpose', 'no rush', 'a quiet one', 'still wet, maybe',
    'notice the small things', 'stay a little longer', 'one more breath', 'hold the light', 'slowly'];

  /* Samples only: made up to show the feel of the board. No dates, no prices. */
  var BOARD = [
    { stage: 'planted', wish: 'A porch light glowing in the rain.', from: 'sample wish, from a made-up visitor',
      note: 'Resting. No rush at all.' },
    { stage: 'sketching', wish: 'My dog asleep in a square of sunlight.', from: 'sample wish, from a made-up visitor',
      note: 'A few pencil lines in the margin. Still finding the light.' },
    { stage: 'painting', wish: 'A heron at dawn over still water, mostly blues.', from: 'sample wish, from a made-up visitor',
      note: 'The first wash is down. Waiting for the paper to dry before the next one.' },
    { stage: 'bloomed', wish: 'A cottage window with the lamp left on.', from: 'sample wish, from a made-up visitor',
      note: 'Finished, and it lives in the field book now. A real one would open to its own page.' }
  ];
  var STAGES = ['planted', 'sketching', 'painting', 'bloomed'];

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function pad2(n) { return n < 10 ? '0' + n : '' + n; }

  /* a loose graphite line that draws itself; each plate gets a slightly different one */
  var PENCILS = [
    'M1 6 C 80 2, 150 9, 240 5 S 340 3, 399 6',
    'M1 5 C 60 8, 140 2, 220 6 S 330 8, 399 4',
    'M1 7 C 100 3, 170 7, 250 4 S 350 7, 399 5'
  ];
  function pencil(i, cls) {
    return '<svg class="pencil doodle ' + (cls || '') + '" viewBox="0 0 400 12" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="' + PENCILS[i % PENCILS.length] + '"/></svg>';
  }

  /* ---- renderers ---- */
  function renderContents() {
    var ol = document.getElementById('contents');
    ol.innerHTML = PIECES.map(function (p, i) {
      var sub = p.medium ? esc(p.medium) : 'medium to confirm';
      return '<li><a href="#gallery/' + (i + 1) + '" aria-label="Open plate ' + (i + 1) + ', ' + esc(p.title) + '">' +
        '<span class="thumb"><img src="img/' + p.slug + '.jpg" alt="" loading="lazy" decoding="async"></span>' +
        '<span class="cap"><i>' + pad2(i + 1) + '</i>' + esc(p.title) + '<small>' + sub + '</small></span></a></li>';
    }).join('');
  }

  function renderBoard() {
    var ul = document.getElementById('board');
    ul.innerHTML = BOARD.map(function (m) {
      var idx = STAGES.indexOf(m.stage);
      var steps = STAGES.map(function (s, i) { return '<i class="' + (i <= idx ? 'on' : '') + '"></i>'; }).join('');
      return '<li class="mission st-' + m.stage + '">' +
        '<div class="m-head"><span class="m-stage">' + m.stage + '</span><span class="m-sample">sample</span></div>' +
        '<p class="m-wish">\u201C' + esc(m.wish) + '\u201D</p><p class="m-from">' + esc(m.from) + '</p>' +
        '<p class="m-note">' + esc(m.note) + '</p>' +
        '<div class="m-steps" aria-hidden="true">' + steps + '</div></li>';
    }).join('');
  }

  function renderPiece(n) {
    var i = n - 1, p = PIECES[i];
    var wrap = document.getElementById('piece-spread');
    var prev = i === 0 ? { href: '#gallery', label: 'Contents' } : { href: '#gallery/' + i, label: 'Plate ' + pad2(i) };
    var next = i === PIECES.length - 1 ? { href: '#possibilities', label: 'Possibilities' } : { href: '#gallery/' + (n + 1), label: 'Plate ' + pad2(n + 1) };
    var note = p.real
      ? '<blockquote class="piece-note real" style="margin-left:0;margin-right:0"><p style="margin:0">' + esc(p.real) + '</p><span class="tag">' + esc(p.realTag) + '</span></blockquote>'
      : '<p class="piece-note ph">' + esc(p.ph) + '<span class="tag">placeholder note, Aivi to write</span></p>';
    var medium = p.medium ? esc(p.medium) : '<span class="tbc">medium to confirm</span>';
    if (p.mediumTbc) medium = esc(p.medium) + ' <span class="tbc">to confirm</span>';
    var link = p.ig
      ? '<a class="ig-link" href="' + p.ig + '" target="_blank" rel="noopener">Watch the process reel \u2197</a><span class="ig-sub">opens her Instagram</span>'
      : '<a class="ig-link" href="' + IG + '" target="_blank" rel="noopener">Find it on her Instagram \u2197</a><span class="ig-sub">exact post link still to add</span>';
    var foot, capNote;
    if (p.source === 'photo') {
      foot = 'Photograph of the finished painting, provided for this preview. Title is drafted; medium is watercolor, to confirm.';
      capNote = p.mediumTbc ? ' (medium to confirm)' : '';
    } else if (p.source === 'reel') {
      foot = 'A frame from near the end of her public process reel, where the finished painting is in focus. Title and medium are drafted from her posts.';
      capNote = '';
    } else if (p.still) {
      foot = 'Still taken from a process reel on her Instagram. Low resolution; the original and a title are to come from Aivi.';
      capNote = ' (low-resolution placeholder)';
    } else {
      foot = 'Low-resolution crop from her Instagram grid, to be replaced by the original. Title and medium are drafted from her posts.';
      capNote = ' (low-resolution placeholder)';
    }
    wrap.innerHTML =
      '<figure class="plate"><div class="mat"><img src="img/' + p.slug + '.jpg" alt="' + esc(p.alt) + '" decoding="async"></div>' +
      '<figcaption><span class="no">Plate ' + pad2(n) + '</span> ' + esc(p.title) + ', ' + (p.medium ? esc(p.medium.toLowerCase()) : 'medium to confirm') + (capNote ? '<em>' + capNote + '</em>' : '') + '</figcaption></figure>' +
      '<div class="piece-text"><p class="label">Plate ' + pad2(n) + ' of ' + PIECES.length + '</p>' +
      '<h2 id="piece-title" class="piece-title" tabindex="-1">' + esc(p.title) + '</h2><p class="piece-medium">' + medium + '</p>' +
      pencil(i, 'piece-pencil') + note + link +
      '<nav class="piece-nav" aria-label="Turn the page"><a href="' + prev.href + '"><span aria-hidden="true">\u2190&nbsp;</span>' + prev.label + '</a><span class="count">' + n + ' / ' + PIECES.length + '</span><a href="' + next.href + '">' + next.label + '<span aria-hidden="true">&nbsp;\u2192</span></a></nav>' +
      '<p class="piece-foot">' + foot + '</p>' +
      '<span class="annot" aria-hidden="true">' + WHISPERS[i % WHISPERS.length] + '</span></div>';
  }

  /* ---- routing ---- */
  var views = {};
  [].forEach.call(document.querySelectorAll('.view'), function (v) { views[v.getAttribute('data-view')] = v; });
  var current = null, busy = false, pending = null;
  var order = ['cover', 'about', 'gallery', 'piece', 'possibilities', 'wish'];
  var tabOf = { cover: 'cover', about: 'about', gallery: 'gallery', piece: 'gallery', possibilities: 'possibilities', wish: 'wish' };
  var titles = { cover: 'Aivi', about: 'About', gallery: 'Gallery', possibilities: 'Possibilities', wish: 'Leave a wish' };

  function parse() {
    var h = (location.hash || '#cover').replace(/^#/, '');
    var m = /^gallery\/(\d+)$/.exec(h);
    if (m) { var n = parseInt(m[1], 10); if (n >= 1 && n <= PIECES.length) return { view: 'piece', n: n }; return { view: 'gallery' }; }
    if (views[h] && h !== 'piece') return { view: h };
    return { view: 'cover' };
  }

  function setTabs(view) {
    [].forEach.call(document.querySelectorAll('[data-tab]'), function (a) {
      if (a.getAttribute('data-tab') === tabOf[view]) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }

  function reveal(route) {
    var v = views[route.view];
    if (route.view === 'piece') renderPiece(route.n);
    v.hidden = false;
    if (!reduce) {
      v.classList.remove('leaving'); void v.offsetWidth; v.classList.add('arriving');
      setTimeout(function () { v.classList.remove('arriving'); }, 800);
    }
    current = route;
    setTabs(route.view);
    document.title = (route.view === 'piece' ? PIECES[route.n - 1].title : titles[route.view]) + ' \u00B7 Aivi, Field Book (prototype)';
    window.scrollTo(0, 0);
    var h = v.querySelector('h1,h2');
    if (h) { h.setAttribute('tabindex', '-1'); try { h.focus({ preventScroll: true }); } catch (e) {} }
    busy = false;
    if (pending) { var q = pending; pending = null; go(q); }
  }

  function go(route) {
    if (busy) { pending = route; return; }
    if (current && current.view === route.view && route.view !== 'piece') { setTabs(route.view); window.scrollTo(0, 0); return; }
    if (current && current.view === 'piece' && route.view === 'piece' && current.n === route.n) return;
    if (!current) { reveal(route); return; }
    var old = views[current.view];
    if (reduce) { old.hidden = true; reveal(route); return; }
    busy = true;
    old.classList.add('leaving');
    setTimeout(function () { old.hidden = true; old.classList.remove('leaving'); reveal(route); }, 340);
  }

  window.addEventListener('hashchange', function () { go(parse()); });

  /* ---- hidden detail: the moon, drawn as a fine ink crescent, switches day and dusk ---- */
  var moon = document.querySelector('.moon');
  function setDusk(on, remember) {
    document.body.classList.toggle('dusk', on);
    moon.setAttribute('aria-pressed', on ? 'true' : 'false');
    var tc = document.querySelector('meta[name="theme-color"]'); if (tc) tc.setAttribute('content', on ? '#1e252b' : '#f4f0e7');
    if (remember) { try { localStorage.setItem('aivi-dusk', on ? '1' : '0'); } catch (e) {} }
  }
  moon.addEventListener('click', function () { setDusk(!document.body.classList.contains('dusk'), true); });
  try { if (localStorage.getItem('aivi-dusk') === '1') setDusk(true, false); else moon.setAttribute('aria-pressed', 'false'); } catch (e) { moon.setAttribute('aria-pressed', 'false'); }

  /* the mock form never reads, sends or saves anything */
  var msg = document.getElementById('mock-msg');
  document.getElementById('plant-btn').addEventListener('click', function () {
    msg.textContent = 'Not connected yet, so nothing was sent or saved. Thank you for the thought.';
  });

  /* arrow keys or a swipe turn the plates */
  function step(d) {
    var n = current.n + d;
    location.hash = n < 1 ? '#gallery' : n > PIECES.length ? '#possibilities' : '#gallery/' + n;
  }
  document.addEventListener('keydown', function (e) {
    if (!current || current.view !== 'piece') return;
    var t = e.target && e.target.tagName; if (t === 'INPUT' || t === 'TEXTAREA') return;
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  });
  var sx = 0, sy = 0, pv = views.piece;
  pv.addEventListener('touchstart', function (e) { sx = e.changedTouches[0].clientX; sy = e.changedTouches[0].clientY; }, { passive: true });
  pv.addEventListener('touchend', function (e) {
    if (!current || current.view !== 'piece') return;
    var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 70 && Math.abs(dy) < 45) step(dx < 0 ? 1 : -1);
  }, { passive: true });

  /* ---- go ---- */
  renderContents();
  renderBoard();
  Object.keys(views).forEach(function (k) { views[k].hidden = true; });
  go(parse());
  requestAnimationFrame(function () { document.body.classList.remove('is-loading'); });
})();
