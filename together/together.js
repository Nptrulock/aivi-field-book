/* Together walkthrough. Nothing here sends, saves or fetches anything: it only changes what is on screen. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* Sample tag use-counts are made up, for the walkthrough only. Nothing is stored. */
  var TAGS = [
    { t: 'wildflowers', n: 18 },
    { t: 'botanical', n: 16 },
    { t: 'earthy', n: 15 },
    { t: 'moonlight', n: 14 },
    { t: 'ballet', n: 13 },
    { t: 'dancer', n: 12 },
    { t: 'garden', n: 11 },
    { t: 'lakeside', n: 10 },
    { t: 'cozy', n: 9 },
    { t: 'nostalgic', n: 8 },
    { t: 'soft-light', n: 7 },
    { t: "grandma's-kitchen", n: 4 }
  ];
  var PLACES = [
    { t: 'living-room', n: 17 },
    { t: 'gift', n: 15 },
    { t: 'bedroom', n: 13 },
    { t: 'office', n: 11 },
    { t: 'kitchen', n: 10 },
    { t: 'journal-page', n: 9 },
    { t: 'reading-nook', n: 8 },
    { t: 'wedding-gift', n: 7 },
    { t: 'studio-wall', n: 6 },
    { t: 'dance-studio', n: 5 },
    { t: 'above-the-piano', n: 4 },
    { t: 'nursery', n: 3 }
  ];
  function normTag(s) {
    s = String(s || '').toLowerCase().trim().replace(/^#+/, '');
    s = s.replace(/\s+/g, '-').replace(/[^a-z0-9'-]+/g, '');
    return s.replace(/-+/g, '-').replace(/^-|-$/g, '');
  }
  function sizeFor(list, n, min, max) {
    var nums = list.map(function (x) { return x.n; });
    var lo = Math.min.apply(null, nums), hi = Math.max.apply(null, nums);
    var t = hi === lo ? 1 : (n - lo) / (hi - lo);
    return (min + (max - min) * t).toFixed(1) + 'px';
  }
  function renderPublicCloud(el, list, min, max) {
    if (!el) return;
    var rows = list.slice().sort(function (a, b) { return b.n - a.n; });
    el.innerHTML = rows.map(function (x) {
      return '<span class="tag" style="font-size:' + sizeFor(list, x.n, min, max) + '">#' + esc(x.t) + '</span>';
    }).join('');
  }
  function bindPicker(opts) {
    var cloud = opts.cloud, chosenEl = opts.chosen, input = opts.input, add = opts.add, list = opts.tags;
    if (!cloud) return;
    var picked = {};
    (opts.picked || []).forEach(function (t) { picked[t] = 1; });
    function draw() {
      var pop = list.slice().sort(function (a, b) { return b.n - a.n; });
      cloud.innerHTML = pop.map(function (x) {
        var on = picked[x.t] ? 'true' : 'false';
        return '<button type="button" class="tag" data-t="' + esc(x.t) + '" aria-pressed="' + on + '" style="font-size:' + sizeFor(list, x.n, 16, 23) + '">#' + esc(x.t) + '</button>';
      }).join('');
      var known = {};
      pop.forEach(function (x) { known[x.t] = 1; });
      var keys = pop.map(function (x) { return x.t; }).filter(function (t) { return picked[t]; })
        .concat(Object.keys(picked).filter(function (t) { return !known[t]; }));
      if (!keys.length) { chosenEl.hidden = true; chosenEl.innerHTML = ''; return; }
      chosenEl.hidden = false;
      chosenEl.innerHTML = keys.map(function (t) {
        return '<button type="button" class="tag" data-t="' + esc(t) + '" aria-label="Remove #' + esc(t) + '">#' + esc(t) + '</button>';
      }).join('');
    }
    function toggle(t) {
      t = normTag(t); if (!t) return;
      if (picked[t]) delete picked[t]; else picked[t] = 1;
      draw();
    }
    function addFromInput() {
      var t = normTag(input.value); input.value = '';
      if (!t) return;
      picked[t] = 1; draw();
    }
    cloud.addEventListener('click', function (e) { var b = e.target.closest('.tag'); if (b) toggle(b.getAttribute('data-t')); });
    chosenEl.addEventListener('click', function (e) { var b = e.target.closest('.tag'); if (b) toggle(b.getAttribute('data-t')); });
    add.addEventListener('click', addFromInput);
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); addFromInput(); } });
    draw();
  }

  renderPublicCloud($('#wish-cloud'), TAGS, 18, 36);
  renderPublicCloud($('#place-wish-cloud'), PLACES, 16, 24);
  bindPicker({ cloud: $('#tag-cloud'), chosen: $('#chosen'), input: $('#tag-in'), add: $('#tag-add'), tags: TAGS, picked: ['lakeside', 'moonlight', 'nostalgic'] });
  bindPicker({ cloud: $('#place-cloud'), chosen: $('#place-chosen'), input: $('#place-in'), add: $('#place-add'), tags: PLACES, picked: ['reading-nook'] });

    /* chips toggle (read-only ones stay put) */
  $$('.chips').forEach(function (g) {
    g.addEventListener('click', function (e) {
      var b = e.target.closest('.chip'); if (!b || b.classList.contains('ro')) return;
      b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
    });
  });

  /* mock photo area: tapping a slot drops in a soft tile, no file is read */
  var drop = $('#drop');
  if (drop) {
    var tiles = ['tile', 'tile b', 'tile c'], n = 0;
    drop.addEventListener('click', function (e) {
      var s = e.target.closest('.slot'); if (!s) return;
      var t = document.createElement('span'); t.className = tiles[n++ % 3]; t.innerHTML = '<i>your photo</i>'; s.replaceWith(t);
    });
  }

  /* Aivi's three answers to a wish */
  var ans = $('#answers');
  if (ans) {
    var note = $('#note'), qpick = $('#qpick'), qlist = $('#qlist'), sent = $('#sent'), cur = 'plant';
    var body = {
      plant: ['Hi Mara, thank you for this. It stayed with me.', 'I\u2019d love to plant it. There\u2019s no date and no promise, just a seed. I\u2019ll share a private page where you can watch it grow.'],
      no: ['Hi Mara, thank you so much for thinking of me.', 'This one isn\u2019t mine to paint right now, but it means a lot that you asked. I hope you\u2019ll leave another.']
    };
    function question() { var p = $('.chip[aria-pressed=true]', qlist); return p ? p.textContent : ''; }
    function render() {
      var lines;
      if (cur === 'more') lines = ['Hi Mara, thank you for sharing this.', 'Before I decide, one small question: ' + question(), 'A line is plenty. Take your time.'];
      else lines = body[cur];
      note.innerHTML = lines.map(function (l) { return '<p>' + esc(l) + '</p>'; }).join('') + '<p class="sign">\u2014 Aivi</p>';
      qpick.classList.toggle('hide', cur !== 'more'); sent.textContent = '';
    }
    ans.addEventListener('click', function (e) {
      var b = e.target.closest('.ans'); if (!b) return;
      $$('.ans', ans).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      cur = b.getAttribute('data-a'); render();
    });
    qlist.addEventListener('click', function (e) {
      var b = e.target.closest('.chip'); if (!b) return;
      $$('.chip', qlist).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); render();
    });
    $('#send').addEventListener('click', function () { sent.textContent = cur === 'plant' ? 'Sent. Mara\u2019s private page is ready.' : 'Sent, with kindness.'; });
    render();
  }

  /* shared plot: switch whose view, add to the timeline on screen only */
  var vt = $('#vt');
  if (vt) {
    var tl = $('#tline'), line = $('#aivi-line');
    vt.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var v = b.getAttribute('data-v');
      $$('button', vt).forEach(function (x) { x.classList.toggle('soft', x !== b); });
      $('#c-mara').classList.toggle('hide', v !== 'mara'); $('#c-aivi').classList.toggle('hide', v !== 'aivi');
    });
    function add(html) { var li = document.createElement('li'); li.className = 'new'; li.innerHTML = html; tl.insertBefore(li, tl.firstChild); }
    $('#add-insp').addEventListener('click', function () {
      add('<span class="who">Mara</span><span class="tile c" style="aspect-ratio:16/9"><i>your photo</i></span><p class="line">A little more of the lake.</p>');
    });
    $('#add-prog').addEventListener('click', function () {
      var t = line.value.trim();
      add('<span class="who">Aivi</span><div class="ph-img"><img src="img/cabin-flowers.jpg" alt="A detail of wildflowers in front of the cabin." width="760" height="364"></div>' + (t ? '<p class="line">' + esc(t) + '</p>' : ''));
      line.value = '';
    });
    tl.addEventListener('click', function (e) {
      var b = e.target.closest('.react .chip'); if (!b) return;
      $$('.chip', b.parentNode).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
    });
  }

  /* finished */
  var ch = $('#choice');
  if (ch) {
    var msg = { a: 'Lovely. Aivi will send you the price now that it\u2019s done.', b: 'That\u2019s lovely. It will join her gallery, and you\u2019ll always be welcome to look.' };
    ch.addEventListener('click', function (e) {
      var b = e.target.closest('.ans'); if (!b) return;
      $$('.ans', ch).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      $('#cmsg').textContent = msg[b.getAttribute('data-c')];
    });
  }

  /* offer page: the piece comes from the link you tapped */
  var P = { 'books-hydrangea': 'Hydrangea on two books', owl: 'Barn owl', frog: 'Frog under a flower' };
  var pk = $('#pk-title');
  if (pk) {
    var q = (location.search.match(/[?&]p=([\w-]+)/) || [])[1];
    if (q && P[q]) { pk.textContent = P[q]; $('#pk-img').src = '../img/' + q + '.jpg'; }
  }

  /* Aivi's answers to an offer */
  var oa = $('#oans');
  if (oa) {
    var on = $('#onote'), os = $('#osent'), rec = $('#rec'), oc = 'acc';
    var OB = {
      acc: ['Hi Theo, thank you, and yes. I\u2019d love for the owl to come home with you at $75.', null, 'Once that\u2019s done I\u2019ll tell you how I\u2019ll get it to you.'],
      no: ['Hi Theo, thank you so much for the offer.', 'This time I\u2019m going to hold on to this one, but it means a lot that you asked. Beside the piece I\u2019ll show the amount, never your name, so others know what it costs to bring one home.'],
      home: ['Hi Theo, thank you for asking about the owl.', 'It has just found a home, but I\u2019d love for you to see what I paint next.']
    };
    function orender() {
      var l = OB[oc], h = '';
      l.forEach(function (t, i) {
        if (t === null) h += '<p>You can pay here: <span class="ph">payment link</span></p>';
        else h += '<p>' + esc(t) + '</p>';
      });
      on.innerHTML = h + '<p class="sign">\u2014 Aivi</p>';
      rec.textContent = oc === 'no' ? '$60, $85, $75' : '$60, $85'; os.textContent = '';
    }
    oa.addEventListener('click', function (e) {
      var b = e.target.closest('.ans'); if (!b) return;
      $$('.ans', oa).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      oc = b.getAttribute('data-a'); orender();
    });
    $('#osend').addEventListener('click', function () {
      os.textContent = oc === 'acc' ? 'Sent. Theo has the payment link.' : oc === 'no' ? 'Sent, with kindness. The amount joins the record.' : 'Sent.';
    });
    orender();
  }
})();
