# Piattaforma Didattica TOLC-I — Fisica

Ambiente web didattico autonomo, navigabile direttamente offline (`file://`), dedicato alla macroarea **Fisica** della sezione **Scienze** del **TOLC-I**.

## Come aprire la piattaforma

1. Apri direttamente [index.html](index.html) con qualsiasi browser moderno (Chrome, Firefox, Edge, Safari).
2. Non è richiesto alcun server locale, bundler o processo di build: tutti i file usano script classici e il registro globale `window.TOLC_LESSONS`.
3. Per il rendering tipografico delle formule fisiche e matematiche (`$$...$$` e `$...$`) viene caricato KaTeX 0.16.11 tramite CDN jsDelivr; in totale assenza di rete la piattaforma resta pienamente navigabile mostrando la sintassi LaTeX leggibile insieme a un avviso discreto.
4. Il progresso di studio (lezioni segnate come completate) viene salvato automaticamente in `localStorage` (`tolc_i_03_01_fisica_progress_v1`) con fallback in memoria.

## Struttura del progetto

```text
tolc-i/03-scienze/01-fisica/
├── index.html          # Shell HTML, sidebar gerarchica, caricamento KaTeX e script moduli
├── css/
│   └── style.css       # Tema scuro nativo (color-scheme: dark), responsive, stampa e box didattici
├── js/
│   ├── syllabus.js     # Metadati dei 6 moduli, 33 lezioni, prerequisiti, dipendenze e stato
│   ├── app.js          # Motore SPA hash-based, ricerca, filtri, toggle soluzioni e KaTeX
│   └── lessons/        # 33 file indipendenti (una lezione completa = un file)
│       ├── m1-01.js … m1-05.js   # Fondamenti della fisica e cinematica
│       ├── m2-01.js … m2-06.js   # Dinamica, lavoro, energia e fluidi
│       ├── m3-01.js … m3-07.js   # Termodinamica e calorimetria
│       ├── m4-01.js … m4-06.js   # Ottica geometrica e strumenti ottici
│       ├── m5-01.js … m5-06.js   # Elettrostatica e circuiti CC
│       └── m6-01.js … m6-03.js   # Magnetismo, induzione e onde EM
└── README.md           # Documentazione e mappa completa delle lezioni
```

## Mappa dei moduli e delle lezioni (6 moduli, 33 lezioni)

Le lezioni contrassegnate con **`Integrazione TOLC-I`** (`isIntegration: true`) completano i 38 argomenti di partenza con i contenuti trasversali indispensabili per la prova ufficiale: moti nel piano (circolare uniforme e parabolico), potenziale elettrico ed elettronvolt, induzione elettromagnetica e trasformatore ideale.

### Modulo 1 — Fondamenti della fisica e cinematica
| Codice | File | Titolo | Tipo | Prerequisiti |
| --- | --- | --- | --- | --- |
| 1.1 | `js/lessons/m1-01.js` | Misure fisiche, unità di misura e analisi dimensionale | Core | — |
| 1.2 | `js/lessons/m1-02.js` | Grandezze scalari e vettoriali e operazioni con i vettori | Core | 1.1 |
| 1.3 | `js/lessons/m1-03.js` | Spostamento, sistemi di riferimento e velocità | Core | 1.1, 1.2 |
| 1.4 | `js/lessons/m1-04.js` | Accelerazione e moto rettilineo uniformemente accelerato | Core | 1.2, 1.3 |
| 1.5 | `js/lessons/m1-05.js` | Moto circolare uniforme e moto parabolico | Integrazione TOLC-I | 1.2, 1.3, 1.4 |

### Modulo 2 — Dinamica, lavoro, energia e meccanica dei fluidi
| Codice | File | Titolo | Tipo | Prerequisiti |
| --- | --- | --- | --- | --- |
| 2.1 | `js/lessons/m2-01.js` | Forza, peso e principali forze della meccanica | Core | 1.1, 1.2 |
| 2.2 | `js/lessons/m2-02.js` | Legge d'inerzia, leggi di Newton e principio di azione e reazione | Core | 1.3, 1.4, 1.5, 2.1 |
| 2.3 | `js/lessons/m2-03.js` | Massa, quantità di moto, impulso e urti | Core | 1.2, 1.3, 2.2 |
| 2.4 | `js/lessons/m2-04.js` | Lavoro, energia cinetica, energia potenziale e conservazione | Core | 1.2, 1.4, 2.1, 2.2, 2.3 |
| 2.5 | `js/lessons/m2-05.js` | Potenza meccanica e rendimento | Core | 2.4 |
| 2.6 | `js/lessons/m2-06.js` | Meccanica dei fluidi: idrostatica e fluidodinamica | Core | 1.1, 2.1, 2.2, 2.4 |

### Modulo 3 — Termodinamica e calorimetria
| Codice | File | Titolo | Tipo | Prerequisiti |
| --- | --- | --- | --- | --- |
| 3.1 | `js/lessons/m3-01.js` | Temperatura, scale termometriche ed equilibrio termico | Core | 1.1 |
| 3.2 | `js/lessons/m3-02.js` | Dilatazione termica di solidi e liquidi | Core | 3.1 |
| 3.3 | `js/lessons/m3-03.js` | Calore, calore specifico e passaggi di stato | Core | 2.4, 3.1 |
| 3.4 | `js/lessons/m3-04.js` | Trasmissione del calore: conduzione, convezione e irraggiamento | Core | 3.1, 3.3 |
| 3.5 | `js/lessons/m3-05.js` | Equazione di stato dei gas perfetti e teoria cinetica | Core | 2.3, 2.6, 3.1, 3.2 |
| 3.6 | `js/lessons/m3-06.js` | Primo principio della termodinamica e trasformazioni dei gas | Core | 2.4, 2.6, 3.3, 3.4, 3.5 |
| 3.7 | `js/lessons/m3-07.js` | Secondo principio della termodinamica, macchine termiche ed entropia | Core | 2.5, 3.5, 3.6 |

