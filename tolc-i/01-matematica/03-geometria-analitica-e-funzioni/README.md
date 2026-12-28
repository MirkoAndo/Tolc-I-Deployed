# Geometria analitica e funzioni — Piattaforma Didattica TOLC-I

Ambiente didattico web statico, nativamente a **tema scuro** e navigabile offline via `file://`, dedicato alla macroarea **Geometria analitica e funzioni** della sezione Matematica del TOLC-I.

## Struttura del progetto

```text
03-geometria-analitica-e-funzioni/
├── index.html                  # Shell HTML, caricamento KaTeX (CDN) e script delle lezioni
├── css/
│   └── style.css               # Tema scuro nativo (color-scheme: dark), responsive, box didattici
├── js/
│   ├── syllabus.js             # Metadati dei 5 moduli, 18 lezioni, prerequisiti e dipendenze
│   ├── app.js                  # Motore SPA: sidebar, ricerca, filtri, KaTeX, toggle soluzioni
│   └── lessons/
│       ├── m1-01.js            # Modulo 1 — Piano cartesiano e coordinate
│       ├── m1-02.js            # Modulo 1 — Distanza tra due punti e punto medio
│       ├── m1-03.js            # Modulo 1 — Equazione della retta
│       ├── m1-04.js            # Modulo 1 — Coefficiente angolare e intersezioni
│       ├── m2-01.js            # Modulo 2 — Parabola ed equazione cartesiana
│       ├── m2-02.js            # Modulo 2 — Circonferenza ed equazione cartesiana
│       ├── m2-03.js            # Modulo 2 — Ellisse ed equazione cartesiana
│       ├── m2-04.js            # Modulo 2 — Iperbole ed equazione cartesiana [INT]
│       ├── m3-01.js            # Modulo 3 — Concetto e dominio di una funzione
│       ├── m3-02.js            # Modulo 3 — Proprietà, composizione e funzione inversa [INT]
│       ├── m3-03.js            # Modulo 3 — Grafici delle funzioni elementari
│       ├── m3-04.js            # Modulo 3 — Proprietà e trasformazioni dei grafici
│       ├── m4-01.js            # Modulo 4 — Funzioni potenza
│       ├── m4-02.js            # Modulo 4 — Funzioni esponenziali
│       ├── m4-03.js            # Modulo 4 — Funzioni logaritmiche
│       ├── m5-01.js            # Modulo 5 — Equazioni e disequazioni esponenziali
│       ├── m5-02.js            # Modulo 5 — Equazioni e disequazioni logaritmiche
│       └── m5-03.js            # Modulo 5 — Risoluzione grafica e problemi misti TOLC-I [INT]
└── README.md                   # Documentazione della struttura e mappa delle lezioni
```

## Mappa dei moduli e delle lezioni

Ogni lezione adotta lo standard completo in **11 sezioni numerate** (introduzione e obiettivi, spiegazione teorica, definizioni, formule e casi limite, dimostrazioni/motivazioni, ≥ 3 esempi svolti passo-passo, grafici cartesiani e schemi in SVG inline per sfondo scuro, 4 errori frequenti TOLC-I, 6 esercizi progressivi — 2 base, 2 intermedio, 2 in stile TOLC-I con 5 opzioni A–E — soluzioni consultabili separatamente con analisi dei distrattori e riepilogo finale).

### Modulo 1 — Piano cartesiano e retta
| Codice | File | Titolo | Tipo | Prerequisiti | Sblocca → |
|---|---|---|---|---|---|
| 1.1 | `m1-01.js` | Piano cartesiano e coordinate | Core | — | 1.2, 1.3, 3.1 |
| 1.2 | `m1-02.js` | Distanza tra due punti e punto medio | Core | 1.1 | 1.3, 1.4, 2.2, 2.3, 2.4 |
| 1.3 | `m1-03.js` | Equazione della retta | Core | 1.1, 1.2 | 1.4, 2.1, 3.3 |
| 1.4 | `m1-04.js` | Coefficiente angolare e intersezioni | Core | 1.2, 1.3 | 2.1, 2.2, 2.4, 5.3 |

