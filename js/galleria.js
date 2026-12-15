// Galleria prodotto: il colore e la vista scelti decidono quale immagine mostrare.
// Acqua (colore di partenza):  mano-1.jpeg, mano-2.jpeg ...
// Notte:                       mano-1-notte.jpeg, mano-2-notte.jpeg ...
const cartella = "assets/img/prodotto/";
const estensione = ".jpeg";

const principale = document.querySelector("[data-galleria-principale]");
const miniature = document.querySelectorAll("[data-galleria-miniatura]");
const colori = document.querySelectorAll('input[name="colore"]');

// Parte dal colore che è selezionato nella pagina (anche dopo un ricaricamento)
const scelto = document.querySelector('input[name="colore"]:checked');
let suffisso = scelto ? scelto.dataset.suffisso : "";
let vista = "1";

function percorso(numeroVista) {
  return cartella + "mano-" + numeroVista + suffisso + estensione;
}

function aggiorna() {
  principale.src = percorso(vista);

  miniature.forEach(function (miniatura) {
    const numero = miniatura.dataset.vista;
    miniatura.querySelector("img").src = percorso(numero);

    if (numero === vista) {
      miniatura.setAttribute("aria-pressed", "true");
      principale.alt = miniatura.dataset.alt;
    } else {
      miniatura.setAttribute("aria-pressed", "false");
    }
  });
}

miniature.forEach(function (miniatura) {
  miniatura.addEventListener("click", function () {
    vista = miniatura.dataset.vista;
    aggiorna();
  });
});

colori.forEach(function (radio) {
  radio.addEventListener("change", function () {
    suffisso = radio.dataset.suffisso;
    aggiorna();
  });
});

// Allinea subito la galleria con il colore selezionato
aggiorna();