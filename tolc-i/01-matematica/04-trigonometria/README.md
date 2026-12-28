# Piattaforma Didattica TOLC-I — Trigonometria

Ambiente didattico web statico, **nativamente a tema scuro**, compatibile con apertura diretta da filesystem (`file://`, senza build, senza `fetch()` e senza ES modules) per la macroarea **Trigonometria** della sezione Matematica del TOLC-I.

## Avvio rapido

Aprire direttamente il file `index.html` in un qualsiasi browser moderno.
- Le formule matematiche vengono renderizzate tramite **KaTeX** (CDN `0.16.11`, delimitatori `$$...$$` e `$...$`). In caso di assenza di connessione viene mostrato un avviso e il LaTeX resta comunque leggibile.
- L'avanzamento di studio (lezioni segnate come completate) viene salvato localmente in `localStorage` con fallback automatico in memoria.

## Struttura del progetto

```text
tolc-i/01-matematica/05-trigonometria/
├── index.html                  # Shell HTML, caricamento KaTeX e script ordinati per modulo
├── css/
│   └── style.css               # Tema scuro nativo (color-scheme: dark), responsive, box semantici
├── js/
│   ├── syllabus.js             # Metadati macroarea, 5 moduli, 14 lezioni, dipendenze e stato
│   ├── app.js                  # Motore di navigazione, sidebar, ricerca, filtri, toggle soluzioni, KaTeX
│   └── lessons/
│       ├── m1-01.js            # Misura degli angoli: gradi, radianti e angoli orientati (Integrazione)
│       ├── m1-02.js            # Circonferenza goniometrica
│       ├── m1-03.js            # Seno, coseno e tangente
│       ├── m1-04.js            # Angoli associati e riduzione al primo quadrante (Integrazione)
│       ├── m2-01.js            # Grafico della funzione seno
│       ├── m2-02.js            # Grafico della funzione coseno
│       ├── m2-03.js            # Grafico della funzione tangente
│       ├── m2-04.js            # Funzioni goniometriche inverse (Integrazione)
│       ├── m3-01.js            # Formule di addizione e sottrazione
│       ├── m3-02.js            # Formule di duplicazione
│       ├── m3-03.js            # Formule di bisezione
│       ├── m4-01.js            # Equazioni trigonometriche
│       ├── m4-02.js            # Disequazioni trigonometriche
│       └── m5-01.js            # Relazioni trigonometriche nei triangoli
└── README.md                   # Documentazione e mappa completa del corso
```

## Mappa dei moduli e delle lezioni (5 moduli, 14 lezioni)

Ogni lezione adotta integralmente lo standard a **11 sezioni numerate** (introduzione e obiettivi, teoria approfondita, definizioni, formule e domini di validità, dimostrazioni, ≥3 esempi svolti, grafici SVG inline compatibili con il tema scuro, ≥4 errori frequenti TOLC-I, 6 esercizi progressivi di cui 2 base, 2 intermedi e 2 stile TOLC-I con 5 opzioni A–E e analisi dei distrattori, soluzioni nascoste consultabili singolarmente o globalmente, riepilogo finale).

### Modulo 1 — Fondamenti della goniometria e circonferenza goniometrica

| Codice | ID | Titolo | Integrazione | Prerequisiti | Sblocca → | Stato |
| :--- | :--- | :--- | :---: | :--- | :--- | :---: |
| 1.1 | `m1-01` | Misura degli angoli: gradi, radianti e angoli orientati | Sì | nessuno | `1.2`, `1.3`, `1.4` | Completata |
| 1.2 | `m1-02` | Circonferenza goniometrica | No | `1.1` | `1.3`, `1.4`, `2.1`, `2.2`, `2.3`, `3.1` | Completata |
| 1.3 | `m1-03` | Seno, coseno e tangente | No | `1.1`, `1.2` | `1.4`, `2.1`, `2.2`, `2.3`, `3.1`, `5.1` | Completata |
| 1.4 | `m1-04` | Angoli associati e riduzione al primo quadrante | Sì | `1.1`, `1.2`, `1.3` | `2.1`, `2.2`, `2.3`, `3.1`, `3.3`, `4.1`, `5.1` | Completata |

### Modulo 2 — Grafici delle funzioni goniometriche e funzioni inverse

| Codice | ID | Titolo | Integrazione | Prerequisiti | Sblocca → | Stato |
| :--- | :--- | :--- | :---: | :--- | :--- | :---: |
| 2.1 | `m2-01` | Grafico della funzione seno | No | `1.2`, `1.3`, `1.4` | `2.2`, `2.4`, `4.1`, `4.2` | Completata |
| 2.2 | `m2-02` | Grafico della funzione coseno | No | `1.2`, `1.3`, `1.4`, `2.1` | `2.3`, `2.4`, `4.1`, `4.2` | Completata |
| 2.3 | `m2-03` | Grafico della funzione tangente | No | `1.2`, `1.3`, `1.4`, `2.2` | `2.4`, `4.1`, `4.2` | Completata |
| 2.4 | `m2-04` | Funzioni goniometriche inverse: arcoseno, arcocoseno e arcotangente | Sì | `2.1`, `2.2`, `2.3` | `4.1`, `4.2` | Completata |

### Modulo 3 — Identità e formule goniometriche

| Codice | ID | Titolo | Integrazione | Prerequisiti | Sblocca → | Stato |
| :--- | :--- | :--- | :---: | :--- | :--- | :---: |
| 3.1 | `m3-01` | Formule di addizione e sottrazione | No | `1.2`, `1.3`, `1.4` | `3.2`, `4.1` | Completata |
| 3.2 | `m3-02` | Formule di duplicazione | No | `3.1` | `3.3`, `4.1`, `4.2` | Completata |
| 3.3 | `m3-03` | Formule di bisezione | No | `1.4`, `3.2` | `4.1` | Completata |

### Modulo 4 — Equazioni e disequazioni trigonometriche

| Codice | ID | Titolo | Integrazione | Prerequisiti | Sblocca → | Stato |
| :--- | :--- | :--- | :---: | :--- | :--- | :---: |
| 4.1 | `m4-01` | Equazioni trigonometriche | No | `1.4`, `2.1`, `2.2`, `2.3`, `2.4`, `3.1`, `3.2`, `3.3` | `4.2`, `5.1` | Completata |
| 4.2 | `m4-02` | Disequazioni trigonometriche | No | `2.1`, `2.2`, `2.3`, `2.4`, `3.2`, `4.1` | — | Completata |

### Modulo 5 — Trigonometria applicata ai triangoli

| Codice | ID | Titolo | Integrazione | Prerequisiti | Sblocca → | Stato |
| :--- | :--- | :--- | :---: | :--- | :--- | :---: |
| 5.1 | `m5-01` | Relazioni trigonometriche nei triangoli | No | `1.3`, `1.4`, `4.1` | — | Completata |

## Riepilogo quantitativo

- **Moduli:** 5
- **Lezioni totali:** 14 (11 argomenti richiesti + 3 integrazioni essenziali TOLC-I contrassegnate con `isIntegration: true`)
- **Esercizi progressivi:** 84 (28 base, 28 intermedi, 28 stile TOLC-I a 5 opzioni con analisi dei distrattori)
- **Grafici e diagrammi SVG inline (dark mode):** 14
