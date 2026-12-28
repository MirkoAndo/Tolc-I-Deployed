window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m5-03"] = {
  id: "m5-03",
  sections: {
    intro: String.raw`
<p>Un'<strong>equazione razionale fratta</strong> è un'equazione in cui l'incognita $x$ compare in almeno un denominatore. Il suo pericolo principale è notissimo ai docenti del TOLC-I: dopo aver eliminato il denominatore comune si ottiene una normale equazione intera, ma alcune sue soluzioni possono <strong>annullare il denominatore originario</strong> (le cosiddette <em>soluzioni estranee</em> o <em>non accettabili</em>)!</p>
<p>Nel TOLC-I è un classico trovare equazioni fratte che «sembrano» avere due soluzioni ($x = 1$ e $x = 3$) ma una va scartata per le CE, trasformando magari l'equazione in <em>impossibile</em> quando l'unica soluzione del numeratore viola le CE!</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Scomporre sistematicamente tutti i denominatori e stabilire le <strong>condizioni di esistenza (CE)</strong> prima di eliminare il denominatore.</li>
  <li>Ridurre entrambi i membri allo stesso $\operatorname{mcm}$ e moltiplicare per esso sfruttando il secondo principio di equivalenza (reso lecito proprio dalle CE!).</li>
  <li>Risolvere l'equazione polinomiale risultante (di 1°, 2° grado o riducibile) e verificare esplicitamente l'accettabilità di ogni radice.</li>
  <li>Discutere equazioni fratte con parametro e riconoscere quando una radice «cade» su un valore vietato.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiede frazioni algebriche e CE (Lezione 3.6), equazioni di 1° grado (Lezione 4.1), di 2° grado (Lezione 4.2) e riducibili (Lezione 4.3).</p>
`,
    theory: String.raw`
<h3>1. Perché possiamo eliminare il denominatore nelle equazioni fratte (e non nelle disequazioni!)</h3>
<p>Quando tutte le frazioni sono ridotte allo stesso denominatore $D(x)$, l'equazione assume la forma $\dfrac{N(x)}{D(x)} = 0$. Una frazione vale zero <strong>se e solo se</strong> il suo numeratore vale zero <em>e</em> il suo denominatore è diverso da zero!</p>
<p>Pertanto, <strong>dopo</strong> aver scritto esplicitamente le condizioni di esistenza $D(x) \neq 0$, il denominatore comune è garantito diverso da zero su tutto il dominio residuo: il secondo principio di equivalenza ci autorizza quindi a moltiplicare entrambi i membri per $D(x)$ e ridurci a risolvere l'equazione intera $N(x) = 0$. (Vedremo nella prossima lezione 5.4 che nelle <em>disequazioni</em> questo è invece severamente vietato perché il segno di $D(x)$ può cambiare!)</p>

<h3>2. La procedura infallibile in 5 passi</h3>
<ol>
  <li>Porta tutti i termini a sinistra (se utile) e <strong>scomponi completamente</strong> tutti i denominatori (attenzione a fattori opposti come $2 - x = -(x - 2)$!).</li>
  <li>Calcola il $\operatorname{mcm}$ dei denominatori e <strong>scrivi subito le CE</strong> (ogni fattore del $\operatorname{mcm}$ posto $\neq 0$).</li>
  <li>Riduci l'intera equazione allo stesso denominatore $\operatorname{mcm}$ (facendo attenzione ai segni $-$ davanti alle frazioni!).</li>
  <li>Elimina il denominatore (lecito sotto le CE) e risolvi l'equazione polinomiale ottenuta $N(x) = 0$.</li>
  <li><strong>Confronta ogni soluzione con le CE:</strong> accetta quelle che le rispettano, <strong>scarta</strong> quelle che le violano. Se tutte le soluzioni vengono scartate, l'equazione è <strong>impossibile</strong> ($S = \varnothing$)!</li>
</ol>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Equazione razionale fratta</div>
  <p>Un'equazione è <strong>razionale fratta</strong> se contiene l'incognita almeno una volta al denominatore di una frazione algebrica. Ridotta in forma normale, si scrive:</p>
  $$\frac{N(x)}{D(x)} = 0$$
  <p>con $N(x), D(x)$ polinomi e $D(x)$ di grado $\ge 1$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Condizione di equivalenza e soluzione estranea</div>
  <p>Vale l'equivalenza logica fondamentale:</p>
  $$\frac{N(x)}{D(x)} = 0 \iff \begin{cases} N(x) = 0 \\ D(x) \neq 0. \end{cases}$$
  <p>Un valore $x_0$ che soddisfa $N(x_0) = 0$ ma viola le CE ($D(x_0) = 0$) si chiama <strong>soluzione estranea</strong> (o <em>non accettabile</em>) e deve essere escluso da $S$.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Regola rapida del prodotto in croce (solo per equazioni del tipo $\frac{A}{B} = \frac{C}{D}$)</div>
  $$\frac{A(x)}{B(x)} = \frac{C(x)}{D(x)} \iff \begin{cases} A(x)\cdot D(x) = B(x)\cdot C(x) \\ B(x) \neq 0 \;\land\; D(x) \neq 0. \end{cases}$$
  <p><em>Nota:</em> se un denominatore è un quadrato sempre positivo come $x^2 + 1$, la sua CE è sempre verificata su $\mathbb{R}$!</p>
</div>

<div class="formula-box">
  <div class="formula-box-title">Scorciatoia TOLC-I per equazioni fratte parametriche</div>
  <p>Se si chiede per quale parametro $k$ un'equazione fratta è <strong>impossibile</strong>, ricordati che esistono <strong>due</strong> possibili cause:</p>
  <ol>
    <li>L'equazione intera $N(x) = 0$ è già di per sé impossibile (es. $0\cdot x = c \neq 0$ oppure $\Delta \lt 0$);</li>
    <li><strong>OPPURE</strong> le soluzioni di $N(x) = 0$ coincidono proprio con un valore vietato dalle CE (vengono tutte scartate!).</li>
  </ol>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione — Perché $\dfrac{N(x)}{D(x)} = 0 \iff N(x) = 0 \;\land\; D(x) \neq 0$</div>
  <p>($\Rightarrow$) Se $\frac{N(x_0)}{D(x_0)} = 0$, innanzitutto la frazione deve esistere in $\mathbb{R}$, quindi $D(x_0) \neq 0$. Moltiplicando entrambi i membri per $D(x_0)$ si ottiene $N(x_0) = 0 \cdot D(x_0) = 0$.</p>
  <p>($\Leftarrow$) Viceversa, se $N(x_0) = 0$ e $D(x_0) \neq 0$, il rapporto $\frac{0}{D(x_0)}$ è ben definito e vale esattamente $0$. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Equazione fratta di 1° grado con soluzione estranea (diventa impossibile!)</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Risolvi in $\mathbb{R}$: $\dfrac{x}{x - 2} = \dfrac{2}{x - 2} + 3$.</p>
    <ol class="step-list">
      <li><strong>CE:</strong> $x - 2 \neq 0 \implies x \neq 2$.</li>
      <li>Moltiplichiamo tutti i termini per $(x - 2)$ (incluso il $3$!):
      $$x = 2 + 3(x - 2) \implies x = 2 + 3x - 6 \implies x - 3x = -4 \implies -2x = -4 \implies x = 2.$$</li>
      <li><strong>Controllo CE:</strong> $x = 2$ viola esattamente la CE $x \neq 2$! Va scartata.</li>
      <li><strong>Conclusione:</strong> l'equazione è <strong>impossibile</strong> ($S = \varnothing$).</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Equazione fratta di 2° grado con fattori opposti</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Risolvi in $\mathbb{R}$: $\dfrac{1}{x - 1} + \dfrac{2}{1 - x^2} = \dfrac{1}{x + 1}$.</p>
    <ol class="step-list">
      <li>Riscriviamo $1 - x^2 = -(x^2 - 1) = -(x - 1)(x + 1)$ per evitare segni scomodi:
      $$\frac{1}{x - 1} - \frac{2}{(x - 1)(x + 1)} = \frac{1}{x + 1}.$$</li>
      <li><strong>CE:</strong> $x \neq 1 \;\land\; x \neq -1$.</li>
      <li>Moltiplichiamo tutto per $\operatorname{mcm} = (x - 1)(x + 1)$:
      $$(x + 1) - 2 = (x - 1) \implies x - 1 = x - 1 \implies 0 = 0!$$</li>
      <li><strong>Attenzione alla risposta finale!</strong> Non scrivere «$\forall x \in \mathbb{R}$», perché occorre sempre rispettare le CE: l'equazione è <strong>indeterminata su $\mathbb{R}\setminus\{-1, 1\}$</strong>!</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Equazione fratta di 2° grado con una radice accettata e una scartata</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Risolvi in $\mathbb{R}$: $\dfrac{x^2 + 2}{x^2 - 4} - \dfrac{1}{x - 2} = \dfrac{1}{x + 2}$.</p>
    <ol class="step-list">
      <li>Scomponiamo $x^2 - 4 = (x - 2)(x + 2)$. <strong>CE:</strong> $x \neq 2 \;\land\; x \neq -2$.</li>
      <li>Moltiplichiamo tutto per $(x - 2)(x + 2)$:
      $$(x^2 + 2) - (x + 2) = x - 2 \implies x^2 + 2 - x - 2 = x - 2 \implies x^2 - 2x + 2 = 0.$$</li>
      <li>Controlliamo $\Delta/4 = (-1)^2 - 1\cdot 2 = 1 - 2 = -1 \lt 0$! Nessuna soluzione reale: <strong>$S = \varnothing$</strong>.</li>
      <li><em>Variante di controllo:</em> prova invece con $+x^2 - 2x$: se il numeratore diventasse $x^2 - 3x + 2 = (x-1)(x-2)$, dovresti accettare $x = 1$ e scartare $x = 2$!</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 700 185" width="700" height="185" role="img" aria-label="Diagramma di flusso in 5 passi per la risoluzione di equazioni razionali fratte">
    <text x="350" y="24" font-family="system-ui, sans-serif" font-size="14.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Algoritmo completo per le equazioni razionali fratte</text>

    <g font-family="system-ui, sans-serif" text-anchor="middle">
      <rect x="16" y="48" width="122" height="92" rx="8" fill="rgba(88, 166, 255, 0.12)" stroke="#58a6ff" stroke-width="2"></rect>
      <text x="77" y="72" font-size="12" font-weight="700" fill="#58a6ff">PASSO 1</text>
      <text x="77" y="94" font-size="11.5" fill="#e6edf3">Scomponi i</text>
      <text x="77" y="110" font-size="11.5" fill="#e6edf3">denominatori</text>
      <text x="77" y="126" font-size="10.5" fill="#9aa4b2">(gestisci opposti)</text>

      <line x1="138" y1="94" x2="154" y2="94" stroke="#c9d1d9" stroke-width="2"></line>

      <rect x="154" y="48" width="122" height="92" rx="8" fill="rgba(227, 179, 65, 0.20)" stroke="#e3b341" stroke-width="2"></rect>
      <text x="215" y="72" font-size="12" font-weight="700" fill="#e3b341">PASSO 2</text>
      <text x="215" y="94" font-size="11.5" font-weight="700" fill="#e3b341">Scrivi le CE</text>
      <text x="215" y="110" font-size="11.5" fill="#e6edf3">D(x) ≠ 0</text>
      <text x="215" y="126" font-size="10.5" fill="#9aa4b2">trova mcm</text>

      <line x1="276" y1="94" x2="292" y2="94" stroke="#c9d1d9" stroke-width="2"></line>

      <rect x="292" y="48" width="122" height="92" rx="8" fill="rgba(57, 197, 207, 0.11)" stroke="#39c5cf" stroke-width="2"></rect>
      <text x="353" y="72" font-size="12" font-weight="700" fill="#39c5cf">PASSO 3</text>
      <text x="353" y="94" font-size="11.5" fill="#e6edf3">Moltiplica tutto</text>
      <text x="353" y="110" font-size="11.5" fill="#e6edf3">per il mcm</text>
      <text x="353" y="126" font-size="10.5" fill="#9aa4b2">(elimina denom.)</text>

      <line x1="414" y1="94" x2="430" y2="94" stroke="#c9d1d9" stroke-width="2"></line>

      <rect x="430" y="48" width="122" height="92" rx="8" fill="rgba(88, 166, 255, 0.12)" stroke="#58a6ff" stroke-width="2"></rect>
      <text x="491" y="72" font-size="12" font-weight="700" fill="#58a6ff">PASSO 4</text>
      <text x="491" y="94" font-size="11.5" fill="#e6edf3">Risolvi N(x) = 0</text>
      <text x="491" y="110" font-size="11.5" fill="#e6edf3">(eq. intera)</text>
      <text x="491" y="126" font-size="10.5" fill="#9aa4b2">1°, 2° o riducibile</text>

      <line x1="552" y1="94" x2="568" y2="94" stroke="#c9d1d9" stroke-width="2"></line>

      <rect x="568" y="48" width="116" height="92" rx="8" fill="rgba(63, 185, 80, 0.12)" stroke="#3fb950" stroke-width="2"></rect>
      <text x="626" y="72" font-size="12" font-weight="700" fill="#3fb950">PASSO 5</text>
      <text x="626" y="94" font-size="11.5" font-weight="700" fill="#3fb950">Confronta CE!</text>
      <text x="626" y="110" font-size="11" fill="#e6edf3">scarta soluzioni</text>
      <text x="626" y="126" font-size="11" fill="#e6edf3">estranee</text>
    </g>

    <text x="350" y="166" font-family="system-ui, sans-serif" font-size="11.5" font-weight="600" fill="#f78166" text-anchor="middle">Attenzione: il Passo 5 è la trappola n° 1 del TOLC-I sulle equazioni fratte — non saltarlo mai!</text>
  </svg>
  <div class="visual-caption">Figura 1 — Flusso di risoluzione sicuro: ricorda che per le equazioni (non per le disequazioni!) si elimina il denominatore nel Passo 3 solo grazie alle CE del Passo 2.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Dimenticare di scartare le soluzioni vietate dalle CE</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> in $\dfrac{x^2 - 1}{x - 1} = 0$, scrivere $x = \pm 1$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> per $x = 1$ la frazione diventa $\frac{0}{0}$, che è priva di significato!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> CE: $x \neq 1$. Risolvendo $x^2 - 1 = 0$ otteniamo $x = 1$ (non accettabile) e $x = -1$ (accettabile). Unica soluzione: $S = \{-1\}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Scrivere $S = \mathbb{R}$ quando un'equazione fratta dà $0 = 0$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> se dopo aver tolto i denominatori si ottiene un'identità $0 = 0$, rispondere «vera per ogni $x \in \mathbb{R}$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> i valori esclusi dalle CE continuano a non essere soluzioni!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> scrivi sempre $\forall x \in \mathbb{R}$ esclusi i valori vietati dalle CE (es. $S = \mathbb{R}\setminus\{-1, 1\}$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Moltiplicare per il denominatore sbagliato nei segni opposti</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> prendere come $\operatorname{mcm}$ di $(x - 3)$ e $(3 - x)$ il prodotto $(x-3)(3-x)$, oppure sommarli senza cambiare segno.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> non sono fattori distinti, ma uno è l'opposto dell'altro!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> trasforma subito $+\dfrac{A}{3 - x}$ in $-\dfrac{A}{x - 3}$, usando come unico $\operatorname{mcm}$ semplicemente $(x - 3)$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere equazione fratta parametrica impossibile solo con $a = 0$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> in $\dfrac{x - k}{x - 2} = 0$, dire «ha sempre soluzione $x = k$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> se $k = 2$, l'unica soluzione del numeratore viola la CE $x \neq 2$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> per $k = 2$ l'equazione è <strong>impossibile</strong>; per $k \neq 2$ ha soluzione $x = k$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>$\dfrac{N(x)}{D(x)} = 0 \iff N(x) = 0 \;\land\; D(x) \neq 0$.</li>
    <li>Prima scomponi i denominatori (normalizza i fattori opposti!), poi scrivi le <strong>CE</strong>, solo dopo moltiplica per il $\operatorname{mcm}$.</li>
    <li>Controlla <strong>ogni</strong> soluzione ottenuta contro le CE: se viola anche una sola CE, va scartata!</li>
    <li>Se tutte le soluzioni vengono scartate, l'equazione è <strong>impossibile</strong> ($S = \varnothing$).</li>
    <li>Se $N(x) = 0$ si riduce a $0 = 0$, la soluzione è $\mathbb{R}$ <strong>privato dei valori vietati dalle CE</strong>.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Risolvi in $\mathbb{R}$ indicando chiaramente le CE:</p><p>$$\frac{3}{x - 1} - \frac{2}{x + 1} = \frac{4}{x^2 - 1}.$$</p>`,
      answer: String.raw`$x = -1$ viene scartata $\implies S = \varnothing$ (impossibile).`,
      solution: String.raw`
<ol>
  <li>$x^2 - 1 = (x - 1)(x + 1)$. CE: $x \neq 1 \land x \neq -1$.</li>
  <li>Moltiplichiamo per $(x - 1)(x + 1)$:
  $$3(x + 1) - 2(x - 1) = 4 \implies 3x + 3 - 2x + 2 = 4 \implies x + 5 = 4 \implies x = -1.$$</li>
  <li>Verifica CE: $x = -1$ viola la condizione $x \neq -1$! Va scartata. Risultato: <strong>impossibile</strong> ($S = \varnothing$).</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Risolvi in $\mathbb{R}$: $\dfrac{x}{x + 2} + \dfrac{2}{x - 2} = 1$.</p>`,
      answer: String.raw`$S = \varnothing$ (impossibile).`,
      solution: String.raw`
<ol>
  <li>CE: $x \neq -2 \land x \neq 2$.</li>
  <li>Moltiplichiamo tutto per $(x + 2)(x - 2) = x^2 - 4$:
  $$x(x - 2) + 2(x + 2) = x^2 - 4 \implies x^2 - 2x + 2x + 4 = x^2 - 4 \implies 4 = -4.$$</li>
  <li><em>Attenzione al segno!</em> Controlliamo: $x^2 + 4 = x^2 - 4 \implies 4 = -4$, che è <strong>falso</strong>! Dunque l'equazione è <strong>impossibile</strong> ($S = \varnothing$)!</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Risolvi in $\mathbb{R}$ l'equazione fratta di 2° grado:</p><p>$$\frac{x + 1}{x - 2} - \frac{3}{2 - x} = \frac{x^2}{x^2 - 4}.$$</p>`,
      answer: String.raw`$x = -\frac{4}{3}$.`,
      solution: String.raw`
<ol>
  <li>Normalizziamo il secondo termine: $-\dfrac{3}{2 - x} = +\dfrac{3}{x - 2}$. Scomponiamo $x^2 - 4 = (x - 2)(x + 2)$.</li>
  <li>CE: $x \neq 2 \land x \neq -2$.</li>
  <li>La somma a sinistra vale $\dfrac{x + 1 + 3}{x - 2} = \dfrac{x + 4}{x - 2}$. Moltiplichiamo entrambi i membri per $(x - 2)(x + 2)$:
  $$(x + 4)(x + 2) = x^2 \implies x^2 + 6x + 8 = x^2 \implies 6x = -8 \implies x = -\frac{4}{3}.$$</li>
  <li>Verifica CE: $-\frac{4}{3} \neq \pm 2$, quindi è accettabile! Soluzione: $S = \left\{-\dfrac{4}{3}\right\}$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Risolvi in $\mathbb{R}$: $\dfrac{1}{x} + \dfrac{1}{x - 3} = \dfrac{1}{2}$.</p>`,
      answer: String.raw`$x_1 = 1,\; x_2 = 6$.`,
      solution: String.raw`
<ol>
  <li>CE: $x \neq 0 \land x \neq 3$.</li>
  <li>Moltiplichiamo per $2x(x - 3)$:
  $$2(x - 3) + 2x = x(x - 3) \implies 4x - 6 = x^2 - 3x \implies x^2 - 7x + 6 = 0.$$</li>
  <li>Fattorizziamo: $(x - 1)(x - 6) = 0 \implies x_1 = 1,\; x_2 = 6$.</li>
  <li>Entrambe rispettano le CE ($0, 3$): $S = \{1, 6\}$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Qual è l'insieme delle soluzioni reali dell'equazione $\dfrac{x^2 - 3x + 2}{x^2 - 1} = 0$?</p>`,
      options: [
        { label: "A", text: String.raw`$\{1, 2\}$` },
        { label: "B", text: String.raw`$\{2\}$` },
        { label: "C", text: String.raw`$\{-1, 1, 2\}$` },
        { label: "D", text: String.raw`$\{-1, 2\}$` },
        { label: "E", text: String.raw`$\varnothing$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Imponiamo subito le CE: $x^2 - 1 \neq 0 \implies x \neq 1 \land x \neq -1$.</p>
<p>Uguagliamo a zero il numeratore: $x^2 - 3x + 2 = (x - 1)(x - 2) = 0 \implies x = 1 \lor x = 2$.</p>
<p>Confronto con le CE: $x = 1$ è <strong>vietata</strong> (va scartata!); $x = 2$ è accettabile. Dunque $S = \{2\}$ (opzione <strong>B</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($\{1, 2\}$):</strong> dimentica di scartare la soluzione estranea $x = 1$.</li>
    <li><strong>C e D:</strong> includono zeri del denominatore ($-1$ e $1$).</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Per quale valore reale di $k$ l'equazione fratta $\dfrac{2x - k}{x - 3} = 1$ risulta <strong>impossibile</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`$k = -3$` },
        { label: "B", text: String.raw`$k = 0$` },
        { label: "C", text: String.raw`$k = 3$` },
        { label: "D", text: String.raw`$k = 6$` },
        { label: "E", text: "Per nessun valore di $k$" }
      ],
      correctOption: "D",
      solution: String.raw`
<p>CE: $x \neq 3$. Moltiplichiamo entrambi i membri per $(x - 3)$:</p>
$$2x - k = x - 3 \implies x = k - 3.$$
<p>L'equazione intera avrebbe sempre la soluzione $x = k - 3$; essa diventa <strong>impossibile</strong> proprio quando questa soluzione cade sul valore escluso $x = 3$:</p>
$$k - 3 = 3 \implies k = 6!$$
<p><em>Verifica immediata:</em> per $k = 6$ l'equazione diventa $\dfrac{2x - 6}{x - 3} = 1 \implies \dfrac{2(x-3)}{x-3} = 1 \implies 2 = 1$, chiaramente <strong>impossibile</strong>! Risposta corretta: <strong>D ($k = 6$)</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>C ($k = 3$):</strong> dà $x = 0$, che è perfettamente accettabile (infatti $\frac{0-3}{0-3} = 1$!).</li>
    <li><strong>A ($k = -3$):</strong> dà $x = -6$, accettabile.</li>
  </ul>
</div>
`
    }
  ]
};
