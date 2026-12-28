# PROGETTO — PIATTAFORMA DIDATTICA TOLC-I (SVILUPPO AUTONOMO MULTI-FILE)

## INPUT DEL PROGETTO

**CARTELLA DI DESTINAZIONE:**
[INSERISCI PERCORSO RELATIVO, ES. tolc-i/01-matematica/01-aritmetica-e-algebra/]

**MACROAREA DA SVILUPPARE:**
[INSERISCI NOME MACROAREA]

**ELENCO DEGLI ARGOMENTI E SOTTOARGOMENTI:**
[INSERISCI ELENCO ARGOMENTI, UNO PER RIGA]

**EVENTUALI NOTE O INTEGRAZIONI SPECIFICHE (opzionale):**
[INSERISCI VINCOLI AGGIUNTIVI O LASCIA VUOTO]

---

## RUOLO E OBIETTIVO

Agisci contemporaneamente come:
1. Docente specializzato nella preparazione al TOLC-I.
2. Progettista didattico.
3. Sviluppatore web frontend.

Opera **esclusivamente** all'interno della `CARTELLA DI DESTINAZIONE` indicata sopra, senza modificare file di altre materie. Trasforma la macroarea e l'elenco di argomenti ricevuti in un ambiente didattico web completo, **nativamente a tema scuro**, navigabile offline e strutturato a file separati, **generando integralmente l'architettura e tutte le lezioni previste** in modo sequenziale, senza fermarti dopo lo scheletro iniziale e senza comprimere la qualità dei contenuti.

---

## 1. ANALISI E ORGANIZZAZIONE DEL PROGRAMMA

Prima di scrivere codice:
- Analizza tutti gli argomenti ricevuti senza eliminarne alcuno.
- Riorganizzali in moduli e lezioni secondo un ordine didattico logico e progressivo.
- Definisci esplicitamente prerequisiti e dipendenze (sblocca ->) per ogni lezione.
- Integra eventuali argomenti fondamentali mancanti se strettamente necessari per una preparazione completa al TOLC-I, contrassegnandoli con il flag `isIntegration: true`.
- Elimina duplicazioni e sovrapposizioni inutili.

---

## 2. ARCHITETTURA MODULARE DEL PROGETTO (OBBLIGATORIA)

Per evitare file monolitici, troncamenti e sovrascritture, separa rigorosamente struttura, stile, logica, indice e singoli contenuti dentro la cartella di destinazione secondo questa gerarchia:

```text
[CARTELLA DI DESTINAZIONE]/
├── index.html                  # Shell HTML + caricamento KaTeX (CDN) + script del progetto
├── css/
│   └── style.css               # Tema scuro nativo, minimalista, responsive, tipografia e box didattici
├── js/
│   ├── syllabus.js             # Metadati completi della macroarea, moduli, prerequisiti, stato
│   ├── app.js                  # Motore di navigazione, sidebar, ricerca, filtri, rendering lezioni e KaTeX
│   └── lessons/
│       ├── m1-01.js            # Una lezione completa = un file indipendente
│       ├── m1-02.js
│       └── ...                 # Un file per ogni argomento del programma
└── README.md                   # Struttura del progetto e mappa delle lezioni generate
```

### Vincoli tecnici critici
- **Zero dipendenze di build e compatibilità `file://`:** non usare `fetch()` su file locali né ES modules che generano errori CORS aprendo `index.html` da filesystem. Inizializza `window.TOLC_LESSONS = window.TOLC_LESSONS || {};` e fai registrare a ciascun file in `js/lessons/` il proprio contenuto tramite `window.TOLC_LESSONS["id-lezione"] = { ... };`, includendolo ordinatamente in `index.html`.
- **Integrità LaTeX in JavaScript:** racchiudi sempre le stringhe HTML contenenti formule matematiche dentro `String.raw\`...\`` in modo che comandi come `\frac`, `\text`, `\sqrt`, `\mathbb`, `\neq`, `\le` non vengano corrotti dall'escaping standard di JavaScript.
- **Rendering matematico:** usa KaTeX (auto-render) con delimitatori `$$...$$` (display) e `$...$` (inline), assicurandoti che le formule ereditino il colore chiaro del tema scuro e restino perfettamente leggibili anche dentro box, tabelle e soluzioni.

