window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m6-04"] = {
  id: "m6-04",
  sections: {
    intro: String.raw`
<p><strong>[Integrazione essenziale TOLC-I]</strong> Questa lezione conclusiva riunisce tutto il lavoro del Modulo 2 e del Modulo 5 affrontando le <strong>equazioni e disequazioni esponenziali e logaritmiche</strong> — una delle categorie con il più alto peso specifico nella sezione Matematica del TOLC-I.</p>
<p>Qui il successo dipende dal rispetto ferreo di <strong>due sole leggi auree</strong>:</p>
<ol>
  <li>Controllare sempre se la base $a$ è <strong>$a \gt 1$</strong> (conserva il verso!) oppure <strong>$0 \lt a \lt 1$</strong> (inverte il verso!).</li>
  <li>Per i <strong>logaritmi</strong>, scrivere sempre <strong>le condizioni di esistenza (CE) prima di applicare qualsiasi proprietà</strong> e intersecarle con la soluzione finale!</li>
</ol>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Risolvere equazioni e disequazioni esponenziali elementari, riconducibili alla stessa base, tramite sostituzione $t = a^x$ (con $t \gt 0$!) e tramite passaggio al logaritmo.</li>
  <li>Impostare rigorosamente le CE di un'equazione/disequazione logaritmica (argomenti $\gt 0$ e, se variabili, basi $\gt 0, \neq 1$).</li>
  <li>Risolvere equazioni e disequazioni logaritmiche $\log_a f(x) \lesseqgtr \log_a g(x)$ distinguendo $a \gt 1$ e $0 \lt a \lt 1$.</li>
  <li>Affrontare con metodo sostituzioni miste (es. $t = \log_a x$) e quesiti ad alta resa in stile TOLC-I.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiede esponenziali (Lezione 2.3), proprietà dei logaritmi (Lezione 2.4), calcolo logaritmico (Lezione 2.5), equazioni riducibili (Lezione 4.3), sistemi di disequazioni (Lezione 5.2) e disequazioni fratte (Lezione 5.4).</p>
`,
    theory: String.raw`
<h3>1. Le quattro tecniche per equazioni e disequazioni esponenziali</h3>
<ol>
  <li><strong>Stessa base ($a^{f(x)} \lesseqgtr a^{g(x)}$):</strong> grazie alla stretta monotonia di $a^x$, si eliminano le basi confrontando gli esponenti (stesso verso se $a \gt 1$; <strong>verso invertito</strong> se $0 \lt a \lt 1$).</li>
  <li><strong>Basi diverse con un solo termine per lato ($a^{f(x)} = b^{g(x)}$):</strong> se non è possibile ricondurre a una base comune (es. $2^x = 5$), si applica il logaritmo (decimale o naturale) a entrambi i membri (lecito perché entrambi sono $\gt 0$!): $f(x)\log a = g(x)\log b$.</li>
  <li><strong>Sostituzione ausiliaria ($t = a^x$):</strong> quando compaiono somme di potenze come $4^x - 5\cdot 2^x + 4 = 0$, si pone $t = 2^x$ con il vincolo fondamentale <strong>$t \gt 0$</strong> (eventuali soluzioni $t \le 0$ vanno scartate perché $a^x$ non è mai $\le 0$!).</li>
  <li><strong>Casi immediati per $k \le 0$:</strong> $a^{f(x)} = k$ e $a^{f(x)} \lt k$ sono <strong>impossibili</strong> ($\varnothing$); $a^{f(x)} \gt k$ è sempre vera sul dominio di $f(x)$.</li>
</ol>

<h3>2. Equazioni e disequazioni logaritmiche: la regola del dominio prima di tutto!</h3>
<p>Nelle equazioni e disequazioni logaritmiche il pericolo n° 1 sono le <strong>condizioni di esistenza</strong>. Attenzione a un dettaglio sottilissimo: devi porre $\gt 0$ <strong>gli argomenti originari</strong>, <em>prima</em> di condensare somme/differenze in un unico logaritmo! Infatti $\log_2(x) + \log_2(x - 2)$ richiede $x \gt 0 \land x \gt 2$ (cioè $x \gt 2$), mentre l'espressione condensata $\log_2(x(x-2))$ sarebbe definita anche per $x \lt 0$ (dove i logaritmi originali non esistono!).</p>
<p>Una volta fissate le CE e condensato tutto nella forma $\log_a F(x) \lesseqgtr \log_a G(x)$ (ricordando di scrivere ogni costante $k$ come $\log_a(a^k)$!), si «toglie» il logaritmo conservando il verso se <strong>$a \gt 1$</strong> e <strong>invertendo</strong> il verso se <strong>$0 \lt a \lt 1$</strong>. La soluzione finale è sempre l'<strong>intersezione</strong> tra il risultato ottenuto e le CE iniziali!</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Equazione/disequazione esponenziale e logaritmica</div>
  <ul>
    <li><strong>Esponenziale:</strong> l'incognita compare almeno una volta all'<em>esponente</em> di una potenza con base costante positiva ($\neq 1$).</li>
    <li><strong>Logaritmica:</strong> l'incognita compare almeno una volta nell'<em>argomento</em> (o nella base) di un logaritmo.</li>
  </ul>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Schemi completi per gli esponenziali (con $a \gt 0,\; a \neq 1$)</div>
  <ul>
    <li><strong>Equazione base uguale:</strong> $\quad a^{f(x)} = a^{g(x)} \iff f(x) = g(x)$.</li>
    <li><strong>Disequazione con $a \gt 1$:</strong> $\quad a^{f(x)} \lt a^{g(x)} \iff f(x) \lt g(x)$ (<em>conserva</em> il verso).</li>
    <li><strong>Disequazione con $0 \lt a \lt 1$:</strong> $\quad a^{f(x)} \lt a^{g(x)} \iff f(x) \gt g(x)$ (<em>inverte</em> il verso).</li>
    <li><strong>Equazione elementare con $k \gt 0$:</strong> $\quad a^{f(x)} = k \iff f(x) = \log_a k$. (Se $k \le 0$: $\varnothing$.)</li>
    <li><strong>Sostituzione:</strong> se poni $t = a^x$, imponi sempre <strong>$t \gt 0$</strong>!</li>
  </ul>
</div>

<div class="formula-box">
  <div class="formula-box-title">Schemi completi per i logaritmi (con $a \gt 0,\; a \neq 1$)</div>
  <ul>
    <li><strong>Equazione elementare ($k \in \mathbb{R}$ qualsiasi!):</strong>
    $$\log_a f(x) = k \iff f(x) = a^k \qquad \text{(CE } f(x) \gt 0 \text{ già garantita da } a^k \gt 0\text{!)}.$$</li>
    <li><strong>Equazione tra logaritmi stessa base:</strong>
    $$\log_a f(x) = \log_a g(x) \iff \begin{cases} f(x) \gt 0 \;\land\; g(x) \gt 0 \\ f(x) = g(x). \end{cases}$$</li>
    <li><strong>Disequazione con $a \gt 1$ (conserva il verso):</strong>
    $$\log_a f(x) \lt \log_a g(x) \iff \begin{cases} f(x) \gt 0 \\ g(x) \gt 0 \\ f(x) \lt g(x). \end{cases}$$</li>
    <li><strong>Disequazione con $0 \lt a \lt 1$ (INVERTE il verso):</strong>
    $$\log_a f(x) \lt \log_a g(x) \iff \begin{cases} f(x) \gt 0 \\ g(x) \gt 0 \\ f(x) \gt g(x). \end{cases}$$</li>
    <li><strong>Sostituzione:</strong> se poni $t = \log_a x$, ricordati che $t \in \mathbb{R}$ (<em>può essere negativo!</em>), ma $x \gt 0$!</li>
  </ul>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Motivazione logica — Perché in $\log_a f(x) \lt \log_a g(x)$ ($a \gt 1$) serve ancora $f(x) \gt 0$</div>
  <p>Se $a \gt 1$, la disuguaglianza $f(x) \lt g(x)$ insieme a $f(x) \gt 0$ implica automaticamente $g(x) \gt f(x) \gt 0$. Al contrario, la sola $g(x) \gt 0$ <em>non</em> impedisce a $f(x)$ di essere negativa o nulla! E lo stesso vale simmetricamente per $0 \lt a \lt 1$: $f(x) \gt g(x)$ insieme a $g(x) \gt 0$ implica $f(x) \gt 0$. La regola pratica migliore (che non fa mai sbagliare) è: <strong>imponi sempre $\gt 0$ per tutti gli argomenti presenti nell'equazione/disequazione originale!</strong> $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Equazione esponenziale per sostituzione $t = 2^x$</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Risolvi in $\mathbb{R}$: $4^x - 2^{x+1} - 8 = 0$.</p>
    <ol class="step-list">
      <li>Riscriviamo tutto in funzione di $2^x$: $4^x = (2^2)^x = (2^x)^2$ e $2^{x+1} = 2 \cdot 2^x$.</li>
      <li>Poniamo $t = 2^x$ (con <strong>$t \gt 0$</strong>): $t^2 - 2t - 8 = 0$.</li>
      <li>Scomponiamo: $(t - 4)(t + 2) = 0 \implies t = 4 \;\lor\; t = -2$.</li>
      <li>Poiché deve essere $t \gt 0$, <strong>scartiamo $t = -2$</strong>! Resta $2^x = 4 = 2^2 \implies x = 2$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Equazione logaritmica con CE obbligatorie (una radice scartata!)</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Risolvi in $\mathbb{R}$: $\log_2 x + \log_2(x - 2) = 3$.</p>
    <ol class="step-list">
      <li><strong>CE sull'equazione originale (PRIMA di condensare!):</strong>
      $$\begin{cases} x \gt 0 \\ x - 2 \gt 0 \end{cases} \implies x \gt 2.$$</li>
      <li>Condensiamo la somma in un unico logaritmo e scriviamo $3 = \log_2(2^3) = \log_2 8$:
      $$\log_2\big(x(x - 2)\big) = \log_2 8.$$</li>
      <li>Uguagliamo gli argomenti: $x^2 - 2x = 8 \implies x^2 - 2x - 8 = 0 \implies (x - 4)(x + 2) = 0$, da cui $x = 4 \;\lor\; x = -2$.</li>
      <li><strong>Intersezione con CE ($x \gt 2$):</strong> $x = -2$ va <strong>scartata</strong>! Unica soluzione: $S = \{4\}$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Disequazione logaritmica con base compresa tra $0$ e $1$ (TOLC-I)</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Risolvi in $\mathbb{R}$: $\log_{1/2}(2x - 3) \ge -1$.</p>
    <ol class="step-list">
      <li><strong>CE:</strong> $2x - 3 \gt 0 \implies x \gt \dfrac{3}{2}$.</li>
      <li>Riscriviamo $-1$ come logaritmo in base $\frac{1}{2}$: $-1 = \log_{1/2}\!\left(\left(\frac{1}{2}\right)^{-1}\right) = \log_{1/2} 2$.</li>
      <li>Poiché la base è $\frac{1}{2} \in (0, 1)$, nel togliere i logaritmi <strong>invertiamo il verso</strong>!
      $$\log_{1/2}(2x - 3) \ge \log_{1/2} 2 \implies 2x - 3 \le 2 \implies 2x \le 5 \implies x \le \frac{5}{2}.$$</li>
      <li><strong>Intersezione con CE ($x \gt \frac{3}{2}$):</strong> otteniamo <strong>$S = \left(\dfrac{3}{2}, \dfrac{5}{2}\right]$</strong>! (Estremo $\frac{3}{2}$ escluso dalle CE, $\frac{5}{2}$ incluso!)</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 700 185" width="700" height="185" role="img" aria-label="Schema comparativo del verso delle disuguaglianze esponenziali e logaritmiche in base al valore di a">
    <text x="350" y="24" font-family="system-ui, sans-serif" font-size="14.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Regola d'oro della monotonia per esponenziali e logaritmi</text>

    <!-- Left: a > 1 -->
    <rect x="24" y="42" width="314" height="122" rx="8" fill="rgba(88, 166, 255, 0.12)" stroke="#58a6ff" stroke-width="2"></rect>
    <text x="181" y="68" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#58a6ff" text-anchor="middle">BASE  a &gt; 1  (es. 2, e, 10)</text>
    <line x1="46" y1="78" x2="316" y2="78" stroke="rgba(88, 166, 255, 0.35)" stroke-width="1.5"></line>
    <text x="181" y="102" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#3fb950" text-anchor="middle">CONSERVA il verso!</text>
    <text x="181" y="126" font-family="system-ui, sans-serif" font-size="12.5" fill="#e6edf3" text-anchor="middle">aᶠ &lt; aᵍ  ⟺  f &lt; g</text>
    <text x="181" y="148" font-family="system-ui, sans-serif" font-size="12.5" fill="#e6edf3" text-anchor="middle">logₐ f &lt; logₐ g  ⟺  f &lt; g  (+ CE: f,g &gt; 0)</text>

    <!-- Right: 0 < a < 1 -->
    <rect x="362" y="42" width="314" height="122" rx="8" fill="rgba(247, 129, 102, 0.12)" stroke="#f78166" stroke-width="2"></rect>
    <text x="519" y="68" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#f78166" text-anchor="middle">BASE  0 &lt; a &lt; 1  (es. 1/2, 1/3, 0,1)</text>
    <line x1="384" y1="78" x2="654" y2="78" stroke="rgba(247, 129, 102, 0.35)" stroke-width="1.5"></line>
    <text x="519" y="102" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#f78166" text-anchor="middle">INVERTE il verso!</text>
    <text x="519" y="126" font-family="system-ui, sans-serif" font-size="12.5" fill="#e6edf3" text-anchor="middle">aᶠ &lt; aᵍ  ⟺  f &gt; g</text>
    <text x="519" y="148" font-family="system-ui, sans-serif" font-size="12.5" fill="#e6edf3" text-anchor="middle">logₐ f &lt; logₐ g  ⟺  f &gt; g  (+ CE: f,g &gt; 0)</text>

    <text x="350" y="179" font-family="system-ui, sans-serif" font-size="11.5" font-weight="600" fill="#9aa4b2" text-anchor="middle">Per i logaritmi la soluzione finale va SEMPRE intersecata con le CE degli argomenti originari!</text>
  </svg>
  <div class="visual-caption">Figura 1 — Sia gli esponenziali sia i logaritmi condividono la stessa identica soglia $a = 1$ per conservare o invertire il verso della disuguaglianza.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Condensare i logaritmi PRIMA di scrivere le CE</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> in $\log x + \log(x - 1) = \log 2$, porre CE solo $x(x-1) \gt 0$ e accettare $x = -1$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> per $x = -1$ si ottiene $\log(-1) + \log(-2)$, privi di significato in $\mathbb{R}$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> fissa sempre le CE su <em>ogni</em> argomento originario ($x \gt 0 \land x - 1 \gt 0 \implies x \gt 1$), quindi accetta solo $x = 2$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Dimenticare di invertire il verso con base $0 \lt a \lt 1$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> $\log_{1/3} x \gt 2 \implies x \gt \frac{1}{9}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la base $\frac{1}{3}$ è minore di $1$! Prova $x = 1$: $\log_{1/3} 1 = 0 \not\gt 2$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> inverti il verso e aggiungi la CE: $0 \lt x \lt \frac{1}{9}$, cioè $S = \left(0, \frac{1}{9}\right)$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Dimenticare il vincolo $x \gt 0$ nelle disequazioni logaritmiche «minori»</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> $\ln(x - 2) \lt 0 \implies x - 2 \lt 1 \implies x \lt 3$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> perde la CE $x - 2 \gt 0$ ($x \gt 2$), includendo tutti i numeri $\le 2$ dove $\ln(x-2)$ non esiste!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> interseca sempre con la CE: $S = (2, 3)$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere il vincolo su $t = a^x$ ($t \gt 0$) con $t = \log_a x$ ($t \in \mathbb{R}$)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> dopo aver posto $t = \ln x$ e trovato $t = -2$, scartare $t = -2$ pensando sia negativo!</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> un <em>esponenziale</em> non può essere negativo ($a^x \gt 0$); un <em>logaritmo</em> invece può assumere qualsiasi valore reale!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> da $\ln x = -2$ ricavi $x = e^{-2} = \frac{1}{e^2} \gt 0$, soluzione perfettamente valida!</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Base $a \gt 1$:</strong> conserva il verso sia per $a^f \lesseqgtr a^g$ sia per $\log_a f \lesseqgtr \log_a g$.</li>
    <li><strong>Base $0 \lt a \lt 1$:</strong> <strong>inverte</strong> il verso in entrambi i casi!</li>
    <li><strong>Esponenziali:</strong> $a^x \gt 0$ sempre! Quindi $a^{f(x)} = k$ con $k \le 0$ è impossibile; con sostituzione $t = a^x$ scarta sempre $t \le 0$.</li>
    <li><strong>Logaritmi:</strong> fissa sempre le CE su <em>tutti</em> gli argomenti <strong>originari</strong> (prima di applicare le proprietà!) e interseca la soluzione finale con le CE.</li>
    <li>Con sostituzione $t = \log_a x$, <strong>non scartare</strong> i valori $t \le 0$: danno soluzioni $x = a^t \in (0, 1]$!</li>
    <li>Equazione $a^x = b$ ($a, b \gt 0,\; a \neq 1$) $\implies x = \log_a b = \dfrac{\ln b}{\ln a}$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Risolvi in $\mathbb{R}$ le seguenti equazioni e disequazioni esponenziali:</p><ol><li>$9^{x - 1} = 27^x$</li><li>$\left(\dfrac{2}{3}\right)^{2x - 1} \ge \dfrac{9}{4}$</li><li>$3^x = 5$</li></ol>`,
      answer: String.raw`1) $x = -2$; 2) $x \le -\frac{1}{2}$; 3) $x = \log_3 5$.`,
      solution: String.raw`
<ol>
  <li>Riduciamo in base $3$: $3^{2(x-1)} = 3^{3x} \implies 2x - 2 = 3x \implies x = -2$.</li>
  <li>$\frac{9}{4} = \left(\frac{2}{3}\right)^{-2}$. Base $\frac{2}{3} \in (0, 1)$, quindi <strong>invertiamo il verso</strong>: $2x - 1 \le -2 \implies 2x \le -1 \implies x \le -\frac{1}{2}$.</li>
  <li>Applichiamo la definizione di logaritmo: $x = \log_3 5$ (oppure $\frac{\ln 5}{\ln 3}$).</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Risolvi in $\mathbb{R}$ le seguenti equazioni e disequazioni logaritmiche:</p><ol><li>$\log_3(2x + 1) = 2$</li><li>$\ln(x - 1) \le 0$</li></ol>`,
      answer: String.raw`1) $x = 4$; 2) $(1, 2]$.`,
      solution: String.raw`
<ol>
  <li>$2x + 1 = 3^2 = 9 \implies 2x = 8 \implies x = 4$ (verifica CE: $9 \gt 0$, ok!).</li>
  <li>CE: $x - 1 \gt 0 \implies x \gt 1$. Poiché $0 = \ln 1$ e base $e \gt 1$: $x - 1 \le 1 \implies x \le 2$. Intersecando con $x \gt 1$: $S = (1, 2]$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Risolvi in $\mathbb{R}$ la disequazione esponenziale $9^x - 4 \cdot 3^x + 3 \lt 0$.</p>`,
      answer: String.raw`$(0, 1)$.`,
      solution: String.raw`
<ol>
  <li>Poniamo $t = 3^x$ ($t \gt 0$): $t^2 - 4t + 3 \lt 0 \implies (t - 1)(t - 3) \lt 0 \implies 1 \lt t \lt 3$ (già tutto $\gt 0$!).</li>
  <li>Torniamo a $x$: $1 \lt 3^x \lt 3 \implies 3^0 \lt 3^x \lt 3^1$.</li>
  <li>Poiché la base $3 \gt 1$ conserva il verso: $0 \lt x \lt 1$, cioè $S = (0, 1)$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Risolvi in $\mathbb{R}$ l'equazione logaritmica per sostituzione:</p><p>$$\left(\log_2 x\right)^2 - \log_2 x - 6 = 0.$$</p>`,
      answer: String.raw`$x = \frac{1}{4} \;\lor\; x = 8$.`,
      solution: String.raw`
<ol>
  <li>CE: $x \gt 0$.</li>
  <li>Poniamo $t = \log_2 x$ (<em>nessun vincolo di segno su $t$!</em>): $t^2 - t - 6 = 0 \implies (t - 3)(t + 2) = 0 \implies t = 3 \;\lor\; t = -2$.</li>
  <li>Torniamo a $x$:
    <ul>
      <li>$\log_2 x = 3 \implies x = 2^3 = 8 \gt 0$.</li>
      <li>$\log_2 x = -2 \implies x = 2^{-2} = \dfrac{1}{4} \gt 0$.</li>
    </ul>
  </li>
  <li>Entrambe accettabili: $S = \left\{\dfrac{1}{4}, 8\right\}$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Qual è l'insieme delle soluzioni reali della disequazione $\log_{1/2}(x - 1) + \log_{1/2}(x + 1) \gt -3$?</p>`,
      options: [
        { label: "A", text: String.raw`$(-3, 3)$` },
        { label: "B", text: String.raw`$(1, 3)$` },
        { label: "C", text: String.raw`$(3, +\infty)$` },
        { label: "D", text: String.raw`$(-3, -1) \cup (1, 3)$` },
        { label: "E", text: String.raw`$(1, +\infty)$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p><strong>1. CE originarie:</strong> $x - 1 \gt 0 \land x + 1 \gt 0 \implies \mathbf{x \gt 1}$.</p>
<p><strong>2. Condensazione e riscrittura di $-3$:</strong> $-3 = \log_{1/2}\!\left((1/2)^{-3}\right) = \log_{1/2} 8$. Quindi:</p>
$$\log_{1/2}\big((x - 1)(x + 1)\big) \gt \log_{1/2} 8.$$
<p><strong>3. Base $\frac{1}{2} \in (0, 1) \implies$ invertiamo il verso!</strong></p>
$$x^2 - 1 \lt 8 \implies x^2 \lt 9 \implies -3 \lt x \lt 3.$$
<p><strong>4. Intersezione con CE ($x \gt 1$):</strong> $(-3, 3) \cap (1, +\infty) = \mathbf{(1, 3)}$ (opzione <strong>B</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($(-3, 3)$):</strong> dimentica completamente le CE!</li>
    <li><strong>D ($(-3, -1) \cup (1, 3)$):</strong> calcola le CE <em>dopo</em> aver condensato ($x^2 - 1 \gt 0$), includendo valori negativi dove i logaritmi originali non esistono!</li>
    <li><strong>C ($(3, +\infty)$):</strong> dimentica di invertire il verso per la base $1/2$.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Qual è la soluzione reale dell'equazione $2^{x} \cdot 5^{x} = 1000$?</p>`,
      options: [
        { label: "A", text: "2" },
        { label: "B", text: "3" },
        { label: "C", text: String.raw`$\log_7 1000$` },
        { label: "D", text: "10" },
        { label: "E", text: "100" }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Applichiamo la proprietà delle potenze con lo <strong>stesso esponente</strong> ($a^x \cdot b^x = (a\cdot b)^x$):</p>
$$2^x \cdot 5^x = (2 \cdot 5)^x = 10^x.$$
<p>L'equazione diventa quindi $10^x = 1000 = 10^3$, da cui immediatamente <strong>$x = 3$</strong> (opzione <strong>B</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>C ($\log_7 1000$):</strong> errore di chi somma le basi ($2 + 5 = 7$) invece di moltiplicarle!</li>
    <li><strong>A (2) e D (10):</strong> errori sulle potenze di $10$ ($10^2 = 100$, $10^{10}$ è dieci miliardi).</li>
  </ul>
</div>
`
    }
  ]
};
