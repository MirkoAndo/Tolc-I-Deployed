window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m5-02"] = {
  id: "m5-02",
  sections: {
    intro: String.raw`
<p><strong>[Integrazione essenziale TOLC-I]</strong> Un <strong>sistema di disequazioni</strong> chiede di trovare tutti i numeri reali che soddisfano <em>contemporaneamente</em> più disequazioni (cioè l'<strong>intersezione</strong> dei loro insiemi soluzione). È uno strumento trasversale indispensabile per il Modulo 6 (equazioni e disequazioni con radicali, con valore assoluto, logaritmiche), per il calcolo del dominio di funzioni composte e per le doppie disuguaglianze del tipo $A(x) \lt B(x) \lt C(x)$.</p>
<p>Questa lezione chiarisce anche la distinzione fondamentale — tra le più confuse dagli studenti — tra <strong>sistema di disequazioni</strong> (intersezione di linee continue, connettivo «AND») e <strong>tabella dei segni</strong> (regola dei segni di prodotto/quoziente).</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Risolvere sistemi di due o più disequazioni (di 1° grado, 2° grado o fratte) rappresentando le soluzioni su righe sovrapposte della retta reale.</li>
  <li>Gestire con sicurezza gli estremi inclusi (pallino pieno) ed esclusi (pallino vuoto) nell'intersezione.</li>
  <li>Trasformare e risolvere doppie disuguaglianze $A(x) \lt B(x) \lt C(x)$ come sistemi di due disequazioni.</li>
  <li>Distinguere senza esitazione quando si usa l'intersezione (sistema) e quando si usa lo studio del segno (prodotto/fratta).</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiede sistemi di equazioni lineari (Lezione 4.4) e disequazioni di primo e secondo grado (Lezione 5.1).</p>
`,
    theory: String.raw`
<h3>1. Che cos'è un sistema di disequazioni?</h3>
<p>Dato un insieme di disequazioni raccolte da una parentesi graffa:</p>
$$\begin{cases} D_1(x) \\ D_2(x) \\ \vdots \\ D_n(x) \end{cases}$$
<p>l'insieme delle soluzioni $S$ del sistema è l'<strong>intersezione</strong> degli insiemi soluzione delle singole disequazioni: $S = S_1 \cap S_2 \cap \dots \cap S_n$. Un numero $x_0$ appartiene a $S$ se e solo se rende <em>tutte</em> le disequazioni vere contemporaneamente.</p>

<h3>2. La lettura grafica a righe sovrapposte</h3>
<p>Il metodo più sicuro e veloce è:</p>
<ol>
  <li>Risolvi ciascuna disequazione <em>in modo completamente indipendente</em> dalle altre.</li>
  <li>Disegna un'unica retta reale ordinando tutti gli estremi trovati in senso crescente da sinistra a destra.</li>
  <li>Dedica <strong>una riga distinta a ciascuna disequazione</strong>: traccia una <em>linea continua</em> dove quella disequazione è verificata (lasciando vuoto o tratteggio leggero dove non lo è). Usa pallino pieno se l'estremo appartiene a $S_i$, pallino vuoto se è escluso.</li>
  <li>Seleziona solo gli intervalli in cui compaiono <strong>linee continue su tutte le righe</strong>!</li>
  <li>Controlla attentamente ogni estremo candidato: entra nella soluzione finale solo se è incluso (linea continua o pallino pieno) in <em>tutte</em> le righe.</li>
</ol>

<h3>3. La differenza decisiva: sistema vs studio del segno</h3>
<p>Un sistema cerca i punti in cui <em>tutte</em> le condizioni sono vere (<strong>AND / intersezione</strong>); lo studio del segno invece cerca i punti in cui il prodotto di più segni $+$ e $-$ dà il segno richiesto (ad esempio $(-)\cdot(-) = +$!). Perciò <strong>non si mettono mai i segni $+$ e $-$ nella tabella di un sistema</strong>: si usano solo «soddisfatta» (linea continua) e «non soddisfatta» (vuoto).</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Insieme soluzione di un sistema di disequazioni</div>
  <p>Dato un sistema composto da $n$ disequazioni con insiemi soluzione $S_1, S_2, \dots, S_n \subseteq \mathbb{R}$, l'insieme delle soluzioni del sistema è:</p>
  $$S = \bigcap_{i=1}^{n} S_i = S_1 \cap S_2 \cap \dots \cap S_n.$$
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Doppia disuguaglianza (catena di disequazioni)</div>
  <p>Una scrittura del tipo $A(x) \lt B(x) \le C(x)$ è l'abbreviazione esatta del sistema:</p>
  $$\begin{cases} A(x) \lt B(x) \\ B(x) \le C(x). \end{cases}$$
  <p><em>Nota veloce:</em> se $A$ e $C$ sono <strong>costanti numeriche</strong> (es. $-3 \lt 2x + 1 \le 7$), puoi risolverla direttamente su tutte e tre le parti sottraendo $1$ e dividendo per $2$!</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Casi notevoli nell'intersezione di disequazioni</div>
  <ul>
    <li>Se <strong>anche una sola</strong> disequazione del sistema è impossibile ($S_i = \varnothing$), l'intero sistema è <strong>impossibile</strong> ($S = \varnothing$).</li>
    <li>Una disequazione <strong>sempre verificata</strong> ($S_i = \mathbb{R}$) è «neutra» nell'intersezione: può essere semplicemente tolta senza cambiare le soluzioni!</li>
    <li><strong>Estremo condiviso:</strong> se $x \le a$ e $x \ge a$ si intersecano nel singolo punto $S = \{a\}$; invece $x \lt a$ e $x \ge a$ hanno intersezione <strong>vuota</strong> ($S = \varnothing$)!</li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Caratteristica</th>
        <th>Sistema di disequazioni</th>
        <th>Disequazione prodotto / fratta</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Obiettivo logico</td>
        <td>Tutte vere contemporaneamente (<strong>AND</strong>)</td>
        <td>Segno del prodotto/quoziente ($+$ o $-$)</td>
      </tr>
      <tr>
        <td>Rappresentazione grafica</td>
        <td>Linea continua (vera) / spazio vuoto (falsa)</td>
        <td>Linea continua ($+$) / tratteggiata ($-$)</td>
      </tr>
      <tr>
        <td>Quando si accetta un intervallo?</td>
        <td>Solo dove <strong>tutte</strong> le righe hanno linea continua</td>
        <td>Con la regola dei segni ($(-)(-)=+$, ecc.)</td>
      </tr>
      <tr>
        <td>Estremo incluso o escluso</td>
        <td>Incluso solo se incluso in <strong>tutte</strong> le righe</td>
        <td>Gli zeri del denominatore sono sempre esclusi</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Motivazione logica — Perché in un sistema non vale «due false fanno una vera»</div>
  <p>Considera $\begin{cases} x \gt 3 \\ x \gt 5. \end{cases}$ Il numero $x = 1$ rende <em>falsa</em> la prima disequazione ($1 \gt 3$ falsa) e <em>falsa</em> anche la seconda ($1 \gt 5$ falsa). Se si applicasse la regola dei segni ($(-)(-)=+$), si concluderebbe l'assurdità che $x = 1$ soddisfa sia $x \gt 3$ sia $x \gt 5$! In realtà la soluzione è solo $x \gt 5$. La regola dei segni vale esclusivamente quando due espressioni vengono <em>moltiplicate</em> o <em>divise</em>, mai quando sono legate da una parentesi graffa. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Sistema di due disequazioni lineari</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Risolvi $\begin{cases} 2x - 3 \ge 1 \\ 5 - x \gt 0. \end{cases}$</p>
    <ol class="step-list">
      <li>Prima disequazione: $2x \ge 4 \implies x \ge 2$, cioè $S_1 = [2, +\infty)$.</li>
      <li>Seconda disequazione: $-x \gt -5 \implies x \lt 5$ (verso invertito!), cioè $S_2 = (-\infty, 5)$.</li>
      <li>Intersezione $S_1 \cap S_2$: i numeri $\ge 2$ e strettamente $\lt 5$ formano l'intervallo semiaperto $S = [2, 5)$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Sistema misto di 1° e 2° grado</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Risolvi $\begin{cases} x^2 - 4x + 3 \ge 0 \\ x^2 - 9 \lt 0. \end{cases}$</p>
    <ol class="step-list">
      <li>Prima: $(x - 1)(x - 3) \ge 0 \implies$ valori esterni inclusi: $S_1 = (-\infty, 1] \cup [3, +\infty)$.</li>
      <li>Seconda: $x^2 \lt 9 \implies$ valori interni esclusi: $S_2 = (-3, 3)$.</li>
      <li>Cerchiamo la parte comune su $(-3, 3)$:
        <ul>
          <li>Tra $-3$ e $1$: entrambe vere; $-3$ è escluso da $S_2$, $1$ è incluso in entrambe $\implies (-3, 1]$.</li>
          <li>Tra $1$ e $3$: la prima è falsa (escluso $3$ da $S_2$!).</li>
        </ul>
      </li>
      <li><strong>Controllo dell'estremo $x = 3$:</strong> in $S_1$ è incluso, ma in $S_2$ è <em>escluso</em> ($9 \lt 9$ falso!). Quindi $3$ non entra nella soluzione! Risultato finale: $S = (-3, 1]$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Doppia disuguaglianza con $x$ su tutti i membri (TOLC-I)</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Trova quanti <strong>numeri interi</strong> soddisfano la doppia disuguaglianza $2x - 5 \le x + 1 \lt 3x - 3$.</p>
    <ol class="step-list">
      <li>Spezziamo nel sistema equivalente:
      $$\begin{cases} 2x - 5 \le x + 1 \\ x + 1 \lt 3x - 3. \end{cases}$$</li>
      <li>Prima: $2x - x \le 1 + 5 \implies x \le 6$.</li>
      <li>Seconda: $x - 3x \lt -3 - 1 \implies -2x \lt -4 \implies x \gt 2$ (verso invertito!).</li>
      <li>Intersezione: $2 \lt x \le 6$, cioè $x \in (2, 6]$.</li>
      <li>Contiamo gli interi in $(2, 6]$: $3, 4, 5, 6$ (attenzione: $2$ è escluso, $6$ è incluso!). In totale sono <strong>$4$ numeri interi</strong>.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 680 185" width="680" height="185" role="img" aria-label="Grafico a righe sovrapposte per l'Esempio 2: intersezione tra (-inf, 1] U [3, +inf) e (-3, 3)">
    <text x="340" y="22" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#e6edf3" text-anchor="middle">Intersezione grafica dell'Esempio 2:  S₁ ∩ S₂ = (−3, 1]</text>

    <!-- Number line axis: -3 at 150, 1 at 370, 3 at 480 (scale 55px/unit) -->
    <line x1="60" y1="54" x2="620" y2="54" stroke="#c9d1d9" stroke-width="2"></line>
    <polygon points="626,54 616,49 616,59" fill="#c9d1d9"></polygon>

    <!-- Vertical guides -->
    <g stroke="#30363d" stroke-width="1.4" stroke-dasharray="4,3">
      <line x1="150" y1="54" x2="150" y2="154"></line>
      <line x1="370" y1="54" x2="370" y2="154"></line>
      <line x1="480" y1="54" x2="480" y2="154"></line>
    </g>

    <!-- Tick labels -->
    <g font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="middle">
      <text x="150" y="44">−3</text>
      <text x="370" y="44">1</text>
      <text x="480" y="44">3</text>
    </g>

    <!-- Row 1: S1 = (-inf, 1] U [3, +inf) -->
    <text x="52" y="84" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#58a6ff" text-anchor="end">S₁:</text>
    <line x1="65" y1="80" x2="370" y2="80" stroke="#58a6ff" stroke-width="3.5"></line>
    <line x1="480" y1="80" x2="615" y2="80" stroke="#58a6ff" stroke-width="3.5"></line>
    <circle cx="370" cy="80" r="4.5" fill="#58a6ff"></circle>
    <circle cx="480" cy="80" r="4.5" fill="#58a6ff"></circle>

    <!-- Row 2: S2 = (-3, 3) -->
    <text x="52" y="116" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#39c5cf" text-anchor="end">S₂:</text>
    <line x1="150" y1="112" x2="480" y2="112" stroke="#39c5cf" stroke-width="3.5"></line>
    <circle cx="150" cy="112" r="4.5" fill="#161b22" stroke="#39c5cf" stroke-width="2.5"></circle>
    <circle cx="480" cy="112" r="4.5" fill="#161b22" stroke="#39c5cf" stroke-width="2.5"></circle>

    <!-- Shaded intersection -->
    <rect x="150" y="68" width="220" height="58" fill="#3fb950" opacity="0.10"></rect>

    <!-- Result row -->
    <text x="52" y="154" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#3fb950" text-anchor="end">S₁∩S₂:</text>
    <line x1="150" y1="150" x2="370" y2="150" stroke="#3fb950" stroke-width="5"></line>
    <circle cx="150" cy="150" r="5" fill="#161b22" stroke="#3fb950" stroke-width="2.5"></circle>
    <circle cx="370" cy="150" r="5" fill="#3fb950"></circle>
    <text x="260" y="172" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#3fb950" text-anchor="middle">Intervallo (−3, 1]</text>
    <text x="480" y="172" font-family="system-ui, sans-serif" font-size="11" fill="#f78166" text-anchor="middle">x = 3 escluso (vuoto in S₂!)</text>
  </svg>
  <div class="visual-caption">Figura 1 — Solo la fascia verde $(-3, 1]$ presenta linea continua in entrambe le righe. L'estremo $3$ è pieno in $S_1$ ma vuoto in $S_2$, quindi va <strong>escluso</strong>.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Usare la regola dei segni ($-\cdot- = +$) in un sistema</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> mettere righe tratteggiate in un sistema e prendere l'intervallo in cui entrambe le disequazioni sono <em>false</em>.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la graffa significa intersezione (AND), non moltiplicazione!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa linea continua per «vera» e lascia bianco per «falsa»; scegli solo le zone con linea continua su <strong>tutte</strong> le righe.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Includere un estremo che è incluso solo in una delle due disequazioni</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> intersecando $x \le 4$ e $x \lt 4$, scrivere $x \le 4$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> per $x = 4$, la seconda disequazione ($4 \lt 4$) è falsa!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> vince sempre la condizione più restrittiva: un pallino vuoto batte qualsiasi pallino pieno! Qui $x \lt 4$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Scordare che la presenza di una disequazione impossibile annulla tutto il sistema</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> in $\begin{cases} x \gt 2 \\ x^2 + 1 \lt 0, \end{cases}$ rispondere $x \gt 2$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> l'intersezione di qualsiasi insieme con $\varnothing$ è sempre $\varnothing$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> appena riconosci una singola disequazione impossibile, fermati subito e concludi $S = \varnothing$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere il sistema ($x \gt 2$ e $x \lt 5$) con l'unione ($x \lt 2$ o $x \gt 5$)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> scrivere «$S = (-\infty, 2) \cup (5, +\infty)$» quando si intersecano $x \ge 2$ e $x \le 5$, oppure scrivere $2 \gt x \gt 5$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> nessun numero può essere contemporaneamente minore di $2$ e maggiore di $5$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> il sistema $\begin{cases} x \lt 2 \\ x \gt 5 \end{cases}$ è <strong>impossibile</strong> ($\varnothing$), non unione!</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>Un sistema di disequazioni restituisce l'<strong>intersezione</strong> $S_1 \cap S_2 \cap \dots \cap S_n$ (tutte vere contemporaneamente).</li>
    <li>Usa il grafico a <strong>righe sovrapposte</strong> (linea continua = vera, bianco = falsa) e mai la regola dei segni!</li>
    <li>Un estremo è incluso solo se è incluso in <strong>tutte</strong> le disequazioni (un solo pallino vuoto lo esclude).</li>
    <li>Una disequazione sempre vera ($S_i = \mathbb{R}$) si può ignorare; una impossibile ($S_i = \varnothing$) rende impossibile l'intero sistema.</li>
    <li>Una doppia disuguaglianza $A(x) \lt B(x) \lt C(x)$ si riscrive sempre come sistema $\begin{cases} A(x) \lt B(x) \\ B(x) \lt C(x). \end{cases}$</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Risolvi in $\mathbb{R}$ i seguenti sistemi di disequazioni lineari:</p><ol><li>$\begin{cases} 3x - 6 \gt 0 \\ 4 - x \ge -1 \end{cases}$</li><li>$\begin{cases} x + 2 \le 0 \\ 2x - 6 \ge 0 \end{cases}$</li></ol>`,
      answer: String.raw`1) $(2, 5]$; 2) $\varnothing$ (impossibile).`,
      solution: String.raw`
<ol>
  <li>Prima: $x \gt 2$. Seconda: $-x \ge -5 \implies x \le 5$. Intersezione: $(2, 5]$.</li>
  <li>Prima: $x \le -2$. Seconda: $x \ge 3$. Non esiste nessun numero reale contemporaneamente $\le -2$ e $\ge 3$: $S = \varnothing$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Risolvi la doppia disuguaglianza $-5 \le 2x + 1 \lt 7$ e rappresenta la soluzione in forma di intervallo.</p>`,
      answer: String.raw`$[-3, 3)$.`,
      solution: String.raw`
<p>Poiché gli estremi $-5$ e $7$ sono costanti, operiamo su tutti e tre i membri simultaneamente:</p>
$$-5 - 1 \le 2x \lt 7 - 1 \implies -6 \le 2x \lt 6 \implies -3 \le x \lt 3,$$
<p>ossia $S = [-3, 3)$.</p>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Risolvi il seguente sistema di tre disequazioni:</p><p>$$\begin{cases} x^2 - 2x - 8 \le 0 \\ x^2 - 1 \gt 0 \\ x \ge 0. \end{cases}$$</p>`,
      answer: String.raw`$(1, 4]$.`,
      solution: String.raw`
<ol>
  <li>$x^2 - 2x - 8 \le 0 \implies (x - 4)(x + 2) \le 0 \implies S_1 = [-2, 4]$.</li>
  <li>$x^2 - 1 \gt 0 \implies S_2 = (-\infty, -1) \cup (1, +\infty)$.</li>
  <li>$x \ge 0 \implies S_3 = [0, +\infty)$.</li>
  <li>Intersezione $S_1 \cap S_3 = [0, 4]$. Intersecando ora $[0, 4]$ con $S_2 = (-\infty, -1) \cup (1, +\infty)$, rimane soltanto $S = (1, 4]$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Risolvi il sistema:</p><p>$$\begin{cases} (x - 2)^2 \ge 0 \\ 4 - x^2 \ge 0 \\ x^2 - 4x + 4 \le 0. \end{cases}$$</p>`,
      answer: String.raw`$S = \{2\}$ (soluzione unica).`,
      solution: String.raw`
<ol>
  <li>$(x - 2)^2 \ge 0$: sempre vera ($S_1 = \mathbb{R}$, neutra!).</li>
  <li>$4 - x^2 \ge 0 \implies x^2 \le 4 \implies S_2 = [-2, 2]$.</li>
  <li>$x^2 - 4x + 4 = (x - 2)^2 \le 0 \implies S_3 = \{2\}$ (unico punto!).</li>
  <li>Intersezione: $\mathbb{R} \cap [-2, 2] \cap \{2\} = \{2\}$ (poiché $2$ appartiene a $[-2, 2]$!).</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Qual è la soluzione del sistema $\begin{cases} x^2 - 5x + 6 \lt 0 \\ x - 2 \ge 0 \end{cases}$?</p>`,
      options: [
        { label: "A", text: String.raw`$[2, 3)$` },
        { label: "B", text: String.raw`$(2, 3)$` },
        { label: "C", text: String.raw`$[2, 3]$` },
        { label: "D", text: String.raw`$(2, +\infty)$` },
        { label: "E", text: String.raw`$\varnothing$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Risolviamo separatamente le due disequazioni:</p>
<ul>
  <li>Prima: $(x - 2)(x - 3) \lt 0 \implies S_1 = (2, 3)$ (sia $2$ sia $3$ <strong>esclusi</strong>!).</li>
  <li>Seconda: $x \ge 2 \implies S_2 = [2, +\infty)$ ($2$ incluso).</li>
</ul>
<p>Nell'intersezione $S_1 \cap S_2$, l'estremo $2$ è escluso da $S_1$, quindi va escluso: $S = (2, 3)$ (opzione <strong>B</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($[2, 3)$):</strong> trappola classicissima di chi include erroneamente $x = 2$ (per $x=2$, la prima dà $0 \lt 0$, falsa!).</li>
    <li><strong>C ($[2, 3]$):</strong> include entrambi gli estremi nonostante il segno stretto.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quanti numeri <strong>interi</strong> soddisfano il sistema $\begin{cases} x^2 \le 10 \\ 3x - 2 \gt -8 \end{cases}$?</p>`,
      options: [
        { label: "A", text: "3" },
        { label: "B", text: "4" },
        { label: "C", text: "5" },
        { label: "D", text: "6" },
        { label: "E", text: "7" }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Risolviamo le due disequazioni:</p>
<ul>
  <li>$x^2 \le 10 \implies -\sqrt{10} \le x \le \sqrt{10}$. Poiché $3^2 = 9 \lt 10 \lt 16 = 4^2$, si ha $3{,}16 \approx \sqrt{10}$, quindi gli interi che soddisfano la prima sono $\{-3, -2, -1, 0, 1, 2, 3\}$.</li>
  <li>$3x - 2 \gt -8 \implies 3x \gt -6 \implies x \gt -2$ (attenzione: $-2$ <strong>escluso</strong>!).</li>
</ul>
<p>Intersecando con $x \gt -2$ restano gli interi: $-1, 0, 1, 2, 3$, cioè esattamente <strong>5 numeri interi</strong> (opzione <strong>C</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>D (6):</strong> include erroneamente $-2$ (per $x = -2$, $3(-2)-2 = -8$, non strettamente maggiore di $-8$!).</li>
    <li><strong>B (4):</strong> esclude $3$ oppure $0$.</li>
    <li><strong>E (7):</strong> dimentica la seconda disequazione del sistema.</li>
  </ul>
</div>
`
    }
  ]
};
