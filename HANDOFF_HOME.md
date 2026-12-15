# Passaggio di consegne — Home SOMA 2050

Documento per riprendere lo sviluppo della Home sul branch `feature/home-soma`.
Ultimo aggiornamento: 14 dicembre 2026.

---

## 1. Obiettivo del progetto

SOMA 2050 è un e-commerce immaginario ambientato nel 2050 che vende singole parti robotiche intelligenti (mani, occhi, bocche, teste…) e "pacchetti IA" che insegnano nuovi compiti ai componenti, senza dover acquistare un robot intero.
Il sito va costruito in HTML semantico seguendo i mockup del file Figma del gruppo (vedi §9).

## 2. Tecnologie

| Strumento | Versione (da `package.json` / build) | Uso |
|---|---|---|
| HTML | — | Pagine statiche, nessun framework |
| JavaScript | vanilla | Solo dove serve (oggi: menu mobile) |
| Tailwind CSS | 4.3.5 (`tailwindcss`, `@tailwindcss/cli`) | Stili, compilati da `src/input.css` a `dist/output.css` |
| DaisyUI | 5.8.3 | Componenti base (`btn`, tema `soma`) |
| Google Fonts | — | Space Grotesk e DM Sans (serve connessione Internet) |

Non ci sono altri framework né dipendenze runtime.

## 3. Struttura delle cartelle

```
soma/
├── index.html               Home (unica pagina esistente)
├── src/input.css            Sorgente CSS: tema, token, componenti SOMA
├── dist/output.css          CSS compilato (tracciato in Git, vedi §10)
├── js/menu.js               Apertura/chiusura menu mobile
├── assets/img/home/         Immagini della Home + README con l'origine di ogni file
├── package.json             Script "dev" e "build"
├── package-lock.json
├── HANDOFF_HOME.md          Questo documento
└── README.md
```

`node_modules/` è escluso da Git e si ricrea con `npm install`.

## 4. Lavoro di Giulia conservato

Commit di Giulia presenti nella storia (`git log`):

- `0c81704` setup iniziale di Tailwind 4 e DaisyUI (`package.json`, `src/input.css`), `dist` rimosso da `.gitignore`;
- `df09aef` tema DaisyUI `soma` (colori Porcellana, Ghiaccio, Acqua, Notte, Cielo) e font `--font-display` / `--font-sans`;
- `f069f0d` header e footer di base;
- `8617101` allineamento con `main`.

Conservato senza modifiche:

- **tema DaisyUI `soma`** e blocco `@theme` dei font in `src/input.css` (aggiunte solo nuove regole sotto);
- **caricamento Google Fonts** in `index.html`;
- **footer** (identico a quello di Giulia, non ancora allineato al mockup);
- **nomi dei link di navigazione** (`catalogo.html`, `come-funziona.html`, `about.html`, `contatti.html`, `carrello.html`).

Sostituito:

- **header**: rifatto secondo i mockup, mantenendo gli stessi link;
- **contenuto di prova del `<main>`**: sostituito dalla Home. Conteneva un `<main>` dentro un altro `<main>` (HTML non valido).

## 5. Modifiche fatte da Matteo con Claude Code

### `src/input.css` (solo aggiunte)

- **Token colore** con i nomi del file Figma: `notte` #14376B, `cielo` #9CC8E6, `acqua` #D4EEF8, `ghiaccio` #E7EFF7, `porcellana` #F5F8FB. Esempi: `text-notte`, `bg-ghiaccio`.
- **Ombre** misurate negli SVG: `--shadow-soma-btn`, `--shadow-soma-card`.
- **Classi componenti**:
  - `.soma-container` (contenuto 1520 px su desktop, margini 20 su mobile) e `.soma-shell` (header/footer 1565 px);
  - `.soma-glass` (vetro), `.soma-btn` (da usare con `btn btn-primary`);
  - tipografia: `.soma-eyebrow`, `.soma-display`, `.soma-lead`, `.soma-h2`, `.soma-body`;
  - hero: `.soma-hero*`, `.soma-hero-bg` (sfondo sfumato ricostruito in CSS);
  - sezioni: `.soma-glass-label` (etichette in vetro) e `.soma-feature` (card dei vantaggi).

