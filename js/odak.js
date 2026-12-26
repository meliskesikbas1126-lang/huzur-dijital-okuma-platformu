/* Odak Modu (Huzur metni ve Sanat şiiri): yalnızca okuma metni ve etkileşimleri görünür.
   Tarayıcının tam ekran özelliğinden bağımsızdır. */
(function () {
  var govde = document.body, acBtnlar = document.querySelectorAll('[data-odak-ac]'), kapatBtn = document.querySelector('[data-odak-kapat]');
  if (!acBtnlar.length || !kapatBtn) return;
  var oncekiKaydirma = 0, sonBtn = null, acilanHash = '';
  function acik() { return govde.classList.contains('odak'); }
  function odakAc(e) {
    sonBtn = e.currentTarget;
    acilanHash = location.hash;
    oncekiKaydirma = window.pageYOffset || 0;
    govde.classList.add('odak');
    window.scrollTo(0, 0);
    try { kapatBtn.focus({ preventScroll: true }); } catch (err) { }
  }
  function odakKapat() {
    if (!acik()) return;
    govde.classList.remove('odak');
    window.scrollTo(0, oncekiKaydirma);
    if (sonBtn) { try { sonBtn.focus({ preventScroll: true }); } catch (err) { } }
    window.scrollTo(0, oncekiKaydirma);
  }
  Array.prototype.forEach.call(acBtnlar, function (b) { b.addEventListener('click', odakAc); });
  kapatBtn.addEventListener('click', odakKapat);
  /* ESC: yalnızca odak modu açıkken ve açıklama paneli kapalıyken odak modunu kapatır.
     Panel açıksa ESC eskisi gibi önce paneli kapatır. */
  window.addEventListener('keydown', function (e) {
    if ((e.key !== 'Escape' && e.key !== 'Esc') || !acik()) return;
    if (document.querySelector('.sayfa.acik .okuma.panelli')) return;
    odakKapat();
  }, true);
  window.addEventListener('hashchange', function () { if (acik() && location.hash !== acilanHash) govde.classList.remove('odak'); });
})();