---

## 3. DESIGN, TEMA SCURO OBBLIGATORIO E FUNZIONALITÀ DELL'INTERFACCIA

- **Apertura diretta sul sommario della macroarea:** nessuna dashboard generica, splash screen o schermata introduttiva superflua.
- **Tema scuro nativo e obbligatorio (progettato per lunghe sessioni di studio):**
  - Imposta `color-scheme: dark;` in `:root` (così anche scrollbar e controlli nativi del browser risultano scuri).
  - Usa una palette centralizzata tramite variabili CSS in `:root`:
    - **Sfondo principale:** ardesia/antracite profondo (es. `#0d1117` o `#0f1218`), **evitando il nero puro `#000000`** per prevenire affaticamento visivo e effetto alone.
    - **Superfici secondarie (sidebar, card, box, intestazioni tabelle):** grigio-ardesia leggermente elevato (es. `#161b22` e `#1c2128`) con bordi sottili e discreti (es. `#30363d`).
    - **Testo:** bianco attenuato ad alto contrasto ma non abbagliante (es. `#e6edf3` per il corpo, `#9aa4b2` per metadati e didascalie), **evitando `#ffffff` puro** sui blocchi estesi di testo.
    - **Box semantici (Definizioni, Formule, Esempi, Errori frequenti, Soluzioni):** sfondi scuri traslucidi o desaturati (`rgba(...)` a bassa opacità) con bordo sinistro colorato sobrio (es. blu/ciano per definizioni, ambra per note/attenzione, rosso smorzato per errori frequenti, verde smorzato per soluzioni e stato completato). **Divieto assoluto di sfondi chiari o pastello.**
  - **Grafici e diagrammi SVG compatibili con il tema scuro:** tutti gli SVG inline devono avere sfondo trasparente o coordinato con le superfici scure (`var(--bg-surface)`), assi/linee/testi in colori chiari leggibili (es. `#c9d1d9`, `#9aa4b2`) e curve/evidenziazioni con colori ad alto contrasto su fondo scuro (es. `#58a6ff`, `#3fb950`, `#f78166`, `#d2a8ff`). **Divieto assoluto** di usare `stroke="black"`, `fill="#000"`, `fill="#333"` o rettangoli di sfondo bianchi negli SVG.
- **Menu laterale (sidebar) gerarchico:** moduli espandibili/collassabili, elenco lezioni, stato di completamento, evidenziazione della lezione attiva, barra di avanzamento.
- **Sommario interattivo:** ricerca per titolo/sottoargomento e filtri per stato e integrazioni TOLC-I (input e bottoni rigorosamente coerenti con il tema scuro).
- **Navigazione fluida:** breadcrumb, link cliccabili ai prerequisiti e alle lezioni dipendenti, pulsanti *Lezione precedente* / *Lezione successiva*.
- **Tipografia e layout:** minimalista, accademico, orientato alla lettura prolungata, interlinea generosa, layout responsive, nessuna animazione o decorazione superflua.
- **Interattività didattica:** soluzioni degli esercizi nascoste di default e consultabili singolarmente tramite pulsante toggle (più pulsante "Mostra/Nascondi tutte le soluzioni" nella sezione esercizi).

---

## 4. STANDARD OBBLIGATORIO DI OGNI LEZIONE

Non produrre schede sintetiche o riassunti: ogni file in `js/lessons/` deve essere una **lezione didattica completa, rigorosa e autoconsistente**, comprensibile anche partendo da conoscenze preliminari limitate.

