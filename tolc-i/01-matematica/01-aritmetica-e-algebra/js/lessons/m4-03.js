window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m4-03"] = {
  id: "m4-03",
  sections: {
    intro: String.raw`
<p>In generale, non esistono formule semplici per equazioni di grado superiore al secondo (e dal $5^\circ$ grado in poi non esistono affatto formule per radicali!). Tuttavia, quasi tutte le equazioni di grado superiore che compaiono nel TOLC-I sono progettate per essere <strong>ricondotte al primo e al secondo grado</strong> mediante quattro strategie mirate: <strong>legge di annullamento del prodotto</strong> (scomposizione/Ruffini), <strong>equazioni binomie</strong>, <strong>equazioni trinomie/biquadratiche</strong> e <strong>sostituzione con variabile ausiliaria</strong>.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Risolvere equazioni polinomiali fattorizzabili tramite la legge di annullamento del prodotto (senza mai perdere radici!).</li>
  <li>Risolvere equazioni binomie $x^n = k$ distinguendo con precisione $n$ pari e $n$ dispari.</li>
  <li>Risolvere equazioni biquadratiche ($ax^4 + bx^2 + c = 0$) e trinomie ($ax^{2n} + bx^n + c = 0$) mediante la sostituzione $t = x^n$.</li>
  <li>Applicare cambi di variabile strategici per blocchi ripetuti (es. $(x^2 - 3x)^2 - 2(x^2 - 3x) - 8 = 0$).</li>
  <li>Applicare la regola di Ruffini per abbassare di grado un'equazione cubica o quartica non scomponibile direttamente.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiede scomposizione di polinomi e Ruffini (Lezione 3.5) ed equazioni di secondo grado (Lezione 4.2).</p>
`,
    theory: String.raw`
<h3>1. La legge di annullamento del prodotto</h3>
<p>Se un'equazione è già scritta nella forma $A(x) \cdot B(x) \cdots Z(x) = 0$ (attenzione: <strong>il secondo membro deve essere zero!</strong>), un prodotto è nullo se e solo se almeno uno dei suoi fattori è nullo. Quindi un'unica equazione di grado alto si spezza in tante equazioni più piccole da unire ($\lor$).</p>
<p><em>Avvertenza fondamentale:</em> se il secondo membro è un numero diverso da $0$ (es. $(x-1)(x-2) = 6$), è <strong>assolutamente vietato</strong> porre $x-1 = 6$ oppure $x-2 = 6$! Occorre prima sviluppare, portare il $6$ a sinistra e riscomporre il nuovo polinomio uguagliato a $0$.</p>

<h3>2. Equazioni binomie ($ax^n + b = 0 \implies x^n = k$)</h3>
<p>Isolata la potenza $x^n = k$ ($n \in \mathbb{N},\; n \ge 2$), il numero di soluzioni reali dipende dalla parità di $n$ e dal segno di $k$:</p>
<ul>
  <li><strong>$n$ dispari:</strong> <em>esiste sempre esattamente $1$ soluzione reale</em>, $x = \sqrt[n]{k}$, con lo stesso segno di $k$.</li>
  <li><strong>$n$ pari:</strong> se $k \gt 0$ ci sono $2$ soluzioni opposte $x = \pm\sqrt[n]{k}$; se $k = 0$ c'è $1$ soluzione $x = 0$; se $k \lt 0$ è <strong>impossibile in $\mathbb{R}$</strong> ($S = \varnothing$).</li>
</ul>

<h3>3. Equazioni biquadratiche, trinomie e sostituzione</h3>
<p>Un'<strong>equazione trinomia</strong> ha la forma $a x^{2n} + b x^n + c = 0$ ($a \neq 0,\; n \ge 2$); il caso $n = 2$ si chiama <strong>biquadratica</strong> ($ax^4 + bx^2 + c = 0$). La mossa risolutiva è la sostituzione $t = x^n$, che trasforma l'equazione nella quadratica $at^2 + bt + c = 0$.</p>
<p>Trovate le eventuali soluzioni $t_1, t_2$, non dimenticare mai il passo finale: <strong>tornare alla variabile $x$</strong> risolvendo le due equazioni binomie $x^n = t_1$ e $x^n = t_2$! In particolare, nelle biquadratiche ($t = x^2$), eventuali valori <em>negativi</em> di $t$ vanno scartati perché $x^2 \ge 0$ in $\mathbb{R}$: una biquadratica può quindi avere $0, 1, 2, 3$ oppure $4$ soluzioni reali distinte!</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Equazione binomia, biquadratica e trinomia</div>
  <ul>
    <li><strong>Binomia</strong> ($n \ge 1,\; a \neq 0$): $\quad a x^n + b = 0 \iff x^n = -\dfrac{b}{a}$.</li>
    <li><strong>Biquadratica</strong> ($a \neq 0$): $\quad a x^4 + b x^2 + c = 0$.</li>
    <li><strong>Trinomia</strong> ($n \ge 2,\; a \neq 0$): $\quad a x^{2n} + b x^n + c = 0$.</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Metodo della variabile ausiliaria (sostituzione)</div>
  <p>Se un'espressione $u(x)$ compare ripetutamente in un'equazione nella forma $F(u(x)) = 0$, si pone $t = u(x)$, si risolve l'equazione più semplice $F(t) = 0$ e infine si risolvono tutte le equazioni $u(x) = t_i$ per ciascuna radice reale $t_i$ trovata.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Tabella risolutiva delle equazioni binomie $x^n = k$ ($n \ge 2$)</div>
  <div class="table-wrap">
    <table class="data-table">
      <thead>
        <tr>
          <th>Parità di $n$</th>
          <th>$k \gt 0$</th>
          <th>$k = 0$</th>
          <th>$k \lt 0$</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>$n$ pari</strong> ($2, 4, 6, \dots$)</td>
          <td>$x = \pm\sqrt[n]{k}$ (2 sol.)</td>
          <td>$x = 0$ (1 sol.)</td>
          <td>Impossibile ($S = \varnothing$)</td>
        </tr>
        <tr>
          <td><strong>$n$ dispari</strong> ($3, 5, 7, \dots$)</td>
          <td>$x = \sqrt[n]{k} \gt 0$ (1 sol.)</td>
          <td>$x = 0$ (1 sol.)</td>
          <td>$x = \sqrt[n]{k} \lt 0$ (1 sol.)</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<div class="formula-box">
  <div class="formula-box-title">Schema delle biquadratiche $ax^4 + bx^2 + c = 0$ ($t = x^2$)</div>
  <p>Risolta $at^2 + bt + c = 0$ con radici reali $t_1, t_2$:</p>
  <ul>
    <li>Se $t_1 \gt 0$ e $t_2 \gt 0$ (distinte) $\implies$ <strong>4 soluzioni reali</strong> ($\pm\sqrt{t_1},\; \pm\sqrt{t_2}$).</li>
    <li>Se una è $\gt 0$ e una è $= 0$ $\implies$ <strong>3 soluzioni reali</strong> ($0,\; \pm\sqrt{t_1}$).</li>
    <li>Se una è $\gt 0$ e una è $\lt 0$ (oppure doppia $t_1 = t_2 \gt 0$) $\implies$ <strong>2 soluzioni reali</strong> ($\pm\sqrt{t_1}$).</li>
    <li>Se $t_1 = 0$ e $t_2 \le 0$ $\implies$ <strong>1 soluzione reale</strong> ($x = 0$).</li>
    <li>Se $\Delta_t \lt 0$ oppure entrambe $t_1, t_2 \lt 0$ $\implies$ <strong>0 soluzioni reali</strong> ($S = \varnothing$).</li>
  </ul>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Motivazione teorica — Perché $x^n = k$ ha al massimo $2$ soluzioni reali (non $n$!)</div>
  <p>Dal punto di vista analitico, una funzione potenza $f(x) = x^n$ con $n$ <strong>dispari</strong> è strettamente crescente su tutto $\mathbb{R}$, quindi ogni retta orizzontale $y = k$ la interseca in un <em>unico</em> punto. Per $n$ <strong>pari</strong>, $f(x) = x^n$ è pari ($f(-x) = f(x)$), strettamente decrescente su $(-\infty, 0]$ e strettamente crescente su $[0, +\infty)$, con minimo assoluto $0$ nell'origine: dunque la retta $y = k$ la interseca in $2$ punti opposti se $k \gt 0$, nell'origine se $k = 0$ e in nessun punto se $k \lt 0$. $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione — Un'equazione cubica a coefficienti reali ha sempre almeno una radice reale</div>
  <p>Per $P(x) = ax^3 + bx^2 + cx + d$ con $a \neq 0$, al crescere di $x$ verso $+\infty$ e $-\infty$ domina il termine cubico $ax^3$, che assume segni <em>opposti</em> ai due estremi. Essendo una funzione continua, per il teorema degli zeri il grafico deve attraversare l'asse $x$ almeno una volta. Dunque ogni equazione di grado dispari possiede almeno $1$ soluzione reale! $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Equazione biquadratica con una radice ausiliaria negativa</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Risolvi in $\mathbb{R}$: $x^4 - 5x^2 - 36 = 0$.</p>
    <ol class="step-list">
      <li>Poniamo $t = x^2$ (con il vincolo $t \ge 0$): $t^2 - 5t - 36 = 0$.</li>
      <li>Scomponiamo col trinomio speciale (somma $-5$, prodotto $-36$ $\to$ $-9$ e $+4$): $(t - 9)(t + 4) = 0$.</li>
      <li>Otteniamo $t_1 = 9$ e $t_2 = -4$.</li>
      <li>Torniamo alla variabile $x$:
        <ul>
          <li>$x^2 = 9 \implies x = \pm 3$.</li>
          <li>$x^2 = -4 \implies$ impossibile in $\mathbb{R}$ (scartata!).</li>
        </ul>
      </li>
      <li>Soluzioni reali: $x = -3 \;\lor\; x = 3$ (esattamente $2$ soluzioni).</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Equazione di 3° grado risolta con Ruffini</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Risolvi in $\mathbb{R}$: $x^3 - 3x^2 - 4x + 12 = 0$ (o anche per raccoglimento parziale!).</p>
    <ol class="step-list">
      <li>Notiamo il raccoglimento parziale (ancora più rapido di Ruffini!):
      $$x^2(x - 3) - 4(x - 3) = 0 \implies (x - 3)(x^2 - 4) = 0.$$</li>
      <li>Scomponiamo ulteriormente la differenza di quadrati: $(x - 3)(x - 2)(x + 2) = 0$.</li>
      <li>Legge di annullamento del prodotto: $x = 3 \;\lor\; x = 2 \;\lor\; x = -2$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Cambio di variabile strategico per un blocco ripetuto (TOLC-I)</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Trova tutte le soluzioni reali di $(x^2 - 2x)^2 - 5(x^2 - 2x) - 24 = 0$.</p>
    <ol class="step-list">
      <li><em>Non espandere la quarta potenza!</em> Osserviamo che il blocco $x^2 - 2x$ si ripete identico. Poniamo $t = x^2 - 2x$.</li>
      <li>L'equazione diventa $t^2 - 5t - 24 = 0 \implies (t - 8)(t + 3) = 0$, da cui $t_1 = 8$ e $t_2 = -3$.</li>
      <li>Risolviamo entrambe le equazioni di secondo grado risultanti:
        <ul>
          <li>$x^2 - 2x = 8 \implies x^2 - 2x - 8 = 0 \implies (x - 4)(x + 2) = 0 \implies x = 4 \;\lor\; x = -2$.</li>
          <li>$x^2 - 2x = -3 \implies x^2 - 2x + 3 = 0$: $\Delta/4 = 1 - 3 = -2 \lt 0 \implies$ nessuna soluzione reale!</li>
        </ul>
      </li>
      <li>Insieme delle soluzioni reali: $S = \{-2, 4\}$.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 680 210" width="680" height="210" role="img" aria-label="Grafici di y = x^4 (pari) e y = x^3 (dispari) tagliati da rette orizzontali y = k">
    <!-- Left Panel: n even -->
    <g transform="translate(20, 12)">
      <rect x="0" y="0" width="305" height="186" rx="8" fill="rgba(88, 166, 255, 0.12)" stroke="#58a6ff" stroke-width="1.8"></rect>
      <text x="152" y="22" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#58a6ff" text-anchor="middle">xⁿ = k con n PARI (es. x⁴)</text>
      <line x1="25" y1="126" x2="280" y2="126" stroke="#c9d1d9" stroke-width="1.6"></line>
      <line x1="152" y1="34" x2="152" y2="170" stroke="#c9d1d9" stroke-width="1.6"></line>
      <path d="M 88 38 C 96 105, 118 126, 152 126 C 186 126, 208 105, 216 38" fill="none" stroke="#58a6ff" stroke-width="2.8"></path>
      <!-- k > 0 -->
      <line x1="35" y1="74" x2="270" y2="74" stroke="#3fb950" stroke-width="1.6" stroke-dasharray="5,3"></line>
      <circle cx="96" cy="74" r="4" fill="#3fb950"></circle>
      <circle cx="208" cy="74" r="4" fill="#3fb950"></circle>
      <text x="272" y="70" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#3fb950" text-anchor="end">k&gt;0: 2 sol.</text>
      <!-- k < 0 -->
      <line x1="35" y1="154" x2="270" y2="154" stroke="#f78166" stroke-width="1.6" stroke-dasharray="5,3"></line>
      <text x="272" y="150" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#f78166" text-anchor="end">k&lt;0: 0 sol.</text>
      <text x="152" y="178" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">Per k = 0: 1 soluzione (x = 0)</text>
    </g>

    <!-- Right Panel: n odd -->
    <g transform="translate(355, 12)">
      <rect x="0" y="0" width="305" height="186" rx="8" fill="rgba(57, 197, 207, 0.11)" stroke="#39c5cf" stroke-width="1.8"></rect>
      <text x="152" y="22" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#39c5cf" text-anchor="middle">xⁿ = k con n DISPARI (es. x³)</text>
      <line x1="25" y1="102" x2="280" y2="102" stroke="#c9d1d9" stroke-width="1.6"></line>
      <line x1="152" y1="34" x2="152" y2="170" stroke="#c9d1d9" stroke-width="1.6"></line>
      <path d="M 90 166 C 110 112, 134 102, 152 102 C 170 102, 194 92, 214 38" fill="none" stroke="#39c5cf" stroke-width="2.8"></path>
      <!-- k > 0 -->
      <line x1="35" y1="62" x2="270" y2="62" stroke="#3fb950" stroke-width="1.6" stroke-dasharray="5,3"></line>
      <circle cx="204" cy="62" r="4" fill="#3fb950"></circle>
      <text x="38" y="57" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#3fb950">k&gt;0: 1 sol. (&gt;0)</text>
      <!-- k < 0 -->
      <line x1="35" y1="142" x2="270" y2="142" stroke="#e3b341" stroke-width="1.6" stroke-dasharray="5,3"></line>
      <circle cx="100" cy="142" r="4" fill="#e3b341"></circle>
      <text x="268" y="138" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#e3b341" text-anchor="end">k&lt;0: 1 sol. (&lt;0)</text>
      <text x="152" y="178" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">Sempre esattamente 1 soluzione reale!</text>
    </g>
  </svg>
  <div class="visual-caption">Figura 1 — Lettura geometrica immediata delle equazioni binomie $x^n = k$: il numero di soluzioni reali è il numero di intersezioni con la retta orizzontale $y = k$.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Fermarsi al valore di $t$ dopo la sostituzione</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> risolta $x^4 - 5x^2 + 4 = 0$ ponendo $t=x^2$, rispondere $x = 1 \lor x = 4$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $1$ e $4$ sono i valori della variabile ausiliaria $t = x^2$, non di $x$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> torna sempre indietro: $x^2 = 1 \implies x = \pm 1$; $x^2 = 4 \implies x = \pm 2$. (4 soluzioni!)</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Dichiarare impossibile $x^3 = -8$ oppure scrivere $x = \pm 2$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «$x^3 = -8$ non ha soluzioni reali perché $-8$ è negativo».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> l'impossibilità per $k \lt 0$ vale solo per gli esponenti <em>pari</em>!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> per $n$ dispari c'è sempre una sola soluzione con lo stesso segno di $k$: $x^3 = -8 \implies x = -2$ (<em>non</em> $\pm 2$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Applicare la legge di annullamento quando il secondo membro non è $0$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> da $(x - 2)(x + 1) = 4$ scrivere $x - 2 = 4 \lor x + 1 = 4$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> due numeri possono avere prodotto $4$ in infiniti modi ($2\cdot 2$, $8\cdot 0{,}5$, ecc.).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> sviluppa e porta tutto a sinistra: $x^2 - x - 2 - 4 = 0 \implies x^2 - x - 6 = 0 \implies x = 3 \lor x = -2$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Dividere per $x$ in $x^3 = x$ perdendo $x = 0$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> $x^3 = x \implies x^2 = 1 \implies x = \pm 1$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> dividendo per $x$ si elimina la soluzione $x = 0$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> raccogli tutto a sinistra: $x(x^2 - 1) = 0 \implies x = 0,\; x = -1,\; x = 1$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>La legge di annullamento del prodotto si applica <strong>solo</strong> con il secondo membro uguale a $0$.</li>
    <li>Mai dividere per un'espressione contenente l'incognita $x$: porta tutto a sinistra e raccogli!</li>
    <li><strong>Binomie $x^n = k$:</strong> se $n$ è dispari, sempre 1 soluzione ($x = \sqrt[n]{k}$); se $n$ è pari, 2 soluzioni opposte ($\pm\sqrt[n]{k}$) se $k \gt 0$, 1 ($0$) se $k=0$, 0 se $k \lt 0$.</li>
    <li><strong>Biquadratiche/Trinomie:</strong> poni $t = x^n$, risolvi la quadratica in $t$, scarta i valori $t \lt 0$ se $n$ è pari e ricorda sempre di tornare a $x$.</li>
    <li><strong>Blocchi ripetuti:</strong> sostituisci $t = u(x)$ per evitare di innalzare inutilmente il grado.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Risolvi in $\mathbb{R}$ le seguenti equazioni binomie:</p><ol><li>$2x^3 + 54 = 0$</li><li>$3x^4 - 48 = 0$</li><li>$x^6 + 1 = 0$</li><li>$x^5 - 32 = 0$</li></ol>`,
      answer: String.raw`1) $x = -3$; 2) $x = \pm 2$; 3) $\varnothing$; 4) $x = 2$.`,
      solution: String.raw`
<ol>
  <li>$x^3 = -27 \implies x = \sqrt[3]{-27} = -3$ (indice dispari: unica soluzione negativa).</li>
  <li>$x^4 = 16 \implies x = \pm\sqrt[4]{16} = \pm 2$ (indice pari, $16 \gt 0$).</li>
  <li>$x^6 = -1$: impossibile in $\mathbb{R}$ (indice pari, numero negativo).</li>
  <li>$x^5 = 32 = 2^5 \implies x = 2$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Risolvi in $\mathbb{R}$ le seguenti equazioni biquadratiche:</p><ol><li>$x^4 - 13x^2 + 36 = 0$</li><li>$x^4 + 5x^2 + 4 = 0$</li></ol>`,
      answer: String.raw`1) $x = \pm 2,\; \pm 3$; 2) $\varnothing$ (impossibile).`,
      solution: String.raw`
<ol>
  <li>$t = x^2$: $t^2 - 13t + 36 = 0 \implies (t - 9)(t - 4) = 0 \implies t = 9 \lor t = 4$. Tornando a $x$: $x = \pm 3 \lor x = \pm 2$ (4 soluzioni reali).</li>
  <li>$t = x^2$: $t^2 + 5t + 4 = 0 \implies (t + 4)(t + 1) = 0 \implies t = -4 \lor t = -1$. Entrambi negativi: nessuna soluzione reale ($S = \varnothing$).</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Risolvi in $\mathbb{R}$ l'equazione trinomia $x^6 - 7x^3 - 8 = 0$.</p>`,
      answer: String.raw`$x = -1 \;\lor\; x = 2$.`,
      solution: String.raw`
<ol>
  <li>Poniamo $t = x^3$ (nessun vincolo di segno su $t$, perché l'esponente $3$ è dispari!):
  $$t^2 - 7t - 8 = 0 \implies (t - 8)(t + 1) = 0 \implies t = 8 \lor t = -1.$$</li>
  <li>Torniamo a $x$:
    <ul>
      <li>$x^3 = 8 \implies x = 2$.</li>
      <li>$x^3 = -1 \implies x = -1$.</li>
    </ul>
  </li>
  <li>Soluzioni reali: $S = \{-1, 2\}$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Risolvi in $\mathbb{R}$: $(x^2 + x)^2 - 8(x^2 + x) + 12 = 0$.</p>`,
      answer: String.raw`$x = -3,\; -2,\; 1,\; 2$.`,
      solution: String.raw`
<ol>
  <li>Poniamo $t = x^2 + x$: $t^2 - 8t + 12 = 0 \implies (t - 6)(t - 2) = 0 \implies t = 6 \lor t = 2$.</li>
  <li>Primo caso ($x^2 + x = 6$): $x^2 + x - 6 = 0 \implies (x + 3)(x - 2) = 0 \implies x = -3 \lor x = 2$.</li>
  <li>Secondo caso ($x^2 + x = 2$): $x^2 + x - 2 = 0 \implies (x + 2)(x - 1) = 0 \implies x = -2 \lor x = 1$.</li>
  <li>Insieme soluzione: $S = \{-3, -2, 1, 2\}$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quante soluzioni reali distinte possiede l'equazione $(x^2 - 4)(x^2 + 1)(x^3 + 8) = 0$?</p>`,
      options: [
        { label: "A", text: "1" },
        { label: "B", text: "2" },
        { label: "C", text: "3" },
        { label: "D", text: "4" },
        { label: "E", text: "5" }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Applichiamo la legge di annullamento del prodotto fattore per fattore:</p>
<ul>
  <li>$x^2 - 4 = 0 \implies x = 2$ oppure $x = -2$.</li>
  <li>$x^2 + 1 = 0 \implies$ nessuna soluzione reale.</li>
  <li>$x^3 + 8 = 0 \implies x^3 = -8 \implies x = -2$.</li>
</ul>
<p><strong>Attenzione alla trappola!</strong> La soluzione $x = -2$ compare <em>due volte</em> (è una radice doppia!). Le soluzioni reali <strong>distinte</strong> sono soltanto due: $\{-2, 2\}$ (opzione <strong>B</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>C (3):</strong> trappola classica di chi conta $-2$ due volte (dal primo e dal terzo fattore)!</li>
    <li><strong>E (5):</strong> conta anche due false soluzioni da $x^2 + 1 = 0$.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Per quale valore di $k \in \mathbb{R}$ l'equazione biquadratica $x^4 - 6x^2 + k = 0$ ha esattamente <strong>tre</strong> soluzioni reali distinte?</p>`,
      options: [
        { label: "A", text: String.raw`$k = -9$` },
        { label: "B", text: String.raw`$k = 0$` },
        { label: "C", text: String.raw`$k = 5$` },
        { label: "D", text: String.raw`$k = 9$` },
        { label: "E", text: "Per nessun valore di $k$" }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Per avere esattamente <strong>3</strong> soluzioni reali distinte (numero dispari!), data la simmetria $x \leftrightarrow -x$ della biquadratica (le soluzioni non nulle arrivano sempre a coppie $\pm x_0$), l'equazione <strong>deve obbligatoriamente ammettere $x = 0$ come soluzione</strong>!</p>
<p>Sostituendo $x = 0$ nell'equazione otteniamo subito $0 - 0 + k = 0 \implies k = 0$.</p>
<p>Verifica: per $k = 0$ l'equazione diventa $x^2(x^2 - 6) = 0$, che ha proprio tre soluzioni reali distinte: $0,\; -\sqrt{6},\; +\sqrt{6}$! Risposta corretta: <strong>B</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>D ($k = 9$):</strong> rende $\Delta_t = 0$, dando $t = 3$ doppia $\implies$ solo <strong>2</strong> soluzioni reali distinte ($\pm\sqrt{3}$).</li>
    <li><strong>C ($k = 5$):</strong> dà $t = 1$ e $t = 5$ $\implies$ <strong>4</strong> soluzioni reali distinte.</li>
    <li><strong>A ($k = -9$):</strong> una radice $t \gt 0$ e una $t \lt 0$ $\implies$ <strong>2</strong> soluzioni reali distinte.</li>
  </ul>
</div>
`
    }
  ]
};
