// Cambia l'immagine grande quando si clicca una miniatura
const principale = document.querySelector("[data-galleria-principale]");
const miniature = document.querySelectorAll("[data-galleria-miniatura]");

miniature.forEach(function (miniatura) {
  miniatura.addEventListener("click", function () {
    principale.src = miniatura.dataset.grande;
    principale.alt = miniatura.dataset.alt;

    miniature.forEach(function (altra) {
      altra.setAttribute("aria-pressed", "false");
    });
    miniatura.setAttribute("aria-pressed", "true");
  });
});