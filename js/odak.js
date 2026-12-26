/* Şiir Odak Modu: yalnızca "Sanat" şiiri ve etkileşimleri görünür.
   Tarayıcının tam ekran özelliğinden bağımsızdır. */
(function () {
  var govde = document.body, ac = document.querySelector('[data-odak-ac]'), kapatBtn = document.querySelector('[data-odak-kapat]');
  if (!ac || !kapatBtn) return;
  var oncekiKaydirma = 0;
  function acik() { return govde.classList.contains('odak'); }
  function odakAc() {
    oncekiKaydirma = window.pageYOffset || 0;
    govde.classList.add('odak');
    window.scrollTo(0, 0);
    try { kapatBtn.focus({ preventScroll: true }); } catch (e) { }
  }
  function odakKapat() {
    if (!acik()) return;
    govde.classList.remove('odak');
    window.scrollTo(0, oncekiKaydirma);
    try { ac.focus({ preventScroll: true }); } catch (e) { }
    window.scrollTo(0, oncekiKaydirma);
  }
  ac.addEventListener('click', odakAc);
  kapatBtn.addEventListener('click', odakKapat);
  /* ESC: yalnızca odak modu açıkken ve açıklama paneli kapalıyken odak modunu kapatır.
     Panel açıksa ESC eskisi gibi önce paneli kapatır. */
  window.addEventListener('keydown', function (e) {
    if ((e.key !== 'Escape' && e.key !== 'Esc') || !acik()) return;
    if (document.querySelector('#sanat-okuma-alan.panelli')) return;
    odakKapat();
  }, true);
  window.addEventListener('hashchange', function () { if (acik() && location.hash !== '#sanat-okuma') { govde.classList.remove('odak'); } });
})();