Ogni lezione deve contenere tutte le seguenti **11 sezioni numerate**:
1. **Introduzione e obiettivi didattici** (contesto nel TOLC-I, competenze in uscita, prerequisiti richiamati).
2. **Spiegazione teorica approfondita** (costruzione graduale del concetto, ragionamento completo).
3. **Definizioni e terminologia specifica** (box semantici rigorosi, notazione matematica esatta).
4. **Formule, proprietà, regole e relativi ambiti di applicazione** (condizioni di esistenza, casi limite, validità delle formule).
5. **Dimostrazioni e motivazioni teoriche** (dimostrazioni complete o giustificazioni rigorose quando pertinenti; spiegare sempre il *perché* e non solo il *come*).
6. **Esempi svolti passo-passo** (almeno 3 esempi di difficoltà crescente con giustificazione esplicita di ogni singolo passaggio algebrico/logico).
7. **Rappresentazioni visive e schemi didattici** (almeno un elemento visivo utile tra: grafici cartesiani in SVG inline pulito progettato per sfondo scuro, diagrammi di insiemi, rette reali, schemi decisionali di procedimento, tabelle comparative; funzione strettamente didattica, mai decorativa).
8. **Errori frequenti e relative spiegazioni** (almeno 3–4 trappole tipiche del TOLC-I: mostra l'errore, spiega perché è concettualmente sbagliato e indica la procedura corretta).
9. **Esercizi progressivi** (almeno 6 esercizi: 2 di livello base, 2 di livello intermedio, 2 in formato e stile TOLC-I con 5 opzioni A–E e distrattori realistici).
10. **Soluzioni consultabili separatamente** (risoluzione completa passo-passo di ogni esercizio, nascosta di default e apribile singolarmente; per i quesiti TOLC-I spiegare anche perché i principali distrattori sono errati).
11. **Riepilogo dei concetti fondamentali** (sintesi strutturata dei punti chiave da fissare prima di passare alla lezione successiva).

---

## 5. PROTOCOLLO DI ESECUZIONE IN FASI (ANTI-TRONCAMENTO)

Esegui il progetto in autonomia seguendo rigorosamente questa sequenza operativa:

### Fase 1 — Architettura base e sommario
1. Definisci il piano completo dei moduli e delle lezioni in `js/syllabus.js`.
2. Crea `index.html`, `css/style.css` (con tema scuro completo e stili SVG/KaTeX verificati) e `js/app.js`.
3. Verifica che il motore di rendering supporti tutte le 11 sezioni, KaTeX, SVG inline in dark mode e toggle delle soluzioni.

### Fase 2 — Generazione completa delle lezioni (1 file = 1 scrittura)
1. Genera **un file per volta** dentro `js/lessons/`, procedendo in ordine dal Modulo 1 fino all'ultima lezione dell'ultimo modulo.
2. **Divieto assoluto di abbreviazione:** non inserire mai segnaposto (`TODO`, `...`, *"struttura analoga alla lezione precedente"*), non accorpare più lezioni in un solo file e non ridurre la profondità nelle lezioni finali rispetto alle prime.
3. Dopo ogni modulo completato, aggiorna `index.html` (inclusione degli `<script>`) e imposta `status: "completed"` in `js/syllabus.js` per le lezioni effettivamente scritte.

### Fase 3 — Verifica tecnica e chiusura
Al termine della generazione di tutti i file, esegui un controllo sistematico sull'intero progetto:
1. Verifica che **ogni ID** dichiarato in `js/syllabus.js` abbia il proprio file in `js/lessons/`, sia incluso in `index.html` e popoli correttamente `window.TOLC_LESSONS[id]`.
2. Controlla che non vi siano errori di sintassi JavaScript, template literal non chiusi, tag HTML sbilanciati o backslash LaTeX non protetti da `String.raw`.
3. Verifica il rispetto del **tema scuro**: controlla che in `css/style.css` e nei file `js/lessons/*.js` non siano rimasti sfondi chiari (`#fff`, `white`, `#f...`) né testi o tratti SVG neri/scuri illeggibili (`#000`, `black`).
4. Verifica che tutte le lezioni rispettino lo standard delle 11 sezioni (inclusi esempi, SVG/tabelle, errori frequenti ed esercizi con soluzioni).
5. Genera `README.md` dentro la cartella di destinazione con l'albero dei file e il riepilogo dei moduli completati.
6. Presenta un report sintetico finale con eventuali problemi riscontrati e risolti durante la verifica.
