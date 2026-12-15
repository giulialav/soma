// Catalogo: tab delle categorie, filtri (solo stato visivo) e apertura dei filtri su mobile.
(function () {
  /* ---------- Tab: Componenti / Pacchetti IA ---------- */
  const tabs = Array.from(document.querySelectorAll("[data-tab]"));
  const panels = document.querySelectorAll("[data-panel]");
  const results = document.querySelector("[data-results]");
  const breadcrumb = document.querySelector("[data-breadcrumb-current]");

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
      const active = panel.dataset.panel === name;
      panel.hidden = !active;
      if (active) {
        results.textContent = panel.dataset.resultsCount;
        breadcrumb.textContent = panel.dataset.breadcrumb;
      }
    });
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

  // Apre il tab indicato nell'indirizzo: catalogo.html#pacchetti-ia
  const fromHash = location.hash.slice(1);
  if (fromHash) showTab(fromHash);

  /* ---------- Filtri ---------- */
  // I filtri cambiano solo il loro stato e l'elenco dei filtri attivi:
  // le card non vengono filtrate, perché nel mockup restano tutte visibili.
  const filterButtons = document.querySelectorAll("[data-filter]");
  const activeList = document.querySelector("[data-active-filters]");

  function renderActive() {
    activeList.replaceChildren();
    filterButtons.forEach((button) => {
      if (button.getAttribute("aria-pressed") !== "true") return;
      const name = button.dataset.filter;
      const li = document.createElement("li");
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "soma-pill h-[24px] gap-[14px] px-[11px] text-[11px]";
      chip.setAttribute("aria-pressed", "true");
      chip.setAttribute("aria-label", "Togli il filtro " + name);
      chip.innerHTML = name + ' <span aria-hidden="true" class="text-[9px]">×</span>';
      chip.addEventListener("click", () => {
        button.setAttribute("aria-pressed", "false");
        renderActive();
      });
      li.append(chip);
      activeList.append(li);
    });
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const pressed = button.getAttribute("aria-pressed") === "true";
      button.setAttribute("aria-pressed", String(!pressed));
      renderActive();
    });
  });

  // Prezzo: le due maniglie non si possono incrociare
  const priceMin = document.querySelector("[data-price-min]");
  const priceMax = document.querySelector("[data-price-max]");
  priceMin.addEventListener("input", () => {
    if (+priceMin.value > +priceMax.value) priceMin.value = priceMax.value;
  });
  priceMax.addEventListener("input", () => {
    if (+priceMax.value < +priceMin.value) priceMax.value = priceMin.value;
  });

  // Azzera tutto: toglie filtri, riporta il prezzo agli estremi e spegne gli interruttori
  document.querySelector("[data-filters-reset]").addEventListener("click", () => {
    filterButtons.forEach((button) => button.setAttribute("aria-pressed", "false"));
    priceMin.value = priceMin.min;
    priceMax.value = priceMax.max;
    document.querySelectorAll("#filtri .soma-switch").forEach((s) => (s.checked = false));
    renderActive();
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

  renderActive();

  /* ---------- Filtri su mobile ---------- */
  const toggle = document.querySelector("[data-filters-toggle]");
  const aside = document.getElementById("filtri");
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    toggle.textContent = open ? "Mostra i filtri" : "Nascondi i filtri";
    aside.classList.toggle("hidden", open);
  });
})();
