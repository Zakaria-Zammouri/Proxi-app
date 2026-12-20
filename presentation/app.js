/* Proxi App × Scrum — navigation, notes orateur, plein écran, compteurs */
(function () {
  'use strict';

  var stage = document.getElementById('stage');
  var slides = Array.prototype.slice.call(document.querySelectorAll('.slide'));
  var total = slides.length;
  var dotsWrap = document.getElementById('dots');
  var curNum = document.getElementById('curNum');
  var totalNum = document.getElementById('totalNum');
  if (totalNum) totalNum.textContent = String(total).padStart(2, '0');
  var progressFill = document.getElementById('progressFill');
  var notesPanel = document.getElementById('notesPanel');
  var notesBody = document.getElementById('notesBody');
  var notesTitle = document.getElementById('notesTitle');

  var params = new URLSearchParams(window.location.search);
  var still = params.has('still') && params.get('still') !== '0';
  if (still) document.body.classList.add('still');

  var current = -1;
  var countToken = 0;
  var notesOpen = false;

  /* ---------- Dots ---------- */
  slides.forEach(function (slide, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'dot';
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-label', 'Slide ' + (i + 1) + ' — ' + (slide.dataset.title || ''));
    b.addEventListener('click', function () { goTo(i); });
    dotsWrap.appendChild(b);
  });
  var dots = Array.prototype.slice.call(dotsWrap.children);

  /* ---------- Scale 16:9 stage to viewport ---------- */
  function fit() {
    var s = Math.min(window.innerWidth / 1600, window.innerHeight / 900);
    stage.style.setProperty('--scale', String(s));
  }
  window.addEventListener('resize', fit);
  fit();

  /* ---------- Counters (statistiques du backlog) ---------- */
  function runCounters(slide) {
    var els = Array.prototype.slice.call(slide.querySelectorAll('[data-count]'));
    if (!els.length) return;
    var token = ++countToken;
    if (still) {
      els.forEach(function (el) { el.textContent = el.dataset.count; });
      return;
    }
    els.forEach(function (el) { el.textContent = '0'; });
    var t0 = performance.now() + 520;
    var dur = 820;
    function tick(now) {
      if (token !== countToken) return;
      var done = true;
      els.forEach(function (el, i) {
        var target = parseInt(el.dataset.count, 10) || 0;
        var start = t0 + i * 110;
        var p = Math.min(1, Math.max(0, (now - start) / dur));
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = String(Math.round(target * eased));
        if (p < 1) done = false;
      });
      if (!done) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ---------- Notes orateur ---------- */
  function updateNotes(slide, index) {
    notesTitle.textContent = 'Notes orateur · Slide ' + String(index + 1).padStart(2, '0') + ' — ' + (slide.dataset.title || '');
    notesBody.textContent = slide.dataset.note || '';
  }
  function toggleNotes(force) {
    notesOpen = typeof force === 'boolean' ? force : !notesOpen;
    notesPanel.classList.toggle('open', notesOpen);
    notesPanel.setAttribute('aria-hidden', notesOpen ? 'false' : 'true');
  }

  /* ---------- Navigation ---------- */
  function goTo(index, opts) {
    opts = opts || {};
    index = Math.max(0, Math.min(total - 1, index));
    if (index === current && !opts.force) return;
    var old = current >= 0 ? slides[current] : null;
    var next = slides[index];
    if (old) old.classList.remove('active');
    current = index;

    /* force les animations à redémarrer même si l'onglet était inactif */
    void next.offsetWidth;
    next.classList.add('active');

    stage.dataset.theme = next.dataset.theme || 'light';
    curNum.textContent = String(index + 1).padStart(2, '0');
    dots.forEach(function (d, i) {
      d.classList.toggle('active', i === index);
      d.setAttribute('aria-selected', i === index ? 'true' : 'false');
    });
    if (progressFill) progressFill.style.transform = 'scaleX(' + ((index + 1) / total) + ')';
    updateNotes(next, index);
    runCounters(next);

    if (!opts.silent) {
      try {
        history.replaceState(null, '', window.location.pathname + window.location.search + '#' + (index + 1));
      } catch (e) { /* file:// peut refuser replaceState sur certains navigateurs */ }
    }
  }
  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }

  /* ---------- Clavier ---------- */
  document.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var key = e.key;
    if (key === 'ArrowRight' || key === 'ArrowDown' || key === ' ' || key === 'Spacebar' || key === 'PageDown') {
      e.preventDefault(); next();
    } else if (key === 'ArrowLeft' || key === 'ArrowUp' || key === 'PageUp') {
      e.preventDefault(); prev();
    } else if (key === 'Home') {
      e.preventDefault(); goTo(0);
    } else if (key === 'End') {
      e.preventDefault(); goTo(total - 1);
    } else if (key === 'n' || key === 'N') {
      e.preventDefault(); toggleNotes();
    } else if (key === 'Escape') {
      if (notesOpen) toggleNotes(false);
    } else if (key === 'f' || key === 'F') {
      e.preventDefault(); toggleFullscreen();
    }
  });

  /* ---------- Plein écran ---------- */
  function toggleFullscreen() {
    var doc = document;
    var el = doc.documentElement;
    var fsEl = doc.fullscreenElement || doc.webkitFullscreenElement;
    if (!fsEl) {
      var req = el.requestFullscreen || el.webkitRequestFullscreen;
      if (req) { try { var p = req.call(el); if (p && p.catch) p.catch(function () {}); } catch (e) {} }
    } else {
      var exit = doc.exitFullscreen || doc.webkitExitFullscreen;
      if (exit) { try { var q = exit.call(doc); if (q && q.catch) q.catch(function () {}); } catch (e) {} }
    }
  }

  /* ---------- Tactile / swipe ---------- */
  var startX = 0, startY = 0, tracking = false;
  stage.addEventListener('pointerdown', function (e) {
    if (e.target.closest('button, a, .notes-panel')) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    tracking = true; startX = e.clientX; startY = e.clientY;
  });
  stage.addEventListener('pointerup', function (e) {
    if (!tracking) return;
    tracking = false;
    var dx = e.clientX - startX;
    var dy = e.clientY - startY;
    if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) next(); else prev();
    }
  });
  stage.addEventListener('pointercancel', function () { tracking = false; });

  /* ---------- Hash ---------- */
  window.addEventListener('hashchange', function () {
    var n = parseInt(window.location.hash.replace('#', ''), 10);
    if (n >= 1 && n <= total) goTo(n - 1, { silent: true });
  });

  /* ---------- Démarrage ---------- */
  var initial = parseInt(params.get('slide') || '1', 10);
  if (!params.has('slide')) {
    var hn = parseInt(window.location.hash.replace('#', ''), 10);
    if (hn >= 1 && hn <= total) initial = hn;
  }
  if (!(initial >= 1 && initial <= total)) initial = 1;
  goTo(initial - 1, { force: true });

  /* API debug / intégration */
  window.proxiDeck = { goTo: goTo, next: next, prev: prev, toggleNotes: toggleNotes, total: total };
})();
