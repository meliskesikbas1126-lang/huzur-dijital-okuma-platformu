/* Kurulabilir web uygulaması (PWA): yalnızca internet üzerinden açıldığında etkin.
   Flaştan (file://) açıldığında hiçbir şey yapmaz. */
(function () {
  if (!('serviceWorker' in navigator) || location.protocol !== 'https:' && location.hostname !== 'localhost') return;
  window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () { }); });
})();
