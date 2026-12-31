# Piattaforma Didattica TOLC-I — Comprensione e analisi del testo

Ambiente web didattico autonomo, nativamente a tema scuro e navigabile direttamente offline (`file://`), dedicato alla macroarea **Comprensione e analisi del testo** della sezione **Comprensione verbale** del **TOLC-I** (2 brani, 10 quesiti in 20 minuti; punteggio `+1 / 0 / −0,25`).

## Come aprire la piattaforma

1. Apri direttamente [index.html](index.html) con qualsiasi browser moderno (Chrome, Firefox, Edge, Safari).
2. Non è richiesto alcun server locale, bundler o processo di build: tutti i file usano script classici e il registro globale `window.TOLC_LESSONS`.
3. Per il rendering tipografico di schemi logici, quantificatori e formule (`$$...$$` e `$...$`) viene caricato KaTeX 0.16.11 tramite CDN jsDelivr; in totale assenza di rete la piattaforma resta pienamente navigabile mostrando la sintassi LaTeX leggibile insieme a un avviso discreto.
4. Il progresso di studio (lezioni segnate come completate) viene salvato automaticamente in `localStorage` (`tolc_i_04_comprensione_verbale_progress_v1`) con fallback in memoria.

## Struttura del progetto

```text
tolc-i/04-comprensione-verbale/
├── index.html          # Shell HTML, sidebar gerarchica, caricamento KaTeX e script moduli
├── css/
│   └── style.css       # Tema scuro nativo (color-scheme: dark), responsive, stampa e box didattici
├── js/
│   ├── syllabus.js     # Metadati dei 4 moduli, 12 lezioni, prerequisiti, dipendenze e stato
│   ├── app.js          # Motore SPA hash-based, ricerca, filtri, toggle soluzioni e KaTeX
│   └── lessons/        # 12 file indipendenti (una lezione completa = un file)
│       ├── m1-01.js    # Architettura del testo, tipologie testuali e coesione (INT)
│       ├── m1-02.js    # Individuazione dell'argomento principale
│       ├── m1-03.js    # Individuazione delle informazioni esplicite
│       ├── m2-01.js    # Comprensione del significato di un termine nel contesto
│       ├── m2-02.js    # Distinzione tra fatti e opinioni
│       ├── m2-03.js    # Individuazione delle informazioni implicite
│       ├── m3-01.js    # Riconoscimento della tesi dell'autore
│       ├── m3-02.js    # Individuazione di causa ed effetto
│       ├── m3-03.js    # Riconoscimento delle conclusioni di un testo
│       ├── m4-01.js    # Valutazione della coerenza di un'affermazione
│       ├── m4-02.js    # Sintesi e interpretazione di un brano
│       └── m4-03.js    # Anatomia dei distrattori, lettura strategica e protocollo TOLC-I (INT)
└── README.md           # Documentazione e mappa completa delle lezioni
```

## Mappa dei moduli e delle lezioni (4 moduli, 12 lezioni)

Le lezioni contrassegnate con **`Integrazione TOLC-I`** (`isIntegration: true`) integrano i 10 argomenti ufficiali con le basi di coesione testuale (anafore, incapsulatori e connettivi) e con l'anatomia dei distrattori, il protocollo di lettura strategica e il valore atteso.

### Modulo 1 — Architettura del testo, tema e informazione esplicita
| Codice | File | Titolo | Tipo | Prerequisiti |
| --- | --- | --- | --- | --- |
| 1.1 | `js/lessons/m1-01.js` | Architettura del testo, tipologie testuali e coesione (anafore e connettivi) | Integrazione TOLC-I | — |
| 1.2 | `js/lessons/m1-02.js` | Individuazione dell'argomento principale | Core | 1.1 |
| 1.3 | `js/lessons/m1-03.js` | Individuazione delle informazioni esplicite | Core | 1.1, 1.2 |

