window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m3-05"] = {
  id: "m3-05",
  sections: {
    intro: String.raw`
<p>La <strong>scomposizione di un polinomio in fattori</strong> (o <em>fattorizzazione</em>) è la competenza algebrica con il più alto effetto leva di tutta la macroarea: senza di essa non si possono semplificare le frazioni algebriche, né trovare le condizioni di esistenza, né risolvere equazioni di grado superiore al secondo o studiare il segno delle disequazioni fratte.</p>
<p>Scomporre non significa indovinare una formula a caso, ma seguire un <strong>albero decisionale ordinato</strong>: dalla mossa sempre prioritaria (raccoglimento totale) fino a Ruffini. Seguendo questa sequenza, ogni polinomio fattorizzabile si apre sistematicamente.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Applicare il raccoglimento totale a fattor comune come primo controllo obbligatorio su qualsiasi polinomio.</li>
  <li>Riconoscere il raccoglimento parziale (a gruppi) nei polinomi con $4$ o $6$ termini.</li>
  <li>Sfruttare tutti i prodotti notevoli al contrario (differenza di quadrati, quadrato di binomio/trinomio, cubo di binomio, somma/differenza di cubi).</li>
  <li>Fattorizzare sia il trinomio speciale monico ($x^2 + sx + p$) sia il trinomio generale ($ax^2 + bx + c$ con $a \neq 1$).</li>
  <li>Scomporre polinomi di grado $\ge 3$ mediante il teorema delle radici razionali e la regola di Ruffini, controllando sempre se i fattori ottenuti sono ancora scomponibili.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiede $\operatorname{MCD}$ e scomposizione in fattori primi (Lezione 1.3), divisione e regola di Ruffini (Lezione 3.3) e prodotti notevoli (Lezione 3.4).</p>
`,
    theory: String.raw`
<h3>1. Che cos'è una scomposizione completa in fattori?</h3>
<p>Scomporre un polinomio in $\mathbb{R}$ significa riscriverlo come <strong>prodotto</strong> di due o più polinomi di grado inferiore (ciascuno non costante) che siano a loro volta <strong>irriducibili</strong> in $\mathbb{R}$. È l'esatto analogo di scomporre $60$ in $2^2 \cdot 3 \cdot 5$: fermarsi a $6 \cdot 10$ sarebbe corretto ma <em>incompleto</em>! Allo stesso modo, fermarsi a $x^4 - 1 = (x^2 - 1)(x^2 + 1)$ lascia incompleto il primo fattore: la scomposizione finale è $(x - 1)(x + 1)(x^2 + 1)$.</p>

<h3>2. L'ordine giusto delle tecniche (mai saltare il passo 1!)</h3>
<ol>
  <li><strong>Raccoglimento totale:</strong> estrai sempre il $\operatorname{MCD}$ di tutti i termini (coefficienti e lettere comuni). Riduce subito gradi e numeri!</li>
  <li><strong>Conta il numero di termini</strong> rimasti dentro parentesi:
    <ul>
      <li><strong>2 termini (binomio):</strong> controlla differenza di quadrati ($A^2 - B^2$), differenza di cubi ($A^3 - B^3$) o somma di cubi ($A^3 + B^3$). Ricorda che $A^2 + B^2$ è <em>irriducibile in $\mathbb{R}$</em>!</li>
      <li><strong>3 termini (trinomio):</strong> controlla prima se è un <em>quadrato di binomio</em> ($A^2 \pm 2AB + B^2$); altrimenti prova il <em>trinomio speciale</em> (somma e prodotto).</li>
      <li><strong>4 termini (quadrinomio):</strong> controlla se è un <em>cubo di binomio</em>; altrimenti prova il <em>raccoglimento parziale</em> a coppie ($2+2$) oppure differenza tra un quadrato di binomio e un quadrato ($3+1$)!</li>
      <li><strong>6 termini:</strong> controlla il quadrato di trinomio o il raccoglimento parziale ($3+3$ o $2+2+2$).</li>
    </ul>
  </li>
  <li><strong>Regola di Ruffini:</strong> se nessuna formula notevole funziona e il grado è $\ge 3$, cerca uno zero razionale $c = \pm\frac{p}{q}$ (dove $p \mid a_0$ e $q \mid a_n$) tale che $P(c) = 0$, poi dividi $P(x)$ per $(x - c)$.</li>
  <li><strong>Controllo finale:</strong> chiediti sempre «qualche fattore che ho ottenuto si può scomporre ancora?».</li>
</ol>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Polinomio riducibile e irriducibile in $\mathbb{R}$</div>
  <p>Un polinomio $P(x)$ di grado $\ge 1$ a coefficienti reali si dice:</p>
  <ul>
    <li><strong>Riducibile</strong> in $\mathbb{R}$ se può essere scritto come prodotto $P(x) = A(x)\cdot B(x)$ di due polinomi a coefficienti reali entrambi di grado $\ge 1$.</li>
    <li><strong>Irriducibile</strong> in $\mathbb{R}$ altrimenti. In particolare, tutti i polinomi di $1^\circ$ grado e tutti i polinomi di $2^\circ$ grado con discriminante $\Delta \lt 0$ (come $x^2 + 1$ o i falsi quadrati $x^2 \pm xy + y^2$) sono irriducibili in $\mathbb{R}$.</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Trinomio speciale (somma e prodotto)</div>
  <p>Un trinomio monico di secondo grado $x^2 + sx + p$ si scompone in $(x + m)(x + n)$ se e solo se esistono due numeri $m, n$ tali che:</p>
  $$m + n = s \qquad \text{e} \qquad m \cdot n = p.$$
  <p><em>Trucco sui segni:</em> se $p \gt 0$, $m$ e $n$ sono <strong>concordi</strong> (entrambi con il segno di $s$); se $p \lt 0$, $m$ e $n$ sono <strong>discordi</strong> (il maggiore in valore assoluto ha il segno di $s$).</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Tecnica del trinomio non monico $ax^2 + bx + c$ ($a \neq 1$)</div>
  <p>Cerca due numeri $m, n$ tali che:</p>
  $$m + n = b \qquad \text{e} \qquad m \cdot n = a \cdot c.$$
  <p>Poi riscrivi il termine centrale come $bx = mx + nx$ ed esegui un <strong>raccoglimento parziale</strong> a coppie:</p>
  $$ax^2 + mx + nx + c \quad \longrightarrow \quad \text{fattore comune tra } (1^\circ, 2^\circ) \text{ e } (3^\circ, 4^\circ).$$
  <p><em>Esempio lampo:</em> $2x^2 + 7x + 3$. Qui $a\cdot c = 6$ e $b = 7 \implies m = 6,\; n = 1$. Riscrivo: $2x^2 + 6x + x + 3 = 2x(x+3) + 1(x+3) = (2x+1)(x+3)$.</p>
</div>

<div class="formula-box">
  <div class="formula-box-title">Riepilogo formule di fattorizzazione</div>
  <ul>
    <li><strong>Raccoglimento totale:</strong> $\quad ka + kb + kc = k(a + b + c)$.</li>
    <li><strong>Differenza di quadrati:</strong> $\quad A^2 - B^2 = (A - B)(A + B)$.</li>
    <li><strong>Quadrato di binomio:</strong> $\quad A^2 \pm 2AB + B^2 = (A \pm B)^2$.</li>
    <li><strong>Cubo di binomio:</strong> $\quad A^3 \pm 3A^2 B + 3AB^2 \pm B^3 = (A \pm B)^3$.</li>
    <li><strong>Somma / Differenza di cubi:</strong> $\quad A^3 \pm B^3 = (A \pm B)(A^2 \mp AB + B^2)$.</li>
    <li><strong>Ruffini:</strong> se $P(c) = 0$, allora $P(x) = (x - c) \cdot Q(x)$.</li>
  </ul>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Regola del trinomio speciale $x^2 + sx + p = (x + m)(x + n)$</div>
  <p>Sviluppiamo il prodotto a secondo membro:</p>
  $$(x + m)(x + n) = x^2 + nx + mx + mn = x^2 + (m + n)x + m\cdot n.$$
  <p>Per il principio di identità dei polinomi, tale polinomio coincide con $x^2 + sx + p$ se e solo se $m + n = s$ e $m \cdot n = p$. $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Perché il trinomio $ax^2 + bx + c$ si spezza usando $m\cdot n = a\cdot c$</div>
  <p>Supponiamo che $ax^2 + bx + c$ si scomponga in $(px + q)(rx + t) = (pr)x^2 + (pt + qr)x + (qt)$. Poniamo $m = pt$ e $n = qr$. Allora:</p>
  $$m + n = pt + qr = b, \qquad m \cdot n = (pt)(qr) = (pr)(qt) = a \cdot c.$$
  <p>Il raccoglimento parziale ricostruisce esattamente la coppia di fattori originali: $prx^2 + ptx + qrx + qt = px(rx+t) + q(rx+t) = (px+q)(rx+t)$. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Raccoglimento totale + differenza di quadrati + trinomio speciale</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Scomponi completamente in fattori: (a) $3x^3 - 12x$; (b) $2x^2 - 10x - 12$.</p>
    <ol class="step-list">
      <li><strong>Parte (a):</strong> raccogliamo il fattore comune $3x$: $3x(x^2 - 4)$. Ora riconosciamo la differenza di quadrati: $x^2 - 4 = (x-2)(x+2)$. Risultato: $3x(x - 2)(x + 2)$.</li>
      <li><strong>Parte (b):</strong> raccogliamo prima il $2$! $2(x^2 - 5x - 6)$. Ora cerchiamo due numeri con somma $-5$ e prodotto $-6$: essendo $p \lt 0$ sono discordi; la coppia giusta è $m = -6$ e $n = +1$ (infatti $-6 + 1 = -5$ e $-6\cdot 1 = -6$). Risultato: $2(x - 6)(x + 1)$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Raccoglimento parziale e raggruppamento $(3+1)$</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Scomponi completamente: (a) $x^3 - 2x^2 - 9x + 18$; (b) $a^2 + 6a + 9 - b^2$.</p>
    <ol class="step-list">
      <li><strong>Parte (a) — $4$ termini, raggruppamento $2+2$:</strong>
        <ul>
          <li>Dai primi due raccogliamo $x^2$: $x^2(x - 2)$.</li>
          <li>Dagli ultimi due raccogliamo <strong>$-9$</strong> (per ottenere lo stesso segno in parentesi!): $-9(x - 2)$.</li>
          <li>Raccogliamo il binomio comune $(x - 2)$: $(x - 2)(x^2 - 9)$.</li>
          <li>Non fermiamoci! $x^2 - 9$ è una differenza di quadrati: <strong>$(x - 2)(x - 3)(x + 3)$</strong>.</li>
        </ul>
      </li>
      <li><strong>Parte (b) — $4$ termini, raggruppamento $3+1$:</strong> i primi tre termini formano il quadrato del binomio $(a + 3)^2$. Quindi abbiamo $(a + 3)^2 - b^2$, che è una differenza di quadrati:
      $$\big((a+3) - b\big)\big((a+3) + b\big) = (a - b + 3)(a + b + 3).$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Scomposizione di grado 3 con regola di Ruffini</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Scomponi completamente $P(x) = x^3 - 7x + 6$.</p>
    <ol class="step-list">
      <li>Non c'è fattor comune, né formula di cubo, né raccoglimento parziale evidente. Usiamo <strong>Ruffini</strong>!</li>
      <li>Il polinomio è monico, quindi cerchiamo zeri interi tra i divisori di $6$: $\{\pm 1, \pm 2, \pm 3, \pm 6\}$.</li>
      <li>Testiamo $x = 1$: $P(1) = 1 - 7 + 6 = 0$! Trovato subito: $(x - 1)$ è un fattore.</li>
      <li>Eseguiamo Ruffini su $[1,\; 0,\; -7,\; 6]$ con $c = 1$:
        <ul>
          <li>Abbasso $1$; $1\cdot 1 = 1 \to 0+1 = 1$; $1\cdot 1 = 1 \to -7+1 = -6$; $-6\cdot 1 = -6 \to 6-6 = 0$.</li>
        </ul>
        Quindi $P(x) = (x - 1)(x^2 + x - 6)$.</li>
      <li>Scomponiamo il trinomio speciale $x^2 + x - 6$: somma $+1$, prodotto $-6$ $\implies$ $+3$ e $-2$.</li>
      <li>Scomposizione completa: <strong>$P(x) = (x - 1)(x + 3)(x - 2)$</strong>.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 700 285" width="700" height="285" role="img" aria-label="Albero decisionale per scegliere la tecnica corretta di scomposizione di un polinomio">
    <text x="350" y="22" font-family="system-ui, sans-serif" font-size="14.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Albero decisionale per la scomposizione di polinomi</text>

    <!-- Step 1 -->
    <rect x="170" y="34" width="360" height="36" rx="6" fill="#58a6ff"></rect>
    <text x="350" y="57" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#0d1117" text-anchor="middle">1. C'è un fattore comune a TUTTI i termini? → Raccogli!</text>

    <line x1="350" y1="70" x2="350" y2="88" stroke="#c9d1d9" stroke-width="1.8"></line>

    <!-- Step 2 -->
    <rect x="200" y="88" width="300" height="32" rx="6" fill="#21262d" stroke="#c9d1d9" stroke-width="1.8"></rect>
    <text x="350" y="109" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="middle">2. Conta i termini nel fattore rimasto:</text>

    <!-- Branches to 2, 3, 4+ terms -->
    <line x1="250" y1="120" x2="118" y2="146" stroke="#c9d1d9" stroke-width="1.6"></line>
    <line x1="350" y1="120" x2="350" y2="146" stroke="#c9d1d9" stroke-width="1.6"></line>
    <line x1="450" y1="120" x2="582" y2="146" stroke="#c9d1d9" stroke-width="1.6"></line>

    <!-- 2 terms -->
    <rect x="18" y="146" width="200" height="82" rx="6" fill="rgba(88, 166, 255, 0.12)" stroke="#58a6ff" stroke-width="1.8"></rect>
    <text x="118" y="166" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#58a6ff" text-anchor="middle">2 TERMINI (binomio)</text>
    <text x="118" y="186" font-family="system-ui, sans-serif" font-size="11.5" fill="#e6edf3" text-anchor="middle">• A² − B² → (A−B)(A+B)</text>
    <text x="118" y="203" font-family="system-ui, sans-serif" font-size="11.5" fill="#e6edf3" text-anchor="middle">• A³ ± B³ → (A±B)(A²∓AB+B²)</text>
    <text x="118" y="220" font-family="system-ui, sans-serif" font-size="11" font-weight="600" fill="#f78166" text-anchor="middle">A² + B²: irriducibile in ℝ</text>

    <!-- 3 terms -->
    <rect x="242" y="146" width="216" height="82" rx="6" fill="rgba(57, 197, 207, 0.11)" stroke="#39c5cf" stroke-width="1.8"></rect>
    <text x="350" y="166" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#39c5cf" text-anchor="middle">3 TERMINI (trinomio)</text>
    <text x="350" y="186" font-family="system-ui, sans-serif" font-size="11.5" fill="#e6edf3" text-anchor="middle">• Quadrato binomio (A ± B)²</text>
    <text x="350" y="203" font-family="system-ui, sans-serif" font-size="11.5" fill="#e6edf3" text-anchor="middle">• Speciale x² + sx + p</text>
    <text x="350" y="220" font-family="system-ui, sans-serif" font-size="11.5" fill="#e6edf3" text-anchor="middle">• Generale ax² + bx + c (m·n=ac)</text>

    <!-- 4 terms -->
    <rect x="482" y="146" width="200" height="82" rx="6" fill="rgba(227, 179, 65, 0.12)" stroke="#e3b341" stroke-width="1.8"></rect>
    <text x="582" y="166" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e3b341" text-anchor="middle">4+ TERMINI</text>
    <text x="582" y="186" font-family="system-ui, sans-serif" font-size="11.5" fill="#e6edf3" text-anchor="middle">• Cubo di binomio (A ± B)³</text>
    <text x="582" y="203" font-family="system-ui, sans-serif" font-size="11.5" fill="#e6edf3" text-anchor="middle">• Raccoglimento parziale (2+2)</text>
    <text x="582" y="220" font-family="system-ui, sans-serif" font-size="11.5" fill="#e6edf3" text-anchor="middle">• Oppure (3+1): (A±B)² − C²</text>

    <!-- Fallback Ruffini + Final Check -->
    <line x1="118" y1="228" x2="118" y2="244" stroke="#8b949e" stroke-width="1.5"></line>
    <line x1="350" y1="228" x2="350" y2="244" stroke="#8b949e" stroke-width="1.5"></line>
    <line x1="582" y1="228" x2="582" y2="244" stroke="#8b949e" stroke-width="1.5"></line>
    <rect x="75" y="244" width="550" height="32" rx="6" fill="#1c2128" stroke="#c9d1d9" stroke-width="1.8"></rect>
    <text x="350" y="265" font-family="system-ui, sans-serif" font-size="12.2" font-weight="700" fill="#e6edf3" text-anchor="middle">3. Nessuna formula funziona (grado ≥ 3)? → RUFFINI   |   4. Controlla se i fattori sono ancora scomponibili!</text>
  </svg>
  <div class="visual-caption">Figura 1 — Sequenza operativa raccomandata per affrontare qualsiasi polinomio in modo metodico.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Fermarsi prima di completare la scomposizione</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> scrivere $x^4 - 16 = (x^2 - 4)(x^2 + 4)$ e fermarsi lì.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il fattore $x^2 - 4$ è ancora una differenza di quadrati!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> continua finché ogni fattore è irriducibile in $\mathbb{R}$: $(x - 2)(x + 2)(x^2 + 4)$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Dimenticare il $1$ nel raccoglimento totale</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> $3x^2 + 3x = 3x(x)$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> sviluppando $3x(x)$ si ottiene solo $3x^2$, il termine $+3x$ scompare!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> quando raccogli un intero termine, al suo posto in parentesi resta sempre $\pm 1$: $3x^2 + 3x = 3x(x + 1)$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Sbagliare i segni nel trinomio speciale con termine noto negativo</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> $x^2 - 5x - 6 = (x - 2)(x - 3)$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $(-2)\cdot(-3) = +6 \neq -6$! Una svista classicissima sotto pressione nel TOLC-I.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> verifica sempre sia la somma sia il prodotto (incluso il segno!): $x^2 - 5x - 6 = (x - 6)(x + 1)$ (infatti $-6\cdot 1 = -6$ e $-6 + 1 = -5$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Dimenticare di ri-includere il fattore comune o il segno nel risultato di Ruffini</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> se $P(x)$ si annulla in $x = -2$, scrivere $(x - 2)Q(x)$ invece di $(x + 2)Q(x)$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> se $c = -2$ è la radice, il fattore corrispondente è $x - (-2) = x + 2$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> sostituisci sempre mentalmente la radice nel fattore scritto: $x + 2$ si annulla proprio per $x = -2$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Regola numero 1:</strong> esegui sempre prima il <strong>raccoglimento totale</strong> (ricordando il $\pm 1$ quando raccogli un intero termine!).</li>
    <li>Per 2 termini: $A^2 - B^2$, $A^3 \pm B^3$ (mai $A^2 + B^2$ in $\mathbb{R}$).</li>
    <li>Per 3 termini: quadrato di binomio, trinomio speciale ($m+n=s,\; mn=p$) o metodo $ac$ per $a \neq 1$.</li>
    <li>Per 4 termini: cubo di binomio, raccoglimento parziale ($2+2$) oppure $(3+1)$ con differenza di quadrati.</li>
    <li>Se non basta, usa <strong>Ruffini</strong> testando le radici razionali $\pm p/q$ ($p \mid a_0,\; q \mid a_n$).</li>
    <li>Verifica sempre alla fine che <em>nessun fattore</em> sia ulteriormente scomponibile in $\mathbb{R}$ (e fai un controllo rapido sviluppando mentalmente il termine noto!).</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Scomponi completamente in fattori in $\mathbb{R}$:</p><ol><li>$6a^3 b - 12a^2 b^2 + 6ab^3$</li><li>$x^2 - 7x + 12$</li><li>$4x^2 - 9y^2$</li><li>$27a^3 - 8$</li></ol>`,
      answer: String.raw`1) $6ab(a-b)^2$; 2) $(x-3)(x-4)$; 3) $(2x-3y)(2x+3y)$; 4) $(3a-2)(9a^2+6a+4)$.`,
      solution: String.raw`
<ol>
  <li>Raccoglimento totale $6ab$: $6ab(a^2 - 2ab + b^2) = 6ab(a - b)^2$.</li>
  <li>Trinomio speciale: somma $-7$, prodotto $+12$ $\implies -3$ e $-4$: $(x - 3)(x - 4)$.</li>
  <li>Differenza di quadrati: $(2x)^2 - (3y)^2 = (2x - 3y)(2x + 3y)$.</li>
  <li>Differenza di cubi: $(3a)^3 - 2^3 = (3a - 2)(9a^2 + 6a + 4)$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Scomponi completamente mediante raccoglimento parziale:</p><ol><li>$ax - ay + 3x - 3y$</li><li>$x^3 + x^2 - 4x - 4$</li></ol>`,
      answer: String.raw`1) $(x-y)(a+3)$; 2) $(x+1)(x-2)(x+2)$.`,
      solution: String.raw`
<ol>
  <li>$a(x - y) + 3(x - y) = (x - y)(a + 3)$.</li>
  <li>$x^2(x + 1) - 4(x + 1) = (x + 1)(x^2 - 4) = (x + 1)(x - 2)(x + 2)$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Scomponi i seguenti trinomi non monici e il quadrinomio con raggruppamento $(3+1)$:</p><ol><li>$3x^2 - 5x - 2$</li><li>$x^2 - 4xy + 4y^2 - 9$</li></ol>`,
      answer: String.raw`1) $(3x+1)(x-2)$; 2) $(x-2y-3)(x-2y+3)$.`,
      solution: String.raw`
<ol>
  <li>Metodo $ac$: $a\cdot c = 3\cdot(-2) = -6$ e $b = -5$. I due numeri sono $m = -6$ e $n = +1$.
  $$3x^2 - 6x + x - 2 = 3x(x - 2) + 1(x - 2) = (3x + 1)(x - 2).$$</li>
  <li>I primi tre termini formano $(x - 2y)^2$:
  $$(x - 2y)^2 - 3^2 = (x - 2y - 3)(x - 2y + 3).$$</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Scomponi completamente in fattori il polinomio $P(x) = 2x^3 - 3x^2 - 8x + 12$ (puoi usare Ruffini oppure il raccoglimento parziale!).</p>`,
      answer: String.raw`$(2x - 3)(x - 2)(x + 2)$.`,
      solution: String.raw`
<p><strong>Via rapida (raccoglimento parziale):</strong></p>
$$x^2(2x - 3) - 4(2x - 3) = (2x - 3)(x^2 - 4) = (2x - 3)(x - 2)(x + 2).$$
<p><strong>Controllo con Ruffini:</strong> $P(2) = 16 - 12 - 16 + 12 = 0$; dividendo per $(x-2)$ si ottiene $2x^2 + x - 6 = (2x-3)(x+2)$. Stesso identico risultato!</p>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale delle seguenti è la scomposizione completa in $\mathbb{R}$ del polinomio $P(x) = x^4 - 5x^2 + 4$?</p>`,
      options: [
        { label: "A", text: String.raw`$(x^2 - 4)(x^2 - 1)$` },
        { label: "B", text: String.raw`$(x - 2)(x + 2)(x^2 + 1)$` },
        { label: "C", text: String.raw`$(x - 2)(x + 2)(x - 1)(x + 1)$` },
        { label: "D", text: String.raw`$(x^2 + 4)(x - 1)(x + 1)$` },
        { label: "E", text: String.raw`$(x - 2)^2(x - 1)^2$` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Poniamo provvisoriamente $t = x^2$: il polinomio diventa $t^2 - 5t + 4$, trinomio speciale con somma $-5$ e prodotto $+4$, cioè $(t - 4)(t - 1)$.</p>
<p>Tornando a $x$: $(x^2 - 4)(x^2 - 1)$. Scomponendo entrambe le differenze di quadrati otteniamo:</p>
$$(x - 2)(x + 2)(x - 1)(x + 1).$$
<p>Risposta corretta: <strong>C</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> scomposizione corretta ma <em>incompleta</em>! Il quesito chiede esplicitamente quella completa.</li>
    <li><strong>B e D:</strong> un segno $+$ al posto del $-$ genera un prodotto diverso dal polinomio originale (basta controllare il termine noto: $+4$ ma il coefficiente di $x^2$ diventa $-3$ o $+3$).</li>
    <li><strong>E:</strong> confonde la differenza di quadrati con il quadrato di binomio.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale dei seguenti polinomi è <strong>irriducibile</strong> in $\mathbb{R}$ (cioè non scomponibile in fattori di grado inferiore)?</p>`,
      options: [
        { label: "A", text: String.raw`$x^3 + 8$` },
        { label: "B", text: String.raw`$x^2 - 2$` },
        { label: "C", text: String.raw`$x^2 + 2x + 1$` },
        { label: "D", text: String.raw`$x^2 + 2x + 5$` },
        { label: "E", text: String.raw`$x^2 + 2x - 3$` }
      ],
      correctOption: "D",
      solution: String.raw`
<p>Un trinomio di secondo grado è irriducibile in $\mathbb{R}$ se e solo se il suo discriminante è negativo ($\Delta \lt 0$).</p>
<p>Per <strong>D</strong> ($x^2 + 2x + 5$): $\Delta = 2^2 - 4(1)(5) = 4 - 20 = -16 \lt 0$. In alternativa, completando il quadrato si ha $(x + 1)^2 + 4 \gt 0$ per ogni $x \in \mathbb{R}$, quindi non ha zeri reali ed è irriducibile in $\mathbb{R}$.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> somma di cubi $(x+2)(x^2 - 2x + 4)$ (riducibile!).</li>
    <li><strong>B:</strong> attenzione! In $\mathbb{Q}$ è irriducibile, ma in <strong>$\mathbb{R}$</strong> è $(x - \sqrt{2})(x + \sqrt{2})$!</li>
    <li><strong>C:</strong> quadrato di binomio $(x+1)^2$.</li>
    <li><strong>E:</strong> trinomio speciale $(x+3)(x-1)$.</li>
  </ul>
</div>
`
    }
  ]
};
