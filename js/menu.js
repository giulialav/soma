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
