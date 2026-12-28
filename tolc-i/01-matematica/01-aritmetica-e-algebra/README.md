# Piattaforma Didattica TOLC-I — Aritmetica e algebra

Ambiente web didattico autonomo, navigabile direttamente offline (`file://`), dedicato alla macroarea **Aritmetica e algebra** della sezione **Matematica** del **TOLC-I**.

## Come aprire la piattaforma

1. Apri direttamente [index.html](index.html) con qualsiasi browser moderno (Chrome, Firefox, Edge, Safari).
2. Non è richiesto alcun server locale, bundler o build: tutti i file usano script classici e il registro globale `window.TOLC_LESSONS`.
3. Per il rendering tipografico delle formule matematiche (`$$...$$` e `$...$`) viene caricato KaTeX 0.16.11 tramite CDN jsDelivr; in totale assenza di rete la piattaforma resta pienamente navigabile mostrando la sintassi LaTeX leggibile e un avviso discreto.
4. Il progresso di studio (lezioni segnate come completate) viene salvato automaticamente in `localStorage` con fallback in memoria.

## Struttura del progetto

```text
tolc-i/01-matematica/01-aritmetica-e-algebra/
├── index.html          # Shell HTML, sidebar gerarchica, caricamento KaTeX e script moduli
├── css/
│   └── style.css       # Tema scuro nativo (color-scheme: dark), responsive, stampa e componenti didattici
├── js/
│   ├── syllabus.js     # Metadati dei 6 moduli, 29 lezioni, prerequisiti, dipendenze e stato
│   ├── app.js          # Motore SPA hash-based, ricerca, filtri, toggle soluzioni e KaTeX
│   └── lessons/        # 29 file indipendenti (una lezione completa = un file)
│       ├── m1-01.js … m1-06.js
│       ├── m2-01.js … m2-05.js
│       ├── m3-01.js … m3-06.js
│       ├── m4-01.js … m4-04.js
│       ├── m5-01.js … m5-04.js
│       └── m6-01.js … m6-04.js
└── README.md           # Documentazione e mappa completa delle lezioni
```

## Mappa dei moduli e delle lezioni (6 moduli, 29 lezioni)

Le lezioni contrassegnate con **`Integrazione TOLC-I`** (`isIntegration: true`) completano gli argomenti di partenza con contenuti essenziali ad alta resa per il test.

### Modulo 1 — Fondamenti di aritmetica e insiemi numerici
| Codice | File | Titolo | Tipo | Prerequisiti |
| --- | --- | --- | --- | --- |
| 1.1 | `js/lessons/m1-01.js` | Insiemi numerici: naturali, interi, razionali e reali | Core | — |
| 1.2 | `js/lessons/m1-02.js` | Operazioni e proprietà dei numeri | Core | 1.1 |
| 1.3 | `js/lessons/m1-03.js` | Divisibilità, numeri primi, MCD e mcm | Integrazione TOLC-I | 1.2 |
| 1.4 | `js/lessons/m1-04.js` | Frazioni e numeri decimali | Core | 1.2, 1.3 |
| 1.5 | `js/lessons/m1-05.js` | Valore assoluto | Core | 1.1, 1.2 |
| 1.6 | `js/lessons/m1-06.js` | Rapporti, proporzioni e percentuali | Integrazione TOLC-I | 1.4 |

### Modulo 2 — Potenze, radicali, esponenziali e logaritmi
| Codice | File | Titolo | Tipo | Prerequisiti |
| --- | --- | --- | --- | --- |
| 2.1 | `js/lessons/m2-01.js` | Potenze e relative proprietà | Core | 1.2, 1.4 |
| 2.2 | `js/lessons/m2-02.js` | Radici e radicali | Core | 1.5, 2.1 |
| 2.3 | `js/lessons/m2-03.js` | Esponenziali e loro proprietà | Core | 2.1, 2.2 |
| 2.4 | `js/lessons/m2-04.js` | Proprietà dei logaritmi | Core | 2.3 |
| 2.5 | `js/lessons/m2-05.js` | Calcolo logaritmico | Core | 2.4 |

### Modulo 3 — Calcolo letterale, polinomi e frazioni algebriche
| Codice | File | Titolo | Tipo | Prerequisiti |
| --- | --- | --- | --- | --- |
| 3.1 | `js/lessons/m3-01.js` | Espressioni algebriche e calcolo letterale | Core | 1.2, 2.1 |
| 3.2 | `js/lessons/m3-02.js` | Monomi e operazioni | Core | 2.1, 3.1 |
| 3.3 | `js/lessons/m3-03.js` | Polinomi e operazioni | Core | 3.2 |
| 3.4 | `js/lessons/m3-04.js` | Prodotti notevoli | Core | 3.3 |
| 3.5 | `js/lessons/m3-05.js` | Scomposizione di polinomi in fattori | Core | 1.3, 3.3, 3.4 |
| 3.6 | `js/lessons/m3-06.js` | Frazioni algebriche e condizioni di esistenza | Integrazione TOLC-I | 1.4, 3.5 |

