# Piattaforma Didattica TOLC-I — Statistica e calcolo combinatorio

Ambiente web didattico autonomo, navigabile direttamente offline (`file://`), dedicato alla macroarea **Statistica e calcolo combinatorio** della sezione **Matematica** del **TOLC-I**.

## Come aprire la piattaforma

1. Apri direttamente [index.html](index.html) con qualsiasi browser moderno (Chrome, Firefox, Edge, Safari).
2. Non è richiesto alcun server locale, bundler o processo di build: tutti i file usano script classici e il registro globale `window.TOLC_LESSONS`.
3. Per il rendering tipografico delle formule matematiche (`$$...$$` e `$...$`) viene caricato KaTeX 0.16.11 tramite CDN jsDelivr; in totale assenza di rete la piattaforma resta pienamente navigabile mostrando la sintassi LaTeX leggibile insieme a un avviso discreto.
4. Il progresso di studio (lezioni segnate come completate) viene salvato automaticamente in `localStorage` con fallback in memoria.

## Struttura del progetto

```text
tolc-i/01-matematica/05-probabilita-e-statistica/
├── index.html          # Shell HTML, sidebar gerarchica, caricamento KaTeX e script moduli
├── css/
│   └── style.css       # Tema scuro nativo (color-scheme: dark), responsive, stampa e box didattici
├── js/
│   ├── syllabus.js     # Metadati dei 4 moduli, 10 lezioni, prerequisiti, dipendenze e stato
│   ├── app.js          # Motore SPA hash-based, ricerca, filtri, toggle soluzioni e KaTeX
│   └── lessons/        # 10 file indipendenti (una lezione completa = un file)
│       ├── m1-01.js    # Principi del conteggio, fattoriale e disposizioni (INT)
│       ├── m1-02.js    # Permutazioni semplici, con ripetizione e circolari
│       ├── m1-03.js    # Combinazioni e coefficiente binomiale
│       ├── m2-01.js    # Frequenze assolute, relative, percentuali e cumulate
│       ├── m2-02.js    # Lettura e interpretazione di diagrammi di frequenza
│       ├── m2-03.js    # Lettura e interpretazione di istogrammi
│       ├── m3-01.js    # Media aritmetica semplice, ponderata e per classi
│       ├── m3-02.js    # Moda, mediana e quartili (INT)
│       ├── m3-03.js    # Varianza, deviazione standard e indici di dispersione
│       └── m4-01.js    # Probabilità classica, approccio frequentista e sintesi TOLC-I (INT)
└── README.md           # Documentazione e mappa completa delle lezioni
```

## Mappa dei moduli e delle lezioni (4 moduli, 10 lezioni)

Le lezioni contrassegnate con **`Integrazione TOLC-I`** (`isIntegration: true`) completano i 7 argomenti di partenza con contenuti fondamentali ad alta resa per il test.

### Modulo 1 — Calcolo combinatorio
| Codice | File | Titolo | Tipo | Prerequisiti |
| --- | --- | --- | --- | --- |
| 1.1 | `js/lessons/m1-01.js` | Principi fondamentali del conteggio, fattoriale e disposizioni | Integrazione TOLC-I | — |
| 1.2 | `js/lessons/m1-02.js` | Permutazioni semplici, con ripetizione e circolari | Core | 1.1 |
| 1.3 | `js/lessons/m1-03.js` | Combinazioni e coefficiente binomiale | Core | 1.1, 1.2 |

### Modulo 2 — Distribuzioni di frequenza e rappresentazioni grafiche
| Codice | File | Titolo | Tipo | Prerequisiti |
| --- | --- | --- | --- | --- |
| 2.1 | `js/lessons/m2-01.js` | Frequenze assolute, relative, percentuali e cumulate | Core | — |
| 2.2 | `js/lessons/m2-02.js` | Lettura e interpretazione di diagrammi di frequenza | Core | 2.1 |
| 2.3 | `js/lessons/m2-03.js` | Lettura e interpretazione di istogrammi | Core | 2.1, 2.2 |

### Modulo 3 — Indici di posizione e di dispersione
| Codice | File | Titolo | Tipo | Prerequisiti |
| --- | --- | --- | --- | --- |
| 3.1 | `js/lessons/m3-01.js` | Media aritmetica semplice, ponderata e per classi | Core | 2.1, 2.2, 2.3 |
| 3.2 | `js/lessons/m3-02.js` | Moda, mediana e quartili (indici di posizione) | Integrazione TOLC-I | 2.1, 2.2, 2.3, 3.1 |
| 3.3 | `js/lessons/m3-03.js` | Varianza, deviazione standard e indici di dispersione | Core | 2.1, 2.3, 3.1, 3.2 |

### Modulo 4 — Probabilità combinatoria e sintesi TOLC-I
| Codice | File | Titolo | Tipo | Prerequisiti |
| --- | --- | --- | --- | --- |
| 4.1 | `js/lessons/m4-01.js` | Probabilità classica, approccio frequentista e problemi integrati TOLC-I | Integrazione TOLC-I | 1.1, 1.2, 1.3, 2.1, 3.1, 3.2, 3.3 |

## Interfaccia e tema scuro nativo

- **Tema scuro obbligatorio (`color-scheme: dark`):** palette ardesia/antracite centralizzata in `:root` (`#0d1117` sfondo, `#161b22` e `#1c2128` superfici, `#30363d` bordi, `#e6edf3` testo principale, senza `#000000` né blocchi estesi `#ffffff`), scrollbar scure e box semantici traslucidi (`rgba(...)`) con bordo sinistro colorato.
- **Grafici e diagrammi SVG inline:** tutti i 20 SVG distribuiti nelle 10 lezioni (2 per lezione) sono progettati nativamente per sfondo scuro (assi `#c9d1d9`, testi `#e6edf3` / `#9aa4b2`, serie e accenti `#58a6ff`, `#39c5cf`, `#3fb950`, `#e3b341`, `#f78166`, `#d2a8ff`).
- **Stampa:** il foglio di stile include una media query `@media print` dedicata che commuta automaticamente in modalità chiara su carta.

## Standard didattico (11 sezioni per ogni lezione)

1. Introduzione e obiettivi didattici
2. Spiegazione teorica approfondita
3. Definizioni e terminologia specifica
4. Formule, proprietà, regole e relativi ambiti di applicazione
5. Dimostrazioni e motivazioni teoriche
6. Esempi svolti passo-passo (3 esempi di difficoltà crescente per lezione)
7. Rappresentazioni visive e schemi didattici (2 SVG inline puliti in tema scuro per lezione)
8. Errori frequenti e relative spiegazioni (4 trappole tipiche TOLC-I per lezione)
9. Esercizi progressivi (6 esercizi: 2 Base, 2 Intermedio, 2 Stile TOLC-I con 5 opzioni A–E)
10. Soluzioni consultabili separatamente (nascoste di default, toggle singolo e globale, analisi dei distrattori nei quesiti TOLC-I)
11. Riepilogo dei concetti fondamentali
