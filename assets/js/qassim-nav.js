/* سلوك القوائم المنسدلة — خاص بصفحة index-qassim.html فقط.
   toggleDD في الصفحة تفتح وتغلق بالنقر أو اللمس أو Enter (الحالة: ‎.dropdown.show‎).
   هذا الملف يضيف الإغلاق بالنقر خارج القائمة وEsc وخروج التركيز، ويطابق aria-expanded. */
(function(){
  'use strict';
  var nav = document.querySelector('.site-header-stack nav');
  if(!nav) return;

  function openItem(){
    var panel = nav.querySelector('.nav-item > .dropdown.show');
    return panel && panel.parentElement;
  }
  function close(item){
    var btn = item.querySelector('.nav-btn');
    item.querySelector('.dropdown').classList.remove('show');
    btn.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
  }
  function closeIfOutside(target){
    var item = openItem();
    if(item && !item.contains(target)) close(item);
  }

  /* نقرة على قائمة أخرى يتولاها toggleDD، فيبقى التبديل بينهما نقرة واحدة */
  document.addEventListener('click', function(e){
    if(!e.target.closest('.nav-item')) closeIfOutside(e.target);
  }, true);
  /* متصفحات اللمس قد لا ترسل click عند لمس مساحة فارغة */
  document.addEventListener('pointerup', function(e){
    if(e.pointerType !== 'touch' || e.target.closest('nav, a, button, input, [onclick]')) return;
    setTimeout(function(){ closeIfOutside(e.target); }, 350);
  }, true);

  document.addEventListener('keydown', function(e){
    var item = openItem();
    if(e.key !== 'Escape' || !item) return;
    var inside = item.querySelector('.dropdown').contains(document.activeElement);
    close(item);
    /* بعد معالج Escape الموجود في الصفحة، لأنه يزيل التركيز */
    if(inside) setTimeout(function(){ item.querySelector('.nav-btn').focus(); }, 0);
  }, true);
  nav.addEventListener('focusout', function(e){
    if(e.relatedTarget) closeIfOutside(e.relatedTarget);
  });
})();