### Modulo 2 — Lessico in contesto, fatti vs opinioni e livello implicito
| Codice | File | Titolo | Tipo | Prerequisiti |
| --- | --- | --- | --- | --- |
| 2.1 | `js/lessons/m2-01.js` | Comprensione del significato di un termine nel contesto | Core | 1.1, 1.3 |
| 2.2 | `js/lessons/m2-02.js` | Distinzione tra fatti e opinioni | Core | 1.1, 1.2, 1.3, 2.1 |
| 2.3 | `js/lessons/m2-03.js` | Individuazione delle informazioni implicite | Core | 1.3, 2.1, 2.2 |

### Modulo 3 — Struttura argomentativa: tesi, nessi causali e conclusioni
| Codice | File | Titolo | Tipo | Prerequisiti |
| --- | --- | --- | --- | --- |
| 3.1 | `js/lessons/m3-01.js` | Riconoscimento della tesi dell'autore | Core | 1.2, 2.2, 2.3 |
| 3.2 | `js/lessons/m3-02.js` | Individuazione di causa ed effetto | Core | 1.1, 2.3, 3.1 |
| 3.3 | `js/lessons/m3-03.js` | Riconoscimento delle conclusioni di un testo | Core | 2.2, 2.3, 3.1, 3.2 |

### Modulo 4 — Coerenza, sintesi critica e strategie d'esame TOLC-I
| Codice | File | Titolo | Tipo | Prerequisiti |
| --- | --- | --- | --- | --- |
| 4.1 | `js/lessons/m4-01.js` | Valutazione della coerenza di un'affermazione | Core | 1.3, 2.1, 2.2, 2.3, 3.1, 3.2, 3.3 |
| 4.2 | `js/lessons/m4-02.js` | Sintesi e interpretazione di un brano | Core | 1.2, 2.1, 2.3, 3.1, 3.2, 3.3, 4.1 |
| 4.3 | `js/lessons/m4-03.js` | Anatomia dei distrattori, lettura strategica e protocollo d'esame TOLC-I | Integrazione TOLC-I | 3.3, 4.1, 4.2 |

## Interfaccia e tema scuro nativo

- **Tema scuro obbligatorio (`color-scheme: dark`):** palette ardesia/antracite centralizzata in `:root` (`#0d1117` sfondo, `#161b22` e `#1c2128` superfici, `#30363d` bordi, `#e6edf3` testo principale, senza `#000000` né blocchi estesi `#ffffff`), scrollbar scure, box semantici traslucidi (`rgba(...)`) con bordo sinistro colorato e stili dedicati ai brani (`.passage-box`), alle evidenziazioni (`.hl-cue`, `.hl-warn`, `.hl-ok`, `.hl-no`) e alle opzioni in colonna singola.
- **Schemi e diagrammi SVG inline:** tutti i **24 SVG** distribuiti nelle 12 lezioni (2 per lezione) sono progettati nativamente per sfondo scuro (assi/bordi `#c9d1d9` / `#444c56`, testi `#e6edf3` / `#9aa4b2`, accenti `#58a6ff`, `#39c5cf`, `#3fb950`, `#e3b341`, `#f78166`, `#d2a8ff`).
- **Stampa:** il foglio di stile include una media query `@media print` dedicata alla visualizzazione su carta.

## Standard didattico (11 sezioni per ogni lezione)

1. Introduzione e obiettivi didattici
2. Spiegazione teorica approfondita
3. Definizioni e terminologia specifica
4. Formule, proprietà, regole e relativi ambiti di applicazione
5. Dimostrazioni e motivazioni teoriche
6. Esempi svolti passo-passo (3 esempi di difficoltà crescente per lezione — **36 esempi totali**)
7. Rappresentazioni visive e schemi didattici (2 SVG inline puliti in tema scuro per lezione — **24 SVG totali**)
8. Errori frequenti e relative spiegazioni (4 trappole tipiche TOLC-I per lezione — **48 schede errore totali**)
9. Esercizi progressivi (6 esercizi: 2 Base, 2 Intermedio, 2 Stile TOLC-I con 5 opzioni A–E — **72 esercizi totali**)
10. Soluzioni consultabili separatamente (nascoste di default, toggle singolo e globale, analisi dei distrattori nei quesiti TOLC-I)
11. Riepilogo dei concetti fondamentali
