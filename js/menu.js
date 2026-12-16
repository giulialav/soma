// Pagina attiva nell'header: la voce della pagina in cui sei resta sottolineata
// (stile in src/input.css, .soma-nav-attiva). Così l'header resta identico in tutte le pagine.
(function () {
  const pagina = location.pathname.split("/").pop() || "index.html";
  // Pagine che non sono nel menu: si accende la voce a cui appartengono
  const sezione = {
    "spedizione.html": "carrello.html",
    "pagamento.html": "carrello.html",
    "conferma.html": "carrello.html",
    "prodotto-mano.html": "catalogo.html",
  };
  const voce = sezione[pagina] || pagina;
  // Solo le voci di testo dei menu (desktop e mobile), non il logo né l'icona del carrello su mobile
  document.querySelectorAll('header nav ul a[href="' + voce + '"]').forEach((link) => {
    link.classList.add("soma-nav-attiva");
    // Per chi usa un lettore di schermo: "pagina attuale" solo sulla pagina vera, non sulla sezione
    if (voce === pagina) link.setAttribute("aria-current", "page");
  });
})();

// Apertura e chiusura del menu mobile nell'header.
(function () {
  const toggle = document.querySelector("[data-menu-toggle]");
  if (!toggle) return;
  const menu = document.getElementById(toggle.getAttribute("aria-controls"));
  if (!menu) return;

  function setOpen(open) {
    menu.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Chiudi il menu" : "Apri il menu");
  }

  toggle.addEventListener("click", () => setOpen(menu.hidden));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !menu.hidden) {
      setOpen(false);
      toggle.focus();
    }
  });

  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) setOpen(false);
  });

  // Il menu mobile non esiste su desktop: lo chiude se la finestra si allarga.
  window.matchMedia("(min-width: 64rem)").addEventListener("change", (event) => {
    if (event.matches) setOpen(false);
  });
})();
