# Piattaforma Didattica TOLC-I — Geometria euclidea

Ambiente web didattico autonomo, **nativamente a tema scuro** (`color-scheme: dark`), navigabile direttamente offline (`file://`), dedicato alla macroarea **Geometria euclidea** della sezione **Matematica** del **TOLC-I**.

## Come aprire la piattaforma

1. Apri direttamente [index.html](index.html) con qualsiasi browser moderno (Chrome, Firefox, Edge, Safari).
2. Non è richiesto alcun server locale, bundler o build: tutti i file usano script classici e il registro globale `window.TOLC_LESSONS`.
3. Per il rendering tipografico delle formule matematiche (`$$...$$` e `$...$`) viene caricato KaTeX 0.16.11 tramite CDN jsDelivr; in assenza di rete la piattaforma resta pienamente navigabile mostrando la sintassi LaTeX leggibile e un avviso discreto.
4. Il tema scuro nativo (sfondo `#0d1117`, superfici `#161b22` / `#1c2128`, testo `#e6edf3`, box semantici traslucidi e diagrammi SVG inline progettati appositamente per sfondo scuro) è pensato per lunghe sessioni di studio senza affaticamento visivo.
5. Il progresso di studio (lezioni segnate come completate) viene salvato automaticamente in `localStorage` con fallback in memoria.

## Struttura del progetto

```text
tolc-i/01-matematica/02-geometria-euclidea/
├── index.html          # Shell HTML, sidebar gerarchica, caricamento KaTeX e script moduli
├── css/
│   └── style.css       # Tema scuro nativo, tipografia, responsive, KaTeX e box didattici
├── js/
│   ├── syllabus.js     # Metadati dei 5 moduli, 18 lezioni, prerequisiti, dipendenze e stato
│   ├── app.js          # Motore SPA hash-based, ricerca, filtri, toggle soluzioni e KaTeX
│   └── lessons/        # 18 file indipendenti (una lezione completa = un file)
│       ├── m1-01.js … m1-05.js
│       ├── m2-01.js … m2-04.js
│       ├── m3-01.js … m3-04.js
│       ├── m4-01.js … m4-02.js
│       └── m5-01.js … m5-03.js
└── README.md           # Documentazione e mappa completa delle lezioni
```

## Mappa dei moduli e delle lezioni (5 moduli, 18 lezioni)

Le lezioni contrassegnate con **`Integrazione TOLC-I`** (`isIntegration: true`) completano gli argomenti di partenza con contenuti fondamentali ad alta resa per il test (teoremi di Pitagora ed Euclide, Talete e similitudine, quadrilateri notevoli, poligoni inscritti e circoscritti).

### Modulo 1 — Enti fondamentali, rette, angoli e luoghi geometrici
| Codice | File | Titolo | Tipo | Prerequisiti |
| --- | --- | --- | --- | --- |
| 1.1 | `js/lessons/m1-01.js` | Segmenti: proprietà e misure | Core | — |
| 1.2 | `js/lessons/m1-02.js` | Angoli: classificazione e proprietà | Core | 1.1 |
| 1.3 | `js/lessons/m1-03.js` | Rette nel piano e posizioni reciproche | Core | 1.1, 1.2 |
| 1.4 | `js/lessons/m1-04.js` | Luoghi geometrici notevoli | Core | 1.1, 1.2, 1.3 |
| 1.5 | `js/lessons/m1-05.js` | Piani e rette nello spazio: posizioni reciproche | Core | 1.3, 1.4 |

### Modulo 2 — Triangoli, teoremi metrici e quadrilateri
| Codice | File | Titolo | Tipo | Prerequisiti |
| --- | --- | --- | --- | --- |
| 2.1 | `js/lessons/m2-01.js` | Triangoli: proprietà, classificazione e congruenza | Core | 1.1, 1.2, 1.3, 1.4 |
| 2.2 | `js/lessons/m2-02.js` | Teoremi di Pitagora, Euclide e triangoli rettangoli notevoli | Integrazione TOLC-I | 1.3, 2.1 |
| 2.3 | `js/lessons/m2-03.js` | Teorema di Talete e similitudine nel piano | Integrazione TOLC-I | 1.3, 2.1, 2.2 |
| 2.4 | `js/lessons/m2-04.js` | Quadrilateri notevoli e relative proprietà | Integrazione TOLC-I | 2.1, 2.2 |

### Modulo 3 — Circonferenza, poligoni e misura delle figure piane
| Codice | File | Titolo | Tipo | Prerequisiti |
| --- | --- | --- | --- | --- |
| 3.1 | `js/lessons/m3-01.js` | Circonferenza e cerchio | Core | 1.4, 2.1, 2.2, 2.3 |
| 3.2 | `js/lessons/m3-02.js` | Poligoni inscritti e circoscritti | Integrazione TOLC-I | 1.4, 2.1, 2.2, 2.4, 3.1 |
| 3.3 | `js/lessons/m3-03.js` | Poligoni e poligoni regolari | Core | 2.1, 2.2, 2.4, 3.2 |
| 3.4 | `js/lessons/m3-04.js` | Perimetri e aree delle figure piane | Core | 2.1, 2.2, 2.3, 2.4, 3.1, 3.2, 3.3 |

### Modulo 4 — Poliedri: prismi, parallelepipedi e piramidi
| Codice | File | Titolo | Tipo | Prerequisiti |
| --- | --- | --- | --- | --- |
| 4.1 | `js/lessons/m4-01.js` | Prismi e parallelepipedi | Core | 1.5, 2.2, 2.4, 3.2, 3.3, 3.4 |
| 4.2 | `js/lessons/m4-02.js` | Piramidi e tronchi di piramide | Core | 1.5, 2.2, 2.3, 3.2, 3.3, 3.4, 4.1 |

### Modulo 5 — Solidi di rotazione, sfere e sintesi su superfici e volumi
| Codice | File | Titolo | Tipo | Prerequisiti |
| --- | --- | --- | --- | --- |
| 5.1 | `js/lessons/m5-01.js` | Cilindri e coni | Core | 1.5, 2.2, 2.3, 3.1, 3.4, 4.1, 4.2 |
| 5.2 | `js/lessons/m5-02.js` | Sfere e parti della sfera | Core | 1.5, 2.2, 3.1, 3.2, 4.1, 5.1 |
| 5.3 | `js/lessons/m5-03.js` | Superfici e volumi dei solidi: sintesi, scale e solidi composti | Core | 2.3, 3.4, 4.1, 4.2, 5.1, 5.2 |

## Standard didattico (11 sezioni per ogni lezione)

1. Introduzione e obiettivi didattici
2. Spiegazione teorica approfondita
3. Definizioni e terminologia specifica
4. Formule, proprietà, regole e relativi ambiti di applicazione
5. Dimostrazioni e motivazioni teoriche
6. Esempi svolti passo-passo (3 di difficoltà crescente)
7. Rappresentazioni visive e schemi didattici (diagrammi SVG inline in dark mode e tabelle comparative)
8. Errori frequenti e relative spiegazioni (4 trappole tipiche TOLC-I per lezione)
9. Esercizi progressivi (6 esercizi: 2 Base, 2 Intermedio, 2 Stile TOLC-I con opzioni A–E)
10. Soluzioni consultabili separatamente (nascoste di default, toggle singolo e globale, analisi dei distrattori nei quesiti TOLC-I)
11. Riepilogo dei concetti fondamentali
