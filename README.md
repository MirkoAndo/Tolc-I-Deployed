# Ambiente di Studio TOLC-I - 2027

## 1. Scopo del repository

Questo repository fornisce un ambiente modulare e ordinato per la preparazione a tutte le **5 sezioni ufficiali del TOLC-I**:

1. **Matematica** (5 macroaree)
2. **Logica**
3. **Scienze** (Fisica e Chimica)
4. **Comprensione verbale**
5. **Inglese**

Tutte le **10 piattaforme didattiche** (48 moduli, 178 lezioni complessive) sono attive e isolate in una propria cartella dedicata, così da consentire studio, manutenzione e aggiornamenti indipendenti.

### Avvio rapido

Apri direttamente [index.html](index.html) nella root del repository con un qualsiasi browser moderno: non è richiesto alcun server locale, bundler o dipendenza esterna (compatibilità completa `file://`). Il portale principale indicizza tutte le macroaree e legge automaticamente l'avanzamento salvato in `localStorage` da ciascuna pagina di studio.

---

## 2. Mappa delle cartelle

- **Root del repository** — Portale / indice principale delle macroaree:
  - `index.html` — Sommario principale con sidebar gerarchica e avanzamento globale.
  - `css/style.css` — Tema scuro nativo (`color-scheme: dark`) condiviso con le macroaree.
  - `js/catalog.js` — Registro centralizzato (`window.TOLC_CATALOG`) delle 5 sezioni e 10 macroaree.
  - `js/app.js` — Motore di ricerca, filtri per stato/sezione e aggregazione progressi da `localStorage`.
- **`md/`** — Documentazione di supporto, pianificazione e tracciamento:
  - `md/prompt/` — Prompt master e template riutilizzabili per la generazione delle macroaree (es. `template-generico-macroarea.md`).
  - `md/programmi/` — Programmi ufficiali e schemi degli argomenti (`programma-tolc-i.md`).
  - `md/appunti/` — Appunti personali, integrazioni e sintesi di studio.
  - `md/stato-avanzamento.md` — Tabella storica di controllo sullo stato di preparazione.
- **`tolc-i/`** — Piattaforme web didattiche autonome, tutte attive (**10 / 10**, 48 moduli, 178 lezioni):

| Sezione | Macroarea | Percorso cartella | Moduli | Lezioni |
| --- | --- | --- | :---: | :---: |
| Matematica | Aritmetica e algebra | `tolc-i/01-matematica/01-aritmetica-e-algebra/` | 6 | 29 |
| Matematica | Geometria euclidea | `tolc-i/01-matematica/02-geometria-euclidea/` | 5 | 18 |
| Matematica | Geometria analitica e funzioni | `tolc-i/01-matematica/03-geometria-analitica-e-funzioni/` | 5 | 18 |
| Matematica | Trigonometria | `tolc-i/01-matematica/04-trigonometria/` | 5 | 14 |
| Matematica | Statistica e calcolo combinatorio | `tolc-i/01-matematica/05-probabilita-e-statistica/` | 4 | 10 |
| Logica | Ragionamento logico | `tolc-i/02-logica/` | 4 | 12 |
| Scienze | Fisica | `tolc-i/03-scienze/01-fisica/` | 6 | 33 |
| Scienze | Chimica | `tolc-i/03-scienze/02-chimica/` | 5 | 20 |
| Comprensione verbale | Comprensione e analisi del testo | `tolc-i/04-comprensione-verbale/` | 4 | 12 |
| Inglese | Conoscenza della lingua inglese | `tolc-i/05-inglese/` | 4 | 12 |
| **Totale** | **10 macroaree attive** | — | **48** | **178** |

---

## 3. Convenzioni tecniche

Le seguenti regole si applicano a tutte le piattaforme dentro `tolc-i/`:

- **Mini-siti autonomi:** ogni cartella terminale dentro `tolc-i/` (es. `tolc-i/01-matematica/01-aritmetica-e-algebra/` oppure `tolc-i/02-logica/`) ospita una piattaforma web completamente indipendente con struttura:
  - `index.html`
  - `css/style.css`
  - `js/syllabus.js`
  - `js/app.js`
  - `js/lessons/*.js`
- **Zero dipendenze incrociate e compatibilità `file://`:** nessuna dipendenza JS tra materie diverse; apertura diretta da filesystem (`file://`) garantita, senza `fetch()` locali né bundler o server obbligatori.
- **Ritorno al sommario principale:** ogni pagina di studio include nella sidebar (`.sidebar-home-link`) e nell'header mobile (`.mobile-home-link`) un link relativo verso l'`index.html` principale:
  - `../../../index.html` per le cartelle a profondità 3 (`tolc-i/01-matematica/*/` e `tolc-i/03-scienze/*/`);
  - `../../index.html` per le cartelle a profondità 2 (`tolc-i/02-logica/`, `tolc-i/04-comprensione-verbale/`, `tolc-i/05-inglese/`).
- **Protezione stringhe LaTeX:** nei file JavaScript, tutte le stringhe contenenti codice LaTeX devono essere protette obbligatoriamente con `String.raw`.
- **Isolamento per cartella di destinazione:** quando una richiesta specifica una **cartella di destinazione**, operare esclusivamente all'interno di quella directory senza modificare le altre materie.
