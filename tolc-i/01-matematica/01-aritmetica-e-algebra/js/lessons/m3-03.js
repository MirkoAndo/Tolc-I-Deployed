window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m3-03"] = {
  id: "m3-03",
  sections: {
    intro: String.raw`
<p>I <strong>polinomi</strong> sono somme algebriche di monomi e rappresentano una delle classi di espressioni più pervasive dell'intera matematica: rette, parabole, cubiche, numeratori e denominatori delle frazioni algebriche e quasi tutte le equazioni e disequazioni dei Moduli 4 e 5 sono costruite con polinomi.</p>
<p>In questa lezione, oltre a consolidare grado e operazioni elementari, approfondiamo gli strumenti che nel TOLC-I fanno risparmiare moltissimo tempo: la <strong>divisione euclidea</strong>, la <strong>regola di Ruffini</strong> e soprattutto il <strong>teorema del resto</strong>, che permette di trovare il resto di una divisione per $(x - c)$ in 5 secondi senza nemmeno eseguirla!</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Determinare grado complessivo, grado rispetto a una lettera, completezza, omogeneità e zeri di un polinomio.</li>
  <li>Eseguire addizione, sottrazione e moltiplicazione di polinomi controllando sempre i segni e il grado del risultato.</li>
  <li>Eseguire la divisione euclidea $A(x) = B(x)Q(x) + R(x)$ tra polinomi in una variabile.</li>
  <li>Applicare la regola di Ruffini per dividere per $(x - c)$ e il teorema del resto / teorema di Ruffini per individuare fattori lineari.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiede monomi, forma normale, grado e operazioni tra monomi (Lezione 3.2).</p>
`,
    theory: String.raw`
<h3>1. Forma normale, grado e classificazione</h3>
<p>Un <strong>polinomio</strong> è la somma algebrica di due o più monomi (i <em>termini</em>). È in <strong>forma normale</strong> quando non contiene monomi simili. In base al numero di termini si parla di <em>binomio</em> (2), <em>trinomio</em> (3), <em>quadrinomio</em> (4).</p>
<p>Il <strong>grado complessivo</strong> di un polinomio non nullo in forma normale è il <strong>massimo</strong> tra i gradi dei suoi termini (da non confondere con la somma!). Un polinomio in una variabile $x$ è <em>completo</em> se compaiono tutte le potenze di $x$ dal grado massimo fino al termine noto (grado $0$), e si dice <em>ordinato</em> (tipicamente in senso decrescente) se le potenze sono scritte dalla più grande alla più piccola. Un polinomio in più variabili si dice <em>omogeneo</em> se tutti i suoi termini hanno lo stesso grado complessivo (es. $x^3 - 2x^2y + y^3$ è omogeneo di grado $3$).</p>

<h3>2. Addizione, sottrazione e moltiplicazione</h3>
<p>Somma e differenza riducono semplicemente i monomi simili (attenzione al segno $-$ davanti a una parentesi: cambia il segno a <em>tutti</em> i termini del polinomio!). Il grado della somma $P + Q$ è al più $\max(\deg P, \deg Q)$: può addirittura abbassarsi se i termini di grado massimo si elidono! Nella moltiplicazione invece si applica la proprietà distributiva moltiplicando ogni termine del primo per ogni termine del secondo, e per polinomi non nulli vale sempre l'uguaglianza esatta $\deg(P \cdot Q) = \deg P + \deg Q$.</p>

<h3>3. Divisione euclidea, regola di Ruffini e teorema del resto</h3>
<p>Come per i numeri interi, dati due polinomi $A(x)$ (dividendo) e $B(x) \neq 0$ (divisore) in una variabile, esistono e sono unici due polinomi $Q(x)$ (quoziente) e $R(x)$ (resto) tali che $A(x) = B(x)\cdot Q(x) + R(x)$ con $\deg R \lt \deg B$ (oppure $R(x) = 0$, caso di divisibilità esatta).</p>
<p>Quando il divisore è un binomio di primo grado monico $(x - c)$, il resto $R$ ha grado minore di $1$, cioè è una <strong>costante numerica</strong>! La <strong>regola di Ruffini</strong> rende il calcolo del quoziente e del resto estremamente rapido lavorando solo sui coefficienti (ricordando di inserire <strong>$0$</strong> per ogni potenza mancante!). Ancora più potente è il <strong>teorema del resto</strong>: il resto $R$ coincide esattamente con $A(c)$. Di conseguenza, $A(x)$ è divisibile per $(x - c)$ <em>se e solo se</em> $A(c) = 0$ (<strong>teorema di Ruffini / del fattore</strong>).</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Polinomio in una variabile e radice (zero)</div>
  <p>Un polinomio in una variabile $x$ a coefficienti reali di grado $n \in \mathbb{N}$ ha la forma:</p>
  $$P(x) = a_n x^n + a_{n-1} x^{n-1} + \dots + a_1 x + a_0 \qquad (a_n \neq 0).$$
  <p>$a_n$ è il <em>coefficiente direttivo</em>; $a_0$ è il <em>termine noto</em>. Un numero $c \in \mathbb{R}$ si dice <strong>zero</strong> (o <em>radice</em>) del polinomio se $P(c) = 0$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Grado e principio di identità dei polinomi</div>
  <ul>
    <li>Il <strong>grado</strong> di un polinomio non nullo ridotto in forma normale è il massimo tra i gradi dei suoi monomi. (Il polinomio nullo $0$ non ha grado definito.)</li>
    <li><strong>Principio di identità dei polinomi:</strong> due polinomi $P(x)$ e $Q(x)$ assumono lo stesso valore per ogni $x \in \mathbb{R}$ se e solo se hanno lo stesso grado e gli <strong>stessi coefficienti</strong> per ogni potenza di $x$.</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Teorema del resto e teorema del fattore (di Ruffini)</div>
  <ul>
    <li><strong>Teorema del resto:</strong> il resto della divisione del polinomio $P(x)$ per il binomio $(x - c)$ è uguale al valore $R = P(c)$.</li>
    <li><strong>Teorema di Ruffini (del fattore):</strong> $P(x)$ è divisibile per $(x - c)$ se e solo se $P(c) = 0$.</li>
  </ul>
  <p><em>Estensione utile:</em> per il divisore $(ax + b)$ con $a \neq 0$, il resto è $P\!\left(-\dfrac{b}{a}\right)$.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Relazioni sul grado e algoritmo di divisione</div>
  <p>Per polinomi non nulli $P(x), Q(x)$:</p>
  <ul>
    <li><strong>Somma/Differenza:</strong> $\quad \deg(P \pm Q) \le \max(\deg P, \deg Q)$ (se $P\pm Q \neq 0$).</li>
    <li><strong>Prodotto:</strong> $\quad \deg(P \cdot Q) = \deg P + \deg Q$.</li>
    <li><strong>Potenza ($k \ge 1$):</strong> $\quad \deg(P^k) = k \cdot \deg P$.</li>
    <li><strong>Divisione euclidea:</strong> $\quad A(x) = B(x) \cdot Q(x) + R(x)$, con $R(x) = 0$ oppure $\deg R \lt \deg B$. Se $\deg A \ge \deg B$, allora $\deg Q = \deg A - \deg B$.</li>
    <li><strong>Numero massimo di radici reali:</strong> un polinomio non nullo di grado $n$ ha <strong>al massimo $n$ radici reali</strong> (distinte o contate con molteplicità).</li>
  </ul>
</div>

<div class="formula-box">
  <div class="formula-box-title">Criterio delle radici razionali (per trovare gli zeri di Ruffini)</div>
  <p>Se $P(x) = a_n x^n + \dots + a_0$ ha <strong>coefficienti interi</strong> ($a_n, a_0 \neq 0$), ogni sua eventuale radice razionale ridotta $\frac{p}{q}$ soddisfa:</p>
  <ul>
    <li>$p$ è un divisore intero (positivo o negativo) del <strong>termine noto $a_0$</strong>;</li>
    <li>$q$ è un divisore positivo del <strong>coefficiente direttivo $a_n$</strong>.</li>
  </ul>
  <p>In particolare, se il polinomio è <strong>monico</strong> ($a_n = 1$), tutte le eventuali radici razionali sono <strong>interi divisori del termine noto $a_0$</strong>.</p>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Teorema del resto e teorema di Ruffini</div>
  <p>Eseguiamo la divisione euclidea di $P(x)$ per $B(x) = x - c$. Poiché $\deg B = 1$, il resto $R$ ha grado minore di $1$ (oppure è $0$), dunque è una costante reale $R \in \mathbb{R}$. Si può scrivere:</p>
  $$P(x) = (x - c) \cdot Q(x) + R \qquad \forall x \in \mathbb{R}.$$
  <p>Sostituiamo ora il valore $x = c$ in questa identità:</p>
  $$P(c) = (c - c) \cdot Q(c) + R = 0 \cdot Q(c) + R = R.$$
  <p>Quindi il resto vale esattamente <strong>$R = P(c)$</strong>. In particolare, la divisione è esatta ($R = 0$) se e solo se $P(c) = 0$. $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Perché $\deg(P + Q)$ può diminuire mentre $\deg(P \cdot Q)$ si somma sempre</div>
  <p>Se $P(x) = x^3 + 2x$ e $Q(x) = -x^3 + 5$, nella somma i termini di grado massimo $x^3$ e $-x^3$ hanno coefficienti opposti e si cancellano, lasciando $P + Q = 2x + 5$ (grado $1 \lt 3$). Nel prodotto invece, il termine di grado massimo si ottiene moltiplicando i due monomi di grado massimo $a_n x^n$ e $b_m x^m$: poiché $a_n \neq 0$ e $b_m \neq 0$, in $\mathbb{R}$ (campo privo di divisori dello zero!) si ha sempre $a_n b_m \neq 0$, quindi il termine $a_n b_m x^{n+m}$ non può mai cancellarsi. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Prodotto tra polinomi e grado del risultato</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Sviluppa e riduci in forma normale $P(x) = (2x - 3)(x^2 - x + 4) - 2x^3$.</p>
    <ol class="step-list">
      <li>Moltiplichiamo ogni termine del primo binomio per ogni termine del trinomio:
      $$(2x)(x^2 - x + 4) - 3(x^2 - x + 4) = 2x^3 - 2x^2 + 8x - 3x^2 + 3x - 12.$$</li>
      <li>Sottraiamo $2x^3$ e sommiamo i monomi simili:
      $$P(x) = (2 - 2)x^3 + (-2 - 3)x^2 + (8 + 3)x - 12 = -5x^2 + 11x - 12.$$</li>
      <li>Nota che il grado è sceso da $3$ a $2$ per l'elisione dei termini cubici.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Divisione con la regola di Ruffini (con termine mancante!)</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Dividi $A(x) = 2x^3 - 5x + 1$ per $B(x) = x - 2$ usando la regola di Ruffini e verifica il resto con il teorema del resto.</p>
    <ol class="step-list">
      <li>Poiché manca il termine in $x^2$, <strong>inseriamo lo $0$</strong> come coefficiente: $A(x) = 2x^3 + 0x^2 - 5x + 1$. Il divisore è $x - 2$, quindi $c = +2$.</li>
      <li>Eseguiamo lo schema di Ruffini:
        <ul>
          <li>Abbassiamo il primo coefficiente: $2$.</li>
          <li>Moltiplichiamo $2 \cdot 2 = 4$ e sommiamo a $0$: $0 + 4 = 4$.</li>
          <li>Moltiplichiamo $4 \cdot 2 = 8$ e sommiamo a $-5$: $-5 + 8 = 3$.</li>
          <li>Moltiplichiamo $3 \cdot 2 = 6$ e sommiamo a $1$: $1 + 6 = 7$ (resto!).</li>
        </ul>
      </li>
      <li>I coefficienti del quoziente (di grado $3 - 1 = 2$) sono $2, 4, 3$: quindi $Q(x) = 2x^2 + 4x + 3$ e resto $R = 7$.</li>
      <li><strong>Verifica col teorema del resto:</strong> $A(2) = 2(8) - 5(2) + 1 = 16 - 10 + 1 = 7$. Coincide perfettamente!</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Determinazione di un parametro tramite il teorema del resto (TOLC-I)</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Trova il valore reale del parametro $k$ affinché il polinomio $P(x) = x^3 + kx^2 - 4x + 6$ sia divisibile per $(x + 1)$.</p>
    <ol class="step-list">
      <li>Attenzione al segno di $c$! Il divisore è $x + 1 = x - (-1)$, quindi $c = -1$.</li>
      <li>Per il teorema di Ruffini, $P(x)$ è divisibile per $(x + 1)$ se e solo se $P(-1) = 0$.</li>
      <li>Sostituiamo $x = -1$:
      $$P(-1) = (-1)^3 + k(-1)^2 - 4(-1) + 6 = -1 + k + 4 + 6 = k + 9.$$</li>
      <li>Imponiamo $k + 9 = 0 \implies k = -9$.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 680 200" width="680" height="200" role="img" aria-label="Schema grafico della regola di Ruffini per (2x^3 + 0x^2 - 5x + 1) diviso (x - 2)">
    <text x="340" y="24" font-family="system-ui, sans-serif" font-size="14.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Schema di Ruffini: (2x³ + 0x² − 5x + 1) : (x − 2)</text>

    <!-- Vertical and horizontal lines of Ruffini table -->
    <line x1="205" y1="45" x2="205" y2="162" stroke="#c9d1d9" stroke-width="2.2"></line>
    <line x1="470" y1="45" x2="470" y2="162" stroke="#c9d1d9" stroke-width="2.2"></line>
    <line x1="130" y1="126" x2="565" y2="126" stroke="#c9d1d9" stroke-width="2.2"></line>

    <!-- Column headers -->
    <g font-family="system-ui, sans-serif" font-size="11.5" fill="#8b949e" text-anchor="middle">
      <text x="255" y="42">x³</text>
      <text x="330" y="42">x² (manca!)</text>
      <text x="405" y="42">x¹</text>
      <text x="515" y="42">termine noto</text>
    </g>

    <!-- Row 1: Dividend coefficients -->
    <g font-family="ui-monospace, monospace" font-size="20" font-weight="700" fill="#e6edf3" text-anchor="middle">
      <text x="255" y="74">2</text>
      <text x="330" y="74" fill="#e3b341">0</text>
      <text x="405" y="74">−5</text>
      <text x="515" y="74">1</text>
    </g>

    <!-- c value -->
    <rect x="142" y="88" width="52" height="32" rx="5" fill="rgba(88, 166, 255, 0.12)" stroke="#58a6ff" stroke-width="1.8"></rect>
    <text x="168" y="110" font-family="ui-monospace, monospace" font-size="18" font-weight="700" fill="#58a6ff" text-anchor="middle">+2</text>
    <text x="168" y="144" font-family="system-ui, sans-serif" font-size="11" fill="#58a6ff" text-anchor="middle">radice c</text>

    <!-- Row 2: Products -->
    <g font-family="ui-monospace, monospace" font-size="18" font-weight="600" fill="#39c5cf" text-anchor="middle">
      <text x="330" y="112">+4</text>
      <text x="405" y="112">+8</text>
      <text x="515" y="112">+6</text>
    </g>

    <!-- Diagonal arrows showing ×2 -->
    <g stroke="#39c5cf" stroke-width="1.4" stroke-dasharray="3,2" fill="none">
      <line x1="268" y1="142" x2="316" y2="114"></line>
      <line x1="343" y1="142" x2="391" y2="114"></line>
      <line x1="418" y1="142" x2="498" y2="114"></line>
    </g>

    <!-- Row 3: Quotient + Remainder -->
    <g font-family="ui-monospace, monospace" font-size="20" font-weight="700" text-anchor="middle">
      <text x="255" y="152" fill="#58a6ff">2</text>
      <text x="330" y="152" fill="#58a6ff">4</text>
      <text x="405" y="152" fill="#58a6ff">3</text>
      <rect x="490" y="133" width="50" height="28" rx="4" fill="rgba(227, 179, 65, 0.20)" stroke="#e3b341" stroke-width="1.6"></rect>
      <text x="515" y="153" fill="#e3b341">7</text>
    </g>

    <!-- Bottom summary -->
    <text x="330" y="185" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#58a6ff" text-anchor="middle">Quoziente: Q(x) = 2x² + 4x + 3</text>
    <text x="515" y="185" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e3b341" text-anchor="middle">Resto: R = 7</text>
  </svg>
  <div class="visual-caption">Figura 1 — Le frecce tratteggiate indicano la moltiplicazione per $c = +2$; lungo ogni colonna si esegue la somma verticale. Non dimenticare mai lo $0$ per le potenze mancanti!</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Sommare i gradi invece di prendere il massimo nell'addizione</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Il polinomio $x^3 + x^2 + 1$ ha grado $3 + 2 = 5$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il grado di un <em>polinomio</em> è il grado del suo monomio di grado <strong>massimo</strong>; la somma degli esponenti si fa solo dentro un singolo monomio (o quando si moltiplicano polinomi).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $x^3 + x^2 + 1$ ha grado $3$; $x^2 y^3 + x$ ha grado $\max(2+3, 1) = 5$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Sbagliare il segno di $c$ nella regola di Ruffini o nel teorema del resto</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> per dividere per $(x + 3)$, valutare $P(+3)$ invece di $P(-3)$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il teorema richiede di scrivere il divisore nella forma $(x - c)$: qui $x + 3 = x - (-3)$, quindi lo zero del divisore è $c = -3$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> trova sempre il valore che <em>annulla</em> il divisore: $x + 3 = 0 \implies c = -3$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Dimenticare gli zeri delle potenze mancanti in Ruffini</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> nello schema di $x^3 - 2x + 1$, scrivere i coefficienti $1, -2, 1$ saltando la colonna di $x^2$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> si confondono i posti delle potenze e si ottiene un quoziente completamente errato (di grado $1$ invece di $2$!).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> scrivi sempre il polinomio in forma completa prima dello schema: $1, \mathbf{0}, -2, 1$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Non cambiare il segno a tutti i termini nella sottrazione</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> $(3x^2 + 2x) - (x^2 - 5x + 1) = 3x^2 + 2x - x^2 - 5x + 1$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il segno meno è stato applicato solo al primo termine della seconda parentesi.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> distribuisci il $-1$ su ogni termine: $3x^2 + 2x - x^2 + 5x - 1 = 2x^2 + 7x - 1$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>Il <strong>grado</strong> di un polinomio ridotto è il massimo dei gradi dei suoi termini; $\deg(P+Q) \le \max(\deg P, \deg Q)$ mentre $\deg(P\cdot Q) = \deg P + \deg Q$.</li>
    <li>Divisione euclidea: $A(x) = B(x)Q(x) + R(x)$ con $R = 0$ o $\deg R \lt \deg B$.</li>
    <li><strong>Regola di Ruffini:</strong> per divisori $(x - c)$ ricorda sempre di mettere lo $0$ per ogni potenza mancante e usa come $c$ lo <em>zero</em> del divisore.</li>
    <li><strong>Teorema del resto:</strong> il resto di $P(x) : (x - c)$ è $P(c)$ (e per $ax+b$ è $P(-b/a)$).</li>
    <li><strong>Teorema del fattore:</strong> $(x - c)$ divide $P(x)$ $\iff$ $P(c) = 0$.</li>
    <li>Un polinomio non nullo di grado $n$ ha al massimo $n$ radici reali.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Sviluppa e riduci in forma normale indicando il grado del risultato:</p><p>$$P(x) = (x - 2)(x^2 + 2x + 4) - (x^3 - 3x^2 + 1).$$</p>`,
      answer: String.raw`$P(x) = 3x^2 - 9$, grado $2$.`,
      solution: String.raw`
<ol>
  <li>Primo prodotto: $(x-2)(x^2+2x+4) = x^3 + 2x^2 + 4x - 2x^2 - 4x - 8 = x^3 - 8$ (differenza di cubi!).</li>
  <li>Togliamo la seconda parentesi cambiando tutti i segni: $-x^3 + 3x^2 - 1$.</li>
  <li>Sommiamo: $(x^3 - 8) + (-x^3 + 3x^2 - 1) = 3x^2 - 9$. Grado complessivo: $2$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Usa il <strong>teorema del resto</strong> per calcolare senza dividere il resto delle seguenti divisioni:</p><ol><li>$(x^3 - 4x^2 + 2x - 5) : (x - 1)$</li><li>$(2x^4 - x^2 + 3) : (x + 2)$</li></ol>`,
      answer: String.raw`1) $R = -6$; 2) $R = 31$.`,
      solution: String.raw`
<ol>
  <li>Qui $c = 1$: $R = 1^3 - 4(1)^2 + 2(1) - 5 = 1 - 4 + 2 - 5 = -6$.</li>
  <li>Qui $x + 2 = x - (-2)$, quindi $c = -2$: $R = 2(-2)^4 - (-2)^2 + 3 = 2(16) - 4 + 3 = 32 - 4 + 3 = 31$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Esegui la divisione $(3x^3 - 2x^2 - 7x + 2) : (x - 2)$ mediante la regola di Ruffini e scrivi l'uguaglianza $A(x) = B(x)Q(x) + R$.</p>`,
      answer: String.raw`$Q(x) = 3x^2 + 4x + 1$, $R = 4$.`,
      solution: String.raw`
<p>Coefficienti completi del dividendo: $3,\; -2,\; -7,\; 2$; radice $c = +2$.</p>
<ol>
  <li>Abbassiamo $3$.</li>
  <li>$3 \cdot 2 = 6$; $-2 + 6 = 4$.</li>
  <li>$4 \cdot 2 = 8$; $-7 + 8 = 1$.</li>
  <li>$1 \cdot 2 = 2$; $2 + 2 = 4$ (resto).</li>
</ol>
<p>Quindi $Q(x) = 3x^2 + 4x + 1$ e $R = 4$: si verifica $3x^3 - 2x^2 - 7x + 2 = (x - 2)(3x^2 + 4x + 1) + 4$.</p>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Determina i parametri reali $a$ e $b$ affinché il polinomio $P(x) = x^3 + ax^2 + bx - 2$ sia divisibile per $(x - 1)$ e dia resto $-12$ quando è diviso per $(x + 1)$.</p>`,
      answer: String.raw`$a = -4$, $b = 5$.`,
      solution: String.raw`
<ol>
  <li>Divisibile per $(x - 1)$ significa $P(1) = 0$: $1 + a + b - 2 = 0 \implies a + b = 1$.</li>
  <li>Resto $-12$ diviso per $(x + 1)$ significa $P(-1) = -12$: $-1 + a - b - 2 = -12 \implies a - b = -9$.</li>
  <li>Risolviamo il sistema lineare: sommando le due equazioni otteniamo $2a = -8 \implies a = -4$. Sostituendo in $a + b = 1$: $b = 1 - (-4) = 5$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Qual è il resto della divisione del polinomio $P(x) = x^{100} - 2x^{51} + 3$ per il binomio $(x + 1)$?</p>`,
      options: [
        { label: "A", text: "2" },
        { label: "B", text: "4" },
        { label: "C", text: "6" },
        { label: "D", text: "0" },
        { label: "E", text: "$-2$" }
      ],
      correctOption: "C",
      solution: String.raw`
<p>È impossibile eseguire la divisione a mano, ma il <strong>teorema del resto</strong> la risolve in 3 secondi! Il divisore è $x + 1$, quindi valutiamo $P(-1)$:</p>
$$R = P(-1) = (-1)^{100} - 2(-1)^{51} + 3 = (+1) - 2(-1) + 3 = 1 + 2 + 3 = 6.$$
<p>Risposta corretta: <strong>C</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A (2):</strong> errore di chi scrive $(-1)^{51} = +1$ ottenendo $1 - 2 + 3 = 2$.</li>
    <li><strong>B (4):</strong> errore di chi scrive $(-1)^{100} = -1$ ottenendo $-1 + 2 + 3 = 4$.</li>
    <li><strong>D (0):</strong> si ottiene sbagliando entrambi i segni ($-1 - 2 + 3 = 0$).</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Siano $P(x)$ un polinomio di grado $4$ e $Q(x)$ un polinomio di grado $2$. Quale delle seguenti affermazioni è <strong>sempre vera</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`Il polinomio $P(x) + Q(x)$ ha grado $6$.` },
        { label: "B", text: String.raw`Il polinomio $P(x) \cdot Q(x)$ ha grado $8$.` },
        { label: "C", text: String.raw`Il polinomio $\big(P(x)\big)^2 + Q(x)$ ha grado $8$.` },
        { label: "D", text: String.raw`Il resto della divisione $P(x) : Q(x)$ ha sempre grado $1$.` },
        { label: "E", text: String.raw`Il polinomio $P(x) \cdot Q(x)$ ha esattamente $6$ radici reali.` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Calcoliamo i gradi: $\deg(P^2) = 2 \cdot 4 = 8$, mentre $\deg(Q) = 2$. Poiché i due gradi sono <em>diversi</em> ($8 \gt 2$), il termine di grado $8$ di $P^2$ non può mai essere cancellato da $Q$, dunque $\deg(P^2 + Q) = 8$ <strong>sempre</strong>! (Opzione <strong>C</strong>.)</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A falsa:</strong> $\deg(P + Q) = \max(4, 2) = 4$, non $6$.</li>
    <li><strong>B falsa:</strong> $\deg(P \cdot Q) = 4 + 2 = 6$, non $4\cdot 2 = 8$.</li>
    <li><strong>D falsa:</strong> il resto ha grado <em>minore di $2$</em>, quindi può anche avere grado $0$ o essere $0$ (divisione esatta).</li>
    <li><strong>E falsa:</strong> ha <em>al massimo</em> $6$ radici reali, non necessariamente $6$ (può anche non averne nessuna, es. $P(x)=x^4+1$, $Q(x)=x^2+1$).</li>
  </ul>
</div>
`
    }
  ]
};