### `index.html`

- **Header**:
  - desktop: barra chiara, 4 link e "Carrello";
  - mobile: barra in vetro con carrello, contatore e menu.
- **Hero**: titolo, sottotitolo, CTA e mano robotica posizionata come nel mockup.
- **Sezioni** "Componenti staccabili", "Vantaggi" e "Pacchetti IA" (introduzione).

### Altri file

- `js/menu.js`: menu mobile, che si chiude con Esc, al clic su un link e quando la finestra passa a desktop.
- `assets/img/home/`: 3 immagini e un README.

## 6. Stato attuale della Home

Le parti fatte sono state controllate a 1920, 1280, 1024, 402, 320 e 302 px. La disposizione è stata confrontata con i mockup desktop (frame Figma 439:817) e mobile (452:786).

| Sezione (ordine Figma) | Desktop | Mobile | Stato |
|---|---|---|---|
| Header | ✓ | ✓ | Fatto. Su mobile il menu aperto è una versione provvisoria (§8) |
| Hero | ✓ | ✓ | Fatto e verificato visivamente da Matteo |
| Componenti staccabili ("Ogni pezzo fa una cosa…") | ✓ | ✓ | Fatto, **in attesa di verifica visiva** |
| Vantaggi (3 punti di forza) | ✓ | ✓ | Fatto, **in attesa di verifica visiva** |
| Pacchetti IA: immagine + testo | ✓ | ✓ | Fatto, **in attesa di verifica visiva** |
| Carosello pacchetti IA | — | — | Da fare |
| Recensioni "Dicono di noi" | — | — | Da fare |
| App "Controlla il tuo componente…" + vantaggi con spunta | — | — | Da fare |
| Invito all'azione prima del footer | — | — | Da fare (il testo va deciso, §8) |
| Footer | base di Giulia | base di Giulia | Da allineare al mockup (vetro, icone social, riga legale) |

## 7. Come riprendere dalla seconda iterazione

La seconda iterazione (vantaggi, componenti modulari, introduzione ai pacchetti IA) è **già nel codice** ma non è stata ancora approvata visivamente.

Prima di andare avanti:

1. Apri `index.html` e confronta ogni sezione con Figma alle larghezze 1920 (desktop) e 402 (mobile):

   | Sezione | Nodo desktop | Nodo mobile |
   |---|---|---|
   | Componenti staccabili | 439:849 | 452:855 |
   | Vantaggi | 439:832 | 452:831 |
   | Pacchetti IA | 439:859 + immagine 443:905 | 452:864 |

2. Controlla anche 320 e 302 px: i titoli devono restare su due righe e i testi non devono sovrapporsi.
3. Conferma l'immagine della testa `assets/img/home/componenti-testa.png` (§8, punto 1).
4. Solo dopo passa al **carosello dei pacchetti IA**, nodi 439:865 (desktop) e 452:869 (mobile).

Dove si trova cosa in `index.html`: ogni sezione ha un commento HTML con il nome e il nodo Figma (cerca `Figma:`).

**Regole seguite finora**, da mantenere:

- misure prese dai mockup, non inventate;
- niente SVG di pagine intere come immagini;
- niente contenuti o interazioni non presenti in Figma;
- gli asset si esportano da Figma.

## 8. Problemi e limitazioni noti

1. **Immagine della testa da confermare.** `componenti-testa.png` è l'immagine del livello Figma 439:850 e mostra occhi rotondi integrati nel volto. Matteo ha indicato che il design definitivo degli occhi è quello aggiornato, "con guscio bianco-azzurro e leggera rotazione prospettica". Va deciso se questa immagine va bene. Se no, sostituisci il file con uno delle stesse proporzioni (1920×600, trasparente in alto e in basso): il codice non va cambiato.
2. **Occhi nel carosello mobile.** La slide 3 (452:873, "pacchetto cucina con app") usa una versione degli occhi da verificare. Non usare vecchie versioni degli occhi.
3. **Menu mobile aperto** non disegnato in Figma: ora è un elenco minimo con le 4 voci del desktop.
4. **Contatore del carrello** fisso a "0": il carrello non esiste ancora.
5. **Icona del carrello su desktop:** nel mockup è un quadrato segnaposto. Si usa la borsa del mockup mobile.
6. **Pagine collegate inesistenti:** `catalogo.html`, `come-funziona.html`, `about.html`, `contatti.html` e `carrello.html` non esistono ancora nel repository.
7. **Differenze tra desktop e mobile in Figma, ancora da decidere:**
   - testo dell'invito finale: desktop "Non sai da dove iniziare?", mobile "Pronto a iniziare?";
   - icone social: Facebook su desktop, TikTok su mobile;
   - slide del carosello: desktop 1 immagine e 3 pallini, mobile 3 immagini e 4 pallini.
