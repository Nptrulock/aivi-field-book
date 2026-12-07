/* Together walkthrough. Nothing here sends, saves or fetches anything: it only changes what is on screen. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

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
