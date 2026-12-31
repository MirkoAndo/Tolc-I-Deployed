# Piattaforma Didattica TOLC-I — Chimica

Ambiente web didattico autonomo, navigabile direttamente offline (`file://`), dedicato alla macroarea **Chimica** della sezione **Scienze** del **TOLC-I**.

## Come aprire la piattaforma

1. Apri direttamente [index.html](index.html) con qualsiasi browser moderno (Chrome, Firefox, Edge, Safari).
2. Non è richiesto alcun server locale, bundler o processo di build: tutti i file usano script classici e il registro globale `window.TOLC_LESSONS`.
3. Per il rendering tipografico delle formule matematiche e chimiche (`$$...$$` e `$...$`) viene caricato KaTeX 0.16.11 tramite CDN jsDelivr; in totale assenza di rete la piattaforma resta pienamente navigabile mostrando la sintassi LaTeX leggibile insieme a un avviso discreto.
4. Il progresso di studio (lezioni segnate come completate) viene salvato automaticamente in `localStorage` (chiave `tolc_i_03_02_chimica_progress_v1`) con fallback in memoria.

## Struttura del progetto

```text
tolc-i/03-scienze/02-chimica/
├── index.html          # Shell HTML, sidebar gerarchica, caricamento KaTeX e script moduli
├── css/
│   └── style.css       # Tema scuro nativo (color-scheme: dark), responsive, stampa e box didattici
├── js/
│   ├── syllabus.js     # Metadati dei 5 moduli, 20 lezioni, prerequisiti, dipendenze e stato
│   ├── app.js          # Motore SPA hash-based, ricerca, filtri, toggle soluzioni e KaTeX
│   └── lessons/        # 20 file indipendenti (una lezione completa = un file)
│       ├── m1-01.js    # Stati di aggregazione, sostanze pure, miscele e trasformazioni (INT)
│       ├── m1-02.js    # Struttura dell'atomo, Z, A, isotopi e ioni
│       ├── m1-03.js    # Configurazione elettronica, orbitali ed elettroni di valenza (INT)
│       ├── m1-04.js    # Tavola periodica degli elementi e proprietà periodiche
│       ├── m2-01.js    # Legami e composti ionici
│       ├── m2-02.js    # Struttura delle molecole e composti molecolari
│       ├── m2-03.js    # Forze intermolecolari e proprietà fisiche dei composti
│       ├── m2-04.js    # Acqua e sue proprietà, e composizione dell'atmosfera
│       ├── m3-01.js    # Simboli degli elementi e lettura delle formule chimiche
│       ├── m3-02.js    # Interpretazione e bilanciamento delle equazioni chimiche
│       ├── m3-03.js    # Concetto di mole, numero di Avogadro e massa molare
│       ├── m3-04.js    # Calcoli stechiometrici, reagente limitante e resa di reazione
│       ├── m4-01.js    # Concetto di soluzione, concentrazione e diluizioni
│       ├── m4-02.js    # Sistemi acido-base: teorie, forza e neutralizzazione
│       ├── m4-03.js    # Definizione e scala del pH, pOH e calcoli in soluzione
│       ├── m4-04.js    # Reazioni di ossidazione e di riduzione (redox)
│       ├── m4-05.js    # Reazioni di combustione: stechiometria, energetica e ambiente
│       ├── m5-01.js    # Struttura dei composti del carbonio, ibridazione e isomeria
│       ├── m5-02.js    # Idrocarburi più semplici: alcani, alcheni, alchini e aromatici
│       └── m5-03.js    # Composti organici elementari e gruppi funzionali
└── README.md           # Documentazione e mappa completa delle lezioni
```

## Mappa dei moduli e delle lezioni (5 moduli, 20 lezioni)

Il percorso copre integralmente tutti i 27 argomenti previsti dal programma (18 lezioni *core*) più 2 integrazioni fondamentali contrassegnate con **`Integrazione TOLC-I`** (`isIntegration: true`).

### Modulo 1 — Materia, struttura atomica e tavola periodica
| Codice | File | Titolo | Tipo | Prerequisiti |
| --- | --- | --- | --- | --- |
| 1.1 | `js/lessons/m1-01.js` | Stati di aggregazione, sostanze pure, miscele e trasformazioni della materia | Integrazione TOLC-I | — |
| 1.2 | `js/lessons/m1-02.js` | Struttura dell'atomo: protoni, neutroni, elettroni, numero atomico e numero di massa | Core | 1.1 |
| 1.3 | `js/lessons/m1-03.js` | Configurazione elettronica, orbitali ed elettroni di valenza | Integrazione TOLC-I | 1.2 |
| 1.4 | `js/lessons/m1-04.js` | Tavola periodica degli elementi e proprietà periodiche | Core | 1.2, 1.3 |

