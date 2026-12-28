window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m4-03"] = {
  id: "m4-03",
  sections: {
    intro: String.raw`
<p>Poiché la funzione esponenziale $f: \mathbb{R} \to (0, +\infty)$, $f(x) = a^x$ ($a \gt 0, a \neq 1$), è strettamente monotona e quindi biiettiva, ammette una <strong>funzione inversa</strong>: la <strong>funzione logaritmica</strong> $y = \log_a x$.</p>
<p>Nel TOLC-I comprendere il logaritmo come <em>inversa geometrica e algebrica dell'esponenziale</em> elimina qualsiasi sforzo mnemonico: dominio, immagine, asintoto, punto fisso e monotonia si ricavano tutti all'istante riflettendo il grafico dell'esponenziale rispetto alla bisettrice $y = x$. Questa lezione prepara direttamente il terreno alle equazioni e disequazioni logaritmiche del Modulo 5.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Definire $y = \log_a x$ come funzione inversa di $y = a^x$ e saper passare istantaneamente dalla forma logaritmica a quella esponenziale ($a^y = x$).</li>
  <li>Padroneggiare dominio $(0, +\infty)$, immagine $\mathbb{R}$, punto fisso $(1, 0)$ e asintoto verticale $x = 0$.</li>
  <li>Distinguere il grafico crescente ($a \gt 1$) da quello decrescente ($0 \lt a \lt 1$) e la simmetria tra $\log_a x$ e $\log_{1/a} x = -\log_a x$.</li>
  <li>Usare con sicurezza le basi notevoli $\ln x$ (base $e$) e $\log_{10} x$ (o $\log x$), le proprietà algebriche e la formula del cambio di base.</li>
  <li>Determinare dominio, immagine, asintoto verticale, zeri e segno di funzioni logaritmiche traslate o trasformate.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Lezioni 3.1 (domini), 3.2 (funzione inversa e simmetria rispetto a $y = x$), 3.4 (trasformazioni grafiche) e 4.2 (funzioni esponenziali).</p>
`,
    theory: String.raw`
<h3>1. Definizione come inversa dell'esponenziale</h3>
<p>Sia $a \gt 0$ e $a \neq 1$. Per ogni numero reale <em>strettamente positivo</em> $x \gt 0$, il <strong>logaritmo in base $a$ di $x$</strong> è l'unico esponente reale $y$ a cui bisogna elevare $a$ per ottenere $x$:</p>
$$y = \log_a x \iff a^y = x \qquad (x \gt 0,\; a \gt 0,\; a \neq 1)$$
<p>Due basi sono così importanti da avere simboli dedicati:</p>
<ul>
  <li><strong>Logaritmo naturale:</strong> base $e \approx 2{,}71828$, indicato con $\ln x$ (o, nei testi universitari, spesso $\log x$).</li>
  <li><strong>Logaritmo decimale:</strong> base $10$, indicato con $\log_{10} x$ (o nei testi scolastici italiani con $\log x$ o $\operatorname{Log} x$).</li>
</ul>
<p><em>Nota pratica TOLC-I:</em> controlla sempre la legenda o il contesto del quesito per essere certo se $\log$ senza pedice indichi la base $e$ o la base $10$.</p>

<h3>2. Proprietà del grafico (riflessione di $a^x$ rispetto a $y = x$)</h3>
<p>Scambiando il ruolo di $x$ e $y$ rispetto alla funzione esponenziale $y = a^x$, otteniamo immediatamente tutte le caratteristiche di $y = \log_a x$:</p>
<ul>
  <li><strong>Dominio:</strong> <strong>$(0, +\infty)$</strong> (l'argomento deve essere strettamente positivo: né negativo né zero!).</li>
  <li><strong>Immagine:</strong> tutto <strong>$\mathbb{R}$</strong> (il logaritmo può essere positivo, nullo o negativo!).</li>
  <li><strong>Intersezione con gli assi:</strong> taglia sempre l'asse $x$ in <strong>$(1, 0)$</strong> (poiché $\log_a 1 = 0$); <strong>non interseca mai l'asse $y$</strong>.</li>
  <li><strong>Asintoto verticale:</strong> la retta <strong>$x = 0$</strong> (l'asse $y$).</li>
  <li><strong>Punto notevole aggiuntivo:</strong> passa sempre per <strong>$(a, 1)$</strong> (poiché $\log_a a = 1$).</li>
  <li><strong>Iniettività:</strong> sempre strettamente monotona, quindi biiettiva da $(0, +\infty)$ a $\mathbb{R}$.</li>
</ul>

<h3>3. Base $a \gt 1$ vs base $0 \lt a \lt 1$</h3>
<ul>
  <li><strong>Se $a \gt 1$</strong> (es. $\log_2 x, \ln x, \log_{10} x$): funzione <strong>strettamente crescente</strong>, con concavità verso il <em>basso</em> (cresce molto lentamente per $x$ grandi!). È <strong>negativa</strong> per $0 \lt x \lt 1$, nulla in $x = 1$, <strong>positiva</strong> per $x \gt 1$. Per $x \to 0^+$, $\log_a x \to -\infty$; per $x \to +\infty$, $\log_a x \to +\infty$.</li>
  <li><strong>Se $0 \lt a \lt 1$</strong> (es. $\log_{1/2} x = -\log_2 x$): funzione <strong>strettamente decrescente</strong>, con concavità verso l'<em>alto</em>. È <strong>positiva</strong> per $0 \lt x \lt 1$, nulla in $x = 1$, <strong>negativa</strong> per $x \gt 1$. Per $x \to 0^+$, $\log_a x \to +\infty$; per $x \to +\infty$, $\log_a x \to -\infty$.</li>
</ul>
<p>Inoltre, per la formula del cambio di base, $\log_{1/a} x = -\log_a x$: il grafico di $y = \log_{1/a} x$ è esattamente il <strong>simmetrico di $y = \log_a x$ rispetto all'asse $x$</strong>!</p>

<h3>4. Confronto tra basi diverse ($1 \lt a \lt b$)</h3>
<p>Tutte le curve passano per $(1, 0)$, dove si scambiano di posto! Consideriamo ad esempio $y = \log_2 x$ e $y = \ln x$ ($2 \lt e$):</p>
<ul>
  <li>per <strong>$x \gt 1$</strong>: la base <em>più piccola</em> sta <strong>sopra</strong> ($\log_2 x \gt \ln x \gt \log_{10} x$; controllo in $x = 10$: $\log_2 10 \approx 3{,}32 \gt \ln 10 \approx 2{,}30 \gt \log_{10} 10 = 1$!);</li>
  <li>per <strong>$0 \lt x \lt 1$</strong>: l'ordine si inverte ($\log_2 x \lt \ln x \lt \log_{10} x$, valori negativi!).</li>
</ul>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Funzione logaritmica</div>
  <p>Dato $a \gt 0$ con $a \neq 1$, la <strong>funzione logaritmica in base $a$</strong> è l'inversa dell'esponenziale $a^x$:</p>
  $$f: (0, +\infty) \to \mathbb{R}, \qquad f(x) = \log_a x \iff a^{f(x)} = x$$
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Identità fondamentali di inversione</div>
  <ul>
    <li>$a^{\log_a x} = x$ per ogni $x \gt 0$.</li>
    <li>$\log_a(a^x) = x$ per ogni $x \in \mathbb{R}$.</li>
    <li>Valori immediati: $\log_a 1 = 0$, $\log_a a = 1$, $\log_a(a^k) = k$, $\log_a\!\left(\frac{1}{a}\right) = -1$.</li>
  </ul>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Proprietà algebriche dei logaritmi (con $x, y \gt 0$, $a, c \gt 0$, $a, c \neq 1$, $k \in \mathbb{R}$)</div>
  <ul>
    <li><strong>Prodotto:</strong> $\log_a(x \cdot y) = \log_a x + \log_a y$.</li>
    <li><strong>Quoziente:</strong> $\log_a\!\left(\dfrac{x}{y}\right) = \log_a x - \log_a y$.</li>
    <li><strong>Potenza:</strong> $\log_a(x^k) = k \cdot \log_a x$ &nbsp;(<em>attenzione:</em> per $x$ reale qualsiasi, $\log_a(x^2) = 2\log_a |x|$!).</li>
    <li><strong>Cambio di base:</strong> $\log_a x = \dfrac{\log_c x}{\log_c a}$ &nbsp;(in particolare $\log_a x = \dfrac{\ln x}{\ln a}$ e $\log_a b = \dfrac{1}{\log_b a}$).</li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Proprietà</th>
        <th>Base $a \gt 1$ (es. $\log_2 x, \ln x$)</th>
        <th>Base $0 \lt a \lt 1$ (es. $\log_{1/2} x$)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Dominio / Immagine</td>
        <td>$(0, +\infty)$ / $\mathbb{R}$</td>
        <td>$(0, +\infty)$ / $\mathbb{R}$</td>
      </tr>
      <tr>
        <td>Monotonia</td>
        <td>Strettamente <strong>crescente</strong></td>
        <td>Strettamente <strong>decrescente</strong></td>
      </tr>
      <tr>
        <td>Segno</td>
        <td>Negativo su $(0,1)$, nullo in $1$, positivo su $(1,+\infty)$</td>
        <td>Positivo su $(0,1)$, nullo in $1$, negativo su $(1,+\infty)$</td>
      </tr>
      <tr>
        <td>Verso nelle disuguaglianze</td>
        <td>$\log_a u \lt \log_a v \iff 0 \lt u \lt v$ (conserva)</td>
        <td>$\log_a u \lt \log_a v \iff u \gt v \gt 0$ (<strong>inverte</strong>)</td>
      </tr>
      <tr>
        <td>Asintoto verticale</td>
        <td>$x = 0$ ($\to -\infty$ per $x \to 0^+$)</td>
        <td>$x = 0$ ($\to +\infty$ per $x \to 0^+$)</td>
      </tr>
      <tr>
        <td>Concavità</td>
        <td>Verso il basso (concava)</td>
        <td>Verso l'alto (convessa)</td>
      </tr>
    </tbody>
  </table>
</div>

<div class="formula-box">
  <div class="formula-box-title">Funzione logaritmica traslata $f(x) = \log_a(x - h) + k$</div>
  <ul>
    <li><strong>Dominio:</strong> $x - h \gt 0 \iff x \gt h$, cioè $(h, +\infty)$.</li>
    <li><strong>Asintoto verticale:</strong> $x = h$.</li>
    <li><strong>Immagine:</strong> resta sempre tutto $\mathbb{R}$.</li>
    <li><strong>Punto corrispondente a $(1, 0)$:</strong> $(h + 1, k)$.</li>
  </ul>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Perché $\log_a(x \cdot y) = \log_a x + \log_a y$</div>
  <p>Siano $u = \log_a x$ e $v = \log_a y$ (con $x, y \gt 0$). Per definizione di logaritmo ciò significa $x = a^u$ e $y = a^v$. Moltiplicando membro a membro e usando la proprietà delle potenze:</p>
  $$x \cdot y = a^u \cdot a^v = a^{u + v}$$
  <p>Applicando $\log_a$ a entrambi i membri si ottiene $\log_a(xy) = u + v = \log_a x + \log_a y$. $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Formula del cambio di base e caso $\log_{1/a} x = -\log_a x$</div>
  <p>Poniamo $y = \log_a x$, quindi $a^y = x$ (con $x \gt 0$). Applichiamo $\log_c$ (con $c \gt 0, c \neq 1$) a entrambi i membri:</p>
  $$\log_c(a^y) = \log_c x \implies y \cdot \log_c a = \log_c x$$
  <p>Poiché $a \neq 1$, si ha $\log_c a \neq 0$; possiamo dunque dividere e ottenere $y = \log_a x = \dfrac{\log_c x}{\log_c a}$.</p>
  <p>Nel caso speciale in cui la base è $\frac{1}{a}$, scegliendo $c = a$: $\log_{1/a} x = \dfrac{\log_a x}{\log_a(a^{-1})} = \dfrac{\log_a x}{-1} = -\log_a x$. Ecco dimostrato perché $y = \log_{1/a} x$ è il simmetrico di $y = \log_a x$ rispetto all'asse $x$! $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Studio rapido di $f(x) = \log_2(x + 3) - 1$</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Della funzione $f(x) = \log_2(x + 3) - 1$ determina dominio, immagine, asintoto verticale, monotonia, zero e intercetta con l'asse $y$.</p>
    <ol class="step-list">
      <li><strong>Dominio:</strong> $x + 3 \gt 0 \iff x \gt -3$, ossia $D_f = (-3, +\infty)$.</li>
      <li><strong>Asintoto verticale:</strong> $x = -3$. <strong>Immagine:</strong> $\mathbb{R}$.</li>
      <li><strong>Monotonia:</strong> base $2 \gt 1 \implies$ strettamente <strong>crescente</strong> su $(-3, +\infty)$.</li>
      <li><strong>Zero ($f(x) = 0$):</strong> $\log_2(x + 3) = 1 \iff x + 3 = 2^1 = 2 \iff x = -1 \implies (-1, 0)$.</li>
      <li><strong>Intercetta con l'asse $y$ ($x = 0$):</strong> $f(0) = \log_2(3) - 1 \approx 1{,}58 - 1 = 0{,}58$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Confronto di logaritmi senza calcolatrice</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Disponi in ordine crescente: $a = \log_2 5$, $b = \log_3 5$, $c = \log_{1/2} 5$, $d = \log_2(1)$.</p>
    <ol class="step-list">
      <li>$d = \log_2 1 = 0$.</li>
      <li>$c = \log_{1/2} 5 = -\log_2 5 \lt 0$ (base in $(0,1)$ e argomento $\gt 1$ $\implies$ <strong>negativo</strong>!).</li>
      <li>Sia $a = \log_2 5$ sia $b = \log_3 5$ sono positivi (argomento $5 \gt 1$, basi $\gt 1$). Poiché $2 \lt 3$ e $x = 5 \gt 1$, la base più piccola produce il logaritmo <strong>più grande</strong>: $\log_3 5 \lt \log_2 5$ (infatti $\log_3 5 \approx 1{,}46 \lt 2{,}32 \approx \log_2 5$; o anche $\frac{\ln 5}{\ln 3} \lt \frac{\ln 5}{\ln 2}$ poiché $\ln 3 \gt \ln 2 \gt 0$!).</li>
      <li>Ordine crescente: <strong>$c \lt d \lt b \lt a$</strong>.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Determinare il segno di $f(x) = \log_{1/3}(2 - x)$</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Per quali valori reali di $x$ la funzione $f(x) = \log_{1/3}(2 - x)$ è definita e strettamente <strong>positiva</strong>?</p>
    <ol class="step-list">
      <li><strong>Dominio:</strong> $2 - x \gt 0 \iff x \lt 2$.</li>
      <li><strong>Segno positivo:</strong> poiché la base è $\dfrac{1}{3} \in (0, 1)$, il logaritmo è strettamente positivo quando il suo argomento è strettamente compreso tra $0$ e $1$!
      $$0 \lt 2 - x \lt 1.$$</li>
      <li>Risolviamo la doppia disuguaglianza sottraendo $2$:
      $$-2 \lt -x \lt -1$$
      Moltiplicando per $-1$ (e invertendo i versi!):
      $$1 \lt x \lt 2.$$</li>
      <li>Controllo rapido: per $x = \frac{3}{2}$, $2 - x = \frac{1}{2} \in (0, 1)$ e $\log_{1/3}\!\left(\frac{1}{2}\right) = \log_3 2 \gt 0$. Per $x = 0$, $\log_{1/3}(2) \lt 0$. Soluzione: <strong>$(1, 2)$</strong>.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 640 330" width="640" height="330" role="img" aria-label="Simmetria rispetto alla bisettrice y = x tra y = 2^x e y = log_2(x), e confronto con y = log_(1/2)(x)">
    <!-- Griglia (O in 260, 175; scala uniforme 1u = 44px) -->
    <g stroke="#262c36" stroke-width="1">
      <line x1="128" y1="20" x2="128" y2="310"></line>
      <line x1="172" y1="20" x2="172" y2="310"></line>
      <line x1="216" y1="20" x2="216" y2="310"></line>
      <line x1="304" y1="20" x2="304" y2="310"></line>
      <line x1="348" y1="20" x2="348" y2="310"></line>
      <line x1="392" y1="20" x2="392" y2="310"></line>
      <line x1="436" y1="20" x2="436" y2="310"></line>
      <line x1="480" y1="20" x2="480" y2="310"></line>
      <line x1="524" y1="20" x2="524" y2="310"></line>
      <line x1="90" y1="43" x2="550" y2="43"></line>
      <line x1="90" y1="87" x2="550" y2="87"></line>
      <line x1="90" y1="131" x2="550" y2="131"></line>
      <line x1="90" y1="219" x2="550" y2="219"></line>
      <line x1="90" y1="263" x2="550" y2="263"></line>
      <line x1="90" y1="307" x2="550" y2="307"></line>
    </g>

    <!-- Assi -->
    <line x1="80" y1="175" x2="560" y2="175" stroke="#c9d1d9" stroke-width="2"></line>
    <polygon points="568,175 557,169 557,181" fill="#c9d1d9"></polygon>
    <text x="574" y="180" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3">x</text>

    <line x1="260" y1="322" x2="260" y2="20" stroke="#c9d1d9" stroke-width="2"></line>
    <polygon points="260,12 254,23 266,23" fill="#c9d1d9"></polygon>
    <text x="270" y="20" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3">y</text>

    <!-- Bisettrice y = x -->
    <line x1="128" y1="307" x2="414" y2="21" stroke="#e3b341" stroke-width="1.6" stroke-dasharray="6,4"></line>
    <text x="420" y="28" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e3b341">y = x</text>

    <!-- y = 2^x -->
    <polyline fill="none" stroke="#58a6ff" stroke-width="2.4" stroke-linecap="round"
      points="106,171.1 172,164 216,153 260,131 304,87 339.2,21.8"></polyline>
    <text x="330" y="42" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#58a6ff" text-anchor="end">y = 2ˣ</text>

    <!-- y = log_2(x) -->
    <polyline fill="none" stroke="#3fb950" stroke-width="2.6" stroke-linecap="round"
      points="265.5,307 271,263 282,219 304,175 348,131 436,87 524,61.3"></polyline>
    <text x="528" y="57" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#3fb950">y = log₂(x)</text>

    <!-- y = log_(1/2)(x) = -log_2(x) -->
    <polyline fill="none" stroke="#f78166" stroke-width="2.4" stroke-linecap="round"
      points="265.5,43 271,87 282,131 304,175 348,219 436,263 524,288.7"></polyline>
    <text x="528" y="294" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#f78166">y = log₁/₂(x)</text>

    <!-- Punti simmetrici (0,1) e (1,0) -->
    <circle cx="260" cy="131" r="5" fill="#58a6ff" stroke="#0d1117" stroke-width="1.5"></circle>
    <text x="250" y="128" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#58a6ff" text-anchor="end">(0, 1)</text>

    <circle cx="304" cy="175" r="5" fill="#e3b341" stroke="#0d1117" stroke-width="1.5"></circle>
    <text x="304" y="193" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e3b341" text-anchor="middle">(1, 0)</text>

    <circle cx="348" cy="131" r="3.8" fill="#3fb950"></circle>
    <text x="356" y="143" font-family="system-ui, sans-serif" font-size="10.5" fill="#3fb950">(2, 1)</text>

    <circle cx="304" cy="87" r="3.8" fill="#58a6ff"></circle>
    <text x="296" y="83" font-family="system-ui, sans-serif" font-size="10.5" fill="#58a6ff" text-anchor="end">(1, 2)</text>

    <text x="415" y="320" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">Asintoto verticale dei logaritmi: x = 0 • D = (0, +∞)</text>
  </svg>
  <div class="visual-caption">Figura 1 — $y = 2^x$ e $y = \log_2 x$ sono esattamente simmetriche rispetto a $y = x$; $y = \log_{1/2} x = -\log_2 x$ è la simmetrica di $\log_2 x$ rispetto all'asse $x$.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Pensare che il logaritmo non possa essere negativo</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «$\ln(0{,}5)$ non esiste perché è negativo» oppure «$\log_2 x \ge 0$ per ogni $x \gt 0$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> è l'<em>argomento</em> $x$ a dover essere strettamente positivo ($x \gt 0$)! Il <em>risultato</em> $\log_a x$ copre tutto $\mathbb{R}$ (per esempio $\log_2\frac{1}{2} = -1$, $\ln(0{,}5) \approx -0{,}693$).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> ricorda: dominio $(0, +\infty)$, immagine <strong>$\mathbb{R}$</strong>.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Scomporre erroneamente $\log_a(x + y)$ o $\frac{\log_a x}{\log_a y}$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> scrivere $\log_a(x + y) = \log_a x + \log_a y$ oppure $\dfrac{\log_a x}{\log_a y} = \log_a(x - y)$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il logaritmo trasforma <em>prodotti</em> in somme e <em>quozienti</em> in differenze, non somme in somme né quozienti di logaritmi in logaritmi di differenze!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $\log_a(x + y)$ non si scompone! E $\dfrac{\log_a x}{\log_a y} = \log_y x$ (formula del cambio di base!).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Perdere il modulo quando si porta fuori un esponente pari</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> affermare che $f(x) = \ln(x^2)$ e $g(x) = 2\ln(x)$ sono la stessa funzione.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $\ln(x^2)$ è definita su <strong>$\mathbb{R}\setminus\{0\}$</strong> (è una funzione pari!), mentre $2\ln x$ è definita solo su $(0, +\infty)$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> l'identità corretta valida per ogni $x \neq 0$ è $\ln(x^2) = 2\ln|x|$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere $\log_2 10$ con $\log_{10} 2$ (ordinamento tra basi per $x \gt 1$)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Siccome $2 \lt 10$, allora $\log_2 10 \lt \log_{10} 10$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> per ottenere $10$ usando una base più <em>piccola</em> ($2$) serve un esponente più <em>grande</em> ($2^{3{,}32} \approx 10$ contro $10^1 = 10$)!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> per $x \gt 1$, base più piccola $\implies$ logaritmo più grande ($\log_2 x \gt \ln x \gt \log_{10} x$).</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>Definizione: $y = \log_a x \iff a^y = x$ ($a \gt 0, a \neq 1, x \gt 0$). Basi principali: $e$ ($\ln x$) e $10$ ($\log_{10} x$).</li>
    <li>Dominio <strong>$(0, +\infty)$</strong>, immagine <strong>$\mathbb{R}$</strong>, intersezione $(1, 0)$, asintoto verticale $x = 0$, punto $(a, 1)$.</li>
    <li><strong>$a \gt 1$:</strong> strett. crescente, negativa su $(0,1)$ e positiva su $(1,+\infty)$. <strong>$0 \lt a \lt 1$:</strong> strett. decrescente, positiva su $(0,1)$ e negativa su $(1,+\infty)$.</li>
    <li>Grafico di $\log_a x$ = simmetrico di $a^x$ rispetto a $y = x$; grafico di $\log_{1/a} x = -\log_a x$ = simmetrico di $\log_a x$ rispetto all'asse $x$.</li>
    <li>Attenzione: $\ln(x^2) = 2\ln|x|$ ($D = \mathbb{R}\setminus\{0\}$); $\log_a(x+y)$ non si scompone; $\frac{\log_c x}{\log_c a} = \log_a x$.</li>
    <li>Traslata $f(x) = \log_a(x - h) + k$: dominio $(h, +\infty)$, asintoto verticale $x = h$, immagine $\mathbb{R}$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Calcola il valore esatto delle seguenti espressioni: (a) $\log_2 32$; (b) $\log_3\!\left(\dfrac{1}{27}\right)$; (c) $\log_{1/2} 8$; (d) $\ln(e^{-4})$; (e) $5^{\log_5 7}$.</p>`,
      answer: String.raw`(a) $5$; (b) $-3$; (c) $-3$; (d) $-4$; (e) $7$.`,
      solution: String.raw`
<ol>
  <li><strong>(a)</strong> $2^5 = 32 \implies \log_2 32 = 5$.</li>
  <li><strong>(b)</strong> $3^{-3} = \frac{1}{27} \implies \log_3\!\left(\frac{1}{27}\right) = -3$.</li>
  <li><strong>(c)</strong> $\left(\frac{1}{2}\right)^{-3} = 2^3 = 8 \implies \log_{1/2} 8 = -3$.</li>
  <li><strong>(d)</strong> Per identità di inversione: $\ln(e^{-4}) = -4$.</li>
  <li><strong>(e)</strong> Per identità di inversione: $5^{\log_5 7} = 7$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Determina dominio, asintoto verticale, immagine e zero della funzione $f(x) = \log_3(2x - 4) - 2$.</p>`,
      answer: String.raw`$D=(2,+\infty)$, asintoto $x=2$, $\operatorname{Im}=\mathbb{R}$, zero $x=\frac{13}{2}$.`,
      solution: String.raw`
<ol>
  <li><strong>Dominio:</strong> $2x - 4 \gt 0 \iff x \gt 2 \implies D_f = (2, +\infty)$.</li>
  <li><strong>Asintoto verticale:</strong> $x = 2$. <strong>Immagine:</strong> $\mathbb{R}$.</li>
  <li><strong>Zero ($f(x) = 0$):</strong> $\log_3(2x - 4) = 2 \iff 2x - 4 = 3^2 = 9 \iff 2x = 13 \iff x = \dfrac{13}{2}$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Determina il dominio naturale e la parità della funzione $f(x) = \ln\!\left(\dfrac{1 + x}{1 - x}\right)$, poi calcola $f(-x) + f(x)$.</p>`,
      answer: String.raw`$D = (-1, 1)$; funzione dispari; $f(-x) + f(x) = 0$.`,
      solution: String.raw`
<ol>
  <li><strong>Dominio:</strong> $\dfrac{1 + x}{1 - x} \gt 0$. Numeratore $\gt 0$ per $x \gt -1$; denominatore $\gt 0$ per $x \lt 1$. Il quoziente è positivo per valori <strong>interni</strong>: $D_f = (-1, 1)$ (simmetrico rispetto a $0$!).</li>
  <li><strong>Parità:</strong> sostituiamo $-x$:
  $$f(-x) = \ln\!\left(\frac{1 - x}{1 + x}\right) = \ln\!\left(\left(\frac{1 + x}{1 - x}\right)^{-1}\right) = -\ln\!\left(\frac{1 + x}{1 - x}\right) = -f(x).$$
  Quindi $f$ è <strong>dispari</strong>, e $f(-x) + f(x) = 0$ per ogni $x \in (-1, 1)$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Determina l'espressione analitica, il dominio e l'immagine della funzione inversa di $f(x) = 2 + \ln(x - 1)$.</p>`,
      answer: String.raw`$f^{-1}(x) = 1 + e^{x - 2}$, con $D_{f^{-1}} = \mathbb{R}$ e $\operatorname{Im}(f^{-1}) = (1, +\infty)$.`,
      solution: String.raw`
<ol>
  <li>Per $f$: $D_f = (1, +\infty)$ e $\operatorname{Im}(f) = \mathbb{R}$. È strettamente crescente, quindi biiettiva da $(1, +\infty)$ a $\mathbb{R}$.</li>
  <li>Poniamo $y = 2 + \ln(x - 1)$ e isoliamo $x$:
  $$\ln(x - 1) = y - 2 \implies x - 1 = e^{y - 2} \implies x = 1 + e^{y - 2}.$$</li>
  <li>Scambiamo le variabili: $f^{-1}(x) = 1 + e^{x - 2}$, con $D_{f^{-1}} = \mathbb{R}$ e $\operatorname{Im}(f^{-1}) = (1, +\infty)$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Per quale valore di $x$ è verificata la disuguaglianza $\log_2 x \gt \log_{10} x$?</p>`,
      options: [
        { label: "A", text: String.raw`Per ogni $x \gt 0$` },
        { label: "B", text: String.raw`Per $x \gt 1$` },
        { label: "C", text: String.raw`Per $0 \lt x \lt 1$` },
        { label: "D", text: String.raw`Per $x \gt 10$` },
        { label: "E", text: String.raw`Per nessun valore di $x$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Applichiamo la formula del cambio di base scrivendo entrambi i logaritmi in base $e$ (oppure $10$):</p>
$$\frac{\ln x}{\ln 2} \gt \frac{\ln x}{\ln 10} \iff \ln x \cdot \underbrace{\left(\frac{1}{\ln 2} - \frac{1}{\ln 10}\right)}_{\gt 0 \text{ perché } 0 \lt \ln 2 \lt \ln 10} \gt 0$$
<p>Poiché il fattore tra parentesi è strettamente positivo, la disuguaglianza equivale a $\ln x \gt 0 \iff$ <strong>$x \gt 1$</strong>! Risposta corretta: <strong>B</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> trascura $x = 1$ (dove sono uguali a $0$) e $(0, 1)$ (dove sono negativi e l'ordine si inverte).</li>
    <li><strong>C ($0 \lt x \lt 1$):</strong> corrisponde alla disuguaglianza opposta $\log_2 x \lt \log_{10} x$ (es. per $x = 0{,}1$: $-3{,}32 \lt -1$).</li>
    <li><strong>D ($x \gt 10$):</strong> troppo restrittivo (già per $x = 2$, $\log_2 2 = 1 \gt 0{,}30 = \log_{10} 2$).</li>
    <li><strong>E:</strong> falso.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quante delle seguenti affermazioni sono <strong>vere</strong> per la funzione $f(x) = |\ln x|$?<br>
      (1) Ha dominio $(0, +\infty)$. &nbsp; (2) Ha immagine $[0, +\infty)$. &nbsp; (3) È una funzione pari. &nbsp; (4) L'equazione $|\ln x| = 2$ ha esattamente due soluzioni reali.</p>`,
      options: [
        { label: "A", text: String.raw`1` },
        { label: "B", text: String.raw`2` },
        { label: "C", text: String.raw`3` },
        { label: "D", text: String.raw`4` },
        { label: "E", text: String.raw`0` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Verifichiamo ciascuna delle quattro affermazioni:</p>
<ul>
  <li><strong>(1) Vera:</strong> il modulo esterno non modifica il dominio di $\ln x$, che resta $(0, +\infty)$.</li>
  <li><strong>(2) Vera:</strong> ribaltando verso l'alto la parte negativa ($0 \lt x \lt 1$), l'immagine diventa $[0, +\infty)$.</li>
  <li><strong>(3) Falsa:</strong> il dominio $(0, +\infty)$ non è simmetrico rispetto a $0$! (È $\ln|x|$ ad essere pari, non $|\ln x|$.)</li>
  <li><strong>(4) Vera:</strong> $|\ln x| = 2 \iff \ln x = \pm 2 \iff x = e^2$ oppure $x = e^{-2}$, esattamente <strong>2 soluzioni</strong> entrambe positive.</li>
</ul>
<p>Le affermazioni vere sono esattamente <strong>3</strong>. Risposta corretta: <strong>C</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>D (4):</strong> trappola per chi confonde $|\ln x|$ con $\ln|x|$ credendola pari!</li>
    <li><strong>B (2):</strong> errore di chi dimentica la soluzione $x = e^{-2}$ nell'affermazione (4).</li>
  </ul>
</div>
`
    }
  ]
};