### Modulo 4 — Ottica geometrica e strumenti ottici
| Codice | File | Titolo | Tipo | Prerequisiti |
| --- | --- | --- | --- | --- |
| 4.1 | `js/lessons/m4-01.js` | Principi dell'ottica geometrica e riflessione della luce | Core | — |
| 4.2 | `js/lessons/m4-02.js` | Indice di rifrazione, rifrazione della luce e riflessione totale | Core | 4.1 |
| 4.3 | `js/lessons/m4-03.js` | Prismi ottici e dispersione della luce | Core | 4.2 |
| 4.4 | `js/lessons/m4-04.js` | Specchi sferici concavi e convessi | Core | 4.1 |
| 4.5 | `js/lessons/m4-05.js` | Lenti sottili convesse (convergenti) e concave (divergenti) | Core | 4.2, 4.3, 4.4 |
| 4.6 | `js/lessons/m4-06.js` | Sistemi di lenti, occhio umano e strumenti ottici | Core | 4.4, 4.5 |

### Modulo 5 — Elettrostatica e circuiti elettrici in corrente continua
| Codice | File | Titolo | Tipo | Prerequisiti |
| --- | --- | --- | --- | --- |
| 5.1 | `js/lessons/m5-01.js` | Elettrostatica e legge di Coulomb | Core | 1.1, 1.2, 2.1 |
| 5.2 | `js/lessons/m5-02.js` | Campo elettrico e linee di forza | Core | 1.2, 5.1 |
| 5.3 | `js/lessons/m5-03.js` | Potenziale elettrico, differenza di potenziale ed energia elettrostatica | Integrazione TOLC-I | 2.4, 5.1, 5.2 |
| 5.4 | `js/lessons/m5-04.js` | Condensatori, capacità e associazioni in serie e parallelo | Core | 5.2, 5.3 |
| 5.5 | `js/lessons/m5-05.js` | Intensità di corrente elettrica, resistenza e leggi di Ohm | Core | 2.5, 5.1, 5.3 |
| 5.6 | `js/lessons/m5-06.js` | Circuiti elettrici elementari, serie/parallelo e leggi di Kirchhoff | Core | 5.3, 5.4, 5.5 |

### Modulo 6 — Magnetismo, induzione e onde elettromagnetiche
| Codice | File | Titolo | Tipo | Prerequisiti |
| --- | --- | --- | --- | --- |
| 6.1 | `js/lessons/m6-01.js` | Campo magnetostatico, forza di Lorentz e interazioni magnetiche | Core | 1.2, 1.5, 5.2, 5.5, 5.6 |
| 6.2 | `js/lessons/m6-02.js` | Induzione elettromagnetica e legge di Faraday-Neumann-Lenz | Integrazione TOLC-I | 5.6, 6.1 |
| 6.3 | `js/lessons/m6-03.js` | Onde e radiazioni elettromagnetiche: spettro e propagazione | Core | 1.5, 3.4, 4.2, 4.3, 5.2, 6.1, 6.2 |

## Interfaccia e tema scuro nativo

- **Tema scuro obbligatorio (`color-scheme: dark`):** palette ardesia/antracite centralizzata in `:root` (`#0d1117` sfondo, `#161b22` e `#1c2128` superfici, `#30363d` bordi, `#e6edf3` testo principale, senza `#000000` né blocchi estesi `#ffffff`), scrollbar scure e box semantici traslucidi (`rgba(...)`) con bordo sinistro colorato.
- **Grafici e diagrammi SVG inline:** tutti i **66 diagrammi SVG** distribuiti nelle 33 lezioni (2 per lezione) sono progettati nativamente per sfondo scuro (assi `#9aa4b2` / `#c9d1d9`, testi `#e6edf3` / `#9aa4b2`, curve e accenti `#58a6ff`, `#39c5cf`, `#3fb950`, `#e3b341`, `#f78166`, `#d2a8ff`).
- **Stampa:** il foglio di stile include una media query `@media print` dedicata che commuta alla visualizzazione chiara su carta.

## Standard didattico (11 sezioni per ogni lezione)

1. Introduzione e obiettivi didattici
2. Spiegazione teorica approfondita
3. Definizioni e terminologia specifica
4. Formule, proprietà, regole e relativi ambiti di applicazione
5. Dimostrazioni e motivazioni teoriche
6. Esempi svolti passo-passo (**99 esempi** totali — 3 di difficoltà crescente per lezione)
7. Rappresentazioni visive e schemi didattici (**66 diagrammi SVG** in tema scuro + tabelle comparative)
8. Errori frequenti e relative spiegazioni (**132 trappole tipiche** TOLC-I — 4 per lezione)
9. Esercizi progressivi (**198 esercizi** totali — 2 Base, 2 Intermedio, 2 Stile TOLC-I con opzioni A–E per lezione)
10. Soluzioni consultabili separatamente (nascoste di default, toggle singolo e globale, analisi dei distrattori nei quesiti TOLC-I)
11. Riepilogo dei concetti fondamentali
