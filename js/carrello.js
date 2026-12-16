// Carrello: quantità +/−, "Rimuovi" e pallini del carosello "Ti potrebbe servire".
document.querySelectorAll('[data-quantita]').forEach(function (box) {
  var out = box.querySelector('output');
  box.querySelector('[data-meno]').addEventListener('click', function () {
    out.value = Math.max(1, Number(out.value) - 1);
  });
  box.querySelector('[data-piu]').addEventListener('click', function () {
    out.value = Math.min(9, Number(out.value) + 1);
  });
});

document.querySelectorAll('[data-rimuovi]').forEach(function (btn) {
  btn.addEventListener('click', function () {
    btn.closest('[data-articolo]').remove();
  });
});

var carosello = document.querySelector('[data-carosello]');
var pallini = document.querySelectorAll('[data-pallini] span');
if (carosello && pallini.length) {
  carosello.addEventListener('scroll', function () {
    var passo = carosello.firstElementChild.offsetWidth + 12;
    var attivo = Math.min(pallini.length - 1, Math.round(carosello.scrollLeft / passo));
    pallini.forEach(function (p, i) {
      p.classList.toggle('bg-primary', i === attivo);
      p.classList.toggle('bg-primary/22', i !== attivo);
    });
  }, { passive: true });
}
