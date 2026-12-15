// La mano della hero si avvicina al pulsante mentre si scorre la pagina.
const hero = document.querySelector("[data-hero-scroll]");
const riduciMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (hero && !riduciMovimento) {
  let inAttesa = false;

  const aggiorna = () => {
    // p: 0 = pagina in cima, 1 = scrollato il 60% dell'altezza della hero
    const p = Math.min(Math.max(window.scrollY / (hero.offsetHeight * 0.6), 0), 1);
    hero.style.setProperty("--hero-p", p.toFixed(3));
    inAttesa = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!inAttesa) {
        inAttesa = true;
        requestAnimationFrame(aggiorna);
      }
    },
    { passive: true }
  );

  aggiorna();
}