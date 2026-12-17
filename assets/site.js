// Language: English unless the visitor picked Vietnamese (remembered) or the link says ?lang=vi.
(function () {
  var root = document.documentElement;
  var asked = new URLSearchParams(location.search).get('lang');
  var saved = null;
  try { saved = localStorage.getItem('lsg-lang'); } catch (e) {}
  set(asked === 'vi' || asked === 'en' ? asked : saved === 'vi' ? 'vi' : 'en');
  function set(l) {
    root.classList.toggle('vi', l === 'vi');
    root.lang = l;
    try { localStorage.setItem('lsg-lang', l); } catch (e) {}
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-lang]');
    if (b) set(b.getAttribute('data-lang'));
  });
})();