### Modulo 2 — Le coniche nel piano cartesiano
| Codice | File | Titolo | Tipo | Prerequisiti | Sblocca → |
|---|---|---|---|---|---|
| 2.1 | `m2-01.js` | Parabola ed equazione cartesiana | Core | 1.3, 1.4 | 2.2, 3.3, 3.4, 5.3 |
| 2.2 | `m2-02.js` | Circonferenza ed equazione cartesiana | Core | 1.2, 1.4, 2.1 | 2.3, 5.3 |
| 2.3 | `m2-03.js` | Ellisse ed equazione cartesiana | Core | 1.2, 2.2 | 2.4 |
| 2.4 | `m2-04.js` | Iperbole ed equazione cartesiana | Integrazione TOLC-I | 1.2, 1.4, 2.3 | 3.3, 4.1 |

### Modulo 3 — Fondamenti sulle funzioni e trasformazioni grafiche
| Codice | File | Titolo | Tipo | Prerequisiti | Sblocca → |
|---|---|---|---|---|---|
| 3.1 | `m3-01.js` | Concetto e dominio di una funzione | Core | 1.1 | 3.2, 3.3, 4.1, 4.2, 4.3, 5.2 |
| 3.2 | `m3-02.js` | Proprietà delle funzioni, composizione e funzione inversa | Integrazione TOLC-I | 3.1 | 3.3, 3.4, 4.1, 4.3 |
| 3.3 | `m3-03.js` | Grafici delle funzioni elementari | Core | 1.3, 2.1, 2.4, 3.1, 3.2 | 3.4, 4.1, 4.2, 4.3 |
| 3.4 | `m3-04.js` | Proprietà e trasformazioni dei grafici | Core | 2.1, 3.2, 3.3 | 4.2, 4.3, 5.3 |

### Modulo 4 — Funzioni potenza, esponenziali e logaritmiche
| Codice | File | Titolo | Tipo | Prerequisiti | Sblocca → |
|---|---|---|---|---|---|
| 4.1 | `m4-01.js` | Funzioni potenza | Core | 2.4, 3.1, 3.2, 3.3 | 4.2, 5.3 |
| 4.2 | `m4-02.js` | Funzioni esponenziali | Core | 3.1, 3.3, 3.4, 4.1 | 4.3, 5.1, 5.3 |
| 4.3 | `m4-03.js` | Funzioni logaritmiche | Core | 3.1, 3.2, 3.3, 3.4, 4.2 | 5.1, 5.2, 5.3 |

### Modulo 5 — Equazioni, disequazioni e problemi misti
| Codice | File | Titolo | Tipo | Prerequisiti | Sblocca → |
|---|---|---|---|---|---|
| 5.1 | `m5-01.js` | Equazioni e disequazioni esponenziali | Core | 4.2, 4.3 | 5.2, 5.3 |
| 5.2 | `m5-02.js` | Equazioni e disequazioni logaritmiche | Core | 3.1, 4.3, 5.1 | 5.3 |
| 5.3 | `m5-03.js` | Risoluzione grafica e problemi misti TOLC-I | Integrazione TOLC-I | 1.4, 2.1, 2.2, 3.4, 4.1, 4.2, 4.3, 5.1, 5.2 | — |

## Statistiche complessive

- **Moduli progressivi:** 5
- **Lezioni complete:** 18 (15 core + 3 integrazioni TOLC-I)
- **Esempi svolti passo-passo:** 54
- **Grafici cartesiani e schemi SVG (dark mode):** 29
- **Schede di errori frequenti TOLC-I:** 72
- **Esercizi progressivi con soluzioni nascoste di default:** 108 (36 base, 36 intermedio, 36 in formato TOLC-I con 5 opzioni A–E e analisi dei distrattori)

## Utilizzo

1. Apri direttamente `index.html` con un qualsiasi browser moderno (compatibilità completa con protocollo `file://`: nessuna build, nessun server locale, nessun `fetch()` né ES module).
2. Le formule matematiche (`$$...$$` e `$...$`) vengono renderizzate automaticamente tramite KaTeX `0.16.11` (CDN jsDelivr). In assenza di connessione internet il sito resta navigabile e mostra un avviso informativo visualizzando il LaTeX sorgente.
3. L'avanzamento di studio (lezioni segnate come completate) viene salvato localmente in `localStorage` sotto la chiave `tolc_i_03_geometria_analitica_e_funzioni_progress_v1` (con fallback in memoria se `localStorage` non è disponibile).
4. La piattaforma utilizza nativamente un tema scuro ad alto contrasto controllato (`color-scheme: dark`, sfondo `#0d1117`, superfici `#161b22`/`#1c2128`, testo `#e6edf3`, formule KaTeX che ereditano il colore chiaro del contesto e SVG inline progettati per sfondo scuro).
