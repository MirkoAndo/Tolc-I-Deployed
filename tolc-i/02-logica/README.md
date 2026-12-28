# Piattaforma Didattica TOLC-I — Ragionamento logico

Ambiente web didattico autonomo, navigabile direttamente offline (`file://`), dedicato alla macroarea **Ragionamento logico** della sezione **Logica** del **TOLC-I**.

## Come aprire la piattaforma

1. Apri direttamente [index.html](index.html) con qualsiasi browser moderno (Chrome, Firefox, Edge, Safari).
2. Non è richiesto alcun server locale, bundler o processo di build: tutti i file usano script classici e il registro globale `window.TOLC_LESSONS`.
3. Per il rendering tipografico delle formule logiche e matematiche (`$$...$$` e `$...$`) viene caricato KaTeX 0.16.11 tramite CDN jsDelivr; in totale assenza di rete la piattaforma resta pienamente navigabile mostrando la sintassi LaTeX leggibile insieme a un avviso discreto.
4. Il progresso di studio (lezioni segnate come completate) viene salvato automaticamente in `localStorage` con fallback in memoria.

## Struttura del progetto

```text
tolc-i/02-logica/
├── index.html          # Shell HTML, sidebar gerarchica, caricamento KaTeX e script moduli
├── css/
│   └── style.css       # Tema scuro nativo (color-scheme: dark), responsive, stampa e box didattici
├── js/
│   ├── syllabus.js     # Metadati dei 4 moduli, 12 lezioni, prerequisiti, dipendenze e stato
│   ├── app.js          # Motore SPA hash-based, ricerca, filtri, toggle soluzioni e KaTeX
│   └── lessons/        # 12 file indipendenti (una lezione completa = un file)
│       ├── m1-01.js    # Proposizioni, connettivi logici, implicazione e negazione (INT)
│       ├── m1-02.js    # Deduzioni logiche, quantificatori e sillogismi
│       ├── m1-03.js    # Valutazione della correttezza di un'affermazione
│       ├── m2-01.js    # Ragionamento verbale, analogie e strutture linguistiche
│       ├── m2-02.js    # Individuazione di informazioni implicite e presupposti
│       ├── m2-03.js    # Individuazione di relazioni tra elementi
│       ├── m3-01.js    # Riconoscimento di schemi e sequenze
│       ├── m3-02.js    # Ragionamento numerico e modellizzazione logica
│       ├── m3-03.js    # Interpretazione di tabelle e dati
│       ├── m4-01.js    # Problemi con condizioni e vincoli
│       ├── m4-02.js    # Risoluzione di problemi per esclusione
│       └── m4-03.js    # Enigmi di verità e menzogna, logica mista e strategie TOLC-I (INT)
└── README.md           # Documentazione e mappa completa delle lezioni
```

## Mappa dei moduli e delle lezioni (4 moduli, 12 lezioni)

Le lezioni contrassegnate con **`Integrazione TOLC-I`** (`isIntegration: true`) completano i 10 argomenti di partenza con i fondamenti di logica proposizionale e con gli enigmi di verità/menzogna e le strategie di gestione tempo/punteggio.

### Modulo 1 — Fondamenti di logica formale e deduzione
| Codice | File | Titolo | Tipo | Prerequisiti |
| --- | --- | --- | --- | --- |
| 1.1 | `js/lessons/m1-01.js` | Proposizioni, connettivi logici, implicazione e negazione | Integrazione TOLC-I | — |
| 1.2 | `js/lessons/m1-02.js` | Deduzioni logiche, quantificatori e sillogismi | Core | 1.1 |
| 1.3 | `js/lessons/m1-03.js` | Valutazione della correttezza di un'affermazione | Core | 1.1, 1.2 |

### Modulo 2 — Logica verbale, informazioni implicite e relazioni
| Codice | File | Titolo | Tipo | Prerequisiti |
| --- | --- | --- | --- | --- |
| 2.1 | `js/lessons/m2-01.js` | Ragionamento verbale, analogie e strutture linguistiche | Core | 1.2 |
| 2.2 | `js/lessons/m2-02.js` | Individuazione di informazioni implicite e presupposti | Core | 1.1, 1.2, 1.3, 2.1 |
| 2.3 | `js/lessons/m2-03.js` | Individuazione di relazioni tra elementi | Core | 1.2, 2.1 |

### Modulo 3 — Schemi, ragionamento numerico e analisi di dati
| Codice | File | Titolo | Tipo | Prerequisiti |
| --- | --- | --- | --- | --- |
| 3.1 | `js/lessons/m3-01.js` | Riconoscimento di schemi e sequenze | Core | 2.3 |
| 3.2 | `js/lessons/m3-02.js` | Ragionamento numerico e modellizzazione logica | Core | 3.1 |
| 3.3 | `js/lessons/m3-03.js` | Interpretazione di tabelle e dati | Core | 3.2 |

### Modulo 4 — Vincoli, esclusione e strategie integrate TOLC-I
| Codice | File | Titolo | Tipo | Prerequisiti |
| --- | --- | --- | --- | --- |
| 4.1 | `js/lessons/m4-01.js` | Problemi con condizioni e vincoli | Core | 1.1, 1.2, 2.2, 2.3, 3.2 |
| 4.2 | `js/lessons/m4-02.js` | Risoluzione di problemi per esclusione | Core | 1.1, 1.2, 1.3, 2.3, 4.1 |
| 4.3 | `js/lessons/m4-03.js` | Enigmi di verità e menzogna, logica mista e strategie TOLC-I | Integrazione TOLC-I | 1.1, 1.3, 2.2, 3.2, 3.3, 4.1, 4.2 |

## Interfaccia e tema scuro nativo

- **Tema scuro obbligatorio (`color-scheme: dark`):** palette ardesia/antracite centralizzata in `:root` (`#0d1117` sfondo, `#161b22` e `#1c2128` superfici, `#30363d` bordi, `#e6edf3` testo principale, senza `#000000` né blocchi estesi `#ffffff`), scrollbar scure, box semantici traslucidi (`rgba(...)`) con bordo sinistro colorato e stili dedicati per tabelle di verità e griglie logiche.
- **Grafici e diagrammi SVG inline:** tutti i **24 SVG** distribuiti nelle 12 lezioni (2 per lezione) sono progettati nativamente per sfondo scuro (bordi e assi `#c9d1d9` / `#444c56`, testi `#e6edf3` / `#9aa4b2`, accenti `#58a6ff`, `#39c5cf`, `#3fb950`, `#e3b341`, `#f78166`, `#d2a8ff`).
- **Stampa:** il foglio di stile include una media query `@media print` dedicata che commuta automaticamente alla visualizzazione chiara su carta.

## Standard didattico (11 sezioni per ogni lezione)

1. Introduzione e obiettivi didattici
2. Spiegazione teorica approfondita
3. Definizioni e terminologia specifica
4. Formule, proprietà, regole e relativi ambiti di applicazione
5. Dimostrazioni e motivazioni teoriche
6. Esempi svolti passo-passo (3 esempi di difficoltà crescente per lezione)
7. Rappresentazioni visive e schemi didattici (2 SVG inline puliti in tema scuro per lezione)
8. Errori frequenti e relative spiegazioni (4 trappole tipiche TOLC-I per lezione)
9. Esercizi progressivi (6 esercizi: 2 Base, 2 Intermedio, 2 Stile TOLC-I con 5 opzioni A–E — **72 esercizi totali**)
10. Soluzioni consultabili separatamente (nascoste di default, toggle singolo e globale, analisi dei distrattori nei quesiti TOLC-I)
11. Riepilogo dei concetti fondamentali
