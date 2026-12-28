window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m3-04"] = {
  id: "m3-04",
  sections: {
    intro: String.raw`
<p>I <strong>prodotti notevoli</strong> sono scorciatoie algebriche esatte che permettono di sviluppare — e soprattutto di <em>leggere al contrario</em> per scomporre — i prodotti tra polinomi più ricorrenti in assoluto. Nel TOLC-I non sono un semplice esercizio mnemonico: compaiono nel calcolo numerico rapido (tipo $997^2$ o $103 \cdot 97$), nella razionalizzazione di radicali, nelle equazioni di secondo grado, nel completamento del quadrato e nella scomposizione dei denominatori delle disequazioni fratte.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Padroneggiare e riconoscere immediatamente: somma per differenza, quadrato di binomio, quadrato di trinomio, cubo di binomio, somma e differenza di cubi.</li>
  <li>Comprendere la giustificazione algebrica e geometrica di ciascuna identità.</li>
  <li>Applicare i prodotti notevoli sia per espandere sia «al contrario» (fattorizzazione e calcolo mentale veloce).</li>
  <li>Riconoscere il «falso quadrato» $a^2 \pm ab + b^2$ e ricordare che in $\mathbb{R}$ non si scompone ulteriormente.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiede operazioni con i polinomi e proprietà distributiva (Lezione 3.3).</p>
`,
    theory: String.raw`
<h3>1. Che cos'è un prodotto notevole e perché memorizzarlo?</h3>
<p>Un <strong>prodotto notevole</strong> è un'identità algebrica valida per qualsiasi scelta di espressioni $A$ e $B$ (numeri, monomi, polinomi, radicali, esponenziali!). Padroneggiare questi schemi con simboli generici $A$ e $B$ significa poterli applicare anche quando $A = 2x^2$ e $B = \sqrt{3}\,y$, oppure quando $A = e^x$ e $B = e^{-x}$.</p>

<h3>2. La trappola più celebre: somma per differenza vs quadrato di binomio</h3>
<p>Nella <strong>somma per differenza</strong> $(A+B)(A-B) = A^2 - B^2$ i due termini misti $+AB$ e $-AB$ sono opposti e si cancellano, lasciando solo due termini. Nel <strong>quadrato di binomio</strong> $(A \pm B)^2 = A^2 \pm 2AB + B^2$ invece i due termini misti sono <em>uguali</em> e si sommano formando il <strong>doppio prodotto</strong> $\pm 2AB$! Osserva anche il segno dei quadrati: $A^2$ e $B^2$ sono sempre positivi (entrambi col segno $+$); solo il doppio prodotto porta il segno $\pm$.</p>

<h3>3. Cubo di binomio e somma/differenza di cubi</h3>
<p>Anche nei cubi non bisogna mai confondere $(A \pm B)^3$ con $A^3 \pm B^3$:</p>
<ul>
  <li>Il <strong>cubo di binomio</strong> ha <strong>4 termini</strong>: $(A + B)^3 = A^3 + 3A^2 B + 3AB^2 + B^3$ (i coefficienti sono $1, 3, 3, 1$, la quarta riga del triangolo di Tartaglia!).</li>
  <li>La <strong>somma e differenza di cubi</strong> scompone $A^3 \pm B^3$ nel prodotto di un binomio per un <em>falso quadrato</em>: il termine misto è $\mp AB$ (senza il $2$!) e il falso quadrato è <strong>irriducibile in $\mathbb{R}$</strong> (e non cambia mai segno per nessun valore non nullo di $A, B$!).</li>
</ul>
<p>Attenzione: mentre $A^2 - B^2$ si scompone in $(A-B)(A+B)$, la <strong>somma di quadrati $A^2 + B^2$</strong> <em>non</em> è scomponibile in $\mathbb{R}$!</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Identità notevole</div>
  <p>Un'<strong>identità notevole</strong> (o prodotto notevole) è un'uguaglianza algebrica vera per ogni scelta di espressioni $A, B, C$ in $\mathbb{R}$, usata sia per sviluppare prodotti (da sinistra a destra) sia per fattorizzare polinomi (da destra a sinistra).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Falso quadrato</div>
  <p>Si chiama <strong>falso quadrato</strong> un trinomio della forma $A^2 + AB + B^2$ oppure $A^2 - AB + B^2$. Somiglia al quadrato di un binomio ma <strong>manca del fattore $2$</strong> nel termine misto. Se $A$ e $B$ non sono entrambi nulli, un falso quadrato è <strong>sempre strettamente positivo</strong> (perché il suo discriminante è $\Delta = 1^2 - 4 = -3 \lt 0$).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Triangolo di Tartaglia (cenno per $(A+B)^n$)</div>
  <p>I coefficienti dello sviluppo di $(A+B)^n$ formano la riga $n$-esima del triangolo di Tartaglia: riga $0$: $[1]$; riga $1$: $[1, 1]$; riga $2$: $[1, 2, 1]$; riga $3$: $[1, 3, 3, 1]$; riga $4$: $[1, 4, 6, 4, 1]$. Ogni numero interno è la somma dei due sovrastanti.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">I sei prodotti notevoli fondamentali (per ogni $A, B, C \in \mathbb{R}$)</div>
  <ol>
    <li><strong>Somma per differenza:</strong> $\quad (A + B)(A - B) = A^2 - B^2$.</li>
    <li><strong>Quadrato di binomio:</strong> $\quad (A + B)^2 = A^2 + 2AB + B^2$; $\qquad (A - B)^2 = A^2 - 2AB + B^2$.</li>
    <li><strong>Quadrato di trinomio:</strong> $\quad (A + B + C)^2 = A^2 + B^2 + C^2 + 2AB + 2AC + 2BC$.</li>
    <li><strong>Cubo di binomio:</strong> $\quad (A + B)^3 = A^3 + 3A^2 B + 3AB^2 + B^3$;<br>
    $\qquad\qquad\qquad\quad\; (A - B)^3 = A^3 - 3A^2 B + 3AB^2 - B^3$.</li>
    <li><strong>Somma di cubi:</strong> $\quad A^3 + B^3 = (A + B)(A^2 - AB + B^2)$.</li>
    <li><strong>Differenza di cubi:</strong> $\quad A^3 - B^3 = (A - B)(A^2 + AB + B^2)$.</li>
  </ol>
</div>

<div class="formula-box">
  <div class="formula-box-title">Identità derivate utilissime al TOLC-I (trucchi veloci!)</div>
  <ul>
    <li><strong>Somma di quadrati dalla somma e prodotto:</strong> $\quad A^2 + B^2 = (A + B)^2 - 2AB = (A - B)^2 + 2AB$.</li>
    <li><strong>Quadrato con reciproco:</strong> $\quad \left(x + \dfrac{1}{x}\right)^2 = x^2 + \dfrac{1}{x^2} + 2 \implies x^2 + \dfrac{1}{x^2} = \left(x + \dfrac{1}{x}\right)^2 - 2$.</li>
    <li><strong>Segni nel quadrato di binomio:</strong> $(-A - B)^2 = (A + B)^2$ e $(-A + B)^2 = (A - B)^2$.</li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Forma</th>
        <th>Numero di termini</th>
        <th>Nota sui segni</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>$A^2 - B^2$</td><td>2</td><td>Segni opposti; $A^2 + B^2$ <strong>non</strong> si scompone in $\mathbb{R}$.</td></tr>
      <tr><td>$(A \pm B)^2$</td><td>3</td><td>I quadrati sono sempre $+$; il doppio prodotto ha segno $\pm$.</td></tr>
      <tr><td>$(A + B + C)^2$</td><td>6</td><td>3 quadrati (sempre $+$) e 3 doppi prodotti (segno = prodotto dei segni).</td></tr>
      <tr><td>$(A \pm B)^3$</td><td>4</td><td>Coefficienti $1, 3, 3, 1$; per $(A-B)^3$ i segni si alternano: $+, -, +, -$.</td></tr>
      <tr><td>$A^3 \pm B^3$</td><td>$2 \times 3$</td><td>Il binomio ha lo <em>stesso</em> segno; il termine misto del trinomio ha segno <em>opposto</em>!</td></tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Sviluppo di somma/differenza di cubi</div>
  <p>Moltiplichiamo esplicitamente il membro destro di $A^3 + B^3 = (A + B)(A^2 - AB + B^2)$ applicando la distributiva:</p>
  $$(A + B)(A^2 - AB + B^2) = A^3 - A^2 B + AB^2 + A^2 B - AB^2 + B^3.$$
  <p>I termini misti si elidono a coppie ($-A^2B + A^2B = 0$ e $+AB^2 - AB^2 = 0$), lasciando esattamente $A^3 + B^3$. Sostituendo $B$ con $-B$ si ottiene subito anche la differenza di cubi:</p>
  $$A^3 - B^3 = A^3 + (-B)^3 = (A - B)(A^2 + AB + B^2). \quad \square$$
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Perché il falso quadrato $A^2 \pm AB + B^2$ è sempre $\ge 0$</div>
  <p>Completiamo il quadrato sui primi due termini:</p>
  $$A^2 \pm AB + B^2 = \left(A \pm \frac{B}{2}\right)^2 - \frac{B^2}{4} + B^2 = \left(A \pm \frac{B}{2}\right)^2 + \frac{3}{4}B^2.$$
  <p>È la somma di due quadrati non negativi! Pertanto è sempre $\ge 0$, ed è uguale a $0$ solo nel caso banale $A = B = 0$. Di conseguenza non può avere zeri reali né scomporsi in fattori di primo grado. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Calcolo numerico veloce con somma per differenza e quadrato</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Calcola mentalmente (a) $103 \cdot 97$; (b) $98^2$; (c) $2026^2 - 2025^2$.</p>
    <ol class="step-list">
      <li>(a) $103 \cdot 97 = (100 + 3)(100 - 3) = 100^2 - 3^2 = 10\,000 - 9 = 9991$.</li>
      <li>(b) $98^2 = (100 - 2)^2 = 100^2 - 2(100)(2) + 2^2 = 10\,000 - 400 + 4 = 9604$.</li>
      <li>(c) Differenza di quadrati: $2026^2 - 2025^2 = (2026 - 2025)(2026 + 2025) = 1 \cdot 4051 = 4051$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Sviluppo di quadrato di trinomio e cubo di binomio</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Sviluppa (a) $(2x - y + 3)^2$ e (b) $(2a - 1)^3$.</p>
    <ol class="step-list">
      <li><strong>Parte (a):</strong> poniamo $A = 2x$, $B = -y$, $C = 3$:
        <ul>
          <li>Quadrati: $A^2 + B^2 + C^2 = 4x^2 + y^2 + 9$.</li>
          <li>Doppi prodotti: $2(2x)(-y) = -4xy$; $\; 2(2x)(3) = 12x$; $\; 2(-y)(3) = -6y$.</li>
        </ul>
        Totale: $4x^2 + y^2 + 9 - 4xy + 12x - 6y$.</li>
      <li><strong>Parte (b):</strong> poniamo $A = 2a$ e $B = -1$:
      $$(2a)^3 + 3(2a)^2(-1) + 3(2a)(-1)^2 + (-1)^3 = 8a^3 - 12a^2 + 6a - 1.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Il trucco $x + \frac{1}{x} = k$ (classico TOLC-I!)</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Se un numero reale $x \neq 0$ soddisfa $x + \dfrac{1}{x} = 5$, quanto vale $x^2 + \dfrac{1}{x^2}$?</p>
    <ol class="step-list">
      <li>Non serve calcolare il valore di $x$ (che sarebbe irrazionale)! Eleviamo al quadrato entrambi i membri dell'uguaglianza data:
      $$\left(x + \frac{1}{x}\right)^2 = 5^2.$$</li>
      <li>Sviluppiamo il quadrato di binomio (il doppio prodotto semplifica $x$ con $\frac{1}{x}$!):
      $$x^2 + 2 \cdot x \cdot \frac{1}{x} + \frac{1}{x^2} = 25 \implies x^2 + 2 + \frac{1}{x^2} = 25.$$</li>
      <li>Isoliamo la quantità richiesta: $x^2 + \dfrac{1}{x^2} = 25 - 2 = 23$.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 680 215" width="680" height="215" role="img" aria-label="Dimostrazione geometrica della differenza di quadrati a^2 - b^2 = (a-b)(a+b)">
    <text x="340" y="24" font-family="system-ui, sans-serif" font-size="14.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Dimostrazione visiva: a² − b² = (a + b)(a − b)</text>

    <!-- Left: square a×a with corner b×b removed -->
    <g transform="translate(80, 48)">
      <!-- Full L-shape divided into two rectangles -->
      <rect x="0" y="0" width="96" height="136" fill="rgba(88, 166, 255, 0.22)" stroke="#58a6ff" stroke-width="2"></rect>
      <rect x="96" y="40" width="40" height="96" fill="rgba(57, 197, 207, 0.22)" stroke="#39c5cf" stroke-width="2"></rect>
      <!-- Removed b×b -->
      <rect x="96" y="0" width="40" height="40" fill="rgba(247, 129, 102, 0.12)" stroke="#f78166" stroke-width="1.8" stroke-dasharray="4,3"></rect>
      <text x="116" y="25" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#f78166" text-anchor="middle">−b²</text>
      <text x="48" y="72" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#58a6ff" text-anchor="middle">a·(a−b)</text>
      <text x="116" y="92" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#39c5cf" text-anchor="middle">b(a−b)</text>
      <!-- Dimension labels -->
      <text x="-10" y="72" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#c9d1d9" text-anchor="end">a</text>
      <text x="48" y="152" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#c9d1d9" text-anchor="middle">a − b</text>
      <text x="116" y="152" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#c9d1d9" text-anchor="middle">b</text>
      <text x="145" y="25" font-family="system-ui, sans-serif" font-size="12" fill="#f78166">b</text>
    </g>

    <!-- Equals/Arrow -->
    <text x="295" y="122" font-family="system-ui, sans-serif" font-size="28" font-weight="700" fill="#c9d1d9" text-anchor="middle">=</text>

    <!-- Right: reassembled rectangle (a+b)×(a-b) -->
    <g transform="translate(360, 68)">
      <rect x="0" y="0" width="136" height="96" fill="rgba(88, 166, 255, 0.22)" stroke="#58a6ff" stroke-width="2"></rect>
      <rect x="136" y="0" width="40" height="96" fill="rgba(57, 197, 207, 0.22)" stroke="#39c5cf" stroke-width="2"></rect>
      <text x="68" y="52" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#58a6ff" text-anchor="middle">a·(a−b)</text>
      <text x="156" y="52" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#39c5cf" text-anchor="middle">b(a−b)</text>
      <!-- Dimensions -->
      <text x="-10" y="52" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#c9d1d9" text-anchor="end">a − b</text>
      <text x="68" y="-10" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#58a6ff" text-anchor="middle">a</text>
      <text x="156" y="-10" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#39c5cf" text-anchor="middle">b</text>
      <line x1="0" y1="112" x2="176" y2="112" stroke="#c9d1d9" stroke-width="1.6"></line>
      <text x="88" y="128" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#c9d1d9" text-anchor="middle">Base totale = a + b</text>
    </g>
  </svg>
  <div class="visual-caption">Figura 1 — Tagliando e ruotando la striscia verde di dimensioni $b \times (a-b)$, la figura a «L» di area $a^2 - b^2$ forma esattamente un rettangolo di dimensioni $(a + b)$ e $(a - b)$.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Dimenticare il doppio prodotto nel quadrato di binomio</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> $(x + 3)^2 = x^2 + 9$ oppure $(x - 5)^2 = x^2 - 25$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> è l'errore più famoso dell'algebra elementare («sogno della matricola»). Mancano i due rettangoli incrociati $2ab$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $(x + 3)^2 = x^2 + 6x + 9$ e $(x - 5)^2 = x^2 - 10x + 25$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Mettere il segno meno davanti al secondo quadrato in $(A - B)^2$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> $(x - 4)^2 = x^2 - 8x - 16$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il quadrato di $(-4)$ è $+16$, non $-16$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> entrambi i quadrati hanno sempre segno $+$: $(x - 4)^2 = x^2 - 8x + 16$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Scrivere il $2$ nel falso quadrato della somma/differenza di cubi</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> $x^3 + 8 = (x + 2)(x^2 - 4x + 4)$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il trinomio contiene il prodotto $-AB$, <strong>non</strong> il doppio prodotto $-2AB$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $x^3 + 8 = (x + 2)(x^2 - 2x + 4)$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Tentare di scomporre $A^2 + B^2$ come $(A + B)(A + B)$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> $x^2 + 9 = (x + 3)(x + 3)$ oppure $(x + 3)(x - 3)$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $(x+3)^2 = x^2 + 6x + 9$, mentre $(x+3)(x-3) = x^2 - 9$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> ricorda che la somma di quadrati $A^2 + B^2$ è <strong>irriducibile in $\mathbb{R}$</strong>.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>$(A+B)(A-B) = A^2 - B^2$ (la somma $A^2 + B^2$ <strong>non</strong> si scompone in $\mathbb{R}$).</li>
    <li>$(A \pm B)^2 = A^2 \pm 2AB + B^2$ (due quadrati sempre $+$, doppio prodotto $\pm 2AB$).</li>
    <li>$(A+B+C)^2 = A^2 + B^2 + C^2 + 2AB + 2AC + 2BC$.</li>
    <li>$(A \pm B)^3 = A^3 \pm 3A^2 B + 3AB^2 \pm B^3$ (4 termini, coefficienti $1, 3, 3, 1$).</li>
    <li>$A^3 \pm B^3 = (A \pm B)(A^2 \mp AB + B^2)$ (falso quadrato senza il $2$, sempre irriducibile in $\mathbb{R}$).</li>
    <li>Trucco TOLC-I: se $x + 1/x = k$, allora $x^2 + 1/x^2 = k^2 - 2$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Sviluppa applicando direttamente i prodotti notevoli:</p><ol><li>$(3x - 2y)^2$</li><li>$(2a + 5b)(2a - 5b)$</li><li>$(x + 2)^3$</li><li>$(a - b + 2)^2$</li></ol>`,
      answer: String.raw`1) $9x^2 - 12xy + 4y^2$; 2) $4a^2 - 25b^2$; 3) $x^3 + 6x^2 + 12x + 8$; 4) $a^2 + b^2 + 4 - 2ab + 4a - 4b$.`,
      solution: String.raw`
<ol>
  <li>$(3x)^2 - 2(3x)(2y) + (2y)^2 = 9x^2 - 12xy + 4y^2$.</li>
  <li>$(2a)^2 - (5b)^2 = 4a^2 - 25b^2$.</li>
  <li>$x^3 + 3x^2(2) + 3x(2^2) + 2^3 = x^3 + 6x^2 + 12x + 8$.</li>
  <li>$a^2 + (-b)^2 + 2^2 + 2a(-b) + 2a(2) + 2(-b)(2) = a^2 + b^2 + 4 - 2ab + 4a - 4b$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Calcola mentalmente usando i prodotti notevoli:</p><ol><li>$104^2$</li><li>$99 \cdot 101$</li><li>$75^2 - 25^2$</li></ol>`,
      answer: String.raw`1) $10\,816$; 2) $9999$; 3) $5000$.`,
      solution: String.raw`
<ol>
  <li>$(100 + 4)^2 = 10\,000 + 800 + 16 = 10\,816$.</li>
  <li>$(100 - 1)(100 + 1) = 10\,000 - 1 = 9999$.</li>
  <li>$(75 - 25)(75 + 25) = 50 \cdot 100 = 5000$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Semplifica completamente l'espressione:</p><p>$$E = (x - 1)(x + 1)(x^2 + 1) - (x^2 - 2)^2 + 4.$$</p>`,
      answer: String.raw`$E = 4x^2 - 1$.`,
      solution: String.raw`
<ol>
  <li>Applicazione a catena della differenza di quadrati:
  $$(x-1)(x+1)(x^2+1) = (x^2 - 1)(x^2 + 1) = x^4 - 1.$$</li>
  <li>Sviluppo del quadrato di binomio: $(x^2 - 2)^2 = x^4 - 4x^2 + 4$.</li>
  <li>Sostituiamo facendo attenzione al segno meno:
  $$E = (x^4 - 1) - (x^4 - 4x^2 + 4) + 4 = x^4 - 1 - x^4 + 4x^2 - 4 + 4 = 4x^2 - 1.$$</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Dati due numeri reali $a, b$ tali che $a + b = 7$ e $a \cdot b = 10$, calcola senza trovare $a$ e $b$ i valori di:</p><ol><li>$a^2 + b^2$</li><li>$(a - b)^2$</li><li>$a^3 + b^3$</li></ol>`,
      answer: String.raw`1) $29$; 2) $9$; 3) $133$.`,
      solution: String.raw`
<ol>
  <li>$a^2 + b^2 = (a + b)^2 - 2ab = 7^2 - 2(10) = 49 - 20 = 29$.</li>
  <li>$(a - b)^2 = a^2 - 2ab + b^2 = (a^2 + b^2) - 2ab = 29 - 20 = 9$. (Verifica: i numeri sono $2$ e $5$, $(2-5)^2 = 9$!)</li>
  <li>$a^3 + b^3 = (a + b)(a^2 - ab + b^2) = 7 \cdot (29 - 10) = 7 \cdot 19 = 133$. (Verifica: $2^3 + 5^3 = 8 + 125 = 133$.)</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Se $x \neq 0$ verifica $x - \dfrac{1}{x} = 3$, quanto vale $x^2 + \dfrac{1}{x^2}$?</p>`,
      options: [
        { label: "A", text: "7" },
        { label: "B", text: "9" },
        { label: "C", text: "11" },
        { label: "D", text: "13" },
        { label: "E", text: "Non è determinabile senza conoscere $x$." }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Eleviamo al quadrato entrambi i membri:</p>
$$\left(x - \frac{1}{x}\right)^2 = 3^2 \implies x^2 - 2\cdot x\cdot\frac{1}{x} + \frac{1}{x^2} = 9 \implies x^2 - 2 + \frac{1}{x^2} = 9.$$
<p>Aggiungendo $2$ a entrambi i membri otteniamo:</p>
$$x^2 + \frac{1}{x^2} = 9 + 2 = 11.$$
<p>Risposta corretta: <strong>C</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A (7):</strong> errore di segno ($9 - 2$ invece di $9 + 2$, confondendo con il caso $x + 1/x = 3$).</li>
    <li><strong>B (9):</strong> dimentica completamente il doppio prodotto $-2$.</li>
    <li><strong>E:</strong> trappola tipica di chi non riconosce che $x$ si semplifica nel doppio prodotto.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>A quale delle seguenti espressioni è identica la somma di cubi $8x^3 + 27$?</p>`,
      options: [
        { label: "A", text: String.raw`$(2x + 3)^3$` },
        { label: "B", text: String.raw`$(2x + 3)(4x^2 + 6x + 9)$` },
        { label: "C", text: String.raw`$(2x + 3)(4x^2 - 6x + 9)$` },
        { label: "D", text: String.raw`$(2x + 3)(4x^2 - 12x + 9)$` },
        { label: "E", text: String.raw`$(2x - 3)(4x^2 + 6x + 9)$` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Riconosciamo $A = 2x$ (poiché $(2x)^3 = 8x^3$) e $B = 3$ (poiché $3^3 = 27$). Applichiamo la somma di cubi $A^3 + B^3 = (A + B)(A^2 - AB + B^2)$:</p>
$$8x^3 + 27 = (2x + 3)\big((2x)^2 - (2x)(3) + 3^2\big) = (2x + 3)(4x^2 - 6x + 9).$$
<p>Risposta corretta: <strong>C</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> confonde somma di cubi con cubo di binomio (mancano i termini $36x^2 + 54x$).</li>
    <li><strong>B:</strong> segno errato ($+6x$ invece di $-6x$) nel falso quadrato.</li>
    <li><strong>D:</strong> inserisce il doppio prodotto $-12x$ al posto del prodotto semplice $-6x$.</li>
    <li><strong>E:</strong> è lo sviluppo di $8x^3 - 27$.</li>
  </ul>
</div>
`
    }
  ]
};
