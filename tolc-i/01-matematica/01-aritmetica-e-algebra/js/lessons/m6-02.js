window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m6-02"] = {
  id: "m6-02",
  sections: {
    intro: String.raw`
<p>Le <strong>disequazioni con radicali</strong> (irrazionali) sono tra i quesiti più selettivi del TOLC-I. Il motivo è semplice: quando compare una radice di indice pari, la semplice elevazione al quadrato non basta quasi mai — bisogna distinguere il verso della disuguaglianza per decidere se serve <strong>un solo sistema</strong> ($\sqrt{A} \lt B$) oppure l'<strong>unione di due sistemi</strong> ($\sqrt{A} \gt B$).</p>
<p>Capire il <em>perché</em> logico dietro ciascuno dei due schemi li rende impossibili da dimenticare o confondere: questa lezione li ricava passo dopo passo e aggiunge i trucchi rapidi per i casi con numeri negativi o zero.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Risolvere immediatamente le disequazioni irrazionali a <strong>indice dispari</strong> elevando alla potenza $2k+1$ senza condizioni aggiuntive.</li>
  <li>Comprendere e applicare correttamente lo schema a <strong>un sistema</strong> per $\sqrt{A(x)} \lt B(x)$ (e $\le$).</li>
  <li>Comprendere e applicare correttamente lo schema a <strong>unione di due sistemi</strong> per $\sqrt{A(x)} \gt B(x)$ (e $\ge$).</li>
  <li>Gestire istantaneamente i casi particolari in cui $B(x)$ è una costante negativa o zero (senza aprire alcun sistema!).</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiede disequazioni di 1° e 2° grado (Lezione 5.1), sistemi di disequazioni (Lezione 5.2), disequazioni fratte (Lezione 5.4) ed equazioni con radicali (Lezione 6.1).</p>
`,
    theory: String.raw`
<h3>1. Indice dispari: la strada liscia</h3>
<p>La funzione radice dispari $\sqrt[2k+1]{t}$ è definita su tutto $\mathbb{R}$ ed è <strong>strettamente crescente</strong>. Pertanto, elevare entrambi i membri alla potenza dispari $2k + 1$ è sempre un'equivalenza esatta: conserva il verso e non richiede né condizioni di esistenza né distinzione di segni!</p>

<h3>2. Indice pari, primo caso: $\sqrt{A(x)} \lt B(x)$ (un solo sistema)</h3>
<p>Perché la disequazione $\sqrt{A(x)} \lt B(x)$ sia vera, devono valere <strong>contemporaneamente</strong> tre condizioni:</p>
<ol>
  <li>La radice deve esistere: <strong>$A(x) \ge 0$</strong>.</li>
  <li>Poiché $\sqrt{A(x)} \ge 0$, il numero $B(x)$ deve essere strettamente maggiore di una quantità non negativa, quindi <strong>$B(x) \gt 0$</strong> (o $\ge 0$ se c'è $\le$). Se $B(x)$ fosse negativo o zero, $\sqrt{A} \lt B$ sarebbe impossibile!</li>
  <li>Essendo entrambi i membri non negativi, elevare al quadrato conserva l'equivalenza: <strong>$A(x) \lt \big(B(x)\big)^2$</strong>.</li>
</ol>
<p>Dunque il caso «minore» si risolve sempre con <strong>un unico sistema di 3 disequazioni</strong> (intersezione).</p>

<h3>3. Indice pari, secondo caso: $\sqrt{A(x)} \gt B(x)$ (unione di due sistemi!)</h3>
<p>Quando chiediamo $\sqrt{A(x)} \gt B(x)$, dobbiamo dividere il mondo in due casi esclusivi in base al segno del secondo membro $B(x)$:</p>
<ul>
  <li><strong>Caso 1 — $B(x) \lt 0$</strong> (secondo membro negativo): ogni volta che la radice <em>esiste</em> ($A(x) \ge 0$), il suo valore è $\ge 0$, quindi è <strong>automaticamente maggiore</strong> di un numero negativo! Non serve elevare al quadrato: basta risolvere $\begin{cases} A(x) \ge 0 \\ B(x) \lt 0. \end{cases}$</li>
  <li><strong>Caso 2 — $B(x) \ge 0$</strong> (secondo membro non negativo): ora entrambi i membri sono $\ge 0$, quindi possiamo elevare al quadrato! Nota che la condizione $A(x) \ge 0$ è qui <em>automaticamente garantita</em> da $A(x) \gt [B(x)]^2 \ge 0$, quindi basta il sistema $\begin{cases} B(x) \ge 0 \\ A(x) \gt \big(B(x)\big)^2. \end{cases}$</li>
</ul>
<p>Alla fine si prende l'<strong>unione</strong> ($\cup$) delle soluzioni dei due sistemi!</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Disequazione irrazionale canonica</div>
  <p>Si dice <strong>disequazione irrazionale</strong> una disequazione in cui l'incognita compare almeno una volta sotto radice. Le forme canoniche di indice pari ($n = 2k$) sono $\sqrt[2k]{A(x)} \lt B(x)$, $\sqrt[2k]{A(x)} \le B(x)$, $\sqrt[2k]{A(x)} \gt B(x)$, $\sqrt[2k]{A(x)} \ge B(x)$.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">I tre schemi risolutivi fondamentali (da ricordare a colpo d'occhio)</div>
  <ul>
    <li><strong>Indice dispari ($n = 2k + 1$):</strong>
    $$\sqrt[2k+1]{A(x)} \;\lesseqgtr\; B(x) \iff A(x) \;\lesseqgtr\; \big(B(x)\big)^{2k+1}.$$</li>
    <li><strong>Indice pari, caso «minore» ($\lt$ / $\le$): UN SOLO SISTEMA</strong>
    $$\sqrt{A(x)} \lt B(x) \iff \begin{cases} A(x) \ge 0 \\ B(x) \gt 0 \\ A(x) \lt [B(x)]^2 \end{cases} \qquad\qquad \sqrt{A(x)} \le B(x) \iff \begin{cases} A(x) \ge 0 \\ B(x) \ge 0 \\ A(x) \le [B(x)]^2. \end{cases}$$</li>
    <li><strong>Indice pari, caso «maggiore» ($\gt$ / $\ge$): UNIONE DI DUE SISTEMI</strong>
    $$\sqrt{A(x)} \gt B(x) \iff \begin{cases} A(x) \ge 0 \\ B(x) \lt 0 \end{cases} \;\cup\; \begin{cases} B(x) \ge 0 \\ A(x) \gt [B(x)]^2 \end{cases}$$
    $$\sqrt{A(x)} \ge B(x) \iff \begin{cases} A(x) \ge 0 \\ B(x) \lt 0 \end{cases} \;\cup\; \begin{cases} B(x) \ge 0 \\ A(x) \ge [B(x)]^2. \end{cases}$$</li>
  </ul>
</div>

<div class="formula-box">
  <div class="formula-box-title">Casi immediati con costante numerica (con $k \gt 0$, nessun sistema!)</div>
  <div class="table-wrap">
    <table class="data-table">
      <thead>
        <tr>
          <th>Disequazione</th>
          <th>Soluzione equivalente</th>
          <th>Attenzione!</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>$\sqrt{A(x)} \lt -k$ o $\le -k$</td><td><strong>Impossibile</strong> ($\varnothing$)</td><td>Radice mai negativa</td></tr>
        <tr><td>$\sqrt{A(x)} \lt 0$</td><td><strong>Impossibile</strong> ($\varnothing$)</td><td>Radice mai strettamente negativa</td></tr>
        <tr><td>$\sqrt{A(x)} \le 0$</td><td>$A(x) = 0$</td><td>Può solo annullarsi!</td></tr>
        <tr><td>$\sqrt{A(x)} \gt -k$ o $\ge -k$ o $\ge 0$</td><td>$A(x) \ge 0$ (solo CE!)</td><td><strong>Non</strong> scrivere «$\forall x \in \mathbb{R}$»: serve CE!</td></tr>
        <tr><td>$\sqrt{A(x)} \gt 0$</td><td>$A(x) \gt 0$</td><td>Esclude gli zeri di $A(x)$</td></tr>
        <tr><td>$\sqrt{A(x)} \lt k$ ($k \gt 0$)</td><td>$0 \le A(x) \lt k^2$</td><td>Non dimenticare $A(x) \ge 0$!</td></tr>
        <tr><td>$\sqrt{A(x)} \gt k$ ($k \gt 0$)</td><td>$A(x) \gt k^2$</td><td>$A(x) \ge 0$ è automatico</td></tr>
      </tbody>
    </table>
  </div>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Motivazione logica — Perché in $\sqrt{A} \gt B$ l'ipotesi $A \ge 0$ manca nel 2° sistema</div>
  <p>Nel secondo sistema imponiamo $\begin{cases} B(x) \ge 0 \\ A(x) \gt [B(x)]^2. \end{cases}$ Poiché $[B(x)]^2 \ge 0$ per ogni reale, la seconda disuguaglianza $A(x) \gt [B(x)]^2 \ge 0$ forza automaticamente $A(x) \gt 0$ (e quindi la radice $\sqrt{A(x)}$ esiste sempre in $\mathbb{R}$!). Lo stesso vale per $\ge$: $A(x) \ge [B(x)]^2 \ge 0$ implica già $A(x) \ge 0$.</p>
  <p>Al contrario, nel caso $\sqrt{A(x)} \lt B(x)$, la disuguaglianza $A(x) \lt [B(x)]^2$ <em>non</em> impedisce ad $A(x)$ di essere negativo! Perciò nel caso «minore» la condizione di esistenza $A(x) \ge 0$ è <strong>assolutamente indispensabile</strong>. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Disequazione del tipo $\sqrt{A(x)} \lt B(x)$ (un sistema)</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Risolvi in $\mathbb{R}$: $\sqrt{x + 2} \lt x$.</p>
    <ol class="step-list">
      <li>Impostiamo il sistema delle tre condizioni:
      $$\begin{cases} x + 2 \ge 0 & \implies x \ge -2 \\ x \gt 0 & \implies x \gt 0 \\ x + 2 \lt x^2 & \implies x^2 - x - 2 \gt 0. \end{cases}$$</li>
      <li>La terza diventa $(x - 2)(x + 1) \gt 0 \implies x \lt -1 \;\lor\; x \gt 2$.</li>
      <li>Intersechiamo tutte e tre:
        <ul>
          <li>Da $x \ge -2$ e $x \gt 0$ resta $x \gt 0$.</li>
          <li>Intersecando $x \gt 0$ con $(x \lt -1 \lor x \gt 2)$ rimane solo <strong>$x \gt 2$</strong>.</li>
        </ul>
      </li>
      <li>Soluzione: $S = (2, +\infty)$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Disequazione del tipo $\sqrt{A(x)} \gt B(x)$ (unione di due sistemi)</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Risolvi in $\mathbb{R}$: $\sqrt{x + 2} \gt x$.</p>
    <ol class="step-list">
      <li>Impostiamo l'unione dei due sistemi:
      $$\text{(I)}\;\begin{cases} x + 2 \ge 0 \\ x \lt 0 \end{cases} \qquad \cup \qquad \text{(II)}\;\begin{cases} x \ge 0 \\ x + 2 \gt x^2. \end{cases}$$</li>
      <li><strong>Sistema (I):</strong> $x \ge -2 \;\land\; x \lt 0 \implies S_{\text{I}} = [-2, 0)$.</li>
      <li><strong>Sistema (II):</strong> $x^2 - x - 2 \lt 0 \implies (x-2)(x+1) \lt 0 \implies -1 \lt x \lt 2$. Intersecando con $x \ge 0$ otteniamo $S_{\text{II}} = [0, 2)$.</li>
      <li><strong>Unione finale:</strong> $S_{\text{I}} \cup S_{\text{II}} = [-2, 0) \cup [0, 2) = \mathbf{[-2, 2)}$! (Nota come $0$ si ricuce perfettamente nell'unione!)</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Disequazione di indice dispari e caso immediato TOLC-I</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Risolvi: (a) $\sqrt[3]{x^3 - 3x^2} \le x - 1$; (b) $\sqrt{x^2 - 4} \gt -5$.</p>
    <ol class="step-list">
      <li><strong>Parte (a) — indice dispari:</strong> eleviamo direttamente al cubo:
      $$x^3 - 3x^2 \le (x - 1)^3 = x^3 - 3x^2 + 3x - 1 \implies 0 \le 3x - 1 \implies x \ge \frac{1}{3}.$$
      Soluzione: $\left[\frac{1}{3}, +\infty\right)$.</li>
      <li><strong>Parte (b) — caso immediato:</strong> una radice quadrata è sempre $\gt -5$ <em>purché esista</em>! Dunque basta imporre le CE:
      $$x^2 - 4 \ge 0 \implies S = (-\infty, -2] \cup [2, +\infty).$$</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 680 235" width="680" height="235" role="img" aria-label="Confronto grafico tra sqrt(x+2) < x e sqrt(x+2) > x sul piano cartesiano">
    <text x="340" y="22" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#e6edf3" text-anchor="middle">Lettura grafica degli Esempi 1 e 2:  confronto tra √(x + 2) e x</text>

    <!-- Origin at (270, 165); scale x=65px/unit, y=42px/unit -->
    <g stroke="#262c36" stroke-width="1">
      <line x1="140" y1="36" x2="140" y2="205"></line>
      <line x1="205" y1="36" x2="205" y2="205"></line>
      <line x1="335" y1="36" x2="335" y2="205"></line>
      <line x1="400" y1="36" x2="400" y2="205"></line>
      <line x1="465" y1="36" x2="465" y2="205"></line>
      <line x1="100" y1="123" x2="540" y2="123"></line>
      <line x1="100" y1="81" x2="540" y2="81"></line>
    </g>

    <!-- Shaded x-axis intervals -->
    <line x1="140" y1="165" x2="400" y2="165" stroke="#39c5cf" stroke-width="6" opacity="0.55"></line>
    <line x1="400" y1="165" x2="535" y2="165" stroke="#58a6ff" stroke-width="6" opacity="0.55"></line>

    <!-- Axes -->
    <line x1="95" y1="165" x2="555" y2="165" stroke="#c9d1d9" stroke-width="1.8"></line>
    <polygon points="562,165 552,160 552,170" fill="#c9d1d9"></polygon>
    <text x="570" y="169" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#c9d1d9">x</text>

    <line x1="270" y1="210" x2="270" y2="30" stroke="#c9d1d9" stroke-width="1.8"></line>
    <polygon points="270,24 265,35 275,35" fill="#c9d1d9"></polygon>
    <text x="278" y="34" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#c9d1d9">y</text>

    <!-- y = sqrt(x+2): (-2,0)->(140,165), (-1,1)->(205,123), (0,1.41)->(270,106), (2,2)->(400,81), (4,2.45)->(530,62) -->
    <path d="M 140 165 Q 170 132 205 123 T 400 81 L 535 61" fill="none" stroke="#58a6ff" stroke-width="3"></path>

    <!-- y = x: (-0.8,-0.8)->(218,199), (0,0)->(270,165), (2,2)->(400,81), (3,3)->(465,39) -->
    <line x1="205" y1="207" x2="472" y2="35" stroke="#e3b341" stroke-width="2.6"></line>

    <!-- Key points -->
    <circle cx="140" cy="165" r="5" fill="#39c5cf"></circle>
    <circle cx="400" cy="81" r="5.5" fill="#e6edf3"></circle>
    <circle cx="400" cy="165" r="4.5" fill="#161b22" stroke="#e6edf3" stroke-width="2"></circle>
    <line x1="400" y1="81" x2="400" y2="165" stroke="#8b949e" stroke-width="1.4" stroke-dasharray="4,3"></line>

    <!-- Curve labels -->
    <text x="155" y="114" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#58a6ff">y = √(x + 2)</text>
    <text x="480" y="45" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e3b341">y = x</text>
    <text x="410" y="92" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e6edf3">(2, 2)</text>

    <!-- Region labels -->
    <text x="270" y="190" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#39c5cf" text-anchor="middle">√(x+2) &gt; x : [−2, 2)</text>
    <text x="475" y="190" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#58a6ff" text-anchor="middle">√(x+2) &lt; x : (2, +∞)</text>

    <g font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">
      <text x="140" y="154">-2</text>
      <text x="260" y="177">0</text>
      <text x="400" y="154">2</text>
    </g>
    <text x="340" y="224" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">Per x &lt; −2 la radice non esiste; in [−2, 2) la curva sta sopra la retta; in (2, +∞) la curva sta sotto la retta.</text>
  </svg>
  <div class="visual-caption">Figura 1 — Le due disequazioni $\sqrt{x+2} \gt x$ e $\sqrt{x+2} \lt x$ si partizionano esattamente il dominio $[-2, +\infty)$ ai due lati dell'intersezione $x = 2$.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Dimenticare $A(x) \ge 0$ in $\sqrt{A(x)} \lt k$ ($k \gt 0$)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> $\sqrt{x - 3} \lt 2 \implies x - 3 \lt 4 \implies x \lt 7$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> include $x = 0, -10, \dots$ per i quali la radice non esiste nemmeno in $\mathbb{R}$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> imponi sempre anche la CE: $0 \le x - 3 \lt 4 \implies 3 \le x \lt 7$, cioè $[3, 7)$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Rispondere $\forall x \in \mathbb{R}$ per $\sqrt{A(x)} \gt -3$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «La radice è sempre positiva, quindi $\sqrt{x - 5} \gt -3$ è vera per ogni $x \in \mathbb{R}$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la disequazione è vera solo dove la radice <em>esiste</em>! Per $x = 0$ si ottiene $\sqrt{-5} \gt -3$, priva di significato!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $\sqrt{x - 5} \gt -3 \iff x - 5 \ge 0 \implies S = [5, +\infty)$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Scordare il ramo $B(x) \lt 0$ in $\sqrt{A(x)} \gt B(x)$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> risolvere $\sqrt{x + 2} \gt x$ con il solo sistema $\begin{cases} x \ge 0 \\ x + 2 \gt x^2, \end{cases}$ ottenendo solo $[0, 2)$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> perde l'intero intervallo $[-2, 0)$ in cui $B(x) = x \lt 0$ e la radice è $\ge 0$ (quindi sempre maggiore!).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> ricorda sempre: «maggiore» ($\gt$) = <strong>unione di due sistemi</strong>! Risultato completo: $[-2, 2)$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere l'estremo di $B(x)$ in $\sqrt{A(x)} \le B(x)$ con $B(x) \gt 0$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> in $\sqrt{x - 1} \le x - 1$, porre $x - 1 \gt 0$ scartando $x = 1$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> per $x = 1$ si ottiene $\sqrt{0} \le 0$, cioè $0 \le 0$, che è <strong>vera</strong>!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> se c'è $\le$ (senso largo) metti $B(x) \ge 0$; se c'è $\lt$ (senso stretto) metti $B(x) \gt 0$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Indice dispari:</strong> eleva direttamente alla potenza $2k+1$ conservando il verso (nessuna condizione!).</li>
    <li><strong>$\sqrt{A} \lt B$:</strong> <em>un solo sistema</em> $\begin{cases} A \ge 0 \\ B \gt 0 \\ A \lt B^2. \end{cases}$ (Con $\le$: $B \ge 0$ e $A \le B^2$.)</li>
    <li><strong>$\sqrt{A} \gt B$:</strong> <em>unione di due sistemi</em> $\begin{cases} A \ge 0 \\ B \lt 0 \end{cases} \cup \begin{cases} B \ge 0 \\ A \gt B^2. \end{cases}$</li>
    <li><strong>Casi immediati ($k \gt 0$):</strong> $\sqrt{A} \lt -k \to \varnothing$; $\sqrt{A} \gt -k \to A \ge 0$ (mai $\mathbb{R}$!); $\sqrt{A} \le 0 \to A = 0$; $\sqrt{A} \lt k \to 0 \le A \lt k^2$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Risolvi in $\mathbb{R}$ i seguenti casi immediati (senza aprire sistemi complessi):</p><ol><li>$\sqrt{2x - 6} \lt 4$</li><li>$\sqrt{x + 5} \gt -2$</li><li>$\sqrt{x^2 - 9} \le 0$</li><li>$\sqrt{x - 1} \lt -3$</li></ol>`,
      answer: String.raw`1) $[3, 11)$; 2) $[-5, +\infty)$; 3) $\{-3, 3\}$; 4) $\varnothing$.`,
      solution: String.raw`
<ol>
  <li>$0 \le 2x - 6 \lt 16 \implies 6 \le 2x \lt 22 \implies 3 \le x \lt 11$, ossia $[3, 11)$.</li>
  <li>Sempre vera nel dominio: $x + 5 \ge 0 \implies [-5, +\infty)$.</li>
  <li>Può soltanto annullarsi: $x^2 - 9 = 0 \implies S = \{-3, 3\}$.</li>
  <li>Mai minore di un numero negativo: $S = \varnothing$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Risolvi in $\mathbb{R}$ la disequazione di indice dispari: $\sqrt[3]{2x - 5} \gt 1$.</p>`,
      answer: String.raw`$(3, +\infty)$.`,
      solution: String.raw`
<p>Indice dispari: eleviamo direttamente al cubo conservando il verso:</p>
$$2x - 5 \gt 1^3 = 1 \implies 2x \gt 6 \implies x \gt 3, \qquad S = (3, +\infty).$$
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Risolvi in $\mathbb{R}$: $\sqrt{x^2 - 5x + 6} \le x - 1$.</p>`,
      answer: String.raw`$\left[\frac{5}{3}, 2\right] \cup [3, +\infty)$.`,
      solution: String.raw`
<ol>
  <li>Sistema a tre condizioni (senso largo $\le$):
  $$\begin{cases} x^2 - 5x + 6 \ge 0 & \implies x \le 2 \lor x \ge 3 \\ x - 1 \ge 0 & \implies x \ge 1 \\ x^2 - 5x + 6 \le (x - 1)^2. \end{cases}$$</li>
  <li>Sviluppiamo la terza disequazione:
  $$x^2 - 5x + 6 \le x^2 - 2x + 1 \implies -3x \le -5 \implies x \ge \frac{5}{3}.$$</li>
  <li>Intersechiamo $x \ge 1$ e $x \ge \frac{5}{3}$: resta $x \ge \frac{5}{3}$ (circa $1{,}67$).</li>
  <li>Intersechiamo infine $x \ge \frac{5}{3}$ con $(x \le 2 \lor x \ge 3)$: otteniamo <strong>$S = \left[\dfrac{5}{3}, 2\right] \cup [3, +\infty)$</strong>!</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Risolvi in $\mathbb{R}$: $\sqrt{4 - x^2} \gt x$.</p>`,
      answer: String.raw`$[-2, \sqrt{2})$.`,
      solution: String.raw`
<ol>
  <li>Unione dei due sistemi:
  $$\text{(I)}\;\begin{cases} 4 - x^2 \ge 0 \\ x \lt 0 \end{cases} \qquad \cup \qquad \text{(II)}\;\begin{cases} x \ge 0 \\ 4 - x^2 \gt x^2. \end{cases}$$</li>
  <li><strong>Sistema (I):</strong> $x \in [-2, 2] \;\cap\; (-\infty, 0) = [-2, 0)$.</li>
  <li><strong>Sistema (II):</strong> $2x^2 \lt 4 \implies x^2 \lt 2 \implies -\sqrt{2} \lt x \lt \sqrt{2}$. Intersecando con $x \ge 0$ otteniamo $[0, \sqrt{2})$.</li>
  <li><strong>Unione finale:</strong> $[-2, 0) \cup [0, \sqrt{2}) = \mathbf{[-2, \sqrt{2})}$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Qual è l'insieme delle soluzioni reali della disequazione $\sqrt{x + 3} \gt x + 1$?</p>`,
      options: [
        { label: "A", text: String.raw`$[-3, 1)$` },
        { label: "B", text: String.raw`$[-1, 1)$` },
        { label: "C", text: String.raw`$(-2, 1)$` },
        { label: "D", text: String.raw`$(-\infty, 1)$` },
        { label: "E", text: String.raw`$(1, +\infty)$` }
      ],
      correctOption: "A",
      solution: String.raw`
<p>Caso $\sqrt{A} \gt B$: unione dei due sistemi!</p>
<ul>
  <li><strong>(I) $B \lt 0$:</strong> $\begin{cases} x + 3 \ge 0 \\ x + 1 \lt 0 \end{cases} \implies x \ge -3 \land x \lt -1 \implies [-3, -1)$.</li>
  <li><strong>(II) $B \ge 0$:</strong> $\begin{cases} x + 1 \ge 0 \\ x + 3 \gt (x + 1)^2 \end{cases} \implies x \ge -1 \land x^2 + x - 2 \lt 0 \implies x \ge -1 \land -2 \lt x \lt 1 \implies [-1, 1)$.</li>
</ul>
<p>Unione: $[-3, -1) \cup [-1, 1) = \mathbf{[-3, 1)}$ (opzione <strong>A</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>B ($[-1, 1)$):</strong> trappola n° 1! Dimentica il primo sistema ($B \lt 0$).</li>
    <li><strong>C ($(-2, 1)$):</strong> dimentica la condizione $B \ge 0$ nel secondo sistema e il primo sistema.</li>
    <li><strong>D ($(-\infty, 1)$):</strong> dimentica le CE $x \ge -3$!</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Qual è l'insieme delle soluzioni reali della disequazione $\sqrt{2x - 1} \ge -3$?</p>`,
      options: [
        { label: "A", text: String.raw`$\mathbb{R}$` },
        { label: "B", text: String.raw`$\left[\dfrac{1}{2}, +\infty\right)$` },
        { label: "C", text: String.raw`$\left(\dfrac{1}{2}, +\infty\right)$` },
        { label: "D", text: String.raw`$[5, +\infty)$` },
        { label: "E", text: String.raw`$\varnothing$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Una radice quadrata, <em>ovunque sia definita</em>, assume valori $\ge 0$, quindi è sempre maggiore di $-3$. La disequazione equivale pertanto alle sole <strong>condizioni di esistenza</strong> del radicale:</p>
$$2x - 1 \ge 0 \implies x \ge \frac{1}{2}, \qquad \text{cioè } \left[\frac{1}{2}, +\infty\right).$$
<p>Risposta corretta: <strong>B</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($\mathbb{R}$):</strong> trappola classicissima! Dimentica le CE ($x \lt 1/2$ rende la radice non reale!).</li>
    <li><strong>D ($[5, +\infty)$):</strong> errore di chi eleva al quadrato ottenendo $2x - 1 \ge 9 \implies x \ge 5$!</li>
    <li><strong>E ($\varnothing$):</strong> confonde $\sqrt{A} \ge -3$ con $\sqrt{A} \le -3$ (che invece è impossibile).</li>
  </ul>
</div>
`
    }
  ]
};
