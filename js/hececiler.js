/* Beş Hececiler bölümü: aç / kapat */
(function () {
  var p = document.getElementById('hececiler'); if (!p) return;
  var son = null;
  function ac(e) { if (e) e.preventDefault(); son = e && e.currentTarget; p.hidden = false; document.body.style.overflow = 'hidden'; p.querySelector('.hece-kapat').focus(); }
  function kapat() { p.hidden = true; document.body.style.overflow = ''; if (son) son.focus(); }
  Array.prototype.forEach.call(document.querySelectorAll('[data-hece-ac]'), function (b) { b.addEventListener('click', ac); });
  p.querySelector('[data-hece-kapat]').addEventListener('click', kapat);
  p.addEventListener('click', function (e) { if (e.target === p) kapat(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !p.hidden) kapat(); });
  window.addEventListener('hashchange', function () { if (!p.hidden) kapat(); });
})();
