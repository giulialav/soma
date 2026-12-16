// Catalogo: tab delle categorie, filtri, ordinamento e apertura dei filtri su mobile.
// I dati per i filtri sono negli attributi data-* di ogni card (<li data-card ...> in catalogo.html).
(function () {
  // Pezzi che l'utente ha già: per ora sono quelli del carrello (carrello.html).
  // Servono all'interruttore "Compatibile con i miei pezzi".
  const MIEI_PEZZI = ["Mano M1", "Occhi V1"];

  const tabs = Array.from(document.querySelectorAll("[data-tab]"));
  const panels = Array.from(document.querySelectorAll("[data-panel]"));
  const cards = Array.from(document.querySelectorAll("[data-card]"));
  const results = document.querySelector("[data-results]");
  const breadcrumb = document.querySelector("[data-breadcrumb-current]");
  const filterButtons = Array.from(document.querySelectorAll("[data-filter]"));
  const switches = Array.from(document.querySelectorAll("[data-switch]"));
  const priceMin = document.querySelector("[data-price-min]");
  const priceMax = document.querySelector("[data-price-max]");
  const priceMinLabel = document.querySelector("[data-price-min-label]");
  const priceMaxLabel = document.querySelector("[data-price-max-label]");
  const sortSelect = document.querySelector("[data-sort]");
  const activeList = document.querySelector("[data-active-filters]");

  // Ordine originale delle card ("In evidenza")
  cards.forEach((card, i) => (card.dataset.ordine = i));

  /* ---------- Prezzo: limiti presi dalle card ---------- */
  const prezzi = cards.map((c) => Number(c.dataset.prezzo));
  const PREZZO_MIN = Math.floor(Math.min(...prezzi) / 10) * 10;
  const PREZZO_MAX = Math.ceil(Math.max(...prezzi) / 10) * 10;
  [priceMin, priceMax].forEach((input) => {
    input.min = PREZZO_MIN;
    input.max = PREZZO_MAX;
  });
  priceMin.value = PREZZO_MIN;
  priceMax.value = PREZZO_MAX;

  /* ---------- Quale pannello è attivo ---------- */
  function activePanel() {
    return panels.find((p) => !p.hidden) || panels[0];
  }

  /* ---------- Filtri: una card resta visibile se rispetta tutto ---------- */
  function selected(gruppo) {
    return filterButtons
      .filter((b) => b.dataset.gruppo === gruppo && b.getAttribute("aria-pressed") === "true")
      .map((b) => b.dataset.filter);
  }

  function matches(card) {
    // Nello stesso gruppo basta una scelta (Mani O Occhi); fra gruppi diversi servono tutte
    const parti = selected("parte");
    if (parti.length && !parti.includes(card.dataset.parte)) return false;

    const funzioni = selected("funzione");
    const funzioniCard = card.dataset.funzione.split(" ").filter(Boolean);
    if (funzioni.length && !funzioni.some((f) => funzioniCard.includes(f))) return false;

    const prezzo = Number(card.dataset.prezzo);
    if (prezzo < Number(priceMin.value) || prezzo > Number(priceMax.value)) return false;

    for (const s of switches) {
      if (!s.checked) continue;
      if (s.dataset.switch === "compatibile") {
        const pezzi = card.dataset.compatibile.split("|").filter(Boolean);
        if (!pezzi.some((p) => MIEI_PEZZI.includes(p))) return false;
      } else if (card.dataset[s.dataset.switch] !== "true") {
        return false;
      }
    }
    return true;
  }

  /* ---------- Aggiorna tutto: card, conteggi, risultati, filtri attivi ---------- */
  // Pagina mostrata in ogni pannello che ha la paginazione (Pacchetti IA)
  const pagina = new Map(panels.map((p) => [p, 1]));

  // keepPage: true quando si cambia pagina; ogni filtro o ordinamento riporta a pagina 1
  function update(keepPage) {
    // Prezzo: le maniglie non si incrociano
    if (Number(priceMin.value) > Number(priceMax.value)) priceMin.value = priceMax.value;
    priceMinLabel.textContent = "€ " + priceMin.value;
    priceMaxLabel.textContent = "€ " + priceMax.value;

    panels.forEach((panel) => {
      const grid = panel.querySelector("[data-grid]");
      const items = Array.from(grid.querySelectorAll("[data-card]"));
      const trovate = items.filter(matches);
      items.forEach((card) => (card.hidden = !trovate.includes(card)));

      // Paginazione: mostra solo le card della pagina scelta
      const nav = panel.querySelector("[data-pagination]");
      if (nav) {
        const perPagina = Number(nav.dataset.perPage);
        const pagine = Math.max(1, Math.ceil(trovate.length / perPagina));
        if (keepPage !== true) pagina.set(panel, 1);
        const corrente = Math.min(pagina.get(panel), pagine);
        pagina.set(panel, corrente);
        trovate.forEach((card, i) => (card.hidden = Math.floor(i / perPagina) + 1 !== corrente));
        renderPagination(panel, nav, pagine, corrente, trovate.length);
      }

      panel.querySelector("[data-empty]").hidden = trovate.length > 0;
      grid.hidden = trovate.length === 0;
      if (panel === activePanel()) {
        results.textContent = trovate.length + (trovate.length === 1 ? " risultato" : " risultati");
      }
    });

    // Quantità accanto a ogni parte del corpo: card di quella parte nel tab attivo
    const items = Array.from(activePanel().querySelectorAll("[data-card]"));
    filterButtons
      .filter((b) => b.dataset.gruppo === "parte")
      .forEach((b) => {
        b.querySelector("[data-count]").textContent = items.filter((c) => c.dataset.parte === b.dataset.filter).length;
      });

    renderActive();
  }

  /* ---------- Paginazione: ‹ 1 2 › ---------- */
  function renderPagination(panel, nav, pagine, corrente, totale) {
    nav.replaceChildren();
    // Senza risultati la paginazione sparisce; con una sola pagina resta (arriveranno altri pacchetti)
    nav.hidden = totale === 0;

    function pageButton(text, numero, label) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "soma-page";
      button.textContent = text;
      if (label) button.setAttribute("aria-label", label);
      if (numero === corrente && !label) button.setAttribute("aria-current", "page");
      if (numero < 1 || numero > pagine) {
        button.setAttribute("aria-disabled", "true");
      } else {
        button.addEventListener("click", () => {
          if (numero === corrente) return;
          pagina.set(panel, numero);
          update(true);
          // Torna all'inizio delle card, sotto i tab
          document.getElementById("categorie").scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
      nav.append(button);
    }

    pageButton("‹", corrente - 1, "Pagina precedente");
    for (let n = 1; n <= pagine; n++) pageButton(String(n), n);
    pageButton("›", corrente + 1, "Pagina successiva");
  }

  /* ---------- Ordinamento ---------- */
  function sort() {
    const mode = sortSelect.value;
    panels.forEach((panel) => {
      const grid = panel.querySelector("[data-grid]");
      Array.from(grid.querySelectorAll("[data-card]"))
        .sort((a, b) => {
          if (mode === "prezzo-su") return a.dataset.prezzo - b.dataset.prezzo;
          if (mode === "prezzo-giu") return b.dataset.prezzo - a.dataset.prezzo;
          return a.dataset.ordine - b.dataset.ordine;
        })
        .forEach((card) => grid.append(card));
    });
    update();
  }

  /* ---------- Filtri attivi (chip con la ×) ---------- */
  function chip(text, onRemove) {
    const li = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "soma-pill h-[24px] gap-[14px] px-[11px] text-[11px]";
    button.setAttribute("aria-pressed", "true");
    button.setAttribute("aria-label", "Togli il filtro " + text);
    button.innerHTML = text + ' <span aria-hidden="true" class="text-[9px]">×</span>';
    button.addEventListener("click", () => {
      onRemove();
      update();
    });
    li.append(button);
    activeList.append(li);
  }

  const NOMI_INTERRUTTORI = { ia: "Pacchetto IA incluso", compatibile: "Compatibile", rapida: "Consegna rapida" };

  function renderActive() {
    activeList.replaceChildren();
    filterButtons.forEach((b) => {
      if (b.getAttribute("aria-pressed") === "true") {
        chip(b.dataset.filter, () => b.setAttribute("aria-pressed", "false"));
      }
    });
    if (Number(priceMin.value) > PREZZO_MIN || Number(priceMax.value) < PREZZO_MAX) {
      chip("€ " + priceMin.value + "–" + priceMax.value, () => {
        priceMin.value = PREZZO_MIN;
        priceMax.value = PREZZO_MAX;
      });
    }
    switches.forEach((s) => {
      if (s.checked) chip(NOMI_INTERRUTTORI[s.dataset.switch], () => (s.checked = false));
    });
  }

  /* ---------- Eventi dei filtri ---------- */
  filterButtons.forEach((b) => {
    b.addEventListener("click", () => {
      b.setAttribute("aria-pressed", String(b.getAttribute("aria-pressed") !== "true"));
      update();
    });
  });

  priceMin.addEventListener("input", update);
  priceMax.addEventListener("input", () => {
    if (Number(priceMax.value) < Number(priceMin.value)) priceMax.value = priceMin.value;
    update();
  });
  switches.forEach((s) => s.addEventListener("change", update));
  sortSelect.addEventListener("change", sort);

  // "Azzera tutto" (in alto) e "Azzera i filtri" (quando non ci sono risultati)
  document.querySelectorAll("[data-filters-reset]").forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((b) => b.setAttribute("aria-pressed", "false"));
      priceMin.value = PREZZO_MIN;
      priceMax.value = PREZZO_MAX;
      switches.forEach((s) => (s.checked = false));
      update();
    });
  });

  // Apri/chiudi ogni gruppo di filtri con il pulsante "–"
  document.querySelectorAll("[data-collapse]").forEach((button) => {
    const target = document.getElementById(button.getAttribute("aria-controls"));
    const label = button.getAttribute("aria-label").replace("Nascondi ", "");
    button.addEventListener("click", () => {
      const open = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!open));
      button.setAttribute("aria-label", (open ? "Mostra " : "Nascondi ") + label);
      button.textContent = open ? "+" : "–";
      target.hidden = open;
    });
  });

  /* ---------- Tab: Componenti / Pacchetti IA ---------- */
  function showTab(name, focus) {
    const tab = tabs.find((t) => t.dataset.tab === name);
    if (!tab) return;
    tabs.forEach((t) => {
      const active = t === tab;
      t.setAttribute("aria-selected", String(active));
      t.tabIndex = active ? 0 : -1;
      t.classList.toggle("font-display", active);
      t.classList.toggle("font-bold", active);
    });
    panels.forEach((panel) => {
      panel.hidden = panel.dataset.panel !== name;
      if (!panel.hidden) breadcrumb.textContent = panel.dataset.breadcrumb;
    });
    update();
    if (focus) tab.focus();
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => {
      showTab(tab.dataset.tab);
      history.replaceState(null, "", "#" + tab.dataset.tab);
    });
    // Frecce sinistra/destra per passare da un tab all'altro
    tab.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      const next = tabs[(i + (event.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
      showTab(next.dataset.tab, true);
      history.replaceState(null, "", "#" + next.dataset.tab);
    });
  });

  /* ---------- Filtri su mobile ---------- */
  const toggle = document.querySelector("[data-filters-toggle]");
  const aside = document.getElementById("filtri");
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    toggle.textContent = open ? "Mostra i filtri" : "Nascondi i filtri";
    aside.classList.toggle("hidden", open);
  });

  // Avvio: apre il tab indicato nell'indirizzo (catalogo.html#pacchetti-ia), altrimenti Componenti
  showTab(location.hash.slice(1) || "componenti");
  if (!tabs.some((t) => t.getAttribute("aria-selected") === "true")) showTab("componenti");
})();
