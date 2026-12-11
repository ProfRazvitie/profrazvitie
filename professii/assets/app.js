/* Справочник по профессиям — общий скрипт */
(function () {
  'use strict';

  var each = function (list, fn) { Array.prototype.forEach.call(list, fn); };

  /* ---------- оглавление строится из документа ---------- */
  var toc = document.getElementById('toc');
  if (toc && !toc.querySelector('ul')) {
    var ul = document.createElement('ul');
    ul.className = 'toc';

    each(document.querySelectorAll('.doc .doc-section'), function (sec) {
      var h2 = sec.querySelector('h2');
      if (!h2 || !sec.id) return;

      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = '#' + sec.id;

      var num = h2.querySelector('.num');
      if (num) {
        var n = document.createElement('span');
        n.className = 'n';
        n.textContent = num.textContent;
        a.appendChild(n);
        a.appendChild(document.createTextNode(h2.textContent.replace(num.textContent, '').trim()));
      } else {
        a.textContent = h2.textContent.trim();
      }
      li.appendChild(a);
      ul.appendChild(li);

      each(sec.querySelectorAll('h3[id]'), function (h3) {
        var sli = document.createElement('li');
        sli.className = 'sub';
        var sa = document.createElement('a');
        sa.href = '#' + h3.id;
        sa.textContent = h3.textContent.trim();
        sli.appendChild(sa);
        ul.appendChild(sli);
      });
    });

    toc.appendChild(ul);
  }

  /* ---------- прогресс чтения ---------- */
  var bar = document.querySelector('.progress');
  if (bar) {
    var onScroll = function () {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      bar.style.width = max > 0 ? (h.scrollTop / max) * 100 + '%' : '0';
    };
    document.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- подсветка текущего раздела ---------- */
  var links = Array.prototype.slice.call(document.querySelectorAll('.toc a[href^="#"]'));
  if (links.length && 'IntersectionObserver' in window) {
    var map = {};
    links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });

    var visible = {};
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        visible[e.target.id] = e.isIntersecting ? e.intersectionRatio : 0;
      });
      var best = null, bestVal = 0.01;
      Object.keys(visible).forEach(function (id) {
        if (visible[id] > bestVal) { bestVal = visible[id]; best = id; }
      });
      if (best && map[best]) {
        links.forEach(function (a) { a.classList.remove('active'); });
        map[best].classList.add('active');
      }
    }, { rootMargin: '-90px 0px -65% 0px', threshold: [0, 0.15, 0.5, 1] });

    each(document.querySelectorAll('.doc-section[id], h3[id]'), function (t) { io.observe(t); });
  }

  /* ---------- мобильное меню ---------- */
  var btn = document.querySelector('.menu-btn');
  var side = document.querySelector('.sidebar');
  if (btn && side) {
    btn.addEventListener('click', function () { side.classList.toggle('open'); });
    side.addEventListener('click', function (e) {
      if (e.target.closest('a')) side.classList.remove('open');
    });
  }

  /* ---------- поиск по профессиям на главной ---------- */
  var input = document.getElementById('prof-search');
  if (input) {
    var items = Array.prototype.slice.call(document.querySelectorAll('.prof-list li'));
    input.addEventListener('input', function () {
      var q = input.value.trim().toLowerCase();
      items.forEach(function (li) {
        var hay = (li.dataset.search || li.textContent).toLowerCase();
        li.style.display = !q || hay.indexOf(q) !== -1 ? '' : 'none';
      });
    });
  }

  /* ---------- печать ---------- */
  each(document.querySelectorAll('[data-print]'), function (b) {
    b.addEventListener('click', function () { window.print(); });
  });
})();
