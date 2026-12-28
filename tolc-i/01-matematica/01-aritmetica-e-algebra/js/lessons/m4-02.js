window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m4-02"] = {
  id: "m4-02",
  sections: {
    intro: String.raw`
<p>Le <strong>equazioni di secondo grado</strong> sono il cuore dell'algebra scolastica e uno dei temi più ricorrenti in assoluto nel TOLC-I. Non basta saper applicare a memoria la formula risolutiva: per essere veloci e precisi occorre riconoscere subito le equazioni <em>incomplete</em> (risolvibili in 2 secondi senza $\Delta$), padroneggiare la <em>formula ridotta</em>, sfruttare le <strong>relazioni di Vieta</strong> (somma e prodotto delle radici!) per risolvere in pochi secondi i quesiti parametrici e interpretare geometricamente le soluzioni come intersezioni di una <strong>parabola</strong> con l'asse $x$.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Risolvere rapidamente equazioni incomplete (monomie, pure, spurie) senza sprecare tempo nel calcolo del discriminante.</li>
  <li>Dimostrare (mediante completamento del quadrato) e applicare la formula risolutiva completa e la formula ridotta.</li>
  <li>Discutere il numero e la realtà delle soluzioni al variare del discriminante $\Delta = b^2 - 4ac$.</li>
  <li>Applicare le relazioni di Vieta ($x_1 + x_2 = -b/a$, $x_1 x_2 = c/a$) e scomporre il trinomio $ax^2+bx+c = a(x-x_1)(x-x_2)$.</li>
  <li>Affrontare quesiti parametrici del TOLC-I su somma/prodotto delle radici, radici reali, coincidenti, opposte o reciproche.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiede radicali (Lezione 2.2), prodotti notevoli (Lezione 3.4), scomposizioni (Lezione 3.5) ed equazioni di primo grado (Lezione 4.1).</p>
`,
    theory: String.raw`
<h3>1. Forma normale e classificazione</h3>
<p>Un'equazione di secondo grado in forma normale è $ax^2 + bx + c = 0$ con $a, b, c \in \mathbb{R}$ e <strong>$a \neq 0$</strong> (se $a = 0$ l'equazione degenera al primo grado!). Prima di calcolare il discriminante, controlla sempre se mancano $b$ o $c$:</p>
<ul>
  <li><strong>Monomia</strong> ($b = 0, c = 0$): $ax^2 = 0 \implies x_1 = x_2 = 0$ (unica soluzione doppia).</li>
  <li><strong>Pura</strong> ($b = 0, c \neq 0$): $ax^2 + c = 0 \implies x^2 = -\dfrac{c}{a}$. Ha due soluzioni opposte $x = \pm\sqrt{-c/a}$ se $-\frac{c}{a} \gt 0$; <strong>nessuna soluzione reale</strong> se $-\frac{c}{a} \lt 0$!</li>
  <li><strong>Spuria</strong> ($c = 0, b \neq 0$): $ax^2 + bx = 0 \implies x(ax + b) = 0$. Ha <strong>sempre</strong> due soluzioni reali distinte: $x_1 = 0$ e $x_2 = -\dfrac{b}{a}$ (per la legge di annullamento del prodotto!).</li>
</ul>

<h3>2. Equazioni complete e significato del discriminante $\Delta$</h3>
<p>La formula risolutiva nasce dal geniale trucco del <strong>completamento del quadrato</strong>. Al centro della formula compare la quantità $\Delta = b^2 - 4ac$ (<em>discriminante</em>), perché sta sotto radice quadrata e quindi <em>discrimina</em> i tre casi possibili in $\mathbb{R}$:</p>
<ul>
  <li><strong>$\Delta \gt 0$:</strong> $\sqrt{\Delta} \gt 0 \implies$ <strong>due soluzioni reali distinte</strong> $x_1 \neq x_2$. (La parabola taglia l'asse $x$ in due punti.)</li>
  <li><strong>$\Delta = 0$:</strong> $\sqrt{\Delta} = 0 \implies$ <strong>una soluzione reale doppia</strong> (coincidente) $x_1 = x_2 = -\dfrac{b}{2a}$. (La parabola è tangente all'asse $x$ nel vertice!)</li>
  <li><strong>$\Delta \lt 0$:</strong> $\sqrt{\Delta}$ non esiste in $\mathbb{R} \implies$ <strong>nessuna soluzione reale</strong> ($S = \varnothing$). (La parabola non tocca mai l'asse $x$.)</li>
</ul>

<h3>3. Le relazioni di Vieta: l'arma segreta del TOLC-I</h3>
<p>Quando l'equazione ha radici reali ($\Delta \ge 0$), la loro somma e il loro prodotto dipendono direttamente dai coefficienti senza bisogno di calcolare le singole radici! Questo permette sia di risolvere istantaneamente equazioni facili «a occhio» (trovare due numeri con somma $-b/a$ e prodotto $c/a$), sia di rispondere in 5 secondi a domande parametriche come «trova $k$ affinché il prodotto delle radici sia $4$» o «calcola $x_1^2 + x_2^2$».</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Equazione di secondo grado e discriminante</div>
  <p>Si chiama <strong>equazione di secondo grado</strong> in forma normale un'equazione del tipo $ax^2 + bx + c = 0$ con $a, b, c \in \mathbb{R}$ e $a \neq 0$. Il numero reale:</p>
  $$\Delta = b^2 - 4ac$$
  <p>si chiama <strong>discriminante</strong> dell'equazione.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Molteplicità e radici opposte / reciproche</div>
  <ul>
    <li>Quando $\Delta = 0$, la soluzione $x_0 = -\frac{b}{2a}$ ha <strong>molteplicità $2$</strong> (si conta due volte come $x_1 = x_2 = x_0$, poiché $ax^2+bx+c = a(x-x_0)^2$).</li>
    <li>Due radici sono <strong>opposte</strong> se $x_1 + x_2 = 0$ ($\iff b = 0$ e $\Delta \ge 0$).</li>
    <li>Due radici sono <strong>reciproche</strong> se $x_1 \cdot x_2 = 1$ ($\iff c = a$ e $\Delta \ge 0$).</li>
    <li>Due radici sono <strong>antireciproche</strong> se $x_1 \cdot x_2 = -1$ ($\iff c = -a$, in tal caso $\Delta = b^2 + 4a^2 \gt 0$ sempre!).</li>
  </ul>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Formula risolutiva completa e formula ridotta</div>
  <ul>
    <li><strong>Formula completa</strong> (con $\Delta = b^2 - 4ac \ge 0$):
    $$x_{1,2} = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}.$$</li>
    <li><strong>Formula ridotta</strong> (comodissima quando $b$ è <em>pari</em>, o comunque sostituibile sempre con $b/2$):
    $$\frac{\Delta}{4} = \left(\frac{b}{2}\right)^2 - ac, \qquad x_{1,2} = \frac{-\frac{b}{2} \pm \sqrt{\frac{\Delta}{4}}}{a}.$$</li>
  </ul>
</div>

<div class="formula-box">
  <div class="formula-box-title">Relazioni di Vieta e fattorizzazione (con $\Delta \ge 0$)</div>
  <ul>
    <li><strong>Somma delle radici:</strong> $\quad s = x_1 + x_2 = -\dfrac{b}{a}$.</li>
    <li><strong>Prodotto delle radici:</strong> $\quad p = x_1 \cdot x_2 = \dfrac{c}{a}$.</li>
    <li><strong>Equazione nota la somma $s$ e il prodotto $p$:</strong> $\quad x^2 - sx + p = 0$ (<em>attenzione al segno $-$ davanti a $s$!</em>).</li>
    <li><strong>Scomposizione del trinomio:</strong> $\quad ax^2 + bx + c = a(x - x_1)(x - x_2)$ (<em>non dimenticare il fattore $a$ davanti!</em>).</li>
    <li><strong>Somma dei quadrati delle radici:</strong> $\quad x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2 = \dfrac{b^2 - 2ac}{a^2}$.</li>
  </ul>
</div>

<div class="formula-box">
  <div class="formula-box-title">Regola di Cartesio (segno delle radici quando $\Delta \ge 0$)</div>
  <p>Leggendo in ordine i segni di $(a, b, c)$, ogni <em>variazione</em> (segni diversi) corrisponde a una radice <strong>positiva</strong>, ogni <em>permanenza</em> (segni uguali) a una radice <strong>negativa</strong>. (In alternativa usa semplicemente i segni di somma $s = -b/a$ e prodotto $p = c/a$: se $p \lt 0$ sono discordi; se $p \gt 0$ sono concordi col segno di $s$!)</p>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Formula risolutiva (metodo del completamento del quadrato)</div>
  <p>Partiamo da $ax^2 + bx + c = 0$ con $a \neq 0$. Dividiamo tutti i termini per $a$:</p>
  $$x^2 + \frac{b}{a}x + \frac{c}{a} = 0 \implies x^2 + \frac{b}{a}x = -\frac{c}{a}.$$
  <p>Per trasformare il primo membro nel quadrato di un binomio, osserviamo che $\frac{b}{a}x = 2 \cdot x \cdot \frac{b}{2a}$: aggiungiamo dunque $\left(\frac{b}{2a}\right)^2 = \frac{b^2}{4a^2}$ a entrambi i membri:</p>
  $$\left(x + \frac{b}{2a}\right)^2 = \frac{b^2}{4a^2} - \frac{c}{a} = \frac{b^2 - 4ac}{4a^2}.$$
  <p>Se $\Delta = b^2 - 4ac \ge 0$, estraiamo la radice quadrata (ricordando il $\pm$ e che $\sqrt{4a^2} = 2|a|$, già assorbito dal $\pm$):</p>
  $$x + \frac{b}{2a} = \pm \frac{\sqrt{b^2 - 4ac}}{2a} \implies x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}. \quad \square$$
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Relazioni di Vieta</div>
  <p>Siano $x_1 = \dfrac{-b + \sqrt{\Delta}}{2a}$ e $x_2 = \dfrac{-b - \sqrt{\Delta}}{2a}$ (con $\Delta \ge 0$). Sommando e moltiplicando:</p>
  <ul>
    <li>$x_1 + x_2 = \dfrac{-b + \sqrt{\Delta} - b - \sqrt{\Delta}}{2a} = \dfrac{-2b}{2a} = -\dfrac{b}{a}$.</li>
    <li>$x_1 \cdot x_2 = \dfrac{(-b)^2 - (\sqrt{\Delta})^2}{4a^2} = \dfrac{b^2 - (b^2 - 4ac)}{4a^2} = \dfrac{4ac}{4a^2} = \dfrac{c}{a}$. $\square$</li>
  </ul>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Risoluzione rapida delle tre equazioni incomplete</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Risolvi in $\mathbb{R}$: (a) $3x^2 - 12x = 0$; (b) $4x^2 - 9 = 0$; (c) $2x^2 + 10 = 0$.</p>
    <ol class="step-list">
      <li><strong>(a) Spuria:</strong> raccogliamo $3x$: $3x(x - 4) = 0 \implies x_1 = 0 \lor x_2 = 4$. (Zero $\Delta$ necessario!)</li>
      <li><strong>(b) Pura:</strong> isoliamo $x^2$: $x^2 = \dfrac{9}{4} \implies x = \pm\dfrac{3}{2}$.</li>
      <li><strong>(c) Pura con termine concorde:</strong> $x^2 = -5$. Un quadrato reale non può essere negativo: <strong>impossibile</strong> ($S = \varnothing$).</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Equazione completa con formula ridotta e fattorizzazione</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Risolvi $3x^2 - 8x + 4 = 0$ con la formula ridotta e scrivi la scomposizione del trinomio.</p>
    <ol class="step-list">
      <li>Qui $a = 3$, $b = -8$ (pari, quindi $b/2 = -4$), $c = 4$.</li>
      <li>Calcoliamo $\dfrac{\Delta}{4} = (-4)^2 - 3 \cdot 4 = 16 - 12 = 4 \gt 0$ (due radici reali distinte!).</li>
      <li>Applichiamo la formula ridotta:
      $$x_{1,2} = \frac{4 \pm \sqrt{4}}{3} = \frac{4 \pm 2}{3} \implies x_1 = \frac{2}{3}, \quad x_2 = 2.$$</li>
      <li>Scomposizione (ricordando il fattore $a = 3$!):
      $$3x^2 - 8x + 4 = 3\left(x - \frac{2}{3}\right)(x - 2) = (3x - 2)(x - 2).$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Problema parametrico con Vieta e condizione di realtà (TOLC-I)</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Data l'equazione $x^2 - (k + 1)x + k = 0$, determina per quali valori di $k \in \mathbb{R}$ l'equazione ammette due radici reali la cui somma dei quadrati vale $10$.</p>
    <ol class="step-list">
      <li><strong>Controlliamo prima il discriminante:</strong> $\Delta = (k+1)^2 - 4k = k^2 + 2k + 1 - 4k = k^2 - 2k + 1 = (k - 1)^2 \ge 0$ per <em>ogni</em> $k \in \mathbb{R}$! (Le radici esistono sempre!)</li>
      <li>Per Vieta: $x_1 + x_2 = k + 1$ e $x_1 x_2 = k$.</li>
      <li>Esprimiamo la somma dei quadrati:
      $$x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2 = (k + 1)^2 - 2k = k^2 + 1.$$</li>
      <li>Imponiamo $k^2 + 1 = 10 \implies k^2 = 9 \implies k = \pm 3$. (Entrambi accettabili poiché $\Delta \ge 0$ sempre!)</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 680 215" width="680" height="215" role="img" aria-label="Tre parabole y = ax^2+bx+c con a > 0 corrispondenti a Delta maggiore di 0, uguale a 0 e minore di 0">
    <text x="340" y="22" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#e6edf3" text-anchor="middle">Interpretazione geometrica del discriminante Δ (caso a &gt; 0, concavità verso l'alto)</text>

    <!-- Panel 1: Delta > 0 -->
    <g transform="translate(16, 36)">
      <rect x="0" y="0" width="204" height="164" rx="8" fill="rgba(88, 166, 255, 0.12)" stroke="#58a6ff" stroke-width="1.8"></rect>
      <text x="102" y="22" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#58a6ff" text-anchor="middle">Δ &gt; 0</text>
      <line x1="18" y1="104" x2="186" y2="104" stroke="#c9d1d9" stroke-width="1.8"></line>
      <path d="M 38 38 Q 102 190 166 38" fill="none" stroke="#58a6ff" stroke-width="2.8"></path>
      <circle cx="67" cy="104" r="4.5" fill="#e3b341"></circle>
      <circle cx="137" cy="104" r="4.5" fill="#e3b341"></circle>
      <text x="58" y="122" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#e3b341">x₁</text>
      <text x="142" y="122" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#e3b341">x₂</text>
      <text x="102" y="148" font-family="system-ui, sans-serif" font-size="11.5" fill="#c9d1d9" text-anchor="middle">2 radici reali distinte</text>
    </g>

    <!-- Panel 2: Delta = 0 -->
    <g transform="translate(238, 36)">
      <rect x="0" y="0" width="204" height="164" rx="8" fill="rgba(57, 197, 207, 0.11)" stroke="#39c5cf" stroke-width="1.8"></rect>
      <text x="102" y="22" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#39c5cf" text-anchor="middle">Δ = 0</text>
      <line x1="18" y1="104" x2="186" y2="104" stroke="#c9d1d9" stroke-width="1.8"></line>
      <path d="M 38 34 Q 102 174 166 34" fill="none" stroke="#39c5cf" stroke-width="2.8"></path>
      <circle cx="102" cy="104" r="4.5" fill="#e3b341"></circle>
      <text x="102" y="123" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#e3b341" text-anchor="middle">x₁ = x₂</text>
      <text x="102" y="148" font-family="system-ui, sans-serif" font-size="11.5" fill="#c9d1d9" text-anchor="middle">1 radice doppia (tangente)</text>
    </g>

    <!-- Panel 3: Delta < 0 -->
    <g transform="translate(460, 36)">
      <rect x="0" y="0" width="204" height="164" rx="8" fill="rgba(247, 129, 102, 0.12)" stroke="#f78166" stroke-width="1.8"></rect>
      <text x="102" y="22" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#f78166" text-anchor="middle">Δ &lt; 0</text>
      <line x1="18" y1="104" x2="186" y2="104" stroke="#c9d1d9" stroke-width="1.8"></line>
      <path d="M 42 30 Q 102 128 162 30" fill="none" stroke="#f78166" stroke-width="2.8"></path>
      <text x="102" y="124" font-family="system-ui, sans-serif" font-size="11" fill="#f78166" text-anchor="middle">nessuna intersezione</text>
      <text x="102" y="148" font-family="system-ui, sans-serif" font-size="11.5" fill="#c9d1d9" text-anchor="middle">0 radici reali (S = ∅)</text>
    </g>
  </svg>
  <div class="visual-caption">Figura 1 — Le soluzioni reali di $ax^2+bx+c=0$ sono esattamente le ascisse dei punti in cui la parabola $y=ax^2+bx+c$ incontra l'asse $x$. (Per $a \lt 0$ le parabole sono rivolte verso il basso ma i tre casi del $\Delta$ restano identici!)</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Dividere per $x$ in un'equazione spuria perdendo la soluzione $x = 0$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> da $x^2 = 5x$ semplificare la $x$ e scrivere solo $x = 5$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> si divide per $x$ senza controllare $x = 0$, cancellando una delle due soluzioni!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> porta tutto a sinistra e raccogli: $x(x - 5) = 0 \implies x_1 = 0 \lor x_2 = 5$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Dimenticare il doppio segno $\pm$ in un'equazione pura</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> da $x^2 = 16$ scrivere solo $x = 4$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> anche $(-4)^2 = 16$! Non confondere il valore di $\sqrt{16}$ (che è solo $+4$) con le soluzioni dell'equazione $x^2 = 16$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $x^2 = 16 \implies x = \pm\sqrt{16} = \pm 4$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Applicare Vieta dimenticando di verificare $\Delta \ge 0$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «In $x^2 - 2x + 5 = 0$ la somma delle radici reali è $2$ e il prodotto è $5$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> qui $\Delta = 4 - 20 = -16 \lt 0$: l'equazione <strong>non ha alcuna radice reale</strong>!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> nei quesiti sulle radici reali con parametri controlla sempre la condizione $\Delta \ge 0$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Sbagliare il segno in $s = -b/a$ o dimenticare il fattore $a$ nella scomposizione</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> scomporre $2x^2 - 5x + 2$ come $(x - 2)(x - 1/2)$ senza il $2$ davanti.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il prodotto $(x - 2)(x - 1/2) = x^2 - \frac{5}{2}x + 1$ è solo metà del polinomio originale!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> moltiplica sempre per $a$: $2(x - 2)(x - 1/2) = (x - 2)(2x - 1)$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>Equazioni incomplete: <strong>monomia</strong> ($ax^2=0 \to x=0$), <strong>pura</strong> ($x^2 = -c/a \to$ 2 opposte o nessuna), <strong>spuria</strong> ($x(ax+b)=0 \to x=0$ o $x=-b/a$; mai dividere per $x$!).</li>
    <li>Formula risolutiva: $x_{1,2} = \dfrac{-b \pm \sqrt{\Delta}}{2a}$ con $\Delta = b^2 - 4ac$ (ridotta: $\dfrac{-b/2 \pm \sqrt{(b/2)^2 - ac}}{a}$).</li>
    <li>$\Delta \gt 0$: 2 radici reali distinte; $\Delta = 0$: 1 radice doppia; $\Delta \lt 0$: nessuna radice reale.</li>
    <li><strong>Relazioni di Vieta</strong> (per $\Delta \ge 0$): $x_1 + x_2 = -b/a$, $\; x_1 \cdot x_2 = c/a$, $\; x_1^2 + x_2^2 = s^2 - 2p$.</li>
    <li>Scomposizione: $ax^2 + bx + c = a(x - x_1)(x - x_2)$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Risolvi in $\mathbb{R}$ le seguenti equazioni incomplete senza calcolare il discriminante:</p><ol><li>$5x^2 - 20 = 0$</li><li>$2x^2 + 7x = 0$</li><li>$3x^2 + 12 = 0$</li><li>$-4x^2 = 0$</li></ol>`,
      answer: String.raw`1) $x = \pm 2$; 2) $x = 0 \lor x = -\frac{7}{2}$; 3) $\varnothing$; 4) $x = 0$ (doppia).`,
      solution: String.raw`
<ol>
  <li>$x^2 = 4 \implies x = \pm 2$.</li>
  <li>$x(2x + 7) = 0 \implies x_1 = 0 \lor x_2 = -\frac{7}{2}$.</li>
  <li>$x^2 = -4$: impossibile in $\mathbb{R}$ ($S = \varnothing$).</li>
  <li>$x^2 = 0 \implies x = 0$ (soluzione doppia).</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Risolvi in $\mathbb{R}$ e poi scomponi i trinomi in fattori:</p><ol><li>$x^2 - 6x + 5 = 0$</li><li>$2x^2 + 5x - 3 = 0$</li></ol>`,
      answer: String.raw`1) $x_1 = 1,\; x_2 = 5$, $(x-1)(x-5)$; 2) $x_1 = -3,\; x_2 = \frac{1}{2}$, $(x+3)(2x-1)$.`,
      solution: String.raw`
<ol>
  <li>Formula ridotta ($b/2 = -3$): $\Delta/4 = 9 - 5 = 4 \implies x_{1,2} = 3 \pm 2$, cioè $x_1 = 1,\; x_2 = 5$. Scomposizione: $(x - 1)(x - 5)$.</li>
  <li>$\Delta = 25 - 4(2)(-3) = 25 + 24 = 49 \implies x_{1,2} = \dfrac{-5 \pm 7}{4}$, cioè $x_1 = -3,\; x_2 = \frac{1}{2}$. Scomposizione: $2(x + 3)\left(x - \frac{1}{2}\right) = (x + 3)(2x - 1)$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Determina per quale valore reale di $k$ l'equazione $kx^2 - 6x + 3 = 0$ ammette due soluzioni reali coincidenti (attenzione anche al caso $k = 0$!).</p>`,
      answer: String.raw`$k = 3$.`,
      solution: String.raw`
<ol>
  <li>Per avere un'equazione di <em>secondo grado</em> occorre $k \neq 0$ (per $k = 0$ diventa $-6x + 3 = 0$, che ha una sola soluzione semplice $x = 1/2$, non due coincidenti).</li>
  <li>Imponiamo $\Delta/4 = 0$: $(-3)^2 - k \cdot 3 = 0 \implies 9 - 3k = 0 \implies k = 3$.</li>
  <li>Verifica: per $k = 3$ l'equazione è $3x^2 - 6x + 3 = 3(x - 1)^2 = 0$, con radice doppia $x_1 = x_2 = 1$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Senza calcolare le soluzioni di $2x^2 - 7x + 4 = 0$, verifica che siano reali e determina il valore esatto di:</p><ol><li>$\dfrac{1}{x_1} + \dfrac{1}{x_2}$</li><li>$x_1^2 + x_2^2$</li></ol>`,
      answer: String.raw`1) $\frac{7}{4}$; 2) $\frac{33}{4}$.`,
      solution: String.raw`
<ol>
  <li>Controllo $\Delta$: $\Delta = (-7)^2 - 4(2)(4) = 49 - 32 = 17 \gt 0$ (due radici reali distinte e non nulle, poiché $c = 4 \neq 0$).</li>
  <li>Per Vieta: $s = x_1 + x_2 = \dfrac{7}{2}$ e $p = x_1 x_2 = \dfrac{4}{2} = 2$.</li>
  <li>$\dfrac{1}{x_1} + \dfrac{1}{x_2} = \dfrac{x_1 + x_2}{x_1 x_2} = \dfrac{7/2}{2} = \dfrac{7}{4}$.</li>
  <li>$x_1^2 + x_2^2 = s^2 - 2p = \left(\dfrac{7}{2}\right)^2 - 2(2) = \dfrac{49}{4} - 4 = \dfrac{49 - 16}{4} = \dfrac{33}{4}$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quante soluzioni reali distinte possiede l'equazione $x^2 - 4x = x(x - 4)$?</p>`,
      options: [
        { label: "A", text: "0 (impossibile)" },
        { label: "B", text: "1" },
        { label: "C", text: "2" },
        { label: "D", text: "4" },
        { label: "E", text: "Infinite (indeterminata)" }
      ],
      correctOption: "E",
      solution: String.raw`
<p>Sviluppiamo il secondo membro: $x(x - 4) = x^2 - 4x$. L'equazione diventa quindi:</p>
$$x^2 - 4x = x^2 - 4x \implies 0 = 0.$$
<p>Non è affatto un'equazione di secondo grado, ma un'<strong>identità</strong> verificata da ogni $x \in \mathbb{R}$: ha quindi <strong>infinite soluzioni</strong> (opzione <strong>E</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>C (2):</strong> errore di chi risolve solo il primo membro $x(x - 4) = 0$ ottenendo $0$ e $4$.</li>
    <li><strong>A (0):</strong> confonde $0 = 0$ (indeterminata) con $0 = c \neq 0$ (impossibile).</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Un'equazione di secondo grado ha come soluzioni $x_1 = -\dfrac{2}{3}$ e $x_2 = \dfrac{1}{2}$. Quale tra le seguenti può essere tale equazione?</p>`,
      options: [
        { label: "A", text: String.raw`$6x^2 + x - 2 = 0$` },
        { label: "B", text: String.raw`$6x^2 - x - 2 = 0$` },
        { label: "C", text: String.raw`$6x^2 + x + 2 = 0$` },
        { label: "D", text: String.raw`$6x^2 - x + 2 = 0$` },
        { label: "E", text: String.raw`$3x^2 + x - 1 = 0$` }
      ],
      correctOption: "A",
      solution: String.raw`
<p>Calcoliamo somma $s$ e prodotto $p$ delle due radici date:</p>
$$s = -\frac{2}{3} + \frac{1}{2} = \frac{-4 + 3}{6} = -\frac{1}{6}, \qquad p = \left(-\frac{2}{3}\right)\cdot\frac{1}{2} = -\frac{2}{6} = -\frac{1}{3}.$$
<p>Applichiamo la formula $x^2 - sx + p = 0$:</p>
$$x^2 + \frac{1}{6}x - \frac{1}{3} = 0.$$
<p>Moltiplicando per $6$ si ottiene <strong>$6x^2 + x - 2 = 0$</strong> (opzione <strong>A</strong>). Verifica: $(3x+2)(2x-1) = 6x^2 + x - 2 = 0$.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>B:</strong> errore di segno in $s$ (usa $x^2 + sx + p = 0$ invece di $x^2 - sx + p = 0$).</li>
    <li><strong>C e D:</strong> prodotto positivo ($+2/6$), ma due radici discordi hanno sempre prodotto negativo!</li>
    <li><strong>E:</strong> corrisponde a radici con prodotto $-1/3$ ma somma $-1/3 \neq -1/6$.</li>
  </ul>
</div>
`
    }
  ]
};
