window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m5-04"] = {
  id: "m5-04",
  sections: {
    intro: String.raw`
<p>Le <strong>disequazioni razionali fratte</strong> sono una vera prova di maturità algebrica e uno dei quesiti più frequenti nel TOLC-I. L'errore mortale — commesso persino da studenti esperti sotto stress — è <em>moltiplicare entrambi i membri per il denominatore</em> come se fosse un'equazione! Ma poiché non conosciamo a priori il segno del denominatore $D(x)$, eliminare $D(x)$ distrugge il verso della disequazione in metà della retta reale.</p>
<p>Il metodo corretto è universale, pulito e infallibile: ridurre alla <strong>forma normale $\dfrac{N(x)}{D(x)} \;\lesseqgtr\; 0$</strong>, studiare separatamente il segno di numeratore e denominatore (e di ciascun fattore) e leggere il risultato nella <strong>tabella dei segni</strong>, tenendo gli zeri del denominatore <em>sempre esclusi</em>.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Spiegare perché nelle disequazioni fratte non si può eliminare il denominatore contenente $x$ (salvo casi di segno costante garantito, come $x^2 + 1 \gt 0$).</li>
  <li>Ridurre qualsiasi disequazione fratta alla forma normale $\frac{N(x)}{D(x)} \lesseqgtr 0$ con un solo blocco frazionario.</li>
  <li>Costruire e leggere senza errori la tabella dei segni (pallino pieno per gli zeri del numeratore se $\le, \ge$; pallino <strong>sempre vuoto</strong> per gli zeri del denominatore!).</li>
  <li>Gestire rapidamente fattori sempre positivi (es. $x^2+4$), fattori con esponente pari (es. $(x-1)^2$) e disequazioni con parametro.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiede frazioni algebriche (Lezione 3.6), disequazioni di 1° e 2° grado (Lezione 5.1), sistemi di disequazioni (Lezione 5.2) ed equazioni fratte (Lezione 5.3).</p>
`,
    theory: String.raw`
<h3>1. Perché è vietato eliminare il denominatore $D(x)$</h3>
<p>Sappiamo che moltiplicare una disequazione per un numero <strong>positivo</strong> conserva il verso, mentre moltiplicare per un numero <strong>negativo</strong> lo inverte. Un denominatore contenente $x$ (come $x - 2$) è positivo per $x \gt 2$ ma negativo per $x \lt 2$: se lo cancellassimo, perderemmo tutti i valori in cui cambia segno! L'<em>unica</em> eccezione è quando $D(x)$ ha <strong>segno strettamente costante</strong> su tutto $\mathbb{R}$ (ad esempio $x^2 + 1 \gt 0$ sempre): in quel caso si sa con certezza che il verso resta invariato.</p>

<h3>2. La procedura rigorosa in 5 passi</h3>
<ol>
  <li><strong>Porta tutto al primo membro</strong> affinché il secondo membro sia <strong>$0$</strong>! (<em>Attenzione:</em> confrontare una frazione con $1$ o $2$ non permette di usare la regola dei segni!)</li>
  <li><strong>Riduci a un'unica frazione</strong> $\dfrac{N(x)}{D(x)} \lesseqgtr 0$ tramite denominatore comune e scomponi numeratore e denominatore in fattori semplici (di 1° o 2° grado).</li>
  <li><strong>Poni ciascun fattore $\gt 0$</strong> (o $\ge 0$ per il numeratore se c'è $\le$ o $\ge$):
    <ul>
      <li>Per il <strong>numeratore</strong>: $N_i(x) \gt 0$ (oppure $\ge 0$ se la disequazione è larga).</li>
      <li>Per il <strong>denominatore</strong>: <em>sempre strettamente</em> $D_j(x) \gt 0$ (perché gli zeri del denominatore non esistono mai!).</li>
    </ul>
  </li>
  <li><strong>Costruisci la tabella dei segni</strong> ordinando tutti gli zeri in senso crescente sulla retta reale, una riga per ciascun fattore (linea continua $= +$, tratteggiata $= -$). Calcola il segno del quoziente in ogni colonna con la regola dei segni (numero pari di «$-$» $\to +$; numero dispari di «$-$» $\to -$).</li>
  <li><strong>Scegli gli intervalli</strong> col segno richiesto dal verso della forma normale ($+$ se $\gt, \ge$; $-$ se $\lt, \le$) e controlla con cura pallini pieni e pallini vuoti!</li>
</ol>

<h3>3. La trappola dei quadrati $(x - a)^2$</h3>
<p>Un fattore con esponente pari $(x - a)^{2k}$ è <strong>sempre $\ge 0$</strong>: non cambia mai segno attraversando $x = a$! Quindi nella tabella dei segni non inverte il segno globale, ma <strong>il punto $x = a$ va comunque controllato</strong>: se sta al denominatore va sempre escluso; se sta al numeratore può essere incluso (se $\ge 0$ o $\le 0$) oppure escluso (se $\gt 0$ o $\lt 0$), e talvolta genera un <em>punto isolato</em> nella soluzione!</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Forma normale di una disequazione razionale fratta</div>
  <p>Una disequazione razionale fratta è in <strong>forma normale</strong> quando è scritta come:</p>
  $$\frac{N(x)}{D(x)} \gt 0, \qquad \frac{N(x)}{D(x)} \ge 0, \qquad \frac{N(x)}{D(x)} \lt 0, \qquad \frac{N(x)}{D(x)} \le 0$$
  <p>dove $N(x)$ e $D(x)$ sono polinomi e $D(x)$ non è identicamente nullo.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Tabella (quadro) dei segni</div>
  <p>È uno schema grafico sulla retta reale che riporta il segno ($+$ o $-$) di ciascun fattore di $N(x)$ e $D(x)$ negli intervalli delimitati da tutti i loro zeri reali, e ne deduce il segno complessivo della frazione tramite la regola dei segni del prodotto/quoziente.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Regola dei punti critici (pallino pieno vs pallino vuoto)</div>
  <div class="table-wrap">
    <table class="data-table">
      <thead>
        <tr>
          <th>Origine del punto critico $x_0$</th>
          <th>Disequazione stretta ($\lt, \gt$)</th>
          <th>Disequazione larga ($\le, \ge$)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Zero del <strong>numeratore</strong> ($N(x_0)=0,\; D(x_0)\neq 0$)</td>
          <td><strong>Escluso</strong> (pallino vuoto, $(\,)$)</td>
          <td><strong>Incluso</strong> (pallino pieno, $[\,]$)</td>
        </tr>
        <tr>
          <td>Zero del <strong>denominatore</strong> ($D(x_0)=0$)</td>
          <td><strong>SEMPRE ESCLUSO</strong> ($\circ$)</td>
          <td><strong>SEMPRE ESCLUSO</strong> ($\circ$)</td>
        </tr>
        <tr>
          <td>Zero di <strong>entrambi</strong> ($N(x_0)=D(x_0)=0$)</td>
          <td><strong>SEMPRE ESCLUSO</strong> ($\circ$)</td>
          <td><strong>SEMPRE ESCLUSO</strong> ($\circ$)</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<div class="formula-box">
  <div class="formula-box-title">Semplificazione dei fattori a segno costante</div>
  <ul>
    <li>Se compare un fattore <strong>sempre strettamente positivo</strong> (es. $x^2 + 1$, $x^2 + x + 1$), puoi rimuoverlo dal calcolo dei segni senza cambiare nulla!</li>
    <li>Se compare un fattore <strong>sempre negativo</strong> (es. $-x^2 - 1$), puoi rimuoverlo <strong>invertendo il verso</strong> della disequazione!</li>
    <li>Se compare un fattore con esponente <strong>dispari</strong> $(x - a)^{2k+1}$, ha esattamente lo stesso segno di $(x - a)$.</li>
  </ul>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Regola dei segni per il quoziente $\frac{N(x)}{D(x)}$</div>
  <p>Per ogni $x$ tale che $D(x) \neq 0$, si ha $D(x)^2 \gt 0$. Moltiplicando la disequazione $\dfrac{N(x)}{D(x)} \gt 0$ per la quantità strettamente positiva $D(x)^2$ (che conserva certamente il verso!), otteniamo l'equivalenza:</p>
  $$\frac{N(x)}{D(x)} \gt 0 \iff N(x) \cdot D(x) \gt 0.$$
  <p>Analogamente $\dfrac{N(x)}{D(x)} \lt 0 \iff N(x) \cdot D(x) \lt 0$. Ecco perché la regola dei segni per il quoziente coincide <em>esattamente</em> con quella per il prodotto (con la sola differenza che nel quoziente si devono escludere tutti gli zeri di $D(x)$!). $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Disequazione fratta elementare con confronto non nullo ($\le 1$)</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Risolvi in $\mathbb{R}$: $\dfrac{2x - 1}{x + 2} \le 1$.</p>
    <ol class="step-list">
      <li><strong>Non moltiplicare per $(x + 2)$!</strong> Portiamo l'$1$ a sinistra e facciamo denominatore comune:
      $$\frac{2x - 1}{x + 2} - 1 \le 0 \implies \frac{(2x - 1) - (x + 2)}{x + 2} \le 0 \implies \frac{x - 3}{x + 2} \le 0.$$</li>
      <li>Studiamo separatamente numeratore e denominatore:
        <ul>
          <li>$N \ge 0$: $x - 3 \ge 0 \implies x \ge 3$ ($3$ incluso, pallino pieno).</li>
          <li>$D \gt 0$: $x + 2 \gt 0 \implies x \gt -2$ ($-2$ <strong>sempre escluso</strong>, pallino vuoto!).</li>
        </ul>
      </li>
      <li>Segni nei tre intervalli:
        <ul>
          <li>$x \lt -2$: $(-) / (-) = +$</li>
          <li>$-2 \lt x \lt 3$: $(-) / (+) = -$</li>
          <li>$x \gt 3$: $(+) / (+) = +$</li>
        </ul>
      </li>
      <li>Vogliamo $\le 0$: intervallo centrale con $-2$ escluso e $3$ incluso $\implies S = (-2, 3]$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Disequazione fratta di 2° grado con quadrato al numeratore</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Risolvi in $\mathbb{R}$: $\dfrac{(x - 1)^2}{x^2 - 4} \le 0$.</p>
    <ol class="step-list">
      <li>Il numeratore $(x - 1)^2$ è sempre $\ge 0$ e si annulla in $x = 1$.</li>
      <li>Il denominatore $x^2 - 4 = (x - 2)(x + 2)$ è positivo per $x \lt -2 \lor x \gt 2$ e negativo per $-2 \lt x \lt 2$; si annulla in $x = \pm 2$ (esclusi!).</li>
      <li>Il quoziente è negativo ($-$) dove il denominatore è negativo, cioè $(-2, 2)$ (dove si trova anche $x = 1$, che dà $0$, già incluso!).</li>
      <li><em>E se il verso fosse $\ge 0$?</em> La soluzione sarebbe $(-\infty, -2) \cup (2, +\infty) \cup \mathbf{\{1\}}$! Il punto isolato $\{1\}$ è una trappola famosissima del TOLC-I!</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Disequazione fratta con fattore irriducibile sempre positivo (TOLC-I)</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Risolvi in $\mathbb{R}$: $\dfrac{x^2 + 2x + 5}{x^2 - 3x} \gt 0$.</p>
    <ol class="step-list">
      <li>Controlliamo il discriminante del numeratore: $\Delta/4 = 1^2 - 1\cdot 5 = -4 \lt 0$, con $a = 1 \gt 0$. Quindi $x^2 + 2x + 5$ è <strong>sempre strettamente positivo</strong> per ogni $x \in \mathbb{R}$!</li>
      <li>Il segno della frazione coincide dunque interamente con il segno del denominatore:
      $$x^2 - 3x \gt 0 \implies x(x - 3) \gt 0.$$</li>
      <li>Valori esterni (pallini vuoti): $x \lt 0 \lor x \gt 3$, cioè $S = (-\infty, 0) \cup (3, +\infty)$.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 680 215" width="680" height="215" role="img" aria-label="Tabella dei segni completa per l'Esempio 1: (x - 3) / (x + 2) <= 0">
    <text x="340" y="22" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#e6edf3" text-anchor="middle">Tabella dei segni dell'Esempio 1:  (x − 3) / (x + 2) ≤ 0</text>

    <!-- Main axis -->
    <line x1="120" y1="54" x2="620" y2="54" stroke="#c9d1d9" stroke-width="2"></line>
    <polygon points="626,54 616,49 616,59" fill="#c9d1d9"></polygon>

    <!-- Vertical dividers at -2 (x=270) and 3 (x=470) -->
    <g stroke="#30363d" stroke-width="1.5" stroke-dasharray="4,3">
      <line x1="270" y1="54" x2="270" y2="180"></line>
      <line x1="470" y1="54" x2="470" y2="180"></line>
    </g>

    <!-- Header numbers -->
    <g font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3" text-anchor="middle">
      <text x="270" y="44">−2</text>
      <text x="470" y="44">3</text>
    </g>

    <!-- Row 1: N = x - 3 -->
    <text x="108" y="88" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#58a6ff" text-anchor="end">N: x − 3 ≥ 0</text>
    <line x1="125" y1="84" x2="470" y2="84" stroke="#f78166" stroke-width="2.2" stroke-dasharray="7,5"></line>
    <line x1="470" y1="84" x2="615" y2="84" stroke="#3fb950" stroke-width="3"></line>
    <circle cx="470" cy="84" r="5" fill="#3fb950"></circle>
    <text x="195" y="77" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#f78166" text-anchor="middle">−</text>
    <text x="370" y="77" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#f78166" text-anchor="middle">−</text>
    <text x="542" y="77" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#3fb950" text-anchor="middle">+</text>

    <!-- Row 2: D = x + 2 -->
    <text x="108" y="124" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#39c5cf" text-anchor="end">D: x + 2 &gt; 0</text>
    <line x1="125" y1="120" x2="270" y2="120" stroke="#f78166" stroke-width="2.2" stroke-dasharray="7,5"></line>
    <line x1="270" y1="120" x2="615" y2="120" stroke="#3fb950" stroke-width="3"></line>
    <circle cx="270" cy="120" r="5" fill="#161b22" stroke="#f78166" stroke-width="2.5"></circle>
    <text x="195" y="113" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#f78166" text-anchor="middle">−</text>
    <text x="370" y="113" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#3fb950" text-anchor="middle">+</text>
    <text x="542" y="113" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#3fb950" text-anchor="middle">+</text>

    <!-- Highlight chosen region (-2, 3] -->
    <rect x="270" y="138" width="200" height="40" fill="rgba(88, 166, 255, 0.12)" stroke="#58a6ff" stroke-width="1.5" rx="4"></rect>

    <!-- Row 3: Quotient N/D -->
    <line x1="120" y1="138" x2="615" y2="138" stroke="#c9d1d9" stroke-width="1.4"></line>
    <text x="108" y="164" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="end">Segno N / D</text>
    <text x="195" y="165" font-family="system-ui, sans-serif" font-size="18" font-weight="700" fill="#3fb950" text-anchor="middle">+</text>
    <text x="270" y="164" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#f78166" text-anchor="middle">∄</text>
    <text x="370" y="165" font-family="system-ui, sans-serif" font-size="18" font-weight="700" fill="#58a6ff" text-anchor="middle">− (✓)</text>
    <text x="470" y="164" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#3fb950" text-anchor="middle">0</text>
    <text x="542" y="165" font-family="system-ui, sans-serif" font-size="18" font-weight="700" fill="#3fb950" text-anchor="middle">+</text>

    <text x="370" y="198" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#58a6ff" text-anchor="middle">Soluzione finale (≤ 0):  S = (−2, 3]</text>
  </svg>
  <div class="visual-caption">Figura 1 — Linea continua $= +$, linea tratteggiata $= -$. In $x = -2$ la frazione non esiste ($\nexists$, sempre escluso); in $x = 3$ la frazione vale $0$ (incluso perché il verso è $\le$).</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Eliminare il denominatore moltiplicando entrambi i membri per $D(x)$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> $\dfrac{1}{x} \lt 2 \implies 1 \lt 2x \implies x \gt \dfrac{1}{2}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> perde tutti i numeri negativi ($x \lt 0$), per i quali $\frac{1}{x}$ è negativo e quindi certamente $\lt 2$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> porta tutto a sinistra: $\dfrac{1 - 2x}{x} \lt 0 \implies S = (-\infty, 0) \cup \left(\frac{1}{2}, +\infty\right)$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Porre $D(x) \le 0$ o $N(x) \lt 0$ quando la forma normale è $\lt 0$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> per risolvere $\dfrac{x - 1}{x + 3} \lt 0$, imporre $\begin{cases} x - 1 \lt 0 \\ x + 3 \lt 0 \end{cases}$ e intersecare.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> se entrambi sono negativi, il loro quoziente è <em>positivo</em>!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> poni sempre convenzionalmente $N(x) \gt 0$ e $D(x) \gt 0$, poi nella tabella dei segni scegli gli intervalli con segno finale $-$!</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Includere uno zero del denominatore con il segno $\le$ o $\ge$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> risolvere $\dfrac{x - 1}{x + 3} \le 0$ scrivendo $S = [-3, 1]$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> in $x = -3$ si divide per zero!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> gli zeri del denominatore portano sempre la parentesi tonda (pallino vuoto): $S = (-3, 1]$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Ignorare gli zeri isolati provenienti da un quadrato $(x-a)^2$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> cancellare $(x - 2)^2$ da $\dfrac{(x - 2)^2}{x + 1} \ge 0$ e rispondere solo $x \gt -1$ (o se è $\dfrac{(x+3)^2}{x-1} \ge 0$, dimenticare $x = -3$!).</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> in $x = -3$ la frazione vale $0$, che soddisfa pienamente $\ge 0$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> prima di trascurare un quadrato $(x-a)^2$, annota se $x = a$ rende vera ($\ge, \le$) o falsa ($\gt, \lt$, oppure al denominatore) la disequazione originale!</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Mai moltiplicare</strong> una disequazione per un denominatore di segno variabile!</li>
    <li>Porta tutto a sinistra fino ad avere $\dfrac{N(x)}{D(x)} \lesseqgtr 0$ con un'unica frazione.</li>
    <li>Studia il segno ponendo ogni fattore di $N$ positivo ($\ge 0$ se $\le, \ge$; $\gt 0$ se $\lt, \gt$) e ogni fattore di $D$ <strong>strettamente positivo</strong> ($\gt 0$).</li>
    <li>Applica la <strong>regola dei segni</strong> nella tabella (mai l'intersezione da sistema!).</li>
    <li>Gli zeri di $D(x)$ sono <strong>sempre esclusi</strong> (pallino vuoto); controlla sempre eventuali punti isolati da fattori $(x-a)^2$.</li>
    <li>I fattori sempre positivi (es. $x^2 + k$ con $k \gt 0$) possono essere omessi senza cambiare nulla.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Risolvi in $\mathbb{R}$ le seguenti disequazioni fratte:</p><ol><li>$\dfrac{x + 3}{x - 1} \gt 0$</li><li>$\dfrac{2x - 4}{x + 3} \le 0$</li></ol>`,
      answer: String.raw`1) $(-\infty, -3) \cup (1, +\infty)$; 2) $(-3, 2]$.`,
      solution: String.raw`
<ol>
  <li>$N \gt 0 \implies x \gt -3$; $D \gt 0 \implies x \gt 1$. Quoziente positivo per valori esterni: $(-\infty, -3) \cup (1, +\infty)$.</li>
  <li>$N \ge 0 \implies x \ge 2$ (incluso); $D \gt 0 \implies x \gt -3$ (escluso!). Quoziente $\le 0$ nell'intervallo centrale: $(-3, 2]$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Risolvi in $\mathbb{R}$: $\dfrac{3}{x} \ge 1$.</p>`,
      answer: String.raw`$(0, 3]$.`,
      solution: String.raw`
<ol>
  <li>Portiamo tutto a sinistra: $\dfrac{3}{x} - 1 \ge 0 \implies \dfrac{3 - x}{x} \ge 0$.</li>
  <li>$N \ge 0: 3 - x \ge 0 \implies x \le 3$ ($3$ incluso).</li>
  <li>$D \gt 0: x \gt 0$ ($0$ escluso).</li>
  <li>Segni: per $x \lt 0$: $(+)/(-) = -$; per $0 \lt x \le 3$: $(+)/(+) = +$; per $x \gt 3$: $(-)/(+) = -$. Soluzione: $S = (0, 3]$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Risolvi in $\mathbb{R}$: $\dfrac{x^2 - 4}{x^2 - x - 6} \le 0$ (<em>attenzione a non semplificare perdendo il punto escluso!</em>).</p>`,
      answer: String.raw`$S = [2, 3)$.`,
      solution: String.raw`
<ol>
  <li>Scomponiamo numeratore e denominatore:
  $$\frac{(x - 2)(x + 2)}{(x - 3)(x + 2)} \le 0.$$</li>
  <li><strong>CE:</strong> $x \neq -2 \land x \neq 3$! (<em>Nota:</em> $(x + 2)$ compare sia sopra sia sotto, ma $-2$ va comunque escluso!)</li>
  <li>Sotto la condizione $x \neq -2$ possiamo semplificare $(x + 2)$ ottenendo:
  $$\frac{x - 2}{x - 3} \le 0 \qquad (x \neq -2).$$</li>
  <li>$N \ge 0 \implies x \ge 2$; $D \gt 0 \implies x \gt 3$. Segno $\le 0$ per $2 \le x \lt 3$.</li>
  <li>Poiché $-2$ non appartiene all'intervallo $[2, 3)$, la soluzione finale esatta è <strong>$S = [2, 3)$</strong>!</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Risolvi in $\mathbb{R}$ la disequazione con fattore doppio: $\dfrac{(x + 2)^2}{x - 3} \ge 0$.</p>`,
      answer: String.raw`$\{-2\} \cup (3, +\infty)$.`,
      solution: String.raw`
<ol>
  <li>Il numeratore $(x + 2)^2$ è positivo per ogni $x \neq -2$ e vale $0$ per $x = -2$.</li>
  <li>Poiché la disequazione ammette l'uguaglianza ($\ge 0$), il valore <strong>$x = -2$ è soluzione</strong> ($\frac{0}{-5} = 0 \ge 0$)!</li>
  <li>Per tutti gli altri $x \neq -2$, il numeratore è strettamente positivo, quindi il segno dipende solo dal denominatore: $x - 3 \gt 0 \implies x \gt 3$ ($3$ escluso!).</li>
  <li>Unendo il punto isolato otteniamo: <strong>$S = \{-2\} \cup (3, +\infty)$</strong>.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Qual è l'insieme delle soluzioni reali della disequazione $\dfrac{x^2 - 1}{x} \ge 0$?</p>`,
      options: [
        { label: "A", text: String.raw`$[-1, 0) \cup [1, +\infty)$` },
        { label: "B", text: String.raw`$[-1, 0] \cup [1, +\infty)$` },
        { label: "C", text: String.raw`$(-\infty, -1] \cup (0, 1]$` },
        { label: "D", text: String.raw`$(-1, 0) \cup (1, +\infty)$` },
        { label: "E", text: String.raw`$(-\infty, -1] \cup [1, +\infty)$` }
      ],
      correctOption: "A",
      solution: String.raw`
<p>Studiamo i segni di $N = x^2 - 1$ e $D = x$:</p>
<ul>
  <li>$N \ge 0$: $x \le -1 \lor x \ge 1$ ($-1$ e $1$ inclusi!).</li>
  <li>$D \gt 0$: $x \gt 0$ ($0$ escluso!).</li>
</ul>
<p>Quoziente sui quattro intervalli:</p>
<ul>
  <li>$x \lt -1$: $(+)/(-) = -$</li>
  <li>$-1 \le x \lt 0$: $(-)/(-) = +$ (o $0$ in $-1$)</li>
  <li>$0 \lt x \lt 1$: $(-)/(+) = -$</li>
  <li>$x \ge 1$: $(+)/(+) = +$ (o $0$ in $1$)</li>
</ul>
<p>Soluzione: <strong>$[-1, 0) \cup [1, +\infty)$</strong> (opzione <strong>A</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>B:</strong> include erroneamente $x = 0$ (zero del denominatore!).</li>
    <li><strong>C:</strong> sono gli intervalli dove la frazione è $\le 0$.</li>
    <li><strong>D:</strong> esclude gli zeri del numeratore $-1$ e $1$ nonostante il $\ge$.</li>
    <li><strong>E:</strong> errore di chi moltiplica per $x$ ignorandone il segno.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quanti numeri <strong>interi</strong> verificano la disequazione $\dfrac{x + 4}{x - 2} \lt 0$?</p>`,
      options: [
        { label: "A", text: "4" },
        { label: "B", text: "5" },
        { label: "C", text: "6" },
        { label: "D", text: "7" },
        { label: "E", text: "Infiniti" }
      ],
      correctOption: "B",
      solution: String.raw`
<p>$N \gt 0 \implies x \gt -4$; $D \gt 0 \implies x \gt 2$. Il quoziente è strettamente negativo nell'intervallo aperto $(-4, 2)$.</p>
<p>Elenchiamo tutti gli interi strettamente compresi tra $-4$ e $2$: $-3, -2, -1, 0, 1$. In totale sono esattamente <strong>5 numeri interi</strong> (opzione <strong>B</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>C (6):</strong> include uno dei due estremi ($-4$ o $2$).</li>
    <li><strong>D (7):</strong> include entrambi gli estremi ($[-4, 2]$).</li>
    <li><strong>A (4):</strong> dimentica lo $0$ nel conteggio!</li>
  </ul>
</div>
`
    }
  ]
};
