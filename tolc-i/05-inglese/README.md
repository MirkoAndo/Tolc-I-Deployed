# Conoscenza della lingua inglese — Piattaforma Didattica TOLC-I

Piattaforma didattica web autonoma, **nativamente a tema scuro**, navigabile offline tramite `file://` senza build né dipendenze server, dedicata alla sezione **Inglese** del **TOLC-I** (30 quesiti in 15 minuti, livelli QCER A1–B1).

---

## 1. Struttura del progetto

```text
tolc-i/05-inglese/
├── index.html                  # Shell HTML, KaTeX (CDN) e inclusione ordinata degli script
├── css/
│   └── style.css               # Tema scuro nativo, box semantici, SVG/KaTeX dark-safe, layout responsive
├── js/
│   ├── syllabus.js             # Metadati completi: 4 moduli, 12 lezioni, prerequisiti e dipendenze
│   ├── app.js                  # Motore di navigazione, sidebar, ricerca, filtri, toggle soluzioni, KaTeX
│   └── lessons/
│       ├── m1-01.js            # 1.1 Struttura della frase, SVOMPT, ausiliari e domande
│       ├── m1-02.js            # 1.2 Pronomi, relativi, ordine aggettivi e comparativi
│       ├── m1-03.js            # 1.3 Articoli, countable/uncountable e quantificatori [INT]
│       ├── m2-01.js            # 2.1 Tempi verbali del presente e del passato
│       ├── m2-02.js            # 2.2 Futuro, verb patterns e periodo ipotetico
│       ├── m2-03.js            # 2.3 Verbi modali, forma passiva e discorso indiretto [INT]
│       ├── m3-01.js            # 3.1 Preposizioni di tempo, luogo, movimento e dipendenti
│       ├── m3-02.js            # 3.2 Congiunzioni, connettori logici e coesione
│       ├── m3-03.js            # 3.3 Lessico comune, collocazioni, phrasal verbs, false friends
│       ├── m4-01.js            # 4.1 Comprensione di brevi testi e lettura strategica
│       ├── m4-02.js            # 4.2 Informazioni principali, parafrasi e distrattori
│       └── m4-03.js            # 4.3 Completamento di frasi e testi (gap-fill e cloze test)
└── README.md                   # Questo documento
```

---

## 2. Mappa dei moduli e delle lezioni (12/12 completate)

### Modulo 1 — Struttura della frase, determinanti e pronomi
| Codice | File | Titolo | Integrazione | Prerequisiti | Sblocca → |
| :--- | :--- | :--- | :---: | :--- | :--- |
| `1.1` | `js/lessons/m1-01.js` | Comprensione di frasi e strutture grammaticali: ordine SVO, ausiliari e forme interrogativo-negative | — | nessuno | `1.2`, `1.3`, `2.1`, `2.3` |
| `1.2` | `js/lessons/m1-02.js` | Pronomi e aggettivi: personali, possessivi, dimostrativi, relativi e comparativi | — | `1.1` | `1.3`, `2.3`, `3.1` |
| `1.3` | `js/lessons/m1-03.js` | Articoli, sostantivi numerabili/non numerabili e quantificatori | **INT** | `1.1`, `1.2` | `3.1`, `3.2`, `4.3` |

### Modulo 2 — Sistema verbale inglese: tempi, modali e strutture complesse
| Codice | File | Titolo | Integrazione | Prerequisiti | Sblocca → |
| :--- | :--- | :--- | :---: | :--- | :--- |
| `2.1` | `js/lessons/m2-01.js` | Tempi verbali del presente e del passato | — | `1.1` | `2.2`, `2.3`, `4.1` |
| `2.2` | `js/lessons/m2-02.js` | Tempi del futuro, verb patterns (-ing / to-infinitive) e periodo ipotetico | — | `2.1` | `2.3`, `3.1`, `4.1` |
| `2.3` | `js/lessons/m2-03.js` | Verbi modali, forma passiva e discorso indiretto essenziale | **INT** | `1.1`, `1.2`, `2.1`, `2.2` | `4.1`, `4.2`, `4.3` |

