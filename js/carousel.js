// Carosello riutilizzabile: galleria foto e recensioni.
// Ogni carosello è un blocco con l'attributo data-carousel.
// Opzioni: data-carousel-start="1" (card iniziale), data-carousel-fade (sfuma le non attive).

const caroselli = document.querySelectorAll("[data-carousel]");

caroselli.forEach((blocco) => {
  const pista = blocco.querySelector("[data-carousel-track]");
  const slide = pista.querySelectorAll(".carousel-item");
  const btnPrev = blocco.querySelector("[data-carousel-prev]");
  const btnNext = blocco.querySelector("[data-carousel-next]");
  const pallini = blocco.querySelectorAll("[data-carousel-dot]");
  const sfuma = blocco.hasAttribute("data-carousel-fade");

  let corrente = Number(blocco.dataset.carouselStart ?? 0);

  // Di quanto scorrere la pista per centrare la card "indice"
  function posizione(indice) {
    const s = slide[indice];
    return s.offsetLeft - pista.offsetLeft - (pista.clientWidth - s.offsetWidth) / 2;
  }

  // Aggiorna i pallini e (se richiesto) sfuma le card non attive
  function aggiornaStato() {
    pallini.forEach((pallino, i) => {
      pallino.classList.toggle("bg-primary", i === corrente);
      pallino.classList.toggle("bg-secondary", i !== corrente);
    });
    if (sfuma) {
      slide.forEach((s, i) => s.classList.toggle("opacity-50", i !== corrente));
    }
  }

  function vaiA(indice) {
    if (indice < 0) indice = slide.length - 1;
    if (indice >= slide.length) indice = 0;
    corrente = indice;
    pista.scrollTo({ left: posizione(indice), behavior: "smooth" });
    aggiornaStato();
  }

  btnPrev?.addEventListener("click", () => vaiA(corrente - 1));
  btnNext?.addEventListener("click", () => vaiA(corrente + 1));
  pallini.forEach((pallino, i) => {
    pallino.addEventListener("click", () => vaiA(i));
  });

  // Quando si scorre col dito o col trackpad: trova la card più vicina al centro
  pista.addEventListener("scroll", () => {
    const centroPista = pista.scrollLeft + pista.clientWidth / 2;
    let piuVicina = 0;
    let distanzaMinima = Infinity;
    slide.forEach((s, i) => {
      const centroSlide = s.offsetLeft - pista.offsetLeft + s.offsetWidth / 2;
      const distanza = Math.abs(centroSlide - centroPista);
      if (distanza < distanzaMinima) {
        distanzaMinima = distanza;
        piuVicina = i;
      }
    });
    if (piuVicina !== corrente) {
      corrente = piuVicina;
      aggiornaStato();
    }
  });

  // Stato iniziale
  pista.scrollLeft = posizione(corrente);
  aggiornaStato();
});