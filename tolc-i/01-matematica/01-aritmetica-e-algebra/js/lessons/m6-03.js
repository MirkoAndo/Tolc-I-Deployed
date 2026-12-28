window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m6-03"] = {
  id: "m6-03",
  sections: {
    intro: String.raw`
<p><strong>[Integrazione essenziale TOLC-I]</strong> Dopo aver introdotto la definizione e le proprietà del valore assoluto (Lezione 1.5), questa lezione completa il quadro con tutte le <strong>equazioni e disequazioni contenenti uno o più moduli</strong>: dai casi rapidi $|f(x)| = k$, $|f(x)| = |g(x)|$, $|f(x)| \lt k$, $|f(x)| \gt k$, fino al metodo generale dell'<strong>unione dei sistemi</strong> per $|f(x)| = g(x)$, $|f(x)| \lesseqgtr g(x)$ e per le equazioni/disequazioni con più valori assoluti.</p>
<p>Nel TOLC-I saper riconoscere le <em>scorciatoie senza aprire sistemi</em> (come $|f(x)| = |g(x)| \iff f(x) = \pm g(x)$ e i casi con costante negativa) fa risparmiare minuti preziosissimi!</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Applicare istantaneamente gli schemi rapidi per $|f(x)| = k$, $|f(x)| = |g(x)|$, $|f(x)| \lt k$ e $|f(x)| \gt k$.</li>
  <li>Risolvere $|f(x)| = g(x)$, $|f(x)| \lt g(x)$ e $|f(x)| \gt g(x)$ con lo schema esatto (unione di due sistemi, senza dimenticare il segno di $g(x)$!).</li>
  <li>Padroneggiare il <strong>metodo generale dei casi</strong> sugli intervalli determinati dagli zeri di tutti gli argomenti in modulo.</li>
  <li>Verificare la continuità e l'accettabilità delle soluzioni in ciascun intervallo del caso.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiede definizione e proprietà del valore assoluto (Lezione 1.5), disequazioni di 1° e 2° grado (Lezione 5.1), sistemi di disequazioni (Lezione 5.2) e disequazioni fratte (Lezione 5.4).</p>
`,
    theory: String.raw`
<h3>1. Le forme rapide (nessun sistema necessario!)</h3>
<p>Quando il secondo membro è una <strong>costante $k \gt 0$</strong> oppure un altro <strong>valore assoluto</strong>, non occorre aprire alcun sistema:</p>
<ul>
  <li>$|f(x)| = k \iff f(x) = k \;\lor\; f(x) = -k$.</li>
  <li>$|f(x)| \lt k \iff -k \lt f(x) \lt k$ (valori <em>interni</em>, sistema).</li>
  <li>$|f(x)| \gt k \iff f(x) \lt -k \;\lor\; f(x) \gt k$ (valori <em>esterni</em>, unione).</li>
  <li>$|f(x)| = |g(x)| \iff f(x) = g(x) \;\lor\; f(x) = -g(x)$ (due numeri hanno lo stesso modulo se sono uguali o opposti!).</li>
</ul>
<p>Quando invece $k \le 0$, la risposta è quasi sempre immediata grazie alla non negatività $|f(x)| \ge 0$.</p>

<h3>2. Quando il secondo membro è una funzione $g(x)$</h3>
<p>In $|f(x)| = g(x)$, ricorda che il secondo membro $g(x)$ può assumere segno negativo! Perciò puoi scegliere fra due vie equivalenti:</p>
<ul>
  <li><strong>Via rapida (concordanza):</strong> imponi $g(x) \ge 0$ e risolvi $f(x) = g(x) \lor f(x) = -g(x)$, accettando solo le soluzioni che verificano $g(x) \ge 0$!</li>
  <li><strong>Via generale (studio del segno di $f(x)$):</strong> apri i due sistemi $\begin{cases} f(x) \ge 0 \\ f(x) = g(x) \end{cases} \cup \begin{cases} f(x) \lt 0 \\ -f(x) = g(x). \end{cases}$</li>
</ul>
<p>Nelle <strong>disequazioni</strong> con $g(x)$ non costante vale una simmetria meravigliosa che azzera ogni sforzo mnemonico:</p>
<ul>
  <li>$|f(x)| \lt g(x) \iff -g(x) \lt f(x) \lt g(x) \iff \begin{cases} f(x) \lt g(x) \\ f(x) \gt -g(x) \end{cases}$ (la condizione $g(x) \gt 0$ è <em>automaticamente implicata</em> da $-g \lt f \lt g$!).</li>
  <li>$|f(x)| \gt g(x) \iff f(x) \lt -g(x) \;\lor\; f(x) \gt g(x)$ (è una <strong>unione</strong>: funziona persino quando $g(x) \lt 0$, perché allora almeno una tra $f \lt -g$ e $f \gt g$ è certamente vera!).</li>
</ul>

<h3>3. Il metodo generale dei casi (per più moduli o moduli mescolati ad altre funzioni)</h3>
<p>Quando compaiono <strong>due o più moduli</strong> (es. $|x - 1| + |x + 2| = 5$), si trova lo zero di ogni argomento, si ordinano tali zeri sulla retta reale dividendo $\mathbb{R}$ in intervalli, e in <em>ciascun intervallo</em> si riscrive l'equazione/disequazione sciogliendo ogni modulo col segno giusto. Si interseca il risultato di ogni caso con l'intervallo di quel caso, e alla fine si fa l'<strong>unione</strong> di tutti i casi!</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Equazione e disequazione con valore assoluto</div>
  <p>Un'equazione o disequazione contiene un <strong>valore assoluto</strong> quando l'incognita compare all'interno del simbolo $|\,\cdot\,|$. Risolverla significa determinare l'insieme di tutti i valori reali del dominio che soddisfano la relazione assegnata.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Schemi completi per un singolo valore assoluto</div>
  <div class="table-wrap">
    <table class="data-table">
      <thead>
        <tr>
          <th>Forma</th>
          <th>Equivalenza esatta (vale per ogni $g(x)$!)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>$|f(x)| = |g(x)|$</td>
          <td>$f(x) = g(x) \;\lor\; f(x) = -g(x)$</td>
        </tr>
        <tr>
          <td>$|f(x)| = g(x)$</td>
          <td>$\begin{cases} g(x) \ge 0 \\ f(x) = g(x) \;\lor\; f(x) = -g(x) \end{cases}$</td>
        </tr>
        <tr>
          <td>$|f(x)| \lt g(x)$</td>
          <td>$\begin{cases} f(x) \lt g(x) \\ f(x) \gt -g(x) \end{cases}$ (cioè $-g(x) \lt f(x) \lt g(x)$)</td>
        </tr>
        <tr>
          <td>$|f(x)| \le g(x)$</td>
          <td>$\begin{cases} f(x) \le g(x) \\ f(x) \ge -g(x) \end{cases}$ (cioè $-g(x) \le f(x) \le g(x)$)</td>
        </tr>
        <tr>
          <td>$|f(x)| \gt g(x)$</td>
          <td>$f(x) \lt -g(x) \;\cup\; f(x) \gt g(x)$ (unione!)</td>
        </tr>
        <tr>
          <td>$|f(x)| \ge g(x)$</td>
          <td>$f(x) \le -g(x) \;\cup\; f(x) \ge g(x)$ (unione!)</td>
        </tr>
        <tr>
          <td>$|f(x)| \lt |g(x)|$</td>
          <td>$\big(f(x)\big)^2 \lt \big(g(x)\big)^2 \iff \big(f(x) - g(x)\big)\big(f(x) + g(x)\big) \lt 0$</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<div class="formula-box">
  <div class="formula-box-title">Caso speciale con somma di due moduli e costante</div>
  <p>L'equazione $|x - a| + |x - b| = c$ (con $a \lt b$) si legge geometricamente come «somma delle distanze di $x$ da $a$ e da $b$ uguale a $c$»:</p>
  <ul>
    <li>Se <strong>$c \lt b - a$</strong>: <strong>impossibile</strong> ($\varnothing$).</li>
    <li>Se <strong>$c = b - a$</strong>: tutti i punti dell'intervallo chiuso <strong>$[a, b]$</strong> (infinite soluzioni!).</li>
    <li>Se <strong>$c \gt b - a$</strong>: esattamente <strong>2 soluzioni</strong> simmetriche fuori da $[a, b]$.</li>
  </ul>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Perché $|f(x)| \gt g(x) \iff f(x) \lt -g(x) \lor f(x) \gt g(x)$ anche se $g(x) \lt 0$</div>
  <p>Controlliamo entrambi i casi possibili sul segno di $g(x)$:</p>
  <ul>
    <li><strong>Se $g(x) \ge 0$:</strong> il modulo $|f|$ supera $g$ esattamente quando $f$ è più grande di $g$ oppure più piccolo di $-g$ (distanza da $0$ maggiore di $g$). L'equivalenza è immediata.</li>
    <li><strong>Se $g(x) \lt 0$:</strong> allora $-g(x) \gt 0 \gt g(x)$! Quindi gli intervalli $(-\infty, -g(x))$ e $(g(x), +\infty)$ si <em>sovrappongono</em> e la loro unione è <strong>tutta la retta reale $\mathbb{R}$</strong>! E d'altra parte $|f(x)| \gt g(x)$ è proprio vera per ogni $x$ nel dominio di $f$ e $g$ quando $g(x) \lt 0$!</li>
  </ul>
  <p>Dunque la formula funziona senza eccezioni, <strong>senza bisogno di aggiungere il caso $g(x) \lt 0$ a parte</strong>! $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Perché $|f(x)| \lt g(x)$ non ha bisogno di aggiungere $g(x) \gt 0$</div>
  <p>Nel sistema $\begin{cases} f(x) \lt g(x) \\ f(x) \gt -g(x), \end{cases}$ per transitività otteniamo $-g(x) \lt g(x)$, da cui $2g(x) \gt 0$, cioè <strong>$g(x) \gt 0$</strong> automaticamente! $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Equazione $|f(x)| = g(x)$ con una soluzione da scartare</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Risolvi in $\mathbb{R}$: $|2x - 3| = x + 1$.</p>
    <ol class="step-list">
      <li>Imponiamo la concordanza $g(x) \ge 0$: $x + 1 \ge 0 \implies x \ge -1$.</li>
      <li>Risolviamo le due equazioni $2x - 3 = \pm(x + 1)$:
        <ul>
          <li>$2x - 3 = x + 1 \implies x = 4$.</li>
          <li>$2x - 3 = -x - 1 \implies 3x = 2 \implies x = \dfrac{2}{3}$.</li>
        </ul>
      </li>
      <li>Controlliamo $x \ge -1$: entrambe lo rispettano! Verifica: per $x = 4$, $|5| = 5$; per $x = 2/3$, $|-5/3| = 5/3$. Soluzione: $S = \left\{\dfrac{2}{3}, 4\right\}$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Disequazione $|f(x)| \lt g(x)$ (sistema veloce)</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Risolvi in $\mathbb{R}$: $|x - 2| \lt 3x - 4$.</p>
    <ol class="step-list">
      <li>Applichiamo lo schema $-g(x) \lt f(x) \lt g(x)$ (diviso in sistema):
      $$\begin{cases} x - 2 \lt 3x - 4 \\ x - 2 \gt -(3x - 4). \end{cases}$$</li>
      <li>Prima: $-2x \lt -2 \implies x \gt 1$.</li>
      <li>Seconda: $x - 2 \gt -3x + 4 \implies 4x \gt 6 \implies x \gt \dfrac{3}{2}$.</li>
      <li>Intersezione di $x \gt 1$ e $x \gt \frac{3}{2}$: resta <strong>$x \gt \dfrac{3}{2}$</strong>, cioè $S = \left(\dfrac{3}{2}, +\infty\right)$. (Nota che per $x \gt 3/2$, $3x-4 \gt 1/2 \gt 0$ è automaticamente verificato!)</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Equazione con due moduli: metodo dei casi (TOLC-I)</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Risolvi in $\mathbb{R}$: $|x - 1| + |x + 2| = 5$.</p>
    <ol class="step-list">
      <li>Gli zeri degli argomenti sono $x = -2$ e $x = 1$, che dividono $\mathbb{R}$ in tre intervalli:</li>
      <li><strong>Caso I ($x \lt -2$):</strong> entrambi negativi $\implies -(x-1) - (x+2) = 5 \implies -2x - 1 = 5 \implies -2x = 6 \implies x = -3$. Poiché $-3 \lt -2$, <strong>accettabile</strong>!</li>
      <li><strong>Caso II ($-2 \le x \lt 1$):</strong> $x-1 \lt 0$ e $x+2 \ge 0 \implies -(x-1) + (x+2) = 5 \implies 3 = 5$ (<strong>impossibile</strong>!).</li>
      <li><strong>Caso III ($x \ge 1$):</strong> entrambi non negativi $\implies (x-1) + (x+2) = 5 \implies 2x + 1 = 5 \implies x = 2$. Poiché $2 \ge 1$, <strong>accettabile</strong>!</li>
      <li>Unione dei casi: $S = \{-3, 2\}$. <em>Verifica geometrica:</em> distanza tra $-2$ e $1$ è $3 \lt 5$; per avere somma distanze $5$ ci spostiamo di $\frac{5-3}{2} = 1$ unità all'esterno di ciascun punto: $-2-1 = -3$ e $1+1 = 2$!</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 680 215" width="680" height="215" role="img" aria-label="Grafico a vasca della funzione y = |x-1| + |x+2| tagliata da y = 5 per l'Esempio 3">
    <text x="340" y="22" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#e6edf3" text-anchor="middle">Grafico di y = |x − 1| + |x + 2| e lettura di |x − 1| + |x + 2| = 5</text>

    <!-- Origin at (340, 178); scale x=52px/unit, y=22px/unit -->
    <g stroke="#262c36" stroke-width="1">
      <line x1="184" y1="36" x2="184" y2="182"></line>
      <line x1="236" y1="36" x2="236" y2="182"></line>
      <line x1="288" y1="36" x2="288" y2="182"></line>
      <line x1="392" y1="36" x2="392" y2="182"></line>
      <line x1="444" y1="36" x2="444" y2="182"></line>
      <line x1="496" y1="36" x2="496" y2="182"></line>
      <line x1="120" y1="112" x2="560" y2="112"></line>
      <line x1="120" y1="68" x2="560" y2="68"></line>
    </g>

    <!-- Axes -->
    <line x1="110" y1="178" x2="570" y2="178" stroke="#c9d1d9" stroke-width="1.8"></line>
    <polygon points="576,178 566,173 566,183" fill="#c9d1d9"></polygon>
    <text x="584" y="182" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#c9d1d9">x</text>
    <line x1="340" y1="188" x2="340" y2="30" stroke="#c9d1d9" stroke-width="1.8"></line>
    <polygon points="340,24 335,35 345,35" fill="#c9d1d9"></polygon>

    <!-- Horizontal line y = 5 (y = 178 - 110 = 68) -->
    <line x1="120" y1="68" x2="560" y2="68" stroke="#e3b341" stroke-width="1.8" stroke-dasharray="6,4"></line>
    <text x="562" y="64" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e3b341" text-anchor="end">y = 5</text>

    <!-- Polyline y = |x-1|+|x+2|: (-4,7)->(132,24), (-3,5)->(184,68), (-2,3)->(236,112), (1,3)->(392,112), (2,5)->(444,68), (3,7)->(496,24) -->
    <polyline points="138,34 184,68 236,112 392,112 444,68 490,34" fill="none" stroke="#58a6ff" stroke-width="3"></polyline>

    <!-- Solutions -->
    <line x1="184" y1="68" x2="184" y2="178" stroke="#3fb950" stroke-width="1.5" stroke-dasharray="4,3"></line>
    <line x1="444" y1="68" x2="444" y2="178" stroke="#3fb950" stroke-width="1.5" stroke-dasharray="4,3"></line>
    <circle cx="184" cy="68" r="5" fill="#3fb950"></circle>
    <circle cx="444" cy="68" r="5" fill="#3fb950"></circle>

    <!-- Bottom ticks -->
    <g font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">
      <text x="184" y="196" font-weight="700" fill="#3fb950">−3</text>
      <text x="236" y="196">−2</text>
      <text x="340" y="196">0</text>
      <text x="392" y="196">1</text>
      <text x="444" y="196" font-weight="700" fill="#3fb950">2</text>
    </g>
    <text x="314" y="130" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#58a6ff" text-anchor="middle">piattaforma y = 3</text>
    <text x="314" y="212" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">Per c = 3 infinite soluzioni su [−2, 1]; per c &lt; 3 nessuna soluzione; per c &gt; 3 esattamente 2 soluzioni.</text>
  </svg>
  <div class="visual-caption">Figura 1 — La somma di due valori assoluti $|x-a|+|x-b|$ ha sempre un caratteristico profilo «a vasca» con base piatta di altezza $|b - a|$ tra $a$ e $b$.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Dimenticare di intersecare col dominio del caso nel metodo dei casi</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> nel caso $x \ge 1$ ottenere $x = -2$ e accettarla lo stesso.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la formula sciolta usata in quel caso vale <em>soltanto</em> per $x \ge 1$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> interseca sempre la soluzione algebrica ottenuta con l'intervallo che definisce quel caso.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Dimenticare la concordanza $g(x) \ge 0$ in $|f(x)| = g(x)$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> risolvere $|x + 3| = 2x$ come $x + 3 = \pm 2x$ e accettare sia $x = 3$ sia $x = -1$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> per $x = -1$ si ottiene $|2| = -2$, chiaramente falso!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> controlla $g(x) \ge 0$ (qui $2x \ge 0 \implies x \ge 0$), scartando $x = -1$ e tenendo solo $S = \{3\}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Confondere $|f(x)| \lt g(x)$ (sistema) con $|f(x)| \gt g(x)$ (unione)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> scrivere $-g(x) \lt f(x) \lt g(x)$ quando la disequazione è $|f(x)| \gt g(x)$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> si scambiano valori interni (sistema) e valori esterni (unione)!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> ricorda «$\lt$ = <strong>sistema</strong> ($-g \lt f \lt g$); $\gt$ = <strong>unione</strong> ($f \lt -g \cup f \gt g$)».</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Elevare al quadrato $|x - 1| = x + 2$ senza controllare il segno di $x + 2$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> pensare che «siccome elevo al quadrato tolgo il modulo» senza altre condizioni.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> è lecito elevare al quadrato senza condizioni solo in $|f| = |g|$ (o $|f| \lt |g|$), non quando a destra manca il modulo!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> per elevare $|f(x)| = g(x)$ al quadrato devi prima imporre $g(x) \ge 0$!</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>$|f| = |g|$</strong> $\iff f = g \lor f = -g$. $\quad$ <strong>$|f| \lt |g|$</strong> $\iff f^2 \lt g^2$.</li>
    <li><strong>$|f| = g$</strong> $\iff g \ge 0 \;\land\; (f = g \lor f = -g)$.</li>
    <li><strong>$|f| \lt g$</strong> $\iff -g \lt f \lt g$ (<em>sistema</em>; $g \gt 0$ è implicito).</li>
    <li><strong>$|f| \gt g$</strong> $\iff f \lt -g \;\cup\; f \gt g$ (<em>unione</em>; funziona anche per $g \lt 0$!).</li>
    <li>Con <strong>più moduli</strong> usa il metodo dei casi sugli intervalli delimitati dagli zeri di tutti gli argomenti, poi <em>unisci</em> i risultati dei singoli casi (ciascuno intersecato col proprio intervallo).</li>
    <li>Per $|x - a| + |x - b| = c$: se $c \lt |b-a|$ impossibile; se $c = |b-a|$ tutto l'intervallo tra $a$ e $b$; se $c \gt |b-a|$ due soluzioni esterne simmetriche.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Risolvi in $\mathbb{R}$ sfruttando le scorciatoie rapide:</p><ol><li>$|2x - 1| = |x + 4|$</li><li>$|3x + 2| \lt 7$</li><li>$|x - 5| \ge -2$</li></ol>`,
      answer: String.raw`1) $x = -1 \lor x = 5$; 2) $\left(-3, \frac{5}{3}\right)$; 3) $\mathbb{R}$.`,
      solution: String.raw`
<ol>
  <li>$2x - 1 = x + 4 \implies x = 5$; oppure $2x - 1 = -(x + 4) = -x - 4 \implies 3x = -3 \implies x = -1$. Soluzione: $\{-1, 5\}$.</li>
  <li>$-7 \lt 3x + 2 \lt 7 \implies -9 \lt 3x \lt 5 \implies -3 \lt x \lt \frac{5}{3}$.</li>
  <li>Un valore assoluto è sempre $\ge 0 \gt -2$: vera per ogni $x \in \mathbb{R}$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Risolvi in $\mathbb{R}$: $|x - 2| = 2x - 1$.</p>`,
      answer: String.raw`$x = 1$.`,
      solution: String.raw`
<ol>
  <li>Concordanza: $2x - 1 \ge 0 \implies x \ge \frac{1}{2}$.</li>
  <li>Casi: $x - 2 = 2x - 1 \implies x = -1$ (<strong>scartata</strong> perché $-1 \lt \frac{1}{2}$); oppure $x - 2 = -2x + 1 \implies 3x = 3 \implies x = 1$ (accettabile!).</li>
  <li>Verifica per $x = 1$: $|1 - 2| = 1$ e $2(1) - 1 = 1$. Unica soluzione: $S = \{1\}$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Risolvi in $\mathbb{R}$ la disequazione $|x^2 - 4| \gt 3x$.</p>`,
      answer: String.raw`$(-\infty, 1) \cup (4, +\infty)$.`,
      solution: String.raw`
<p>Applichiamo lo schema esatto $|f(x)| \gt g(x) \iff f(x) \lt -g(x) \;\cup\; f(x) \gt g(x)$:</p>
<ol>
  <li><strong>Primo ramo ($x^2 - 4 \lt -3x$):</strong> $x^2 + 3x - 4 \lt 0 \implies (x + 4)(x - 1) \lt 0 \implies S_1 = (-4, 1)$.</li>
  <li><strong>Secondo ramo ($x^2 - 4 \gt 3x$):</strong> $x^2 - 3x - 4 \gt 0 \implies (x - 4)(x + 1) \gt 0 \implies S_2 = (-\infty, -1) \cup (4, +\infty)$.</li>
  <li><strong>Unione finale $S_1 \cup S_2$:</strong> poiché $(-4, 1)$ e $(-\infty, -1)$ si sovrappongono, la loro unione è $(-\infty, 1)$! Unendo $(4, +\infty)$ otteniamo <strong>$S = (-\infty, 1) \cup (4, +\infty)$</strong>.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Risolvi in $\mathbb{R}$: $|x + 1| - |x - 3| = 2$.</p>`,
      answer: String.raw`$x = 2$.`,
      solution: String.raw`
<p>Zeri degli argomenti: $-1$ e $3$. Tre casi:</p>
<ol>
  <li><strong>$x \lt -1$:</strong> $-(x+1) - [-(x-3)] = 2 \implies -x - 1 + x - 3 = 2 \implies -4 = 2$ (impossibile).</li>
  <li><strong>$-1 \le x \lt 3$:</strong> $(x+1) - [-(x-3)] = 2 \implies x + 1 + x - 3 = 2 \implies 2x - 2 = 2 \implies x = 2$. Poiché $-1 \le 2 \lt 3$, <strong>accettabile</strong>!</li>
  <li><strong>$x \ge 3$:</strong> $(x+1) - (x-3) = 2 \implies 4 = 2$ (impossibile).</li>
</ol>
<p>Unica soluzione: $S = \{2\}$ (verifica: $|3| - |-1| = 3 - 1 = 2$).</p>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quante soluzioni reali possiede l'equazione $|x - 3| + |x + 5| = 8$?</p>`,
      options: [
        { label: "A", text: "0 (impossibile)" },
        { label: "B", text: "1" },
        { label: "C", text: "2" },
        { label: "D", text: "8" },
        { label: "E", text: "Infinite" }
      ],
      correctOption: "E",
      solution: String.raw`
<p>Interpretiamola come somma di distanze: $|x - 3| + |x - (-5)| = 8$. La distanza tra i due punti $-5$ e $3$ vale esattamente $|3 - (-5)| = 8$!</p>
<p>Pertanto <strong>ogni punto</strong> $x$ appartenente all'intervallo chiuso $[-5, 3]$ ha somma delle distanze dagli estremi esattamente uguale a $8$: l'equazione ha <strong>infinite soluzioni</strong> (opzione <strong>E</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>C (2):</strong> risposta di chi risolve solo i due casi esterni trovando $-5$ e $3$, ma dimentica il caso centrale che dà l'identità $8 = 8$!</li>
    <li><strong>D (8):</strong> confonde il numero di soluzioni intere ($9$) o il valore costante con la cardinalità dell'insieme soluzione.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Qual è l'insieme delle soluzioni reali della disequazione $\dfrac{|x| - 1}{x - 2} \le 0$?</p>`,
      options: [
        { label: "A", text: String.raw`$[-1, 1] \cup (2, +\infty)$` },
        { label: "B", text: String.raw`$(-\infty, -1] \cup [1, 2)$` },
        { label: "C", text: String.raw`$(-\infty, -1] \cup [1, 2]$` },
        { label: "D", text: String.raw`$[1, 2)$` },
        { label: "E", text: String.raw`$(-1, 1) \cup (2, +\infty)$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>È una disequazione fratta con modulo al numeratore: usiamo la tabella dei segni!</p>
<ul>
  <li><strong>$N \ge 0$:</strong> $|x| - 1 \ge 0 \implies |x| \ge 1 \implies x \le -1 \lor x \ge 1$ ($-1$ e $1$ inclusi!).</li>
  <li><strong>$D \gt 0$:</strong> $x - 2 \gt 0 \implies x \gt 2$ ($2$ escluso!).</li>
</ul>
<p>Segni del quoziente sui quattro intervalli:</p>
<ul>
  <li>$x \le -1$: $(+)/(-) = -$ (o $0$ in $-1$) $\checkmark$</li>
  <li>$-1 \lt x \lt 1$: $(-)/(-) = +$</li>
  <li>$1 \le x \lt 2$: $(+)/(-) = -$ (o $0$ in $1$) $\checkmark$</li>
  <li>$x \gt 2$: $(+)/(+) = +$</li>
</ul>
<p>Soluzione: <strong>$(-\infty, -1] \cup [1, 2)$</strong> (opzione <strong>B</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> sono gli intervalli dove la frazione è $\ge 0$ (segno invertito).</li>
    <li><strong>C:</strong> include erroneamente $x = 2$ (zero del denominatore!).</li>
    <li><strong>D:</strong> dimentica il ramo negativo $x \le -1$ di $|x| \ge 1$.</li>
  </ul>
</div>
`
    }
  ]
};