### Modulo 3 — Connettori, preposizioni e lessico d'uso comune
| Codice | File | Titolo | Integrazione | Prerequisiti | Sblocca → |
| :--- | :--- | :--- | :---: | :--- | :--- |
| `3.1` | `js/lessons/m3-01.js` | Preposizioni di tempo, luogo, movimento e preposizioni dipendenti | — | `1.2`, `1.3`, `2.2` | `3.2`, `3.3`, `4.3` |
| `3.2` | `js/lessons/m3-02.js` | Congiunzioni, connettori logici e coesione della frase | — | `1.3`, `3.1` | `4.1`, `4.2`, `4.3` |
| `3.3` | `js/lessons/m3-03.js` | Comprensione del lessico di uso comune: collocazioni, phrasal verbs, word formation e false friends | — | `3.1` | `4.1`, `4.2`, `4.3` |

### Modulo 4 — Comprensione del testo e completamento nel TOLC-I
| Codice | File | Titolo | Integrazione | Prerequisiti | Sblocca → |
| :--- | :--- | :--- | :---: | :--- | :--- |
| `4.1` | `js/lessons/m4-01.js` | Comprensione di brevi testi: struttura, tipologia testuale e lettura strategica | — | `2.1`, `2.2`, `2.3`, `3.2`, `3.3` | `4.2`, `4.3` |
| `4.2` | `js/lessons/m4-02.js` | Individuazione delle informazioni principali: parafrasi, sinonimia e analisi dei distrattori | — | `2.3`, `3.2`, `3.3`, `4.1` | `4.3` |
| `4.3` | `js/lessons/m4-03.js` | Completamento di frasi e testi (gap-fill e cloze test): metodo integrato TOLC-I | — | `1.3`, `2.3`, `3.1`, `3.2`, `3.3`, `4.1`, `4.2` | lezione conclusiva |

---

## 3. Copertura degli argomenti richiesti

- **Comprensione del lessico di uso comune** → Lezione `3.3`
- **Comprensione di frasi e strutture grammaticali** → Lezione `1.1` (integrata da `1.3` e `2.3`)
- **Tempi verbali** → Lezioni `2.1` e `2.2`
- **Preposizioni e congiunzioni** → Lezioni `3.1` e `3.2`
- **Pronomi e aggettivi** → Lezione `1.2`
- **Comprensione di brevi testi** → Lezione `4.1`
- **Individuazione delle informazioni principali** → Lezione `4.2`
- **Completamento di frasi e testi** → Lezione `4.3`

---

## 4. Standard didattico e utilizzo offline

Ogni lezione in `js/lessons/` include integralmente le **11 sezioni standard**:
1. Introduzione e obiettivi didattici
2. Spiegazione teorica approfondita
3. Definizioni e terminologia specifica
4. Formule, proprietà, regole e relativi ambiti di applicazione
5. Dimostrazioni e motivazioni teoriche
6. Esempi svolti passo-passo (almeno 3 di difficoltà crescente)
7. Rappresentazioni visive e schemi didattici (diagrammi SVG inline progettati per tema scuro)
8. Errori frequenti e relative spiegazioni (almeno 4 trappole tipiche)
9. Esercizi progressivi (6 per lezione: 2 base, 2 intermedio, 2 in formato TOLC-I con opzioni A–E)
10. Soluzioni consultabili separatamente (nascoste di default, con analisi dei distrattori TOLC-I)
11. Riepilogo dei concetti fondamentali

**Apertura:** apri direttamente `index.html` nel browser (doppio clic, protocollo `file://`). Non richiede server locale né passaggi di build. I progressi di studio vengono salvati in `localStorage` sotto la chiave `tolc_i_05_inglese_progress_v1` (con fallback in memoria se il browser limita lo storage locale su `file://`). La libreria KaTeX è caricata da CDN per il rendering degli schemi formali (`$$...$$` e `$...$`); in assenza di connessione internet la piattaforma resta pienamente utilizzabile mostrando un discreto avviso.