8. **Card nascosta** "Mano M1 · Destra" (439:1018): nel mockup desktop è coperta dallo sfondo e non è stata realizzata.
9. **Tipografia:** le misure di dimensione del testo sono ricavate dagli SVG dei mockup. Il limite di chiamate Figma MCP del piano Starter ha impedito di leggere i valori esatti da Figma.
10. **Peso delle immagini:** `hero-mano.png` pesa circa 1,5 MB. Per `componenti-testa.png` (1x) e `pacchetti-ia-libreria.jpg` è consigliata una riesportazione 2x da Figma.
11. **Header:** non è fisso allo scroll, perché il mockup non lo indica.

## 9. Asset e riferimenti Figma

- **File Figma:** <https://www.figma.com/design/Osu26O5NI3WNv6W7XtAQCb/SOMA-2025-I-Pirati>
  - pagina "Low-Fi Wireframes e User Flow", frame "Home Page";
  - Home desktop definitiva: nodo **439:817** "Home Page Desktop Mockup";
  - Home mobile definitiva: nodo **452:786** "Home Page Mobile Mockup";
  - guida di stile: sezione "SOMA · Look & Feel", slide 02 (colori e font), 03 (elementi atomici), 04 (componenti).
  - Per aprire un nodo aggiungi `?node-id=439-817` al link, sostituendo i due punti con il trattino.
- **Asset nel repository:** `assets/img/home/`. Il README in quella cartella indica per ogni file il livello Figma di origine.
- **Archivio dei mockup** (`SOMA_DESIGN_REFERENCES`: 12 SVG, 122 immagini estratte, manifest): è **fuori dal repository** e va condiviso separatamente. Le immagini `asset_NNN` citate nei README vengono da lì.

**Design system** (slide 02 di Figma):

- colori: Notte #14376B (testo e azioni), Cielo #9CC8E6 (bordi e accenti), Acqua #D4EEF8 (immagini), Ghiaccio #E7EFF7 (sezioni e card), Porcellana #F5F8FB (sfondo);
- font: Space Grotesk per titoli, numeri e pulsanti; DM Sans per i testi;
- griglia desktop a 12 colonne con margini 200 e gutter 30; mobile 402 px (iPhone 17).

## 10. Installazione, compilazione e avvio

Requisiti: Git e Node.js con npm.

```bash
git clone https://github.com/giulialav/soma.git
cd soma
git fetch origin
git switch feature/home-soma
npm install
```

Se hai già il repository sul tuo computer:

```bash
cd soma
git fetch origin
git switch feature/home-soma        # o: git switch -c feature/home-soma --track origin/feature/home-soma
git pull
npm install
```

**Durante lo sviluppo**, ricompila il CSS a ogni modifica:

```bash
npm run dev
```

Poi apri `index.html` nel browser (doppio clic sul file). Non serve un server.

**Nota sul CSS compilato.** `dist/output.css` è tracciato in Git. Nei commit di questo branch è salvato **non minificato**, cioè come lo produce `npm run dev`. `npm run build` invece lo produce minificato, e committarlo così genera diff molto grandi. Per mantenere il formato non minificato senza watch:

```bash
npx tailwindcss -i src/input.css -o dist/output.css
```

**Controllo responsive:** in Chrome premi F12 e poi Ctrl+Shift+M. Larghezze di riferimento: 1920 desktop, 402 mobile; controlla anche 320 e 302.
