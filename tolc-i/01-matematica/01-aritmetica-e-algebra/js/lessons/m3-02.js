window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m3-02"] = {
  id: "m3-02",
  sections: {
    intro: String.raw`
<p>I <strong>monomi</strong> sono gli elementi costitutivi («mattoni») di tutti i polinomi e di tutta l'algebra simbolica. Anche se sembrano un argomento semplice, nel TOLC-I richiedono precisione chirurgica su due aspetti: la <strong>distinzione tra addizione (solo monomi simili) e moltiplicazione (sempre possibile)</strong> e il calcolo esatto di <strong>grado, divisione, MCD e mcm</strong> con esponenti e coefficienti frazionari.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Riconoscere un monomio, ridurlo in forma normale e distinguerlo da espressioni che non sono monomi.</li>
  <li>Calcolare correttamente il grado rispetto a ciascuna lettera e il grado complessivo (incluso il caso del monomio nullo).</li>
  <li>Eseguire senza errori addizione algebrica, moltiplicazione, elevamento a potenza e divisione tra monomi.</li>
  <li>Determinare $\operatorname{MCD}$ e $\operatorname{mcm}$ tra due o più monomi, gestendo la convenzione sui coefficienti frazionari.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiede proprietà delle potenze (Lezione 2.1) e linguaggio del calcolo letterale (Lezione 3.1).</p>
`,
    theory: String.raw`
<h3>1. Che cos'è davvero un monomio?</h3>
<p>Un <strong>monomio</strong> è un'espressione algebrica in cui compaiono soltanto <strong>moltiplicazioni</strong> tra numeri e potenze di lettere con <strong>esponenti naturali</strong> ($0, 1, 2, 3, \dots$). Non possono esserci addizioni o sottrazioni tra termini, né variabili al denominatore (che corrispondono a esponenti negativi!), né variabili sotto segno di radice (esponenti frazionari!). Invece i <em>coefficienti numerici</em> possono essere qualunque numero reale: ad esempio $-\frac{3}{5}\sqrt{2}\,a^2 b$ è un monomio validissimo, mentre $\frac{2a}{b}$ e $3\sqrt{x}$ <strong>non</strong> lo sono.</p>

<h3>2. Forma normale e grado</h3>
<p>Un monomio è in <strong>forma normale</strong> quando è scritto come un unico coefficiente numerico seguito da potenze di lettere <em>tutte distinte</em> (tipicamente in ordine alfabetico). Ogni numero reale non nullo (es. $-7$) è un monomio di grado $0$ (perché $-7 = -7 x^0$). Il <strong>monomio nullo</strong> ($0$) non ha grado definito.</p>

<h3>3. Operazioni tra monomi: cosa è sempre possibile e cosa no</h3>
<ul>
  <li><strong>Addizione e sottrazione:</strong> è possibile ridurre il risultato in un unico monomio <em>solo se i monomi sono simili</em> (identica parte letterale!). Si sommano algebricamente i coefficienti e si lascia <strong>inalterata</strong> la parte letterale ($3x^2 + 5x^2 = 8x^2$, <strong>mai</strong> $8x^4$!).</li>
  <li><strong>Moltiplicazione e potenza:</strong> sono <em>sempre interne</em> nell'insieme dei monomi! Si moltiplicano i coefficienti e si sommano gli esponenti delle lettere uguali; nella potenza $(c x^p y^q)^n = c^n x^{pn} y^{qn}$ l'esponente $n$ agisce <strong>anche sul coefficiente</strong> $c$!</li>
  <li><strong>Divisione:</strong> il quoziente di due monomi è ancora un monomio <em>solo se il dividendo è divisibile per il divisore</em>, ossia se tutte le lettere del divisore compaiono nel dividendo con esponente maggiore o uguale (e il divisore non è nullo). Altrimenti si ottiene una <em>frazione algebrica</em>.</li>
</ul>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Monomio e forma normale</div>
  <p>Un <strong>monomio</strong> in forma normale è un'espressione del tipo $c \cdot x_1^{\alpha_1} x_2^{\alpha_2} \cdots x_k^{\alpha_k}$, dove $c \in \mathbb{R}$ è il <em>coefficiente numerico</em>, $x_1, \dots, x_k$ sono variabili distinte e $\alpha_1, \dots, \alpha_k \in \mathbb{N}$ sono esponenti naturali.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Grado di un monomio</div>
  <p>Dato un monomio <strong>non nullo</strong> in forma normale:</p>
  <ul>
    <li>Il <strong>grado rispetto a una lettera $x_i$</strong> è l'esponente $\alpha_i$ con cui quella lettera compare (se la lettera non compare, il grado rispetto ad essa è $0$).</li>
    <li>Il <strong>grado complessivo</strong> è la <strong>somma</strong> degli esponenti di tutte le lettere: $g = \alpha_1 + \alpha_2 + \dots + \alpha_k$.</li>
    <li>Il <strong>monomio nullo</strong> ($0$) non ha grado definito (convenzione standard).</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Monomi simili, opposti e uguali</div>
  <p>Due monomi in forma normale sono:</p>
  <ul>
    <li><strong>Simili</strong> se hanno esattamente la stessa <em>parte letterale</em> (stesse lettere con gli stessi esponenti).</li>
    <li><strong>Uguali</strong> se sono simili e hanno lo stesso coefficiente.</li>
    <li><strong>Opposti</strong> se sono simili e hanno coefficienti opposti (la loro somma è $0$).</li>
  </ul>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Regole operative sui monomi</div>
  <ul>
    <li><strong>Somma di monomi simili:</strong> $\quad a M + b M = (a + b) M$.</li>
    <li><strong>Prodotto:</strong> $\quad (a x^p y^q) \cdot (b x^r y^s) = (a \cdot b)\, x^{p+r} y^{q+s}$.</li>
    <li><strong>Potenza ($n \in \mathbb{N}$):</strong> $\quad (a x^p y^q)^n = a^n\, x^{p\cdot n} y^{q\cdot n}$.</li>
    <li><strong>Divisione ($b \neq 0$, con $p \ge r$ e $q \ge s$ per restare monomio):</strong> $\quad \dfrac{a x^p y^q}{b x^r y^s} = \dfrac{a}{b}\, x^{p-r} y^{q-s}$.</li>
    <li><strong>Grado del prodotto:</strong> $\quad \deg(M_1 \cdot M_2) = \deg(M_1) + \deg(M_2)$ (se $M_1, M_2 \neq 0$).</li>
    <li><strong>Grado della potenza:</strong> $\quad \deg(M^n) = n \cdot \deg(M)$ (se $M \neq 0$).</li>
  </ul>
</div>

<div class="formula-box">
  <div class="formula-box-title">Regole per $\operatorname{MCD}$ e $\operatorname{mcm}$ tra monomi</div>
  <ul>
    <li><strong>Parte letterale del $\operatorname{MCD}$:</strong> sole lettere <em>comuni</em> a tutti i monomi, ciascuna con il <em>minimo</em> esponente.</li>
    <li><strong>Parte letterale del $\operatorname{mcm}$:</strong> tutte le lettere <em>comuni e non comuni</em>, ciascuna con il <em>massimo</em> esponente.</li>
    <li><strong>Coefficiente numerico:</strong>
      <ul>
        <li>se tutti i coefficienti sono <strong>interi</strong>, si prende rispettivamente $\operatorname{MCD}$ e $\operatorname{mcm}$ dei loro valori assoluti (segno $+$);</li>
        <li>se almeno un coefficiente <strong>non è intero</strong> (frazione o irrazionale), per convenzione standard si pone coefficiente pari a <strong>$1$</strong> (perché ogni numero razionale non nullo divide ogni altro razionale!).</li>
      </ul>
    </li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Espressione</th>
        <th>È un monomio?</th>
        <th>Motivo / Grado</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>$-\dfrac{3}{4}a^2 b c^3$</td><td>Sì</td><td>Coefficiente razionale, esponenti in $\mathbb{N}$; grado $= 2+1+3 = 6$</td></tr>
      <tr><td>$5\sqrt{2}$</td><td>Sì</td><td>Costante non nulla; grado $= 0$</td></tr>
      <tr><td>$\dfrac{2x^3}{y}$</td><td>No</td><td>Variabile $y$ al denominatore (esponente $-1 \notin \mathbb{N}$)</td></tr>
      <tr><td>$3\sqrt{x}$</td><td>No</td><td>Variabile $x$ sotto radice (esponente $1/2 \notin \mathbb{N}$)</td></tr>
      <tr><td>$2x + y$</td><td>No</td><td>È una somma di monomi non simili (binomio)</td></tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Motivazione teorica — Perché si sommano solo i monomi simili</div>
  <p>La regola $3x^2 + 5x^2 = (3+5)x^2 = 8x^2$ non è una formula separata: è semplicemente la <strong>proprietà distributiva</strong> applicata al fattore comune $x^2$. Quando le parti letterali sono diverse (es. $3x^2 + 5x$), non è possibile estrarre la stessa potenza per ridurre l'espressione a un singolo monomio: il massimo raccoglimento possibile ($x(3x+5)$) lascia comunque un polinomio dentro parentesi. $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Motivazione teorica — Criterio di divisibilità tra monomi</div>
  <p>Un monomio non nullo $A = a\prod x_i^{\alpha_i}$ è divisibile (nell'insieme dei monomi) per $B = b\prod x_i^{\beta_i}$ ($b\neq 0$) se e solo se esiste un monomio $Q = q\prod x_i^{\gamma_i}$ (con $\gamma_i \in \mathbb{N}$) tale che $A = B \cdot Q$.</p>
  <p>Confrontando gli esponenti di ogni lettera $x_i$ deve valere $\alpha_i = \beta_i + \gamma_i$, da cui $\gamma_i = \alpha_i - \beta_i$. Affinché $\gamma_i$ appartenga a $\mathbb{N}$ ($\gamma_i \ge 0$), è necessario e sufficiente che $\alpha_i \ge \beta_i$ per ogni lettera $x_i$. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Espressione con potenze, prodotto, divisione e riduzione di termini simili</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Semplifica l'espressione $E = (-2a^2 b)^3 : (4a^4 b^2) - 3a^2 b \cdot (-a^0) + 5a^2 b$.</p>
    <ol class="step-list">
      <li>Sviluppiamo la potenza (ricordando di elevare al cubo anche il coefficiente $-2$!): $(-2a^2 b)^3 = -8a^6 b^3$.</li>
      <li>Eseguiamo la divisione: $(-8a^6 b^3) : (4a^4 b^2) = \frac{-8}{4}\, a^{6-4} b^{3-2} = -2a^2 b$.</li>
      <li>Semplifichiamo il secondo termine (con $a \neq 0$, $a^0 = 1$): $-3a^2 b \cdot (-1) = +3a^2 b$.</li>
      <li>I tre monomi ottenuti sono tutti simili ($a^2 b$):
      $$E = -2a^2 b + 3a^2 b + 5a^2 b = (-2 + 3 + 5)a^2 b = 6a^2 b.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Calcolo di MCD e mcm tra monomi (interi e frazionari)</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Calcola $\operatorname{MCD}$ e $\operatorname{mcm}$ di: (a) $12x^3 y^2 z$, $-18x^2 y^4$, $30x^4 y z^3$; (b) $\frac{2}{3}a^2 b$ e $\frac{4}{5}a b^3 c$.</p>
    <ol class="step-list">
      <li><strong>Parte (a) — coefficienti interi:</strong> $\operatorname{MCD}(12, 18, 30) = 6$; $\operatorname{mcm}(12, 18, 30) = 180$.
        <ul>
          <li>Lettere comuni (con min esponente): $x^2 y$ (la $z$ manca nel secondo monomio!). Quindi $\operatorname{MCD} = 6x^2 y$.</li>
          <li>Tutte le lettere (con max esponente): $x^4 y^4 z^3$. Quindi $\operatorname{mcm} = 180x^4 y^4 z^3$.</li>
        </ul>
      </li>
      <li><strong>Parte (b) — coefficienti frazionari:</strong> per convenzione poniamo coefficiente $= 1$.
        <ul>
          <li>$\operatorname{MCD} = ab$ (solo lettere comuni con minimo esponente).</li>
          <li>$\operatorname{mcm} = a^2 b^3 c$ (tutte le lettere con massimo esponente).</li>
        </ul>
      </li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Quesito sul grado con parametro e monomi simili</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Dato il monomio $M = \left(-\frac{1}{2}a^2 b^k\right)^3 \cdot (4ab^2)$, determina l'intero naturale $k$ affinché il grado complessivo di $M$ sia $18$.</p>
    <ol class="step-list">
      <li>Riduciamo $M$ in forma normale:
      $$M = \left(-\frac{1}{8}a^6 b^{3k}\right) \cdot (4ab^2) = -\frac{1}{2} a^7 b^{3k+2}.$$</li>
      <li>Calcoliamo il grado complessivo sommando gli esponenti di $a$ e $b$:
      $$\deg(M) = 7 + (3k + 2) = 3k + 9.$$</li>
      <li>Imponiamo $3k + 9 = 18 \implies 3k = 9 \implies k = 3$ (che è un numero naturale valido).</li>
      <li>Verifica: per $k = 3$ si ottiene $M = -\frac{1}{2}a^7 b^{11}$, il cui grado è $7 + 11 = 18$.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 680 180" width="680" height="180" role="img" aria-label="Anatomia visiva di un monomio in forma normale: segno, coefficiente, parte letterale e grado">
    <text x="340" y="26" font-family="system-ui, sans-serif" font-size="14.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Anatomia di un monomio in forma normale</text>

    <!-- Monomial boxes -->
    <rect x="135" y="54" width="120" height="62" rx="8" fill="rgba(247, 129, 102, 0.12)" stroke="#f78166" stroke-width="2"></rect>
    <text x="195" y="93" font-family="ui-monospace, monospace" font-size="28" font-weight="700" fill="#f78166" text-anchor="middle">−3/4</text>

    <rect x="267" y="54" width="90" height="62" rx="8" fill="rgba(88, 166, 255, 0.12)" stroke="#58a6ff" stroke-width="2"></rect>
    <text x="312" y="93" font-family="ui-monospace, monospace" font-size="28" font-weight="700" fill="#58a6ff" text-anchor="middle">a³</text>

    <rect x="369" y="54" width="82" height="62" rx="8" fill="rgba(88, 166, 255, 0.12)" stroke="#58a6ff" stroke-width="2"></rect>
    <text x="410" y="93" font-family="ui-monospace, monospace" font-size="28" font-weight="700" fill="#58a6ff" text-anchor="middle">b</text>

    <rect x="463" y="54" width="90" height="62" rx="8" fill="rgba(88, 166, 255, 0.12)" stroke="#58a6ff" stroke-width="2"></rect>
    <text x="508" y="93" font-family="ui-monospace, monospace" font-size="28" font-weight="700" fill="#58a6ff" text-anchor="middle">c²</text>

    <!-- Brackets below -->
    <line x1="135" y1="128" x2="255" y2="128" stroke="#f78166" stroke-width="2"></line>
    <text x="195" y="148" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#f78166" text-anchor="middle">Coefficiente numerico</text>
    <text x="195" y="164" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">(segno incluso)</text>

    <line x1="267" y1="128" x2="553" y2="128" stroke="#58a6ff" stroke-width="2"></line>
    <text x="410" y="148" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#58a6ff" text-anchor="middle">Parte letterale (b = b¹)</text>
    <text x="410" y="164" font-family="system-ui, sans-serif" font-size="11.5" font-weight="600" fill="#39c5cf" text-anchor="middle">Grado complessivo = 3 + 1 + 2 = 6</text>
  </svg>
  <div class="visual-caption">Figura 1 — Attenzione a non dimenticare l'esponente sottinteso $1$ sulle lettere prive di esponente scritto (qui $b = b^1$)!</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Dimenticare l'esponente $1$ nel calcolo del grado</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> dire che $5x^2 y$ ha grado $2$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la lettera $y$ senza esponente visibile equivale a $y^1$, quindi contribuisce con $+1$ al grado complessivo.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> il grado di $5x^2 y$ è $2 + 1 = 3$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Sommare gli esponenti quando si sommano monomi simili</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> $2x^3 + 3x^3 = 5x^6$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> gli esponenti si sommano nella <em>moltiplicazione</em>, non nell'addizione!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $2x^3 + 3x^3 = 5x^3$, mentre $2x^3 \cdot 3x^3 = 6x^6$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Non elevare a potenza il coefficiente numerico (o il suo segno)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> $(-3x^2)^2 = -3x^4$ oppure $(2a^3)^3 = 2a^9$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la potenza esterna agisce su <em>tutti</em> i fattori dentro la parentesi, coefficiente e segno inclusi!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $(-3x^2)^2 = (-3)^2 x^4 = 9x^4$ e $(2a^3)^3 = 2^3 a^9 = 8a^9$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere $2a^2 b$ e $2ab^2$ come monomi simili</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> $2a^2 b + 3ab^2 = 5a^2 b$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> hanno le stesse lettere, ma con <em>esponenti scambiati</em> ($a^2 b \neq a b^2$): non sono simili!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> lascia l'espressione invariata come binomio $2a^2 b + 3ab^2$ (al massimo raccogli $ab(2a + 3b)$).</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>Un monomio contiene solo prodotti di numeri reali e potenze di lettere con <strong>esponenti naturali</strong> ($\mathbb{N}$).</li>
    <li>Grado complessivo = somma di tutti gli esponenti letterali (inclusi gli $1$ sottintesi); i numeri $\neq 0$ hanno grado $0$; il monomio $0$ non ha grado.</li>
    <li><strong>Somma/sottrazione:</strong> solo tra monomi <em>simili</em>; la parte letterale resta identica.</li>
    <li><strong>Prodotto e potenza:</strong> sempre possibili; somma gli esponenti nel prodotto, moltiplicali nella potenza (ricorda di elevare anche segno e coefficiente!).</li>
    <li><strong>Divisione:</strong> dà un monomio solo se ogni lettera del divisore compare nel dividendo con esponente $\ge$.</li>
    <li><strong>MCD/mcm:</strong> lettere comuni con min esponente (MCD) / tutte le lettere con max esponente (mcm); coefficiente $= 1$ se ci sono coefficienti non interi.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Riduci in forma normale ciascun monomio e indicane il coefficiente, il grado rispetto a $x$ e il grado complessivo:</p><ol><li>$(-2x^2 y) \cdot \left(\dfrac{3}{4}xy^3\right)$</li><li>$\left(-\dfrac{1}{2}x^3 y z^2\right)^2$</li></ol>`,
      answer: String.raw`1) $-\frac{3}{2}x^3 y^4$ (coeff. $-\frac{3}{2}$, grado$_x = 3$, grado $= 7$); 2) $\frac{1}{4}x^6 y^2 z^4$ (coeff. $\frac{1}{4}$, grado$_x = 6$, grado $= 12$).`,
      solution: String.raw`
<ol>
  <li>Coefficiente: $(-2)\cdot\frac{3}{4} = -\frac{3}{2}$. Lettere: $x^{2+1} y^{1+3} = x^3 y^4$. Grado rispetto a $x$: $3$; grado complessivo: $3 + 4 = 7$.</li>
  <li>Coefficiente: $\left(-\frac{1}{2}\right)^2 = +\frac{1}{4}$. Lettere: $x^{3\cdot 2} y^{1\cdot 2} z^{2\cdot 2} = x^6 y^2 z^4$. Grado rispetto a $x$: $6$; grado complessivo: $6 + 2 + 4 = 12$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Semplifica la seguente espressione con monomi:</p><p>$$A = 3a^2 b - 5ab^2 + \frac{1}{2}a^2 b + 2ab^2 - \frac{7}{2}a^2 b.$$</p>`,
      answer: String.raw`$A = -3ab^2$.`,
      solution: String.raw`
<p>Raggruppiamo i monomi simili:</p>
<ul>
  <li>Termini in $a^2 b$: $\left(3 + \frac{1}{2} - \frac{7}{2}\right)a^2 b = (3 - 3)a^2 b = 0$.</li>
  <li>Termini in $ab^2$: $(-5 + 2)ab^2 = -3ab^2$.</li>
</ul>
<p>Risultato: $A = -3ab^2$.</p>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Semplifica (supponendo le variabili $\neq 0$):</p><p>$$B = \frac{(-3x^2 y^3)^2 \cdot (2xy)^3}{(-6x^3 y^4)^2}.$$</p>`,
      answer: String.raw`$B = 2xy$.`,
      solution: String.raw`
<ol>
  <li>Sviluppiamo le potenze:
    <ul>
      <li>$(-3x^2 y^3)^2 = 9x^4 y^6$</li>
      <li>$(2xy)^3 = 8x^3 y^3$</li>
      <li>$(-6x^3 y^4)^2 = 36x^6 y^8$</li>
    </ul>
  </li>
  <li>Numeratore: $(9\cdot 8)\, x^{4+3} y^{6+3} = 72 x^7 y^9$.</li>
  <li>Quoziente: $\dfrac{72}{36}\, x^{7-6} y^{9-8} = 2xy$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Determina $\operatorname{MCD}$ e $\operatorname{mcm}$ dei tre monomi $M_1 = 15a^4 b^2 c$, $M_2 = -25a^2 b^3$, $M_3 = 10a^3 b c^2$.</p>`,
      answer: String.raw`$\operatorname{MCD} = 5a^2 b$; $\operatorname{mcm} = 150a^4 b^3 c^2$.`,
      solution: String.raw`
<ol>
  <li>Coefficienti (in valore assoluto): $15 = 3\cdot 5$, $25 = 5^2$, $10 = 2\cdot 5$.
    Quindi $\operatorname{MCD}(15,25,10) = 5$ e $\operatorname{mcm}(15,25,10) = 2\cdot 3\cdot 5^2 = 150$.</li>
  <li>Parte letterale $\operatorname{MCD}$ (solo lettere comuni con minimo esponente): $a^2 b$ (la $c$ non è in $M_2$).</li>
  <li>Parte letterale $\operatorname{mcm}$ (tutte le lettere con massimo esponente): $a^4 b^3 c^2$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Qual è il risultato dell'operazione $\left(-\dfrac{1}{2}a^3 b^2\right)^3 : \left(\dfrac{1}{4}a^5 b^6\right)$ (con $a, b \neq 0$)?</p>`,
      options: [
        { label: "A", text: String.raw`$\dfrac{1}{2}a^4$` },
        { label: "B", text: String.raw`$-\dfrac{1}{2}a^4$` },
        { label: "C", text: String.raw`$-\dfrac{1}{32}a^4$` },
        { label: "D", text: String.raw`$-\dfrac{1}{2}a^4 b$` },
        { label: "E", text: String.raw`$-2a^4$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Calcoliamo la potenza del primo monomio:</p>
$$\left(-\frac{1}{2}a^3 b^2\right)^3 = -\frac{1}{8}a^9 b^6.$$
<p>Ora dividiamo per $\dfrac{1}{4}a^5 b^6$:</p>
$$\left(-\frac{1}{8} : \frac{1}{4}\right) a^{9-5} b^{6-6} = \left(-\frac{1}{8} \cdot 4\right) a^4 \cdot 1 = -\frac{1}{2}a^4.$$
<p>Risposta corretta: <strong>B</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> errore di segno nel cubo di $-\frac{1}{2}$.</li>
    <li><strong>C:</strong> moltiplica $-\frac{1}{8} \cdot \frac{1}{4}$ invece di dividere!</li>
    <li><strong>D:</strong> sbaglia $b^{6-6} = b^0 = 1$ scrivendo $b$.</li>
    <li><strong>E:</strong> inverte la frazione risultante ($-\frac{1}{2} \to -2$).</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Dati i monomi $M_1 = (2x^2 y)^k$ e $M_2 = (-3xy^3)^2$, per quale intero positivo $k$ il prodotto $M_1 \cdot M_2$ ha grado complessivo pari a $20$?</p>`,
      options: [
        { label: "A", text: "2" },
        { label: "B", text: "3" },
        { label: "C", text: "4" },
        { label: "D", text: "5" },
        { label: "E", text: "6" }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Usiamo le regole sul grado dei monomi (molto più rapide dell'espansione completa!):</p>
<ul>
  <li>$\deg(2x^2 y) = 2 + 1 = 3 \implies \deg(M_1) = 3k$.</li>
  <li>$\deg(-3xy^3) = 1 + 3 = 4 \implies \deg(M_2) = 2 \cdot 4 = 8$.</li>
  <li>$\deg(M_1 \cdot M_2) = \deg(M_1) + \deg(M_2) = 3k + 8$.</li>
</ul>
<p>Imponiamo $3k + 8 = 20 \implies 3k = 12 \implies k = 4$ (opzione <strong>C</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>E (6):</strong> si ottiene dimenticando l'esponente $1$ di $y$ in $M_1$ (calcolando $2k + 8 = 20$).</li>
    <li><strong>D (5):</strong> si ottiene dimenticando l'esponente $1$ di $x$ in $M_2$ ($3k + 6 = 20$, circa $4{,}67 \to 5$).</li>
  </ul>
</div>
`
    }
  ]
};
