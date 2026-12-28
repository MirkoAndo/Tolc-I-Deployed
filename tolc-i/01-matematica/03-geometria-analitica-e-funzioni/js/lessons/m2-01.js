window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m2-01"] = {
  id: "m2-01",
  sections: {
    intro: String.raw`
<p>Tra tutte le curve di secondo grado (le <em>coniche</em>), la <strong>parabola</strong> è senza dubbio la più presente nel TOLC-I: compare sia in geometria analitica (vertice, asse, fuoco, direttrice, intersezioni e tangenti con una retta) sia in algebra e analisi (studio del segno di un trinomio di secondo grado, ricerca di massimi e minimi in problemi di ottimizzazione).</p>
<p>Comprendere a fondo il legame tra i coefficienti $a, b, c$ dell'equazione $y = ax^2 + bx + c$ e la forma geometrica della parabola permette di risolvere molti quesiti del test a colpo d'occhio, senza calcoli superflui.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Definire la parabola come luogo geometrico (fuoco e direttrice) e ricavarne l'equazione cartesiana canonica.</li>
  <li>Determinare concavità, apertura, vertice, asse di simmetria, fuoco, direttrice e intersezioni con gli assi per una parabola $y = ax^2 + bx + c$.</li>
  <li>Collegare il segno di $a$, $b$, $c$ e del discriminante $\Delta = b^2 - 4ac$ alla posizione della parabola rispetto agli assi cartesiani.</li>
  <li>Determinare la posizione reciproca tra una retta e una parabola (secante, tangente, esterna) e scrivere l'equazione di una retta tangente.</li>
  <li>Riconoscere e analizzare la parabola ad asse orizzontale $x = ay^2 + by + c$ (comprendendo perché <em>non</em> rappresenta una funzione $y = f(x)$).</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Lezioni 1.2 (distanza tra due punti), 1.3 (equazione della retta) e 1.4 (coefficiente angolare e sistemi di intersezione). È essenziale saper risolvere equazioni di secondo grado e conoscere il discriminante $\Delta = b^2 - 4ac$.</p>
`,
    theory: String.raw`
<h3>1. La parabola come luogo geometrico</h3>
<p>Fissati nel piano un punto $F$ (detto <strong>fuoco</strong>) e una retta $d$ che non passa per $F$ (detta <strong>direttrice</strong>), la <strong>parabola</strong> è l'insieme di tutti e soli i punti $P$ del piano equidistanti da $F$ e da $d$: $PF = d(P, d)$.</p>
<p>La retta passante per $F$ e perpendicolare alla direttrice $d$ è l'<strong>asse di simmetria</strong> della parabola. Il punto $V$ in cui la parabola taglia il proprio asse — situato esattamente a metà strada tra $F$ e $d$ — è il <strong>vertice</strong>.</p>

<h3>2. Parabola ad asse verticale: $y = ax^2 + bx + c$</h3>
<p>Quando la direttrice è orizzontale, l'asse di simmetria è verticale e la parabola ha equazione:</p>
$$y = ax^2 + bx + c \qquad (a, b, c \in \mathbb{R},\; a \neq 0)$$
<p>Il ruolo geometrico di ciascun coefficiente è immediato e preziosissimo al TOLC-I:</p>
<ul>
  <li><strong>Coefficiente $a$ (concavità e apertura):</strong> se $a \gt 0$ la parabola ha concavità verso l'<strong>alto</strong> (il vertice è un punto di <em>minimo assoluto</em>); se $a \lt 0$ ha concavità verso il <strong>basso</strong> (il vertice è un punto di <em>massimo assoluto</em>). Più grande è $|a|$, più la parabola è «stretta» (chiusa attorno all'asse); più piccolo è $|a|$, più è «larga».</li>
  <li><strong>Coefficiente $c$ (intercetta con l'asse $y$):</strong> per $x = 0$ si ottiene $y = c$, quindi la parabola incontra sempre l'asse $y$ nel punto $(0, c)$. Se $c = 0$ passa per l'origine.</li>
  <li><strong>Coefficiente $b$ (posizione dell'asse rispetto a $y$):</strong> poiché $x_V = -\dfrac{b}{2a}$, se $b = 0$ l'asse coincide con l'asse $y$ (parabola simmetrica rispetto a $y$, vertice in $(0, c)$). Se $a$ e $b$ sono <em>concordi</em>, $x_V \lt 0$ (vertice a sinistra dell'asse $y$); se sono <em>discordi</em>, $x_V \gt 0$ (vertice a destra).</li>
  <li><strong>Discriminante $\Delta = b^2 - 4ac$ (intersezioni con l'asse $x$):</strong> ponendo $y = 0$ si ottiene $ax^2 + bx + c = 0$, quindi:
    <ul>
      <li>$\Delta \gt 0$: <strong>2</strong> intersezioni distinte con l'asse $x$ (attraversa l'asse);</li>
      <li>$\Delta = 0$: <strong>1</strong> intersezione (è <em>tangente</em> all'asse $x$ nel suo vertice $V$);</li>
      <li>$\Delta \lt 0$: <strong>0</strong> intersezioni con l'asse $x$ (sta interamente sopra o sotto l'asse).</li>
    </ul>
  </li>
</ul>

<h3>3. Posizione reciproca retta-parabola e condizione di tangenza</h3>
<p>Per studiare le intersezioni tra una parabola $y = ax^2 + bx + c$ e una retta non verticale $y = mx + q$, si mette a sistema e si uguagliano le $y$:</p>
$$ax^2 + (b - m)x + (c - q) = 0$$
<p>Questa equazione risolvente di secondo grado ha discriminante $\Delta_{\text{sis}} = (b - m)^2 - 4a(c - q)$:</p>
<ul>
  <li>$\Delta_{\text{sis}} \gt 0$: retta <strong>secante</strong> (2 punti distinti di intersezione).</li>
  <li>$\Delta_{\text{sis}} = 0$: retta <strong>tangente</strong> (1 punto di contatto doppio).</li>
  <li>$\Delta_{\text{sis}} \lt 0$: retta <strong>esterna</strong> (nessun punto in comune).</li>
</ul>
<p>Attenzione alle <strong>rette verticali</strong> $x = k$: incontrano sempre una parabola ad asse verticale in esattamente <strong>1 punto</strong> $(k, ak^2 + bk + c)$, pur non essendo tangenti (la attraversano trasversalmente!).</p>

<h3>4. Parabola ad asse orizzontale: $x = ay^2 + by + c$</h3>
<p>Scambiando i ruoli di $x$ e $y$ (simmetria rispetto alla bisettrice $y = x$), si ottiene la parabola con asse di simmetria orizzontale $x = ay^2 + by + c$ ($a \neq 0$). Se $a \gt 0$ la concavità è rivolta verso <strong>destra</strong> (semiasse positivo delle $x$); se $a \lt 0$ verso <strong>sinistra</strong>. Tutte le formule di vertice, fuoco, asse e direttrice si ottengono scambiando le coordinate $(x \leftrightarrow y)$.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Parabola come luogo geometrico</div>
  <p>Dati nel piano un punto fisso $F$ (<strong>fuoco</strong>) e una retta fissa $d$ con $F \notin d$ (<strong>direttrice</strong>), la <strong>parabola</strong> è il luogo geometrico dei punti $P(x, y)$ equidistanti da $F$ e da $d$:</p>
  $$\mathcal{P} = \{P \in \mathbb{R}^2 \mid d(P, F) = d(P, d)\}$$
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Vertice, asse di simmetria e apertura</div>
  <p>L'<strong>asse di simmetria</strong> è la retta perpendicolare alla direttrice passante per il fuoco. Il <strong>vertice</strong> $V$ è l'unico punto di intersezione tra la parabola e il suo asse (punto medio tra $F$ e la proiezione di $F$ su $d$). La distanza focale è $p = VF = d(V, d) = \dfrac{1}{4|a|}$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Forma del vertice</div>
  <p>Ogni parabola ad asse verticale $y = ax^2 + bx + c$ può essere riscritta mediante completamento del quadrato nella <strong>forma del vertice</strong>:</p>
  $$y = a(x - x_V)^2 + y_V$$
  <p>dove $(x_V, y_V)$ sono immediatamente le coordinate del vertice.</p>
</div>
`,
    formulas: String.raw`
<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Elemento geometrico</th>
        <th>Parabola ad asse verticale ($y = ax^2 + bx + c$)</th>
        <th>Parabola ad asse orizzontale ($x = ay^2 + by + c$)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Condizione di esistenza</td>
        <td>$a \neq 0$ (se $a = 0$ degenera in retta)</td>
        <td>$a \neq 0$</td>
      </tr>
      <tr>
        <td>Concavità</td>
        <td>$a \gt 0$: alto &nbsp;|&nbsp; $a \lt 0$: basso</td>
        <td>$a \gt 0$: destra &nbsp;|&nbsp; $a \lt 0$: sinistra</td>
      </tr>
      <tr>
        <td>Asse di simmetria</td>
        <td>$x = -\dfrac{b}{2a}$</td>
        <td>$y = -\dfrac{b}{2a}$</td>
      </tr>
      <tr>
        <td>Vertice $V$</td>
        <td>$\left(-\dfrac{b}{2a},\; -\dfrac{\Delta}{4a}\right)$</td>
        <td>$\left(-\dfrac{\Delta}{4a},\; -\dfrac{b}{2a}\right)$</td>
      </tr>
      <tr>
        <td>Fuoco $F$</td>
        <td>$\left(-\dfrac{b}{2a},\; \dfrac{1 - \Delta}{4a}\right)$</td>
        <td>$\left(\dfrac{1 - \Delta}{4a},\; -\dfrac{b}{2a}\right)$</td>
      </tr>
      <tr>
        <td>Direttrice $d$</td>
        <td>$y = -\dfrac{1 + \Delta}{4a}$</td>
        <td>$x = -\dfrac{1 + \Delta}{4a}$</td>
      </tr>
      <tr>
        <td>Caso vertice in $O(0,0)$</td>
        <td>$y = ax^2$, $F\!\left(0, \frac{1}{4a}\right)$, $d: y = -\frac{1}{4a}$</td>
        <td>$x = ay^2$, $F\!\left(\frac{1}{4a}, 0\right)$, $d: x = -\frac{1}{4a}$</td>
      </tr>
    </tbody>
  </table>
</div>

<div class="formula-box">
  <div class="formula-box-title">Trucco pratico per l'ordinata del vertice e forma fattorizzata</div>
  <p>Spesso invece di ricordare $-\frac{\Delta}{4a}$ conviene calcolare prima $x_V = -\dfrac{b}{2a}$ e poi <strong>sostituire</strong> $x_V$ nell'equazione: $y_V = a x_V^2 + b x_V + c$! Inoltre, se $\Delta \ge 0$ con radici $x_1, x_2$:</p>
  $$y = a(x - x_1)(x - x_2), \qquad x_V = \frac{x_1 + x_2}{2}$$
  <p>Il vertice si trova sempre a metà strada tra i due zeri della parabola!</p>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Dall'equazione come luogo a $y = ax^2$</div>
  <p>Scegliamo il sistema di riferimento in modo che l'origine coincida con il vertice $V(0, 0)$ e l'asse $y$ con l'asse di simmetria. Il fuoco sarà allora $F(0, f)$ (con $f \neq 0$) e la direttrice avrà equazione $d: y = -f$.</p>
  <p>Un punto $P(x, y)$ appartiene alla parabola se e solo se $PF = d(P, d)$, cioè (elevando al quadrato entrambi i membri non negativi):</p>
  $$x^2 + (y - f)^2 = (y + f)^2$$
  $$x^2 + y^2 - 2fy + f^2 = y^2 + 2fy + f^2$$
  <p>Semplificando $y^2$ e $f^2$ otteniamo $x^2 = 4fy$, da cui:</p>
  $$y = \frac{1}{4f}x^2$$
  <p>Ponendo $a = \dfrac{1}{4f}$ si ha esattamente $y = ax^2$, e inversamente $f = \dfrac{1}{4a}$: quindi $F\!\left(0, \frac{1}{4a}\right)$ e $d: y = -\frac{1}{4a}$. Se $f \gt 0$ allora $a \gt 0$ (concavità verso l'alto, il fuoco sta «dentro» la curva); se $f \lt 0$ allora $a \lt 0$ (concavità verso il basso). $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Completamento del quadrato e formula del vertice</div>
  <p>Partiamo da $y = ax^2 + bx + c$ ($a \neq 0$), raccogliamo $a$ dai primi due termini e aggiungiamo/sottraiamo $\dfrac{b^2}{4a^2}$ per creare un quadrato perfetto:</p>
  $$y = a\!\left(x^2 + \frac{b}{a}x\right) + c = a\!\left[\left(x + \frac{b}{2a}\right)^2 - \frac{b^2}{4a^2}\right] + c = a\!\left(x + \frac{b}{2a}\right)^2 + \frac{4ac - b^2}{4a}$$
  <p>Poiché $\Delta = b^2 - 4ac$, l'ultimo termine è $-\dfrac{\Delta}{4a}$:</p>
  $$y = a\!\left(x - \left(-\frac{b}{2a}\right)\right)^2 - \frac{\Delta}{4a}$$
  <p>Poiché il quadrato è sempre $\ge 0$ e si annulla unicamente per $x = -\dfrac{b}{2a}$, quando $a \gt 0$ il minimo di $y$ è raggiunto in $V\!\left(-\frac{b}{2a}, -\frac{\Delta}{4a}\right)$ (e analogamente il massimo quando $a \lt 0$). L'equazione è inoltre simmetrica rispetto a $x = -\frac{b}{2a}$, che è quindi l'asse di simmetria. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Studio completo della parabola $y = x^2 - 2x - 3$</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Della parabola $y = x^2 - 2x - 3$ determina concavità, asse di simmetria, vertice, fuoco, direttrice e intersezioni con gli assi cartesiani.</p>
    <ol class="step-list">
      <li>Leggiamo i coefficienti: $a = 1$, $b = -2$, $c = -3$. Poiché $a = 1 \gt 0$, la concavità è rivolta verso l'<strong>alto</strong>.</li>
      <li>Calcoliamo $\Delta = b^2 - 4ac = (-2)^2 - 4(1)(-3) = 4 + 12 = 16$.</li>
      <li><strong>Asse di simmetria:</strong> $x = -\dfrac{-2}{2(1)} = 1$.</li>
      <li><strong>Vertice:</strong> $x_V = 1$, $y_V = 1^2 - 2(1) - 3 = -4$ (verifica: $-\frac{\Delta}{4a} = -\frac{16}{4} = -4$). Dunque $V(1, -4)$.</li>
      <li><strong>Fuoco e direttrice:</strong> $y_F = \dfrac{1 - 16}{4} = -\dfrac{15}{4} = -3{,}75 \implies F\!\left(1, -\frac{15}{4}\right)$; $d: y = -\dfrac{1 + 16}{4} = -\dfrac{17}{4} = -4{,}25$.</li>
      <li><strong>Intersezioni con gli assi:</strong> con l'asse $y$ ($x = 0$) si ha $C(0, -3)$; con l'asse $x$ ($y = 0$) risolviamo $x^2 - 2x - 3 = 0 \iff (x-3)(x+1) = 0$, ottenendo $A(-1, 0)$ e $B(3, 0)$. (Si noti che il punto medio di $A$ e $B$ è proprio $x_V = \frac{-1+3}{2} = 1$!)</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Retta tangente a una parabola da un punto esterno</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Determina le equazioni delle rette tangenti alla parabola $y = x^2$ passanti per il punto esterno $P(1, -3)$.</p>
    <ol class="step-list">
      <li>Una retta verticale $x = 1$ incontra la parabola in un solo punto $(1, 1)$ ma la attraversa: non è tangente. Scriviamo il fascio proprio di rette non verticali per $P(1, -3)$:
      $$y + 3 = m(x - 1) \implies y = mx - m - 3.$$</li>
      <li>Mettiamo a sistema con la parabola $y = x^2$ per ottenere l'equazione risolvente:
      $$x^2 = mx - m - 3 \implies x^2 - mx + (m + 3) = 0.$$</li>
      <li>Imponiamo la condizione di tangenza $\Delta = 0$:
      $$\Delta = (-m)^2 - 4(1)(m + 3) = m^2 - 4m - 12 = 0.$$</li>
      <li>Fattorizziamo: $(m - 6)(m + 2) = 0 \implies m_1 = 6$ oppure $m_2 = -2$.</li>
      <li>Sostituiamo nel fascio:
        <ul>
          <li>per $m_1 = 6$: $y = 6x - 9$ (punto di tangenza: $x = \frac{m}{2} = 3 \Rightarrow T_1(3, 9)$);</li>
          <li>per $m_2 = -2$: $y = -2x - 1$ (punto di tangenza: $x = -1 \Rightarrow T_2(-1, 1)$).</li>
        </ul>
      </li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Riconoscere i segni di $a, b, c, \Delta$ dal grafico</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Una parabola $y = ax^2 + bx + c$ ha concavità verso il basso, interseca l'asse $y$ in un punto di ordinata positiva, ha il vertice nel I quadrante. Quali sono i segni di $a, b, c$ e $\Delta$?</p>
    <ol class="step-list">
      <li><strong>Segno di $a$:</strong> concavità verso il basso $\implies$ <strong>$a \lt 0$</strong>.</li>
      <li><strong>Segno di $c$:</strong> intersezione con l'asse $y$ sopra l'origine $\implies$ <strong>$c \gt 0$</strong>.</li>
      <li><strong>Segno di $b$:</strong> il vertice sta nel I quadrante, quindi $x_V = -\dfrac{b}{2a} \gt 0$. Poiché $a \lt 0$, il denominatore $2a$ è negativo; affinché la frazione con il segno meno davanti sia positiva, deve risultare $b$ <strong>discorde</strong> da $a$, cioè <strong>$b \gt 0$</strong>.</li>
      <li><strong>Segno di $\Delta$:</strong> poiché $y_V \gt 0$ (I quadrante) e la parabola è rivolta verso il basso ($a \lt 0$), essa taglia necessariamente l'asse $x$ in due punti distinti (anche perché $ac \lt 0 \implies -4ac \gt 0$!). Quindi <strong>$\Delta = b^2 - 4ac \gt 0$</strong>.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 640 370" width="640" height="370" role="img" aria-label="Grafico cartesiano della parabola y = x^2 - 2x - 3 con vertice, fuoco, direttrice, asse di simmetria e intersezioni con gli assi">
    <!-- Griglia (O in 280, 160; scala 1u = 36px) -->
    <g stroke="#262c36" stroke-width="1">
      <line x1="172" y1="20" x2="172" y2="340"></line>
      <line x1="208" y1="20" x2="208" y2="340"></line>
      <line x1="244" y1="20" x2="244" y2="340"></line>
      <line x1="316" y1="20" x2="316" y2="340"></line>
      <line x1="352" y1="20" x2="352" y2="340"></line>
      <line x1="388" y1="20" x2="388" y2="340"></line>
      <line x1="424" y1="20" x2="424" y2="340"></line>
      <line x1="460" y1="20" x2="460" y2="340"></line>
      <line x1="130" y1="52" x2="490" y2="52"></line>
      <line x1="130" y1="88" x2="490" y2="88"></line>
      <line x1="130" y1="124" x2="490" y2="124"></line>
      <line x1="130" y1="196" x2="490" y2="196"></line>
      <line x1="130" y1="232" x2="490" y2="232"></line>
      <line x1="130" y1="268" x2="490" y2="268"></line>
      <line x1="130" y1="304" x2="490" y2="304"></line>
    </g>

    <!-- Assi -->
    <line x1="120" y1="160" x2="500" y2="160" stroke="#c9d1d9" stroke-width="2"></line>
    <polygon points="508,160 497,154 497,166" fill="#c9d1d9"></polygon>
    <text x="515" y="165" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3">x</text>

    <line x1="280" y1="348" x2="280" y2="20" stroke="#c9d1d9" stroke-width="2"></line>
    <polygon points="280,12 274,23 286,23" fill="#c9d1d9"></polygon>
    <text x="290" y="20" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3">y</text>

    <!-- Asse di simmetria x = 1 -> px = 316 -->
    <line x1="316" y1="24" x2="316" y2="340" stroke="#39c5cf" stroke-width="1.8" stroke-dasharray="6,4"></line>
    <text x="323" y="38" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#39c5cf">asse: x = 1</text>

    <!-- Direttrice y = -4.25 -> py = 313 -->
    <line x1="130" y1="313" x2="490" y2="313" stroke="#f78166" stroke-width="2" stroke-dasharray="6,4"></line>
    <text x="136" y="328" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#f78166">direttrice: y = −17/4 (−4,25)</text>

    <!-- Parabola y = x^2 - 2x - 3 (campionamento preciso) -->
    <polyline fill="none" stroke="#58a6ff" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"
      points="215.2,21.8 226.0,79.0 236.8,129.0 244.0,160.0 253.0,194.2 262.0,223.0 271.0,248.2 280.0,268.0 289.0,283.3 298.0,295.0 307.0,301.8 316.0,304.0 325.0,301.8 334.0,295.0 343.0,283.3 352.0,268.0 361.0,248.2 370.0,223.0 379.0,194.2 388.0,160.0 395.2,129.0 406.0,79.0 416.8,21.8"></polyline>

    <text x="424" y="54" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#58a6ff">y = x² − 2x − 3</text>

    <!-- Punti chiave -->
    <circle cx="244" cy="160" r="5" fill="#3fb950" stroke="#0d1117" stroke-width="1.5"></circle>
    <text x="234" y="148" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#3fb950" text-anchor="end">A(-1, 0)</text>

    <circle cx="388" cy="160" r="5" fill="#3fb950" stroke="#0d1117" stroke-width="1.5"></circle>
    <text x="398" y="148" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#3fb950">B(3, 0)</text>

    <circle cx="280" cy="268" r="5" fill="#d2a8ff" stroke="#0d1117" stroke-width="1.5"></circle>
    <text x="270" y="274" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#d2a8ff" text-anchor="end">C(0, -3)</text>

    <circle cx="316" cy="304" r="5.5" fill="#e3b341" stroke="#0d1117" stroke-width="1.5"></circle>
    <text x="326" y="309" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e3b341">V(1, -4)</text>

    <circle cx="316" cy="295" r="4.2" fill="#f78166"></circle>
    <text x="330" y="290" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#f78166">F(1, -15/4)</text>

    <circle cx="280" cy="160" r="3.5" fill="#e6edf3"></circle>
  </svg>
  <div class="visual-caption">Figura 1 — La parabola $y = x^2 - 2x - 3$ dell'Esempio 1: concavità verso l'alto ($a = 1 \gt 0$), asse $x = 1$, vertice $V(1, -4)$, fuoco $F\!\left(1, -\frac{15}{4}\right)$, direttrice $y = -\frac{17}{4}$ e intersezioni con gli assi $A(-1,0)$, $B(3,0)$, $C(0,-3)$.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 640 210" width="640" height="210" role="img" aria-label="Schema comparativo tra i tre segni del discriminante delta di una parabola con concavità verso l'alto">
    <!-- Pannello 1: Delta > 0 -->
    <rect x="16" y="16" width="192" height="178" rx="8" fill="#161b22" stroke="#30363d"></rect>
    <text x="112" y="38" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#3fb950" text-anchor="middle">Δ &gt; 0 (2 zeri reali)</text>
    <line x1="34" y1="126" x2="190" y2="126" stroke="#9aa4b2" stroke-width="1.5"></line>
    <path d="M 52 60 Q 112 222 172 60" fill="none" stroke="#58a6ff" stroke-width="2.4"></path>
    <circle cx="78" cy="126" r="4.5" fill="#3fb950"></circle>
    <circle cx="146" cy="126" r="4.5" fill="#3fb950"></circle>
    <text x="112" y="176" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">Taglia l'asse x in 2 punti</text>

    <!-- Pannello 2: Delta = 0 -->
    <rect x="224" y="16" width="192" height="178" rx="8" fill="#161b22" stroke="#30363d"></rect>
    <text x="320" y="38" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e3b341" text-anchor="middle">Δ = 0 (1 zero doppio)</text>
    <line x1="242" y1="126" x2="398" y2="126" stroke="#9aa4b2" stroke-width="1.5"></line>
    <path d="M 260 52 Q 320 200 380 52" fill="none" stroke="#58a6ff" stroke-width="2.4"></path>
    <circle cx="320" cy="126" r="4.8" fill="#e3b341"></circle>
    <text x="320" y="176" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">Tangente all'asse x in V</text>

    <!-- Pannello 3: Delta < 0 -->
    <rect x="432" y="16" width="192" height="178" rx="8" fill="#161b22" stroke="#30363d"></rect>
    <text x="528" y="38" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#f78166" text-anchor="middle">Δ &lt; 0 (0 zeri reali)</text>
    <line x1="450" y1="126" x2="606" y2="126" stroke="#9aa4b2" stroke-width="1.5"></line>
    <path d="M 468 48 Q 528 164 588 48" fill="none" stroke="#58a6ff" stroke-width="2.4"></path>
    <text x="528" y="176" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">Tutta sopra l'asse x (a &gt; 0)</text>
  </svg>
  <div class="visual-caption">Figura 2 — Interpretazione geometrica del segno del discriminante $\Delta$ per una parabola con $a \gt 0$ (per $a \lt 0$ le curve sono capovolte verso il basso).</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Dimenticare il segno meno in $x_V = -\frac{b}{2a}$ o sbagliare il denominatore</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> per $y = 2x^2 + 8x - 1$, scrivere $x_V = \dfrac{8}{2} = 4$ oppure $x_V = -\dfrac{8}{2} = -4$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la formula ha il segno $-$ davanti e al denominatore compare $2a$ (qui $2 \cdot 2 = 4$), non solo $2$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> sostituisci con parentesi $x_V = -\dfrac{(8)}{2\cdot(2)} = -2$, poi calcola $y_V = 2(-2)^2 + 8(-2) - 1 = -9$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Pensare che il segno di $b$ da solo determini dove si trova il vertice</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Siccome $b \gt 0$, il vertice sta a destra dell'asse $y$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la posizione del vertice dipende dal segno di $-\dfrac{b}{2a}$, quindi dal confronto tra i segni di $a$ e $b$, non solo da $b$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa la regola della concordanza: $a, b$ <strong>concordi</strong> $\implies x_V \lt 0$ (sinistra); $a, b$ <strong>discordi</strong> $\implies x_V \gt 0$ (destra).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Confondere la direttrice con il fuoco (o invertire i segni di $1 \pm \Delta$)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> per $y = x^2$ ($a = 1$), scrivere fuoco $F(0, -\frac{1}{4})$ oppure $F(0, 1)$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il fuoco sta sempre <em>dentro</em> la concavità della parabola (qui $y_F \gt 0$), mentre la direttrice sta <em>fuori</em> (qui $y_d \lt 0$). Inoltre la distanza focale è $\frac{1}{4|a|}$, non $\frac{1}{|a|}$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> calcola prima $y_V$ e la distanza focale $p = \dfrac{1}{4a}$ (con segno!): allora $y_F = y_V + p$ e $y_d = y_V - p$. Zero formule da sbagliare!</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Credere che una retta che incontra una parabola in un solo punto sia sempre tangente</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> dire che la retta $x = 2$ è tangente alla parabola $y = x^2 - 1$ perché hanno in comune solo il punto $(2, 3)$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la retta $x = 2$ è parallela all'asse di simmetria della parabola, quindi la attraversa passando da una parte all'altra (è una retta secante degenere, non tangente).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> il criterio $\Delta_{\text{sis}} = 0$ vale solo per rette <em>non parallele</em> all'asse di simmetria della parabola.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>Definizione come luogo: punti $P$ equidistanti dal fuoco $F$ e dalla direttrice $d$.</li>
    <li>Parabola verticale $y = ax^2 + bx + c$ ($a \neq 0$): concavità verso l'alto ($a \gt 0$) o verso il basso ($a \lt 0$); più $|a|$ è grande, più è stretta.</li>
    <li>Asse $x = -\frac{b}{2a}$; vertice $V\!\left(-\frac{b}{2a}, -\frac{\Delta}{4a}\right)$ (oppure $y_V = f(x_V)$); fuoco a $y_V + \frac{1}{4a}$; direttrice $y = y_V - \frac{1}{4a}$.</li>
    <li>Intercetta su $y$: $(0, c)$. Intersezioni con $x$: date da $\Delta = b^2 - 4ac$ (2 se $\gt 0$, 1 tangente se $= 0$, 0 se $\lt 0$).</li>
    <li>Posizione rispetto a una retta non verticale $y = mx + q$: $\Delta_{\text{sis}}$ dell'equazione risolvente (secante $\gt 0$, tangente $= 0$, esterna $\lt 0$).</li>
    <li>Parabola orizzontale $x = ay^2 + by + c$: stessi elementi con $x$ e $y$ scambiati (concavità a destra se $a \gt 0$, sinistra se $a \lt 0$).</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Data la parabola $y = -x^2 + 4x - 3$, determina: concavità, asse di simmetria, vertice $V$, intersezioni con gli assi cartesiani, fuoco $F$ e direttrice $d$.</p>`,
      answer: String.raw`Concavità verso il basso; asse $x = 2$; $V(2, 1)$; asse $y$: $(0, -3)$, asse $x$: $(1, 0)$ e $(3, 0)$; $F\!\left(2, \frac{3}{4}\right)$; $d: y = \frac{5}{4}$.`,
      solution: String.raw`
<ol>
  <li>$a = -1 \lt 0 \implies$ concavità verso il <strong>basso</strong>; $\Delta = 16 - 4(-1)(-3) = 16 - 12 = 4$.</li>
  <li><strong>Asse di simmetria:</strong> $x = -\dfrac{4}{2(-1)} = 2$.</li>
  <li><strong>Vertice:</strong> $x_V = 2$, $y_V = -(2)^2 + 4(2) - 3 = 1 \implies V(2, 1)$.</li>
  <li><strong>Fuoco e direttrice:</strong> usiamo $p = \dfrac{1}{4a} = -\dfrac{1}{4}$:
    $y_F = y_V + p = 1 - \dfrac{1}{4} = \dfrac{3}{4} \implies F\!\left(2, \dfrac{3}{4}\right)$;
    $y_d = y_V - p = 1 + \dfrac{1}{4} = \dfrac{5}{4} \implies d: y = \dfrac{5}{4}$.</li>
  <li><strong>Intersezioni:</strong> con $y$ ($x=0$): $(0, -3)$. Con $x$ ($y=0$): $-x^2 + 4x - 3 = 0 \iff x^2 - 4x + 3 = 0 \iff (x-1)(x-3) = 0 \implies (1, 0)$ e $(3, 0)$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Determina l'equazione della parabola ad asse verticale avente vertice $V(2, -1)$ e passante per il punto $A(0, 7)$.</p>`,
      answer: String.raw`$y = 2x^2 - 8x + 7$.`,
      solution: String.raw`
<p>Utilizziamo la <strong>forma del vertice</strong> $y = a(x - x_V)^2 + y_V$:</p>
$$y = a(x - 2)^2 - 1$$
<p>Imponiamo il passaggio per $A(0, 7)$:</p>
$$7 = a(0 - 2)^2 - 1 \implies 7 = 4a - 1 \implies 4a = 8 \implies a = 2.$$
<p>Sviluppando il quadrato si ottiene: $y = 2(x^2 - 4x + 4) - 1 = 2x^2 - 8x + 7$.</p>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Stabilisci per quali valori del parametro reale $q$ la retta $y = 2x + q$ risulta: (a) secante, (b) tangente, (c) esterna rispetto alla parabola $y = x^2 - 4x + 5$. Per il caso di tangenza trova il punto di contatto $T$.</p>`,
      answer: String.raw`(a) $q \gt -4$; (b) $q = -4$ con $T(3, 2)$; (c) $q \lt -4$.`,
      solution: String.raw`
<ol>
  <li>Impostiamo l'equazione risolvente del sistema:
  $$x^2 - 4x + 5 = 2x + q \implies x^2 - 6x + (5 - q) = 0.$$</li>
  <li>Calcoliamo $\dfrac{\Delta}{4} = (-3)^2 - 1\cdot(5 - q) = 9 - 5 + q = q + 4$.</li>
  <li>Discussione:
    <ul>
      <li><strong>Secante:</strong> $q + 4 \gt 0 \iff q \gt -4$.</li>
      <li><strong>Tangente:</strong> $q + 4 = 0 \iff q = -4$.</li>
      <li><strong>Esterna:</strong> $q + 4 \lt 0 \iff q \lt -4$.</li>
    </ul>
  </li>
  <li>Per $q = -4$ l'equazione diventa $x^2 - 6x + 9 = 0 \iff (x - 3)^2 = 0 \implies x_T = 3$. Sostituendo nella retta $y = 2x - 4$ si ottiene $y_T = 6 - 4 = 2$, dunque $T(3, 2)$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Trova l'equazione della parabola con asse di simmetria parallelo all'asse $y$ passante per i punti $A(0, 2)$, $B(1, 0)$ e $C(3, 2)$.</p>`,
      answer: String.raw`$y = x^2 - 3x + 2$.`,
      solution: String.raw`
<ol>
  <li>Partiamo dall'equazione generale $y = ax^2 + bx + c$ e sostituiamo i tre punti:
    <ul>
      <li>$A(0, 2) \implies c = 2$.</li>
      <li>$B(1, 0) \implies a + b + 2 = 0 \implies a + b = -2$.</li>
      <li>$C(3, 2) \implies 9a + 3b + 2 = 2 \implies 9a + 3b = 0 \implies 3a + b = 0$.</li>
    </ul>
  </li>
  <li>Sottraendo $a + b = -2$ da $3a + b = 0$ otteniamo $2a = 2 \implies a = 1$.</li>
  <li>Quindi $b = -2 - 1 = -3$. L'equazione cercata è $y = x^2 - 3x + 2$.</li>
  <li>(<em>Osservazione furba:</em> $A(0, 2)$ e $C(3, 2)$ hanno la stessa ordinata, quindi l'asse di simmetria è subito $x_V = \frac{0+3}{2} = \frac{3}{2}$!)</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale delle seguenti affermazioni sulla parabola di equazione $x = -y^2 + 2y + 3$ è <strong>vera</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`Ha la concavità rivolta verso il basso e vertice $V(1, 4)$.` },
        { label: "B", text: String.raw`Ha la concavità rivolta verso sinistra e asse di simmetria $y = 1$.` },
        { label: "C", text: String.raw`Ha la concavità rivolta verso destra e interseca l'asse $y$ in $(0, 3)$.` },
        { label: "D", text: String.raw`Non interseca l'asse $y$ in alcun punto reale.` },
        { label: "E", text: String.raw`Passa per l'origine $O(0, 0)$.` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Si tratta di una parabola ad <strong>asse orizzontale</strong> $x = ay^2 + by + c$ con $a = -1$, $b = 2$, $c = 3$:</p>
<ul>
  <li>Poiché $a = -1 \lt 0$, la concavità è rivolta verso <strong>sinistra</strong>.</li>
  <li>L'asse di simmetria è orizzontale: $y = -\dfrac{b}{2a} = -\dfrac{2}{2(-1)} = 1$.</li>
  <li>Il vertice ha $y_V = 1$ e $x_V = -(1)^2 + 2(1) + 3 = 4$, quindi $V(4, 1)$.</li>
  <li>Per $x = 0$: $-y^2 + 2y + 3 = 0 \iff y^2 - 2y - 3 = 0$, cioè $y = -1$ e $y = 3$ (due intersezioni con l'asse $y$!).</li>
</ul>
<p>Risposta corretta: <strong>B</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> confonde asse verticale e orizzontale (inverte concavità e scambia le coordinate di $V$).</li>
    <li><strong>C:</strong> sbaglia il verso della concavità (dice destra invece di sinistra) e l'intersezione con $y$ (che è $(3,0)$ sull'asse $x$, non $(0,3)$).</li>
    <li><strong>D:</strong> falso, ha due intersezioni con $y$ in $(0,-1)$ e $(0,3)$.</li>
    <li><strong>E:</strong> per $(0,0)$ si avrebbe $0 = 3$, falso.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Nel piano cartesiano sono date le due parabole $\mathcal{P}_1: y = x^2 - 2x$ e $\mathcal{P}_2: y = -x^2 + 4x$. Qual è la distanza tra i due punti in cui $\mathcal{P}_1$ e $\mathcal{P}_2$ si intersecano?</p>`,
      options: [
        { label: "A", text: String.raw`$3$` },
        { label: "B", text: String.raw`$3\sqrt{2}$` },
        { label: "C", text: String.raw`$\sqrt{10}$` },
        { label: "D", text: String.raw`$6$` },
        { label: "E", text: String.raw`$2\sqrt{3}$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Uguagliamo le due espressioni di $y$ per trovare i punti di intersezione:</p>
$$x^2 - 2x = -x^2 + 4x \implies 2x^2 - 6x = 0 \implies 2x(x - 3) = 0$$
<p>Le ascisse delle intersezioni sono $x_1 = 0$ e $x_2 = 3$. Ricaviamo le ordinate da $\mathcal{P}_1$:</p>
<ul>
  <li>Per $x_1 = 0$: $y_1 = 0 \implies O(0, 0)$.</li>
  <li>Per $x_2 = 3$: $y_2 = 9 - 6 = 3 \implies A(3, 3)$.</li>
</ul>
<p>La distanza tra $O(0, 0)$ e $A(3, 3)$ è $OA = \sqrt{3^2 + 3^2} = \sqrt{18} = 3\sqrt{2}$. Risposta corretta: <strong>B</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($3$):</strong> è solo la differenza delle ascisse (o delle ordinate), dimenticando Pitagora.</li>
    <li><strong>C ($\sqrt{10}$):</strong> errore di chi ottiene $A(3, 1)$ per un errore di segno nel sostituire $x = 3$.</li>
    <li><strong>D ($6$):</strong> errore di chi somma $\Delta x + \Delta y = 3 + 3$ invece di calcolare $\sqrt{\Delta x^2 + \Delta y^2}$.</li>
    <li><strong>E ($2\sqrt{3}$):</strong> valore errato $\sqrt{12}$ invece di $\sqrt{18}$.</li>
  </ul>
</div>
`
    }
  ]
};
