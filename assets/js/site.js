// Профразвитие — общий скрипт сайта: мобильное меню.
(function () {
  var header = document.getElementById('header');
  if (!header) return;

  var toggle = header.querySelector('.nav-toggle');
  if (!toggle) return;

  function close() {
    header.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }

  toggle.addEventListener('click', function () {
    var open = header.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  header.addEventListener('click', function (e) {
    if (e.target.closest('.site-nav a')) close();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') close();
  });
})();
