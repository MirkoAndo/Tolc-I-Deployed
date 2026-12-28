# Ambiente di Studio TOLC-I - 2027

## 1. Scopo del repository

Questo repository fornisce un ambiente modulare e ordinato per la preparazione a tutte le **5 sezioni ufficiali del TOLC-I**:

1. **Matematica** (6 macroaree)
2. **Logica**
3. **Scienze** (Fisica e Chimica)
4. **Comprensione verbale**
5. **Inglese**

Ogni materia o macroarea è isolata in una propria cartella dedicata, così da consentire uno sviluppo incrementale, indipendente e facile da mantenere.

---

## 2. Mappa delle cartelle

- **`md/`** — Documentazione di supporto, pianificazione e tracciamento:
  - `md/prompt/` — Prompt master e template riutilizzabili per la generazione delle macroaree (es. `template-generico-macroarea.md`).
  - `md/programmi/` — Programmi ufficiali e schemi degli argomenti (`programma-tolc-i.md`).
  - `md/appunti/` — Appunti personali, integrazioni e sintesi di studio.
  - `md/stato-avanzamento.md` — Tabella di controllo sullo stato di preparazione di tutte le 11 cartelle terminali.
- **`tolc-i/`** — Piattaforme web didattiche autonome, una per ciascuna delle 11 cartelle terminali:
  - `tolc-i/01-matematica/01-aritmetica-e-algebra/`
  - `tolc-i/01-matematica/02-geometria-euclidea/`
  - `tolc-i/01-matematica/03-geometria-analitica/`
  - `tolc-i/01-matematica/04-funzioni/`
  - `tolc-i/01-matematica/05-trigonometria/`
  - `tolc-i/01-matematica/06-probabilita-e-statistica/`
  - `tolc-i/02-logica/`
  - `tolc-i/03-scienze/01-fisica/`
  - `tolc-i/03-scienze/02-chimica/`
  - `tolc-i/04-comprensione-verbale/`
  - `tolc-i/05-inglese/`

---

## 3. Convenzioni tecniche per le richieste future

Le seguenti regole si applicano a tutte le generazioni future di contenuti dentro `tolc-i/`:

- **Mini-siti autonomi:** ogni cartella terminale dentro `tolc-i/` (es. `tolc-i/01-matematica/01-aritmetica-e-algebra/` oppure `tolc-i/02-logica/`) ospita una piattaforma web completamente indipendente con struttura:
  - `index.html`
  - `css/style.css`
  - `js/syllabus.js`
  - `js/app.js`
  - `js/lessons/*.js`
- **Zero dipendenze incrociate e compatibilità `file://`:** nessuna dipendenza tra materie diverse; apertura diretta da filesystem (`file://`) garantita, senza `fetch()` locali né bundler o server obbligatori.
- **Protezione stringhe LaTeX:** nei file JavaScript, tutte le stringhe contenenti codice LaTeX devono essere protette obbligatoriamente con `String.raw`.
- **Isolamento per cartella di destinazione:** quando una richiesta specifica una **cartella di destinazione**, operare esclusivamente all'interno di quella directory senza modificare le altre materie.