### Modulo 4 — Equazioni algebriche e sistemi lineari
| Codice | File | Titolo | Tipo | Prerequisiti |
| --- | --- | --- | --- | --- |
| 4.1 | `js/lessons/m4-01.js` | Equazioni di primo grado | Core | 1.6, 3.3 |
| 4.2 | `js/lessons/m4-02.js` | Equazioni di secondo grado | Core | 2.2, 3.4, 3.5, 4.1 |
| 4.3 | `js/lessons/m4-03.js` | Equazioni riducibili al primo e secondo grado | Core | 3.5, 4.2 |
| 4.4 | `js/lessons/m4-04.js` | Sistemi di equazioni di primo grado | Core | 4.1 |

### Modulo 5 — Disequazioni algebriche ed equazioni/disequazioni fratte
| Codice | File | Titolo | Tipo | Prerequisiti |
| --- | --- | --- | --- | --- |
| 5.1 | `js/lessons/m5-01.js` | Disequazioni di primo e secondo grado | Core | 4.1, 4.2 |
| 5.2 | `js/lessons/m5-02.js` | Sistemi di disequazioni | Integrazione TOLC-I | 4.4, 5.1 |
| 5.3 | `js/lessons/m5-03.js` | Equazioni razionali fratte | Core | 3.6, 4.1, 4.2, 4.3 |
| 5.4 | `js/lessons/m5-04.js` | Disequazioni razionali fratte | Core | 3.6, 5.1, 5.2, 5.3 |

### Modulo 6 — Equazioni e disequazioni non razionali e sintesi TOLC-I
| Codice | File | Titolo | Tipo | Prerequisiti |
| --- | --- | --- | --- | --- |
| 6.1 | `js/lessons/m6-01.js` | Equazioni con radicali | Core | 2.2, 4.2, 5.2 |
| 6.2 | `js/lessons/m6-02.js` | Disequazioni con radicali | Core | 5.1, 5.2, 5.4, 6.1 |
| 6.3 | `js/lessons/m6-03.js` | Equazioni e disequazioni con valore assoluto | Integrazione TOLC-I | 1.5, 5.1, 5.2, 5.4 |
| 6.4 | `js/lessons/m6-04.js` | Equazioni e disequazioni esponenziali e logaritmiche | Integrazione TOLC-I | 2.3, 2.4, 2.5, 4.3, 5.2, 5.4 |

## Interfaccia e tema scuro nativo

- **Tema scuro obbligatorio (`color-scheme: dark`):** palette ardesia/antracite centralizzata in `:root` (`#0d1117` sfondo, `#161b22` e `#1c2128` superfici, `#30363d` bordi, `#e6edf3` testo principale, senza `#000000` né blocchi estesi `#ffffff`), scrollbar scure e box semantici traslucidi (`rgba(...)`) con bordo sinistro colorato.
- **Grafici e diagrammi SVG inline:** tutti i 32 SVG delle 29 lezioni utilizzano la palette scura coordinata con `--surface` (assi `#c9d1d9`, testi `#e6edf3`/`#9aa4b2`, curve e accenti `#58a6ff`, `#39c5cf`, `#3fb950`, `#e3b341`, `#f78166`).
- **Stampa:** il foglio di stile include una media query `@media print` dedicata che commuta automaticamente in modalità chiara su carta.

## Standard didattico (11 sezioni per ogni lezione)

1. Introduzione e obiettivi didattici
2. Spiegazione teorica approfondita
3. Definizioni e terminologia specifica
4. Formule, proprietà, regole e relativi ambiti di applicazione
5. Dimostrazioni e motivazioni teoriche
6. Esempi svolti passo-passo (almeno 3 di difficoltà crescente)
7. Rappresentazioni visive e schemi didattici (SVG inline pulito e/o tabelle comparative)
8. Errori frequenti e relative spiegazioni (4 trappole tipiche TOLC-I per lezione)
9. Esercizi progressivi (6 esercizi: 2 Base, 2 Intermedio, 2 Stile TOLC-I con opzioni A–E)
10. Soluzioni consultabili separatamente (chiuse di default, toggle singolo e globale, analisi dei distrattori nei quesiti TOLC-I)
11. Riepilogo dei concetti fondamentali
