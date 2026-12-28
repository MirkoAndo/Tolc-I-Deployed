window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m6-01"] = {
  id: "m6-01",
  sections: {
    intro: String.raw`
<p>Un'<strong>equazione con radicali</strong> (o <em>equazione irrazionale</em>) è un'equazione in cui l'incognita compare almeno una volta sotto il segno di radice. Nel TOLC-I è uno degli argomenti classici ad alta selezione: quasi tutti sanno «elevare al quadrato per togliere la radice», ma pochissimi ricordano che elevare al quadrato <strong>non è un principio di equivalenza</strong> e può introdurre <strong>soluzioni estranee</strong> che non soddisfano l'equazione originale!</p>
<p>Questa lezione fissa in modo definitivo la differenza tra <strong>indice dispari</strong> (nessun vincolo, sempre equivalente!) e <strong>indice pari</strong> (sistema equivalente con condizione di concordanza del segno, oppure verifica finale obbligatoria!), includendo anche le equazioni con <strong>due radicali</strong>.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Risolvere equazioni irrazionali a indice dispari ($\sqrt[2k+1]{A(x)} = B(x)$) elevando alla potenza $2k+1$ senza condizioni aggiuntive.</li>
  <li>Comprendere perché elevare al quadrato introduce soluzioni estranee e applicare il <strong>sistema equivalente</strong> per $\sqrt{A(x)} = B(x)$.</li>
  <li>Notare perché la condizione $A(x) \ge 0$ è automaticamente implicata da $A(x) = [B(x)]^2$ (risparmiando calcoli inutili!).</li>
  <li>Risolvere equazioni con due radicali (tipo $\sqrt{A} = \sqrt{B}$ oppure $\sqrt{A} + \sqrt{B} = C$) eseguendo sempre la verifica finale esplicita.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiede radici e radicali (Lezione 2.2), equazioni di secondo grado (Lezione 4.2) e sistemi di disequazioni (Lezione 5.2).</p>
`,
    theory: String.raw`
<h3>1. Indice dispari vs indice pari: perché cambiano completamente le regole</h3>
<p>Elevare entrambi i membri alla potenza $n$-esima conserva sempre le uguaglianze ($X = Y \implies X^n = Y^n$), ma il <strong>verso inverso</strong> ($X^n = Y^n \implies X = Y$) è vero solo se la funzione $t \mapsto t^n$ è iniettiva!</p>
<ul>
  <li><strong>Se $n$ è dispari</strong> (es. $n = 3$): $t^3$ è strettamente crescente su tutto $\mathbb{R}$, quindi $X^3 = Y^3 \iff X = Y$ è un'equivalenza <strong>perfetta</strong>! Basta elevare al cubo e risolvere l'equazione risultante, senza alcuna condizione di esistenza né verifica di segno.</li>
  <li><strong>Se $n$ è pari</strong> (es. $n = 2$): $t^2$ <em>non</em> è iniettiva perché $(-3)^2 = (+3)^2$! Elevando al quadrato un'equazione come $\sqrt{x + 2} = x$, potresti ottenere un valore che rende il secondo membro negativo (es. $x = -1$ darebbe $\sqrt{1} = -1$, cioè $1 = -1$, falso!). Quel valore soddisfaceva l'equazione «opposta» $-\sqrt{x + 2} = x$, non la tua!</li>
</ul>

<h3>2. La magia della concordanza di segno (sistema equivalente)</h3>
<p>Per l'equazione canonica $\sqrt[2k]{A(x)} = B(x)$, la radice di indice pari è <strong>sempre $\ge 0$</strong>. Affinché l'uguaglianza possa essere vera, occorre quindi che anche il secondo membro $B(x)$ sia <strong>$\ge 0$</strong> (<em>condizione di concordanza</em>). Una volta imposto $B(x) \ge 0$, entrambi i membri sono non negativi ed elevare alla potenza $2k$ diventa finalmente un'equivalenza esatta! Non serve nemmeno aggiungere la condizione $A(x) \ge 0$ nel sistema, perché $A(x) = [B(x)]^{2k}$ garantisce già automaticamente $A(x) \ge 0$!</p>

<h3>3. Equazioni con due radicali</h3>
<p>Se compaiono due radicali di indice pari (es. $\sqrt{A(x)} + \sqrt{B(x)} = C(x)$ oppure $\sqrt{A(x)} - \sqrt{B(x)} = C(x)$):</p>
<ul>
  <li>Nel caso semplice $\sqrt{A(x)} = \sqrt{B(x)}$, basta il sistema $\begin{cases} A(x) = B(x) \\ A(x) \ge 0 \text{ (o } B(x) \ge 0 \text{)}. \end{cases}$</li>
  <li>Nel caso con un termine aggiuntivo $\sqrt{A} + \sqrt{B} = C$: fissa prima le CE ($A \ge 0 \land B \ge 0$), poi isola un radicale per membro se possibile (così eviti doppi prodotti brutti!), eleva al quadrato, isola il radicale rimasto e ripeti una seconda volta l'elevamento al quadrato — e alla fine <strong>verifica sempre le soluzioni candidate sostituendole nell'equazione originaria</strong>! (È il metodo più rapido e sicuro nel TOLC-I.)</li>
</ul>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Equazione irrazionale</div>
  <p>Un'equazione si dice <strong>irrazionale</strong> se l'incognita compare sotto il segno di almeno una radice (con esponente frazionario non intero). Non sono irrazionali equazioni come $x\sqrt{2} - 3 = 0$, dove la radice contiene solo costanti numeriche!</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Soluzione estranea</div>
  <p>Una <strong>soluzione estranea</strong> è un numero reale che soddisfa l'equazione ottenuta <em>dopo</em> aver elevato a potenza pari, ma <strong>non</strong> verifica l'equazione irrazionale originaria (perché viola la concordanza di segno $B(x) \ge 0$ oppure le CE dei radicali).</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Schemi risolutivi equivalenti per le equazioni irrazionali</div>
  <ul>
    <li><strong>Indice dispari ($n = 2k + 1$):</strong>
    $$\sqrt[2k+1]{A(x)} = B(x) \iff A(x) = \big(B(x)\big)^{2k+1}.$$
    <em>(Nessuna condizione aggiuntiva!)</em></li>
    <li><strong>Indice pari ($n = 2k$):</strong>
    $$\sqrt[2k]{A(x)} = B(x) \iff \begin{cases} B(x) \ge 0 & \text{(concordanza di segno)} \\ A(x) = \big(B(x)\big)^{2k}. \end{cases}$$
    <em>(La condizione $A(x) \ge 0$ è ridondante perché già garantita da $A(x) = [B(x)]^{2k} \ge 0$!)</em></li>
    <li><strong>Confronto di due radicali pari:</strong>
    $$\sqrt[2k]{A(x)} = \sqrt[2k]{B(x)} \iff \begin{cases} A(x) \ge 0 \quad (\text{oppure } B(x) \ge 0) \\ A(x) = B(x). \end{cases}$$</li>
    <li><strong>Casi immediati (con $c \lt 0$):</strong>
    <ul>
      <li>$\sqrt[2k]{A(x)} = c \implies$ <strong>impossibile</strong> ($S = \varnothing$).</li>
      <li>$\sqrt[2k]{A(x)} = 0 \iff A(x) = 0$.</li>
      <li>$\sqrt[2k]{A(x)} + \sqrt[2k]{B(x)} = 0 \iff A(x) = 0 \;\land\; B(x) = 0$ (somma di due quantità non negative!).</li>
    </ul>
    </li>
  </ul>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione — Perché nel sistema di $\sqrt{A(x)} = B(x)$ non occorre scrivere $A(x) \ge 0$</div>
  <p>Consideriamo il sistema $\mathcal{S} : \begin{cases} B(x) \ge 0 \\ A(x) = \big(B(x)\big)^2. \end{cases}$ Dimostriamo la doppia implicazione con $\sqrt{A(x)} = B(x)$:</p>
  <ul>
    <li><strong>($\Rightarrow$)</strong> Se $x_0$ verifica $\sqrt{A(x_0)} = B(x_0)$, allora per definizione di radice aritmetica $\sqrt{A(x_0)} \ge 0$, quindi anche $B(x_0) \ge 0$. Elevando al quadrato entrambi i membri otteniamo $A(x_0) = [B(x_0)]^2$. Quindi $x_0$ risolve $\mathcal{S}$.</li>
    <li><strong>($\Leftarrow$)</strong> Se $x_0$ risolve $\mathcal{S}$, allora $A(x_0) = [B(x_0)]^2 \ge 0$ (quindi $\sqrt{A(x_0)}$ <em>esiste certamente</em>!). Estraendo la radice quadrata otteniamo $\sqrt{A(x_0)} = \sqrt{[B(x_0)]^2} = |B(x_0)|$. Poiché il sistema impone anche $B(x_0) \ge 0$, si ha $|B(x_0)| = B(x_0)$, da cui $\sqrt{A(x_0)} = B(x_0)$. $\square$</li>
  </ul>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Equazione irrazionale classica con una soluzione estranea</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Risolvi in $\mathbb{R}$: $\sqrt{x + 6} = x$.</p>
    <ol class="step-list">
      <li>Applichiamo il sistema equivalente:
      $$\begin{cases} x \ge 0 & \text{(concordanza)} \\ x + 6 = x^2. \end{cases}$$</li>
      <li>Risolviamo l'equazione: $x^2 - x - 6 = 0 \implies (x - 3)(x + 2) = 0 \implies x_1 = 3 \;\lor\; x_2 = -2$.</li>
      <li>Intersechiamo con la condizione $x \ge 0$: accettabile $x = 3$; <strong>scartata</strong> $x = -2$ (infatti sostituendo: $\sqrt{4} = 2 \neq -2$!).</li>
      <li>Unica soluzione: $S = \{3\}$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Equazione con radice cubica (indice dispari)</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Risolvi in $\mathbb{R}$: $\sqrt[3]{x^3 - 3x^2 + 4} = x - 1$.</p>
    <ol class="step-list">
      <li>Poiché l'indice è $3$ (<strong>dispari</strong>), eleviamo direttamente al cubo senza alcuna condizione di segno o di esistenza:
      $$x^3 - 3x^2 + 4 = (x - 1)^3.$$</li>
      <li>Sviluppiamo il cubo di binomio a destra:
      $$x^3 - 3x^2 + 4 = x^3 - 3x^2 + 3x - 1.$$</li>
      <li>I termini $x^3$ e $-3x^2$ si elidono! Resta $4 = 3x - 1 \implies 3x = 5 \implies x = \dfrac{5}{3}$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Equazione con due radicali quadrati (TOLC-I)</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Risolvi in $\mathbb{R}$: $\sqrt{2x + 3} - \sqrt{x + 2} = 1$.</p>
    <ol class="step-list">
      <li><strong>CE:</strong> $2x + 3 \ge 0 \land x + 2 \ge 0 \implies x \ge -\dfrac{3}{2}$.</li>
      <li>Isoliamo il primo radicale affinché entrambi i membri siano non negativi: $\sqrt{2x + 3} = 1 + \sqrt{x + 2}$ (destra sempre $\ge 1 \gt 0$!).</li>
      <li>Eleviamo al quadrato:
      $$2x + 3 = 1 + 2\sqrt{x + 2} + (x + 2) \implies 2x + 3 = x + 3 + 2\sqrt{x + 2}.$$</li>
      <li>Isoliamo il radicale rimasto: $x = 2\sqrt{x + 2}$. (Notiamo la nuova concordanza: $x \ge 0$!)</li>
      <li>Eleviamo al quadrato una seconda volta:
      $$x^2 = 4(x + 2) \implies x^2 - 4x - 8 = 0.$$
      Formula ridotta: $\Delta/4 = 4 + 8 = 12 \implies x_{1,2} = 2 \pm \sqrt{12} = 2 \pm 2\sqrt{3}$.</li>
      <li>Controlliamo $x \ge 0$: $2 - 2\sqrt{3} \approx -1{,}46 \lt 0$ (<strong>scartata!</strong>); $2 + 2\sqrt{3} \approx 5{,}46 \ge 0$ (accettabile!). Unica soluzione: $S = \{2 + 2\sqrt{3}\}$.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 680 230" width="680" height="230" role="img" aria-label="Grafico di y = sqrt(x+6) e y = x che mostra l'unica intersezione reale (3,3) e perché x = -2 è soluzione estranea">
    <text x="340" y="22" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#e6edf3" text-anchor="middle">Perché x = −2 è estranea in √(x + 6) = x: lettura grafica</text>

    <!-- Origin at (340, 145); scale x=38px/unit, y=22px/unit -->
    <g stroke="#262c36" stroke-width="1">
      <line x1="112" y1="36" x2="112" y2="205"></line>
      <line x1="188" y1="36" x2="188" y2="205"></line>
      <line x1="264" y1="36" x2="264" y2="205"></line>
      <line x1="416" y1="36" x2="416" y2="205"></line>
      <line x1="492" y1="36" x2="492" y2="205"></line>
      <line x1="90" y1="101" x2="540" y2="101"></line>
      <line x1="90" y1="57" x2="540" y2="57"></line>
      <line x1="90" y1="189" x2="540" y2="189"></line>
    </g>

    <!-- Axes -->
    <line x1="82" y1="145" x2="565" y2="145" stroke="#c9d1d9" stroke-width="2"></line>
    <polygon points="572,145 561,140 561,150" fill="#c9d1d9"></polygon>
    <text x="580" y="149" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#c9d1d9">x</text>

    <line x1="340" y1="210" x2="340" y2="30" stroke="#c9d1d9" stroke-width="2"></line>
    <polygon points="340,24 335,35 345,35" fill="#c9d1d9"></polygon>
    <text x="350" y="34" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#c9d1d9">y</text>

    <!-- Lower ghost branch y = -sqrt(x+6) (dashed red): (-6,0)->(112,145), (-2,-2)->(264,189), (3,-3)->(454,211) -->
    <path d="M 112 145 Q 160 175 264 189 T 454 206" fill="none" stroke="#f78166" stroke-width="2" stroke-dasharray="6,4"></path>

    <!-- Real branch y = +sqrt(x+6) (blue): (-6,0)->(112,145), (-2,2)->(264,101), (0,2.45)->(340,91), (3,3)->(454,79), (5,3.3)->(530,72) -->
    <path d="M 112 145 Q 160 115 264 101 T 454 79 L 535 71" fill="none" stroke="#58a6ff" stroke-width="3"></path>

    <!-- Line y = x (teal): (-3,-3)->(226,211), (-2,-2)->(264,189), (0,0)->(340,145), (3,3)->(454,79), (4.5,4.5)->(511,46) -->
    <line x1="226" y1="206" x2="511" y2="46" stroke="#39c5cf" stroke-width="2.6"></line>

    <!-- Points -->
    <circle cx="454" cy="79" r="5.5" fill="#3fb950"></circle>
    <text x="464" y="96" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#3fb950">Soluzione vera: (3, 3)</text>

    <circle cx="264" cy="189" r="5" fill="#161b22" stroke="#f78166" stroke-width="2.5"></circle>
    <text x="275" y="198" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#f78166">Estranea: (−2, −2)</text>

    <!-- Labels -->
    <text x="165" y="96" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#58a6ff">y = +√(x+6)</text>
    <text x="148" y="182" font-family="system-ui, sans-serif" font-size="11" fill="#f78166">ramo fantasma −√(x+6)</text>
    <text x="515" y="45" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#39c5cf">y = x</text>

    <g font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">
      <text x="112" y="160">-6</text>
      <text x="264" y="160">-2</text>
      <text x="454" y="160">3</text>
    </g>
    <text x="340" y="224" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">Elevare al quadrato aggiunge il ramo tratteggiato rosso y = −√(x+6), creando l'intersezione fantasma x = −2!</text>
  </svg>
  <div class="visual-caption">Figura 1 — Elevando al quadrato $\sqrt{x+6} = x$ si ottiene l'intera parabola orizzontale $y^2 = x+6$, che include sia il ramo positivo (blu) sia il ramo negativo fantasma (rosso tratteggiato).</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Elevare al quadrato senza verificare le soluzioni (o senza imporre $B(x) \ge 0$)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> in $\sqrt{2x + 3} = x$, elevare al quadrato e accettare sia $x = 3$ sia $x = -1$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> per $x = -1$ si ottiene $\sqrt{1} = -1$, falso!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> imponi sempre $B(x) \ge 0$ (qui $x \ge 0$) oppure sostituisci ogni radice candidata nell'equazione <em>originale</em>.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Elevare al quadrato termine per termine in una somma con radicali</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> da $\sqrt{x} + \sqrt{x + 5} = 5$ scrivere $x + (x + 5) = 25$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $(A + B)^2 = A^2 + \mathbf{2AB} + B^2$! Elevando al quadrato una somma si genera sempre il doppio prodotto.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> isola prima un radicale oppure calcola esplicitamente il doppio prodotto $2\sqrt{x(x+5)}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Scrivere $\sqrt{x + 1} = -3 \implies x + 1 = 9 \implies x = 8$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> elevare al quadrato anche quando il secondo membro è un numero negativo.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> una radice di indice pari non può mai essere negativa!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> riconosci immediatamente l'equazione come <strong>impossibile</strong> ($S = \varnothing$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Imporre inutilmente $A(x) \ge 0$ per le radici di indice dispari</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> in $\sqrt[3]{x - 1} = -2$, dichiarare impossibile oppure scartare $x = -7$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la radice cubica esiste su tutto $\mathbb{R}$ e può essere negativa ($\sqrt[3]{-8} = -2$)!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> per indice dispari eleva direttamente: $x - 1 = (-2)^3 = -8 \implies x = -7$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Indice dispari:</strong> $\sqrt[2k+1]{A(x)} = B(x) \iff A(x) = [B(x)]^{2k+1}$ (sempre equivalente, nessuna condizione!).</li>
    <li><strong>Indice pari:</strong> $\sqrt[2k]{A(x)} = B(x) \iff \begin{cases} B(x) \ge 0 \\ A(x) = [B(x)]^{2k}. \end{cases}$ (La condizione $A(x) \ge 0$ è automatica!)</li>
    <li>$\sqrt[2k]{A(x)} = c$ con $c \lt 0$ è sempre <strong>impossibile</strong> ($S = \varnothing$).</li>
    <li>Con due radicali: fissa le CE, isola un radicale per lato, eleva al quadrato (senza mai scordare il <strong>doppio prodotto</strong>!), ripeti e <strong>verifica sempre</strong> ogni soluzione nell'equazione di partenza!</li>
    <li><em>Trucco TOLC-I:</em> quando hai 5 opzioni numeriche A–E, spesso sostituire direttamente le opzioni nell'equazione originale è il metodo più veloce e a prova di errore!</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Risolvi in $\mathbb{R}$ le seguenti equazioni irrazionali:</p><ol><li>$\sqrt{3x - 2} = 4$</li><li>$\sqrt[3]{2x + 1} = -3$</li><li>$\sqrt{x^2 + 1} = -2$</li></ol>`,
      answer: String.raw`1) $x = 6$; 2) $x = -14$; 3) $\varnothing$ (impossibile).`,
      solution: String.raw`
<ol>
  <li>$4 \ge 0$, eleviamo al quadrato: $3x - 2 = 16 \implies 3x = 18 \implies x = 6$.</li>
  <li>Indice dispari, eleviamo al cubo: $2x + 1 = (-3)^3 = -27 \implies 2x = -28 \implies x = -14$.</li>
  <li>Una radice quadrata non può essere uguale a $-2$: impossibile ($S = \varnothing$).</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Risolvi in $\mathbb{R}$: $\sqrt{4 - x} = x + 2$.</p>`,
      answer: String.raw`$x = 0$.`,
      solution: String.raw`
<ol>
  <li>Sistema equivalente: $\begin{cases} x + 2 \ge 0 \\ 4 - x = (x + 2)^2. \end{cases}$</li>
  <li>Sviluppiamo l'equazione: $4 - x = x^2 + 4x + 4 \implies x^2 + 5x = 0 \implies x(x + 5) = 0 \implies x_1 = 0 \lor x_2 = -5$.</li>
  <li>Concordanza $x \ge -2$: $x = 0$ è accettabile; $x = -5$ viene <strong>scartata</strong> (infatti $\sqrt{9} = 3 \neq -3$). Soluzione: $S = \{0\}$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Risolvi in $\mathbb{R}$: $\sqrt{x^2 - 3x} = \sqrt{2x - 6}$.</p>`,
      answer: String.raw`$x = 3$.`,
      solution: String.raw`
<ol>
  <li>Usiamo lo schema per due radicali uguali: $\begin{cases} 2x - 6 \ge 0 \\ x^2 - 3x = 2x - 6. \end{cases}$</li>
  <li>Equazione: $x^2 - 5x + 6 = 0 \implies (x - 2)(x - 3) = 0 \implies x = 2 \lor x = 3$.</li>
  <li>Condizione $2x - 6 \ge 0 \implies x \ge 3$: $x = 2$ è <strong>scartata</strong> (renderebbe entrambi i radicandi pari a $-2 \lt 0$!); $x = 3$ è accettabile ($\sqrt{0} = \sqrt{0}$). Unica soluzione: $S = \{3\}$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Risolvi in $\mathbb{R}$ l'equazione con due radicali: $\sqrt{x + 7} - \sqrt{x - 1} = 2$.</p>`,
      answer: String.raw`$x = 2$.`,
      solution: String.raw`
<ol>
  <li>CE: $x + 7 \ge 0 \land x - 1 \ge 0 \implies x \ge 1$.</li>
  <li>Isoliamo il primo radicale: $\sqrt{x + 7} = 2 + \sqrt{x - 1}$ (entrambi i membri $\ge 0$!).</li>
  <li>Eleviamo al quadrato: $x + 7 = 4 + 4\sqrt{x - 1} + (x - 1) \implies 7 = 3 + 4\sqrt{x - 1} \implies 4\sqrt{x - 1} = 4 \implies \sqrt{x - 1} = 1$.</li>
  <li>Eleviamo al quadrato: $x - 1 = 1 \implies x = 2$.</li>
  <li>Verifica: $\sqrt{2+7} - \sqrt{2-1} = \sqrt{9} - \sqrt{1} = 3 - 1 = 2$. Corretto! $S = \{2\}$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Qual è l'insieme delle soluzioni reali dell'equazione $\sqrt{2x + 15} = x + 6$?</p>`,
      options: [
        { label: "A", text: String.raw`$\{-7, -3\}$` },
        { label: "B", text: String.raw`$\{-3\}$` },
        { label: "C", text: String.raw`$\{-7\}$` },
        { label: "D", text: String.raw`$\{3\}$` },
        { label: "E", text: String.raw`$\varnothing$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Impostiamo il sistema equivalente:</p>
$$\begin{cases} x + 6 \ge 0 \implies x \ge -6 \\ 2x + 15 = (x + 6)^2. \end{cases}$$
<p>Sviluppiamo: $2x + 15 = x^2 + 12x + 36 \implies x^2 + 10x + 21 = 0 \implies (x + 3)(x + 7) = 0$, da cui $x = -3 \lor x = -7$.</p>
<p>Con la condizione $x \ge -6$: $x = -3$ è accettabile (verifica: $\sqrt{9} = 3 = -3+6$), mentre $x = -7$ è scartata ($\sqrt{1} = 1 \neq -1$). Soluzione: <strong>B ($\{-3\}$)</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($\{-7, -3\}$):</strong> include la soluzione estranea $x = -7$.</li>
    <li><strong>D ($\{3\}$):</strong> errore di chi crede che una soluzione valida non possa essere negativa! (Non è $x \ge 0$ la condizione, ma $x + 6 \ge 0$!)</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quante soluzioni reali possiede l'equazione $\sqrt{x - 2} + \sqrt{1 - x} = 0$?</p>`,
      options: [
        { label: "A", text: "0 (impossibile)" },
        { label: "B", text: "1" },
        { label: "C", text: "2" },
        { label: "D", text: "3" },
        { label: "E", text: "Infinite" }
      ],
      correctOption: "A",
      solution: String.raw`
<p>Calcoliamo semplicemente le condizioni di esistenza dei due radicali:</p>
$$\begin{cases} x - 2 \ge 0 \implies x \ge 2 \\ 1 - x \ge 0 \implies x \le 1. \end{cases}$$
<p>Non esiste alcun numero reale contemporaneamente $\ge 2$ e $\le 1$! Il dominio stesso è vuoto, quindi l'equazione ha <strong>0 soluzioni reali</strong> (opzione <strong>A</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>C (2):</strong> errore di chi isola $\sqrt{x-2} = -\sqrt{1-x}$ ed eleva al quadrato ottenendo $x - 2 = 1 - x \implies x = \frac{3}{2}$, che cade proprio fuori dal dominio di entrambe le radici!</li>
    <li><strong>B (1):</strong> si sceglie pensando erroneamente a $x = 3/2$.</li>
  </ul>
</div>
`
    }
  ]
};