### Modulo 2 — Legami chimici, composti, acqua e atmosfera
| Codice | File | Titolo | Tipo | Prerequisiti |
| --- | --- | --- | --- | --- |
| 2.1 | `js/lessons/m2-01.js` | Legami e composti ionici | Core | 1.3, 1.4 |
| 2.2 | `js/lessons/m2-02.js` | Struttura delle molecole e composti molecolari | Core | 1.3, 1.4, 2.1 |
| 2.3 | `js/lessons/m2-03.js` | Forze intermolecolari e proprietà fisiche dei composti | Core | 1.1, 2.1, 2.2 |
| 2.4 | `js/lessons/m2-04.js` | Acqua e sue proprietà, e composizione dell'atmosfera | Core | 1.1, 2.2, 2.3 |

### Modulo 3 — Simbologia chimica, reazioni e stechiometria
| Codice | File | Titolo | Tipo | Prerequisiti |
| --- | --- | --- | --- | --- |
| 3.1 | `js/lessons/m3-01.js` | Simboli degli elementi chimici e lettura delle formule chimiche | Core | 1.1, 1.2, 1.4, 2.1, 2.2 |
| 3.2 | `js/lessons/m3-02.js` | Interpretazione e bilanciamento delle equazioni chimiche | Core | 3.1 |
| 3.3 | `js/lessons/m3-03.js` | Concetto di mole, numero di Avogadro e massa molare | Core | 1.2, 3.1 |
| 3.4 | `js/lessons/m3-04.js` | Calcoli stechiometrici, reagente limitante e resa di reazione | Core | 3.2, 3.3 |

### Modulo 4 — Soluzioni, sistemi acido-base e ossidoriduzione
| Codice | File | Titolo | Tipo | Prerequisiti |
| --- | --- | --- | --- | --- |
| 4.1 | `js/lessons/m4-01.js` | Concetto di soluzione, concentrazione e diluizioni | Core | 1.1, 2.1, 2.3, 2.4, 3.3, 3.4 |
| 4.2 | `js/lessons/m4-02.js` | Sistemi acido-base: teorie, forza e neutralizzazione | Core | 2.1, 2.4, 3.1, 3.2, 3.4, 4.1 |
| 4.3 | `js/lessons/m4-03.js` | Definizione e scala del pH, pOH e calcoli in soluzione | Core | 3.3, 4.1, 4.2 |
| 4.4 | `js/lessons/m4-04.js` | Reazioni di ossidazione e di riduzione (redox) | Core | 1.4, 3.1, 3.2, 3.4 |
| 4.5 | `js/lessons/m4-05.js` | Reazioni di combustione: stechiometria, energetica e ambiente | Core | 2.4, 3.2, 3.3, 3.4, 4.4 |

### Modulo 5 — Chimica organica elementare
| Codice | File | Titolo | Tipo | Prerequisiti |
| --- | --- | --- | --- | --- |
| 5.1 | `js/lessons/m5-01.js` | Struttura dei composti del carbonio, ibridazione e isomeria | Core | 1.3, 2.2 |
| 5.2 | `js/lessons/m5-02.js` | Idrocarburi più semplici: alcani, alcheni, alchini e aromatici | Core | 2.3, 4.4, 4.5, 5.1 |
| 5.3 | `js/lessons/m5-03.js` | Composti organici elementari e gruppi funzionali | Core | 2.3, 4.3, 5.1, 5.2 |

## Interfaccia e tema scuro nativo

- **Tema scuro obbligatorio (`color-scheme: dark`):** palette ardesia/antracite centralizzata in `:root` (`#0d1117` sfondo principale, `#161b22` e `#1c2128` superfici, `#30363d` bordi, `#e6edf3` testo corpo, `#9aa4b2` metadati), senza `#000000` né blocchi estesi `#ffffff`; scrollbar scure e box semantici traslucidi (`rgba(...)`) con bordo sinistro colorato.
- **Grafici e diagrammi SVG inline:** tutti i 40 SVG distribuiti nelle 20 lezioni (2 per lezione) sono progettati nativamente per sfondo scuro (linee e assi `#c9d1d9` / `#444c56`, testi `#e6edf3` / `#9aa4b2`, accenti `#58a6ff`, `#39c5cf`, `#3fb950`, `#e3b341`, `#f78166`, `#d2a8ff`).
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
