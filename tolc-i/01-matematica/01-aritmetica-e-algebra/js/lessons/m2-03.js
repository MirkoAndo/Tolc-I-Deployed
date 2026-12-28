window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m2-03"] = {
  id: "m2-03",
  sections: {
    intro: String.raw`
<p>Dopo aver definito le potenze con esponente intero e razionale, il passo decisivo è dare significato a espressioni come $2^{\sqrt{2}}$ o $e^x$ con $x \in \mathbb{R}$. Nasce così l'<strong>esponenziale</strong>, uno degli oggetti più potenti della matematica moderna: descrive la crescita di popolazioni, il decadimento radioattivo, l'interesse composto e costituisce il presupposto diretto dei <strong>logaritmi</strong> (Lezione 2.4).</p>
<p>Nel TOLC-I gli esponenziali sono protagonisti di quesiti su proprietà algebriche, confronti tra numeri reali, positività garantita ($a^x \gt 0$ sempre!) e cambio del verso delle disuguaglianze quando la base è compresa tra $0$ e $1$.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Comprendere perché per definire l'esponenziale reale $a^x$ si impone $a \gt 0$ (e $a \neq 1$ per evitare il caso degenere costante).</li>
  <li>Padroneggiare le proprietà algebriche degli esponenziali con esponente reale.</li>
  <li>Distinguere il comportamento <strong>strettamente crescente</strong> ($a \gt 1$) da quello <strong>strettamente decrescente</strong> ($0 \lt a \lt 1$).</li>
  <li>Confrontare rapidamente potenze con basi maggiori e minori di $1$ e conoscere il ruolo del numero di Nepero $e \approx 2{,}71828$.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiede proprietà delle potenze intere (Lezione 2.1) e potenze a esponente razionale/radicali (Lezione 2.2).</p>
`,
    theory: String.raw`
<h3>1. Estensione agli esponenti reali</h3>
<p>Sappiamo calcolare $2^q$ per ogni esponente razionale $q \in \mathbb{Q}$. Ma come calcolare $2^{\sqrt{2}}$? Poiché $\sqrt{2} = 1{,}41421356\dots$, possiamo approssimarlo con una successione crescente di razionali ($1{,}4;\; 1{,}41;\; 1{,}414;\; \dots$) e calcolare $2^{1{,}4},\; 2^{1{,}41},\; 2^{1{,}414},\; \dots$. Grazie alla <em>completezza</em> di $\mathbb{R}$, questa successione si avvicina a un unico numero reale positivo che chiamiamo $2^{\sqrt{2}}$.</p>

<h3>2. Perché si richiede $a \gt 0$ e $a \neq 1$</h3>
<p>Le restrizioni sulla base non sono arbitrarie:</p>
<ul>
  <li>Se $a \lt 0$, già per esponenti razionali come $x = \frac{1}{2}$ si avrebbe $(-2)^{1/2} = \sqrt{-2}$, privo di significato in $\mathbb{R}$.</li>
  <li>Se $a = 0$, non esistono $0^0$ né $0^{-1}$, quindi non possiamo far variare $x$ su tutto $\mathbb{R}$.</li>
  <li>Se $a = 1$, si ha $1^x = 1$ per ogni $x \in \mathbb{R}$: una funzione costante, quindi <em>non invertibile</em> (per cui non esisterà il logaritmo in base $1$!).</li>
</ul>
<p>Per ogni base $a \gt 0$ (con $a \neq 1$), la funzione esponenziale $f(x) = a^x$ è invece definita su <strong>tutto $\mathbb{R}$</strong> e assume valori <strong>strettamente positivi</strong>: $a^x \gt 0$ per qualunque $x \in \mathbb{R}$, anche quando $x$ è negativo o enorme in modulo negativo!</p>

<h3>3. Monotonia: lo spartiacque è $a = 1$</h3>
<p>Il comportamento di $a^x$ cambia drasticamente a seconda che la base sia maggiore o minore di $1$:</p>
<ul>
  <li><strong>Se $a \gt 1$</strong> (es. $2^x$, $e^x$, $10^x$): la funzione è <strong>strettamente crescente</strong>. Esponente più grande $\Rightarrow$ potenza più grande! Il verso della disuguaglianza si <strong>conserva</strong>.</li>
  <li><strong>Se $0 \lt a \lt 1$</strong> (es. $(1/2)^x$, $(0{,}3)^x$): la funzione è <strong>strettamente decrescente</strong>. Esponente più grande $\Rightarrow$ potenza più piccola! Il verso della disuguaglianza si <strong>inverte</strong>.</li>
</ul>
<p>In tutti i casi il grafico passa per il punto fisso $(0, 1)$ (perché $a^0 = 1$) e ha l'asse $x$ ($y = 0$) come asintoto orizzontale (si avvicina indefinitamente a $0$ senza mai toccarlo né scendere sotto).</p>
<p>Un caso di importanza straordinaria in matematica e scienze è la base $e = 2{,}7182818\dots$ (<strong>numero di Nepero</strong> o di Eulero), un numero irrazionale compreso tra $2$ e $3$: poiché $e \gt 1$, l'esponenziale naturale $e^x$ è strettamente crescente.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Funzione esponenziale</div>
  <p>Fissata una base $a \in \mathbb{R}$ con $a \gt 0$ e $a \neq 1$, la <strong>funzione esponenziale</strong> di base $a$ è la funzione:</p>
  $$f : \mathbb{R} \to (0, +\infty), \qquad f(x) = a^x.$$
  <p>Il suo dominio è tutto $\mathbb{R}$; il suo insieme immagine (codominio effettivo) è $(0, +\infty)$, ossia $a^x \gt 0$ sempre.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Il numero di Nepero $e$</div>
  <p>Il numero di Nepero $e$ è una costante matematica irrazionale (trascendente) che vale circa:</p>
  $$e \approx 2{,}71828 \qquad (2 \lt e \lt 3).$$
  <p>La funzione $f(x) = e^x$ (spesso scritta $\exp(x)$) è detta <strong>funzione esponenziale naturale</strong>.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Funzione strettamente crescente / decrescente e iniettiva</div>
  <ul>
    <li>$f$ è <strong>strettamente crescente</strong> se $x_1 \lt x_2 \implies f(x_1) \lt f(x_2)$.</li>
    <li>$f$ è <strong>strettamente decrescente</strong> se $x_1 \lt x_2 \implies f(x_1) \gt f(x_2)$.</li>
    <li>Entrambe implicano che $f$ è <strong>iniettiva</strong>: $a^{x_1} = a^{x_2} \iff x_1 = x_2$ (per $a \gt 0, a \neq 1$).</li>
  </ul>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Proprietà algebriche per esponenti reali ($\forall a, b \gt 0,\; \forall x, y \in \mathbb{R}$)</div>
  <ul>
    <li>$a^x \cdot a^y = a^{x+y}$ $\qquad$ e $\qquad$ $\dfrac{a^x}{a^y} = a^{x-y}$</li>
    <li>$(a^x)^y = a^{x\cdot y}$ $\qquad$ e $\qquad$ $a^{-x} = \dfrac{1}{a^x} = \left(\dfrac{1}{a}\right)^x$</li>
    <li>$(a \cdot b)^x = a^x \cdot b^x$ $\qquad$ e $\qquad$ $\left(\dfrac{a}{b}\right)^x = \dfrac{a^x}{b^x}$</li>
    <li><strong>Positività assoluta:</strong> $a^x \gt 0$ per ogni $x \in \mathbb{R}$.</li>
    <li><strong>Valori notevoli:</strong> $a^0 = 1$, $\; a^1 = a$, $\; a^{-1} = \frac{1}{a}$.</li>
  </ul>
</div>

<div class="formula-box">
  <div class="formula-box-title">Regole di uguaglianza e disuguaglianza (monotonia)</div>
  <ul>
    <li><strong>Uguaglianza (per ogni $a \gt 0, a \neq 1$):</strong> $\quad a^x = a^y \iff x = y$.</li>
    <li><strong>Base $a \gt 1$ (conserva il verso):</strong> $\quad a^x \lt a^y \iff x \lt y$.</li>
    <li><strong>Base $0 \lt a \lt 1$ (INVERTE il verso):</strong> $\quad a^x \lt a^y \iff x \gt y$.</li>
    <li><strong>Stesso esponente, basi positive $a \lt b$:</strong>
      <ul>
        <li>se $x \gt 0$: $\quad a^x \lt b^x$ (si conserva il verso).</li>
        <li>se $x \lt 0$: $\quad a^x \gt b^x$ (si inverte il verso!).</li>
      </ul>
    </li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Proprietà</th>
        <th>Caso $a \gt 1$ (es. $2^x$)</th>
        <th>Caso $0 \lt a \lt 1$ (es. $(1/2)^x$)</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>Dominio / Immagine</td><td>$\mathbb{R} \;/\; (0, +\infty)$</td><td>$\mathbb{R} \;/\; (0, +\infty)$</td></tr>
      <tr><td>Intersezione asse $y$</td><td>$(0, 1)$</td><td>$(0, 1)$</td></tr>
      <tr><td>Intersezione asse $x$</td><td>Nessuna ($a^x$ non è mai $0$)</td><td>Nessuna ($a^x$ non è mai $0$)</td></tr>
      <tr><td>Andamento</td><td>Strettamente crescente</td><td>Strettamente decrescente</td></tr>
      <tr><td>Per $x \gt 0$</td><td>$a^x \gt 1$</td><td>$0 \lt a^x \lt 1$</td></tr>
      <tr><td>Per $x \lt 0$</td><td>$0 \lt a^x \lt 1$</td><td>$a^x \gt 1$</td></tr>
      <tr><td>Simmetria</td><td colspan="2">I grafici di $a^x$ e $(1/a)^x = a^{-x}$ sono simmetrici rispetto all'asse $y$.</td></tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Monotonia crescente per $a \gt 1$ e decrescente per $0 \lt a \lt 1$</div>
  <p>Supponiamo $x \lt y$, così che $h = y - x \gt 0$. Confrontiamo $a^y$ e $a^x$ calcolandone il rapporto (lecito perché $a^x \gt 0$):</p>
  $$\frac{a^y}{a^x} = a^{y-x} = a^h.$$
  <ul>
    <li><strong>Se $a \gt 1$:</strong> essendo $h \gt 0$, si ha $a^h \gt 1$. Moltiplicando entrambi i membri per $a^x \gt 0$ otteniamo $a^y \gt a^x$. La funzione è dunque strettamente crescente.</li>
    <li><strong>Se $0 \lt a \lt 1$:</strong> essendo $h \gt 0$, si ha $0 \lt a^h \lt 1$. Moltiplicando entrambi i membri per $a^x \gt 0$ otteniamo $a^y \lt a^x$. La funzione è dunque strettamente decrescente. $\square$</li>
  </ul>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Perché i grafici di $a^x$ e $(1/a)^x$ sono simmetrici rispetto all'asse $y$</div>
  <p>Sia $f(x) = a^x$ e $g(x) = \left(\frac{1}{a}\right)^x$. Applicando le proprietà delle potenze otteniamo:</p>
  $$g(x) = (a^{-1})^x = a^{-x} = f(-x).$$
  <p>Sostituire $x$ con $-x$ in qualsiasi funzione riflette geometricamente il suo grafico rispetto all'asse delle ordinate ($y$). Pertanto $(1/2)^x$ si ottiene semplicemente ribaltando $2^x$ attorno all'asse $y$. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Confronto di esponenziali con basi diverse e minori di 1</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Confronta senza calcolatrice le coppie (a) $\left(\frac{1}{2}\right)^5$ e $\left(\frac{1}{2}\right)^3$; (b) $(0{,}25)^{-2}$ e $2^3$.</p>
    <ol class="step-list">
      <li><strong>Coppia (a):</strong> la base è $\frac{1}{2} \in (0, 1)$, quindi la funzione è <strong>decrescente</strong>. Poiché $5 \gt 3$, il verso si inverte: $\left(\frac{1}{2}\right)^5 \lt \left(\frac{1}{2}\right)^3$ (infatti $\frac{1}{32} \lt \frac{1}{8}$).</li>
      <li><strong>Coppia (b):</strong> riscriviamo $0{,}25 = \frac{1}{4} = 2^{-2}$. Quindi $(0{,}25)^{-2} = (2^{-2})^{-2} = 2^4$. Ora le basi sono uguali a $2 \gt 1$ (crescente): poiché $4 \gt 3$, si ha $2^4 \gt 2^3$, cioè $(0{,}25)^{-2} \gt 2^3$ ($16 \gt 8$).</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Semplificazione di espressioni esponenziali con esponenti irrazionali</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Semplifica $E = \dfrac{\left(2^{\sqrt{3}}\right)^{\sqrt{3}} \cdot 4^{1 - \sqrt{2}}}{2^{5 - 2\sqrt{2}}}$.</p>
    <ol class="step-list">
      <li>Applichiamo la potenza di potenza al primo fattore: $\left(2^{\sqrt{3}}\right)^{\sqrt{3}} = 2^{\sqrt{3}\cdot\sqrt{3}} = 2^3$.</li>
      <li>Riduciamo $4$ in base $2$: $4^{1 - \sqrt{2}} = (2^2)^{1 - \sqrt{2}} = 2^{2 - 2\sqrt{2}}$.</li>
      <li>Sommando gli esponenti al numeratore: $2^{3 + 2 - 2\sqrt{2}} = 2^{5 - 2\sqrt{2}}$.</li>
      <li>Dividendo per il denominatore identico: $E = \dfrac{2^{5 - 2\sqrt{2}}}{2^{5 - 2\sqrt{2}}} = 2^0 = 1$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Crescita esponenziale applicata (emivita / raddoppio)</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Una coltura batterica raddoppia il numero di individui ogni $3$ ore. Se all'istante iniziale ($t = 0$) sono presenti $500$ batteri, quanti batteri saranno presenti dopo $12$ ore? E quale formula descrive la popolazione $N(t)$ dopo $t$ ore?</p>
    <ol class="step-list">
      <li>Il numero di intervalli di raddoppio in $t$ ore è $\dfrac{t}{3}$.</li>
      <li>La legge esponenziale è $N(t) = 500 \cdot 2^{t/3}$.</li>
      <li>Per $t = 12$ ore si ha $\dfrac{12}{3} = 4$ raddoppi: $N(12) = 500 \cdot 2^4 = 500 \cdot 16 = 8000$ batteri.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 680 280" width="680" height="280" role="img" aria-label="Grafici cartesiani di y = 2^x e y = (1/2)^x a confronto">
    <!-- Grid (origin at 340, 232; scale x=70px/unit, y=28px/unit) -->
    <g stroke="#262c36" stroke-width="1">
      <line x1="130" y1="22" x2="130" y2="245"></line>
      <line x1="200" y1="22" x2="200" y2="245"></line>
      <line x1="270" y1="22" x2="270" y2="245"></line>
      <line x1="410" y1="22" x2="410" y2="245"></line>
      <line x1="480" y1="22" x2="480" y2="245"></line>
      <line x1="550" y1="22" x2="550" y2="245"></line>
      <line x1="95" y1="204" x2="585" y2="204"></line>
      <line x1="95" y1="176" x2="585" y2="176"></line>
      <line x1="95" y1="120" x2="585" y2="120"></line>
      <line x1="95" y1="64" x2="585" y2="64"></line>
    </g>

    <!-- Axes -->
    <line x1="90" y1="232" x2="595" y2="232" stroke="#c9d1d9" stroke-width="2"></line>
    <polygon points="602,232 591,227 591,237" fill="#c9d1d9"></polygon>
    <text x="610" y="236" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#c9d1d9">x</text>

    <line x1="340" y1="255" x2="340" y2="18" stroke="#c9d1d9" stroke-width="2"></line>
    <polygon points="340,12 335,23 345,23" fill="#c9d1d9"></polygon>
    <text x="350" y="22" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#c9d1d9">y</text>

    <!-- Curve y = 2^x (blue): x=-3->228.5, -2->225, -1->218, 0->204, 1->176, 2->120, 2.8->36 -->
    <path d="M 130 228.5 C 175 227.5, 225 225, 270 218 C 305 212, 325 208, 340 204 C 370 194, 392 186, 410 176 C 440 156, 462 140, 480 120 C 505 88, 520 56, 535 28" fill="none" stroke="#58a6ff" stroke-width="3"></path>

    <!-- Curve y = (1/2)^x (teal): mirrored around x=340 -->
    <path d="M 550 228.5 C 505 227.5, 455 225, 410 218 C 375 212, 355 208, 340 204 C 310 194, 288 186, 270 176 C 240 156, 218 140, 200 120 C 175 88, 160 56, 145 28" fill="none" stroke="#39c5cf" stroke-width="3"></path>

    <!-- Key points -->
    <circle cx="340" cy="204" r="5" fill="#e3b341"></circle>
    <circle cx="410" cy="176" r="4" fill="#58a6ff"></circle>
    <circle cx="480" cy="120" r="4" fill="#58a6ff"></circle>
    <circle cx="270" cy="176" r="4" fill="#39c5cf"></circle>
    <circle cx="200" cy="120" r="4" fill="#39c5cf"></circle>

    <!-- Labels -->
    <text x="540" y="54" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#58a6ff">y = 2ˣ  (a &gt; 1)</text>
    <text x="540" y="72" font-family="system-ui, sans-serif" font-size="11.5" fill="#58a6ff">crescente</text>
    <text x="140" y="54" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#39c5cf" text-anchor="end">y = (1/2)ˣ</text>
    <text x="140" y="72" font-family="system-ui, sans-serif" font-size="11.5" fill="#39c5cf" text-anchor="end">decrescente</text>
    <text x="352" y="199" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e3b341">(0, 1)</text>

    <!-- Axis ticks -->
    <g font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">
      <text x="130" y="250">-3</text>
      <text x="200" y="250">-2</text>
      <text x="270" y="250">-1</text>
      <text x="332" y="250">0</text>
      <text x="410" y="250">1</text>
      <text x="480" y="250">2</text>
      <text x="550" y="250">3</text>
    </g>
    <g font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="end">
      <text x="334" y="180">2</text>
      <text x="334" y="124">4</text>
      <text x="334" y="68">6</text>
    </g>
    <text x="340" y="272" font-family="system-ui, sans-serif" font-size="12" fill="#9aa4b2" text-anchor="middle">Entrambe passano per (0, 1) e rimangono sempre strettamente sopra l'asse x (y &gt; 0)</text>
  </svg>
  <div class="visual-caption">Figura 1 — Confronto tra esponenziale crescente ($a \gt 1$) e decrescente ($0 \lt a \lt 1$). Nota la perfetta simmetria rispetto all'asse $y$.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Pensare che $a^x$ possa essere negativo o nullo</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> cercare soluzioni reali di $2^x = -4$ oppure $3^x = 0$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> se la base $a$ è positiva, qualunque potenza reale $a^x$ è strettamente maggiore di $0$. Un esponente negativo rende la potenza piccola (vicina a $0$), mai negativa o nulla!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> riconosci subito come <strong>impossibili</strong> equazioni del tipo $a^x = k$ con $k \le 0$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Non invertire il verso per basi comprese tra $0$ e $1$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> da $\left(\frac{1}{3}\right)^x \lt \left(\frac{1}{3}\right)^2$ dedurre $x \lt 2$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la base $\frac{1}{3}$ è compresa tra $0$ e $1$, quindi l'esponenziale è decrescente. Infatti per $x=0$ si ha $1 \lt \frac{1}{9}$, falso!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> inverti sempre il verso della disuguaglianza quando la base è in $(0,1)$: $x \gt 2$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Confondere la funzione esponenziale $2^x$ con la potenza $x^2$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> credere che $2^x$ cresca più lentamente di $x^{10}$ o che $(-2)^x$ sia una normale funzione esponenziale.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> nell'esponenziale la variabile sta all'<em>esponente</em> e la base è costante positiva ($a \gt 0, a \neq 1$). Per $x$ abbastanza grande, qualsiasi esponenziale $a^x$ ($a \gt 1$) supera ogni polinomio!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> controlla sempre dove si trova la variabile (alla base o all'esponente) e che la base sia strettamente positiva.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere il valore di $e$ con $3$ o $2$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> ordinare $e^2 \gt 3^2$ oppure $e^{-1} \gt 2^{-1}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $e \approx 2{,}71828$, quindi vale la doppia disuguaglianza esatta $2 \lt e \lt 3$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> per $x \gt 0$ si ha $2^x \lt e^x \lt 3^x$; per $x \lt 0$ il verso si inverte: $2^x \gt e^x \gt 3^x$ (es. $\frac{1}{2} \gt \frac{1}{e} \gt \frac{1}{3}$).</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>La funzione esponenziale $a^x$ si definisce per $a \gt 0, a \neq 1$: dominio $\mathbb{R}$, immagine $(0, +\infty)$ (sempre <strong>strettamente positiva</strong>!).</li>
    <li>Passa sempre per $(0, 1)$ e non tocca mai l'asse $x$ ($a^x \neq 0$ per ogni $x \in \mathbb{R}$).</li>
    <li><strong>$a \gt 1$:</strong> strettamente crescente (conserva il verso nelle disuguaglianze).</li>
    <li><strong>$0 \lt a \lt 1$:</strong> strettamente decrescente (<strong>inverte</strong> il verso nelle disuguaglianze).</li>
    <li>Tutte le proprietà algebriche delle potenze si estendono agli esponenti reali ($a^x a^y = a^{x+y}$, $(a^x)^y = a^{xy}$, ecc.).</li>
    <li>Il numero di Nepero verifica $2 \lt e \approx 2{,}718 \lt 3$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Calcola o semplifica le seguenti espressioni esponenziali:</p><ol><li>$\left(\dfrac{1}{3}\right)^{-2} \cdot 9^{-1/2} \cdot 3^0$</li><li>$\dfrac{e^{2x+1} \cdot e^{-x}}{e^{1-x}}$</li></ol>`,
      answer: String.raw`1) $3$; 2) $e^{2x}$.`,
      solution: String.raw`
<ol>
  <li>$(1/3)^{-2} = 3^2 = 9$; $9^{-1/2} = \frac{1}{\sqrt{9}} = \frac{1}{3}$; $3^0 = 1$. Prodotto: $9 \cdot \frac{1}{3} \cdot 1 = 3$.</li>
  <li>Numeratore: $e^{(2x+1) + (-x)} = e^{x+1}$. Quoziente: $e^{(x+1) - (1-x)} = e^{x + 1 - 1 + x} = e^{2x}$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Inserisci il simbolo corretto ($\lt$, $\gt$ oppure $=$) motivando con la monotonia:</p><ol><li>$3^{-\pi}$ e $3^{-3}$</li><li>$(0{,}5)^{\sqrt{2}}$ e $(0{,}5)^{1{,}4}$</li><li>$e^2$ e $2^e$ (<em>suggerimento: confronta con $e \approx 2{,}72$!</em>)</li></ol>`,
      answer: String.raw`1) $3^{-\pi} \lt 3^{-3}$; 2) $(0{,}5)^{\sqrt{2}} \lt (0{,}5)^{1{,}4}$; 3) $e^2 \gt 2^e$.`,
      solution: String.raw`
<ol>
  <li>Base $3 \gt 1$ (crescente). Poiché $\pi \approx 3{,}14 \gt 3$, si ha $-\pi \lt -3$, quindi $3^{-\pi} \lt 3^{-3}$.</li>
  <li>Base $0{,}5 \in (0,1)$ (decrescente). Poiché $\sqrt{2} \approx 1{,}414 \gt 1{,}4$, il verso si inverte: $(0{,}5)^{\sqrt{2}} \lt (0{,}5)^{1{,}4}$.</li>
  <li>$e^2 \approx (2{,}718)^2 \approx 7{,}39$. Per $2^e$: $e \approx 2{,}72 \lt 2{,}75 = \frac{11}{4}$, e $2^{11/4} = \sqrt[4]{2048} \lt \sqrt[4]{2401} = 7$! Dunque $2^e \lt 7 \lt e^2$, cioè $e^2 \gt 2^e$. (In effetti $2^e \approx 6{,}58$.)</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Risolvi in $\mathbb{R}$ le seguenti disequazioni elementari sfruttando la monotonia dell'esponenziale:</p><ol><li>$2^{3x - 1} \ge 16$</li><li>$\left(\dfrac{1}{2}\right)^{x + 2} \lt \dfrac{1}{8}$</li><li>$5^x + 3 \lt 0$</li></ol>`,
      answer: String.raw`1) $x \ge \frac{5}{3}$; 2) $x \gt 1$; 3) $\varnothing$ (impossibile).`,
      solution: String.raw`
<ol>
  <li>$16 = 2^4$. Base $2 \gt 1$ (si conserva il verso): $3x - 1 \ge 4 \implies 3x \ge 5 \implies x \ge \frac{5}{3}$.</li>
  <li>$\frac{1}{8} = \left(\frac{1}{2}\right)^3$. Base $\frac{1}{2} \in (0,1)$ (si <strong>inverte</strong> il verso): $x + 2 \gt 3 \implies x \gt 1$.</li>
  <li>$5^x \lt -3$: impossibile, perché $5^x \gt 0$ per ogni $x \in \mathbb{R}$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Una sostanza radioattiva ha tempo di dimezzamento di $4$ anni (ogni $4$ anni la sua massa si riduce esattamente della metà). Partendo da $160\text{ g}$, quanta massa resta dopo $20$ anni? Dopo quanti anni la massa sarà scesa a $5\text{ g}$?</p>`,
      answer: String.raw`$5\text{ g}$ dopo $20$ anni (le due domande coincidono!).`,
      solution: String.raw`
<ol>
  <li>La legge di decadimento è $M(t) = 160 \cdot \left(\dfrac{1}{2}\right)^{t/4}$.</li>
  <li>Per $t = 20$: $\dfrac{20}{4} = 5$ dimezzamenti, quindi $M(20) = 160 \cdot \dfrac{1}{2^5} = \dfrac{160}{32} = 5\text{ g}$.</li>
  <li>Per $M(t) = 5$: $160 \cdot 2^{-t/4} = 5 \implies 2^{-t/4} = \dfrac{5}{160} = \dfrac{1}{32} = 2^{-5} \implies \dfrac{t}{4} = 5 \implies t = 20$ anni.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale tra i seguenti numeri è <strong>compreso tra $0$ e $1$</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`$(0{,}5)^{-2}$` },
        { label: "B", text: String.raw`$\left(\dfrac{3}{2}\right)^{0{,}1}$` },
        { label: "C", text: String.raw`$\left(\dfrac{4}{5}\right)^{\sqrt{3}}$` },
        { label: "D", text: String.raw`$(0{,}1)^{-0{,}5}$` },
        { label: "E", text: String.raw`$e^{0}$` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Ricordiamo che $a^x \in (0, 1)$ quando:</p>
<ul>
  <li>$a \gt 1$ e $x \lt 0$, <strong>oppure</strong></li>
  <li>$0 \lt a \lt 1$ e $x \gt 0$.</li>
</ul>
<p>Solo in <strong>C</strong> abbiamo base in $(0,1)$ ($\frac{4}{5} = 0{,}8$) ed esponente positivo ($\sqrt{3} \gt 0$), quindi $0 \lt (4/5)^{\sqrt{3}} \lt 1$.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> base $\lt 1$ ed esponente negativo $\to (1/2)^{-2} = 4 \gt 1$.</li>
    <li><strong>B:</strong> base $\gt 1$ ed esponente positivo $\to \gt 1$.</li>
    <li><strong>D:</strong> base $\lt 1$ ed esponente negativo $\to \sqrt{10} \gt 3 \gt 1$.</li>
    <li><strong>E:</strong> $e^0 = 1$, non è strettamente minore di $1$.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Qual è il valore dell'espressione $\dfrac{\left(2^{\sqrt{2}}\right)^{\sqrt{2}} \cdot 8^{1/3}}{4^{1/2}}$?</p>`,
      options: [
        { label: "A", text: "1" },
        { label: "B", text: "2" },
        { label: "C", text: "4" },
        { label: "D", text: String.raw`$2\sqrt{2}$` },
        { label: "E", text: "8" }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Semplifichiamo ogni fattore separatamente:</p>
<ul>
  <li>$\left(2^{\sqrt{2}}\right)^{\sqrt{2}} = 2^{\sqrt{2}\cdot\sqrt{2}} = 2^2 = 4$.</li>
  <li>$8^{1/3} = \sqrt[3]{8} = 2$.</li>
  <li>$4^{1/2} = \sqrt{4} = 2$.</li>
</ul>
<p>Sostituendo: $\dfrac{4 \cdot 2}{2} = 4$ (opzione <strong>C</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>B (2):</strong> errore di chi confonde $\sqrt{2}\cdot\sqrt{2} = 2$ con $\sqrt{2}$ o scrive $2^{\sqrt{2}+\sqrt{2}}$.</li>
    <li><strong>D ($2\sqrt{2}$):</strong> errore di chi pensa che $8^{1/3} = 2\sqrt{2}$ o $4^{1/2} = \sqrt{2}$.</li>
    <li><strong>E (8):</strong> dimentica di dividere per $4^{1/2} = 2$.</li>
  </ul>
</div>
`
    }
  ]
};
