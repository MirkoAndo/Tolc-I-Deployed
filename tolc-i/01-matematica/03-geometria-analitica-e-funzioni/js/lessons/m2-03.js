window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m2-03"] = {
  id: "m2-03",
  sections: {
    intro: String.raw`
<p>L'<strong>ellisse</strong> è una delle curve più iconiche della scienza — basti pensare alle orbite planetarie descritte dalla prima legge di Keplero — e rappresenta la naturale generalizzazione della circonferenza quando i due semiassi possono assumere lunghezze diverse.</p>
<p>Nel TOLC-I l'ellisse viene verificata soprattutto su quattro abilità rapide: riportare un'equazione del tipo $Ax^2 + By^2 = C$ in forma canonica, leggere semiassi, vertici e fuochi (distinguendo correttamente se i fuochi stanno sull'asse $x$ o sull'asse $y$), calcolare l'<strong>eccentricità</strong> $e$ e l'<strong>area</strong> $\pi ab$, e riconoscere un'ellisse traslata.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Definire l'ellisse come luogo geometrico ($PF_1 + PF_2 = 2a$ o $2b$) e comprenderne la relazione fondamentale tra semiassi e semidistanza focale.</li>
  <li>Padroneggiare l'equazione canonica $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1$ nei casi $a \gt b$ (fuochi sull'asse $x$), $b \gt a$ (fuochi sull'asse $y$) e $a = b$ (circonferenza).</li>
  <li>Determinare vertici, lunghezza degli assi, fuochi, eccentricità $e \in [0, 1)$ e area $\mathcal{A} = \pi ab$.</li>
  <li>Riconoscere e trattare un'ellisse traslata mediante completamento del quadrato.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Lezioni 1.2 (distanza tra due punti) e 2.2 (equazione della circonferenza e completamento del quadrato).</p>
`,
    theory: String.raw`
<h3>1. L'ellisse come luogo geometrico</h3>
<p>Fissati due punti $F_1$ e $F_2$ nel piano (i <strong>fuochi</strong>) a distanza $2c$ tra loro ($F_1 F_2 = 2c \ge 0$), l'<strong>ellisse</strong> è il luogo dei punti $P$ del piano per i quali è costante la <strong>somma delle distanze</strong> dai due fuochi:</p>
$$PF_1 + PF_2 = \text{costante}$$
<p>Per la disuguaglianza triangolare applicata al triangolo $PF_1 F_2$, deve valere $PF_1 + PF_2 \ge F_1 F_2 = 2c$. Quando la costante è strettamente maggiore di $2c$, si ottiene un'ellisse chiusa non degenere; se coincide con $2c$ degenera nel segmento $F_1 F_2$; se è minore di $2c$ è l'insieme vuoto.</p>

<h3>2. Equazione canonica e i tre casi ($a \gt b$, $b \gt a$, $a = b$)</h3>
<p>Ponendo il centro di simmetria nell'origine $O(0,0)$ e gli assi di simmetria sugli assi cartesiani, l'equazione canonica dell'ellisse è:</p>
$$\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1 \qquad (a \gt 0,\; b \gt 0)$$
<p>Le intersezioni con gli assi (i quattro <strong>vertici</strong>) sono sempre $(\pm a, 0)$ sull'asse $x$ e $(0, \pm b)$ sull'asse $y$. I numeri positivi $a$ e $b$ si chiamano <strong>semiassi</strong> (gli assi misurano $2a$ e $2b$). Poiché ogni addendo è $\ge 0$ e la somma vale $1$, tutti i punti dell'ellisse soddisfano $|x| \le a$ e $|y| \le b$: l'ellisse è interamente inscritta nel rettangolo $[-a, a] \times [-b, b]$!</p>
<p>I <strong>fuochi</strong> giacciono sempre lungo l'<strong>asse maggiore</strong>:</p>
<ul>
  <li><strong>Se $a \gt b$ (ellisse «orizzontale»):</strong> l'asse maggiore è sull'asse $x$ (lunghezza $2a$), l'asse minore sull'asse $y$ ($2b$). Vale $c^2 = a^2 - b^2$ e i fuochi sono $F_1(-c, 0)$, $F_2(c, 0)$.</li>
  <li><strong>Se $b \gt a$ (ellisse «verticale»):</strong> l'asse maggiore è sull'asse $y$ (lunghezza $2b$), l'asse minore sull'asse $x$ ($2a$). Vale $c^2 = b^2 - a^2$ e i fuochi sono $F_1(0, -c)$, $F_2(0, c)$.</li>
  <li><strong>Se $a = b$ (circonferenza):</strong> $c = 0$, i due fuochi coincidono con il centro $O(0,0)$ e l'equazione diventa $x^2 + y^2 = a^2$.</li>
</ul>

<h3>3. L'eccentricità $e$</h3>
<p>L'<strong>eccentricità</strong> è il rapporto tra la semidistanza focale $c$ e il semiasse maggiore:</p>
$$e = \frac{c}{\max(a, b)} = \begin{cases} \dfrac{c}{a} = \sqrt{1 - \dfrac{b^2}{a^2}} & \text{se } a \ge b \\[10pt] \dfrac{c}{b} = \sqrt{1 - \dfrac{a^2}{b^2}} & \text{se } b \gt a \end{cases}$$
<p>L'eccentricità misura quanto l'ellisse è «schiacciata» rispetto alla circonferenza e soddisfa sempre $0 \le e \lt 1$:</p>
<ul>
  <li>$e = 0 \iff c = 0 \iff a = b$: è una <strong>circonferenza</strong> (nessuno schiacciamento).</li>
  <li>$e$ vicino a $0$: ellisse molto rotondeggiante (quasi circolare; es. l'orbita terrestre ha $e \approx 0{,}017$).</li>
  <li>$e$ vicino a $1$: ellisse molto allungata e schiacciata lungo l'asse maggiore.</li>
</ul>

<h3>4. Ellisse traslata e area</h3>
<p>Se il centro dell'ellisse viene traslato in $C(x_0, y_0)$ mantenendo gli assi paralleli a quelli cartesiani, l'equazione diventa:</p>
$$\frac{(x - x_0)^2}{a^2} + \frac{(y - y_0)^2}{b^2} = 1$$
<p>Tutte le dimensioni ($a, b, c$), l'eccentricità $e$ e l'<strong>area</strong> $\mathcal{A} = \pi a b$ restano invariati; vertici e fuochi si ottengono semplicemente sommando $(x_0, y_0)$ alle coordinate del caso canonico. Si noti che per $a = b = r$ la formula dell'area $\pi ab$ restituisce esattamente $\pi r^2$!</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Ellisse come luogo geometrico</div>
  <p>Fissati due punti $F_1$ e $F_2$ (<strong>fuochi</strong>) distanti $2c \ge 0$ e una costante $2M \gt 2c$, l'<strong>ellisse</strong> è il luogo geometrico dei punti $P(x, y)$ del piano tali che:</p>
  $$d(P, F_1) + d(P, F_2) = 2M$$
  <p>dove $M$ coincide con la lunghezza del semiasse maggiore ($a$ se i fuochi stanno su $x$, $b$ se i fuochi stanno su $y$).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Vertici, semiassi, eccentricità</div>
  <p>Per $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1$ ($a, b \gt 0$): i punti $(\pm a, 0)$ e $(0, \pm b)$ sono i <strong>vertici</strong>; $a$ e $b$ sono i <strong>semiassi</strong>; il centro $O(0,0)$ è centro di simmetria e gli assi cartesiani sono gli assi di simmetria. Il numero $e = \dfrac{c}{\max(a,b)} \in [0, 1)$ è l'<strong>eccentricità</strong>.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Riconoscimento rapido da $Ax^2 + By^2 = C$</div>
  <p>Un'equazione della forma $Ax^2 + By^2 = C$ rappresenta un'ellisse reale non degenere centrata nell'origine se e solo se <strong>$A, B, C$ sono tutti concordi</strong> (tutti positivi o tutti negativi) e diversi da zero. Se $A = B$ è in particolare una circonferenza; se $A \neq B$ è un'ellisse propria.</p>
</div>
`,
    formulas: String.raw`
<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Grandezza</th>
        <th>Fuochi su asse $x$ ($a \gt b$)</th>
        <th>Fuochi su asse $y$ ($b \gt a$)</th>
        <th>Circonferenza ($a = b$)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Equazione canonica</td>
        <td>$\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1$</td>
        <td>$\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1$</td>
        <td>$x^2 + y^2 = a^2$</td>
      </tr>
      <tr>
        <td>Asse maggiore / minore</td>
        <td>$2a$ (su $x$) / $2b$ (su $y$)</td>
        <td>$2b$ (su $y$) / $2a$ (su $x$)</td>
        <td>Diametro $2a$</td>
      </tr>
      <tr>
        <td>Semidistanza focale $c$</td>
        <td>$c = \sqrt{a^2 - b^2}$</td>
        <td>$c = \sqrt{b^2 - a^2}$</td>
        <td>$c = 0$</td>
      </tr>
      <tr>
        <td>Fuochi $F_1, F_2$</td>
        <td>$(\pm c, 0)$</td>
        <td>$(0, \pm c)$</td>
        <td>$F_1 = F_2 = (0, 0)$</td>
      </tr>
      <tr>
        <td>Eccentricità $e$</td>
        <td>$e = \dfrac{c}{a} \in (0, 1)$</td>
        <td>$e = \dfrac{c}{b} \in (0, 1)$</td>
        <td>$e = 0$</td>
      </tr>
      <tr>
        <td>Somma distanze $PF_1+PF_2$</td>
        <td>$2a$</td>
        <td>$2b$</td>
        <td>$2a$ (due volte il raggio)</td>
      </tr>
      <tr>
        <td>Area racchiusa</td>
        <td colspan="3">$\mathcal{A} = \pi a b$ (per $a = b = r$ diventa $\pi r^2$)</td>
      </tr>
    </tbody>
  </table>
</div>

<div class="formula-box">
  <div class="formula-box-title">Formula unificata, ellisse traslata e tangenza in un punto</div>
  <ul>
    <li><strong>Relazione compatta sempre valida:</strong> $c^2 = |a^2 - b^2|$, con $0 \le c \lt \max(a, b)$.</li>
    <li><strong>Ellisse traslata di centro $C(x_0, y_0)$:</strong> $\dfrac{(x - x_0)^2}{a^2} + \dfrac{(y - y_0)^2}{b^2} = 1$.</li>
    <li><strong>Retta tangente nel punto $P(x_P, y_P)$ dell'ellisse (sdoppiamento):</strong>
      $$\frac{x x_P}{a^2} + \frac{y y_P}{b^2} = 1$$</li>
  </ul>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Derivazione dell'equazione canonica $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$</div>
  <p>Poniamo i fuochi sull'asse $x$ in $F_1(-c, 0)$ e $F_2(c, 0)$ ($c \gt 0$) e fissiamo la somma costante uguale a $2a$ con $a \gt c$. Un punto $P(x, y)$ appartiene all'ellisse se e solo se $PF_1 + PF_2 = 2a$:</p>
  $$\sqrt{(x + c)^2 + y^2} + \sqrt{(x - c)^2 + y^2} = 2a$$
  <ol>
    <li>Isoliamo una radice e eleviamo al quadrato:
    $$(x + c)^2 + y^2 = 4a^2 - 4a\sqrt{(x - c)^2 + y^2} + (x - c)^2 + y^2$$</li>
    <li>Sviluppando e semplificando $x^2$, $c^2$ e $y^2$ resta $4cx = 4a^2 - 4a\sqrt{(x - c)^2 + y^2}$, ossia (dividendo per $4$):
    $$a\sqrt{(x - c)^2 + y^2} = a^2 - cx$$</li>
    <li>Eleviamo nuovamente al quadrato:
    $$a^2(x^2 - 2cx + c^2 + y^2) = a^4 - 2a^2 cx + c^2 x^2$$</li>
    <li>I termini $-2a^2 cx$ si elidono! Raccogliamo $x^2$ e $y^2$ a sinistra e i termini costanti a destra:
    $$(a^2 - c^2)x^2 + a^2 y^2 = a^2(a^2 - c^2)$$</li>
    <li>Poiché $a \gt c \gt 0$, la quantità $b^2 = a^2 - c^2$ è strettamente positiva. Sostituendola otteniamo $b^2 x^2 + a^2 y^2 = a^2 b^2$. Dividendo tutto per $a^2 b^2$:
    $$\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1. \quad \square$$</li>
  </ol>
</div>

<div class="proof-box">
  <div class="proof-box-title">Motivazione 2 — Perché l'area dell'ellisse è $\pi ab$</div>
  <p>Consideriamo la circonferenza unitaria $x^2 + y^2 = 1$, la cui area è esattamente $\pi \cdot 1^2 = \pi$. Se applichiamo una dilatazione orizzontale di fattore $a$ ($x' = ax$) e una dilatazione verticale di fattore $b$ ($y' = by$), la circonferenza si trasforma proprio nell'ellisse $\dfrac{(x')^2}{a^2} + \dfrac{(y')^2}{b^2} = 1$.</p>
  <p>Poiché ogni dilatazione di fattore $a$ lungo $x$ moltiplica tutte le aree per $a$ e ogni dilatazione di fattore $b$ lungo $y$ le moltiplica per $b$, l'area della nuova figura diventa $\mathcal{A} = a \cdot b \cdot \pi = \pi ab$. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Riduzione in forma canonica e studio completo</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Data l'ellisse di equazione $9x^2 + 25y^2 = 225$, determina semiassi, vertici, fuochi, eccentricità e area racchiusa.</p>
    <ol class="step-list">
      <li><strong>Forma canonica:</strong> dividiamo entrambi i membri per $225$:
      $$\frac{9x^2}{225} + \frac{25y^2}{225} = 1 \implies \frac{x^2}{25} + \frac{y^2}{9} = 1.$$</li>
      <li><strong>Semiassi e vertici:</strong> $a^2 = 25 \implies a = 5$; $b^2 = 9 \implies b = 3$. I vertici sono $A_1(-5, 0)$, $A_2(5, 0)$, $B_1(0, -3)$, $B_2(0, 3)$.</li>
      <li><strong>Fuochi:</strong> poiché $a = 5 \gt 3 = b$, i fuochi si trovano sull'<strong>asse $x$</strong>. Calcoliamo $c^2 = a^2 - b^2 = 25 - 9 = 16 \implies c = 4$. Quindi $F_1(-4, 0)$ e $F_2(4, 0)$.</li>
      <li><strong>Eccentricità:</strong> $e = \dfrac{c}{a} = \dfrac{4}{5} = 0{,}8$.</li>
      <li><strong>Area:</strong> $\mathcal{A} = \pi ab = \pi \cdot 5 \cdot 3 = 15\pi$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Ellisse con fuochi sull'asse $y$</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Scrivi l'equazione canonica dell'ellisse con centro nell'origine avente un vertice in $A(3, 0)$ e un fuoco in $F_1(0, 4)$. Calcolane l'eccentricità.</p>
    <ol class="step-list">
      <li>Il fuoco $F_1(0, 4)$ si trova sull'<strong>asse $y$</strong>, quindi l'asse maggiore è verticale ($b \gt a$) e la semidistanza focale è $c = 4$.</li>
      <li>Il vertice $A(3, 0)$ si trova sull'asse $x$ (l'asse minore), quindi $a = 3 \implies a^2 = 9$.</li>
      <li>Dalla relazione $c^2 = b^2 - a^2$ ricaviamo $b^2 = a^2 + c^2 = 9 + 16 = 25 \implies b = 5$. (Si osservi che $b = 5 \gt 4 = c$ e $b \gt 3 = a$, coerente!)</li>
      <li>Equazione canonica: $\dfrac{x^2}{9} + \dfrac{y^2}{25} = 1$.</li>
      <li>Eccentricità (dividendo per il semiasse <em>maggiore</em> $b$!): $e = \dfrac{c}{b} = \dfrac{4}{5}$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Riconoscere un'ellisse traslata tramite completamento del quadrato</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Determina centro, semiassi e area della curva di equazione $4x^2 + y^2 - 8x + 6y - 3 = 0$.</p>
    <ol class="step-list">
      <li>Raggruppiamo i termini in $x$ e in $y$ e portiamo $-3$ a destra:
      $$4(x^2 - 2x) + (y^2 + 6y) = 3.$$</li>
      <li>Completiamo i quadrati dentro entrambe le parentesi (ricordando di moltiplicare per $4$ ciò che aggiungiamo nella prima!):
      $$4\big((x - 1)^2 - 1\big) + \big((y + 3)^2 - 9\big) = 3$$
      $$4(x - 1)^2 + (y + 3)^2 = 3 + 4 + 9 = 16.$$</li>
      <li>Dividiamo tutto per $16$ per ottenere $1$ a destra:
      $$\frac{(x - 1)^2}{4} + \frac{(y + 3)^2}{16} = 1.$$</li>
      <li>È un'ellisse con centro <strong>$C(1, -3)$</strong>, semiasse orizzontale $a = \sqrt{4} = 2$, semiasse verticale $b = \sqrt{16} = 4$ (asse maggiore verticale!) e area $\mathcal{A} = \pi ab = 8\pi$.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 640 350" width="640" height="350" role="img" aria-label="Ellisse x^2/25 + y^2/9 = 1 con semiassi a=5, b=3, fuochi F1(-4,0) e F2(4,0) e proprietà PF1 + PF2 = 2a = 10">
    <!-- Griglia (O in 320, 175; scala 1u = 40px) -->
    <g stroke="#262c36" stroke-width="1">
      <line x1="120" y1="30" x2="120" y2="320"></line>
      <line x1="160" y1="30" x2="160" y2="320"></line>
      <line x1="200" y1="30" x2="200" y2="320"></line>
      <line x1="240" y1="30" x2="240" y2="320"></line>
      <line x1="280" y1="30" x2="280" y2="320"></line>
      <line x1="360" y1="30" x2="360" y2="320"></line>
      <line x1="400" y1="30" x2="400" y2="320"></line>
      <line x1="440" y1="30" x2="440" y2="320"></line>
      <line x1="480" y1="30" x2="480" y2="320"></line>
      <line x1="520" y1="30" x2="520" y2="320"></line>
      <line x1="90" y1="55" x2="550" y2="55"></line>
      <line x1="90" y1="95" x2="550" y2="95"></line>
      <line x1="90" y1="135" x2="550" y2="135"></line>
      <line x1="90" y1="215" x2="550" y2="215"></line>
      <line x1="90" y1="255" x2="550" y2="255"></line>
      <line x1="90" y1="295" x2="550" y2="295"></line>
    </g>

    <!-- Rettangolo circoscritto [-5,5] x [-3,3] -->
    <rect x="120" y="55" width="400" height="240" fill="none" stroke="#444c56" stroke-width="1.3" stroke-dasharray="5,5"></rect>

    <!-- Assi -->
    <line x1="74" y1="175" x2="564" y2="175" stroke="#c9d1d9" stroke-width="2"></line>
    <polygon points="572,175 561,169 561,181" fill="#c9d1d9"></polygon>
    <text x="579" y="180" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3">x</text>

    <line x1="320" y1="334" x2="320" y2="24" stroke="#c9d1d9" stroke-width="2"></line>
    <polygon points="320,16 314,27 326,27" fill="#c9d1d9"></polygon>
    <text x="330" y="24" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3">y</text>

    <!-- Ellisse: cx=320, cy=175, rx=200 (a=5), ry=120 (b=3) -->
    <ellipse cx="320" cy="175" rx="200" ry="120" fill="rgba(88, 166, 255, 0.08)" stroke="#58a6ff" stroke-width="2.8"></ellipse>

    <!-- Triangolo rettangolo dei semiassi e fuochi: F1(-4,0)=(160,175), B2(0,3)=(320,55), F2(4,0)=(480,175) -->
    <line x1="160" y1="175" x2="320" y2="55" stroke="#3fb950" stroke-width="2.1" stroke-dasharray="5,4"></line>
    <line x1="480" y1="175" x2="320" y2="55" stroke="#3fb950" stroke-width="2.1" stroke-dasharray="5,4"></line>
    <text x="228" y="106" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#3fb950" text-anchor="end">PF₁ = a = 5</text>
    <text x="412" y="106" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#3fb950">PF₂ = a = 5</text>

    <!-- Segmento b e c -->
    <line x1="320" y1="175" x2="320" y2="55" stroke="#d2a8ff" stroke-width="2.2"></line>
    <text x="328" y="120" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#d2a8ff">b = 3</text>
    <line x1="320" y1="175" x2="480" y2="175" stroke="#f78166" stroke-width="2.6"></line>
    <text x="400" y="193" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#f78166" text-anchor="middle">c = 4</text>

    <!-- Fuochi -->
    <circle cx="160" cy="175" r="5.5" fill="#f78166" stroke="#0d1117" stroke-width="1.5"></circle>
    <text x="160" y="196" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#f78166" text-anchor="middle">F₁(-4,0)</text>

    <circle cx="480" cy="175" r="5.5" fill="#f78166" stroke="#0d1117" stroke-width="1.5"></circle>
    <text x="480" y="196" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#f78166" text-anchor="middle">F₂(4,0)</text>

    <!-- Vertici -->
    <circle cx="120" cy="175" r="4.8" fill="#58a6ff" stroke="#0d1117" stroke-width="1.5"></circle>
    <text x="112" y="164" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#58a6ff" text-anchor="end">(-5,0)</text>

    <circle cx="520" cy="175" r="4.8" fill="#58a6ff" stroke="#0d1117" stroke-width="1.5"></circle>
    <text x="526" y="164" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#58a6ff">(5,0)</text>

    <circle cx="320" cy="55" r="5" fill="#3fb950" stroke="#0d1117" stroke-width="1.5"></circle>
    <text x="320" y="42" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#3fb950" text-anchor="middle">P = B₂(0, 3)</text>

    <circle cx="320" cy="295" r="4.8" fill="#58a6ff" stroke="#0d1117" stroke-width="1.5"></circle>
    <text x="320" y="314" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#58a6ff" text-anchor="middle">(0,-3)</text>

    <!-- Relazione pitagorica in basso -->
    <text x="320" y="340" font-family="system-ui, sans-serif" font-size="11.5" fill="#e3b341" text-anchor="middle">b² + c² = a² (3² + 4² = 5²) &nbsp;•&nbsp; e = c/a = 4/5 = 0,8 &nbsp;•&nbsp; Area = 15π</text>
  </svg>
  <div class="visual-caption">Figura 1 — L'ellisse $\dfrac{x^2}{25} + \dfrac{y^2}{9} = 1$ dell'Esempio 1: il triangolo rettangolo $OF_2B_2$ rende immediatamente visibile la relazione pitagorica $b^2 + c^2 = a^2$ ($3^2 + 4^2 = 5^2$).</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Usare $c^2 = a^2 + b^2$ (formula dell'iperbole!) invece di $|a^2 - b^2|$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> per $\dfrac{x^2}{25} + \dfrac{y^2}{9} = 1$, calcolare $c = \sqrt{25 + 9} = \sqrt{34}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> nell'ellisse i fuochi stanno sempre <em>dentro</em> la curva, quindi $c$ deve essere <em>minore</em> del semiasse maggiore! $\sqrt{34} \approx 5{,}8 \gt 5$ è geometricamente impossibile per un'ellisse.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> nell'ellisse si sottrae: $c = \sqrt{\max(a^2, b^2) - \min(a^2, b^2)} = \sqrt{25 - 9} = 4$. (Nell'iperbole si somma.)</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Leggere i coefficienti davanti a $x^2, y^2$ come semiassi</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> da $4x^2 + 9y^2 = 36$, dire che $a = 2$ e $b = 3$ (o peggio $a = 4, b = 9$).</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> prima bisogna dividere per il termine noto $36$ per ottenere $1$ a destra: $\frac{x^2}{9} + \frac{y^2}{4} = 1$! Solo allora si estraggono le radici dei <em>denominatori</em>.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> dividi sempre tutto per $C$ fino a ottenere $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1$, poi prendi $a = \sqrt{9} = 3$ e $b = \sqrt{4} = 2$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Scambiare $e = c/a$ con $e = c/b$ quando l'ellisse è verticale ($b \gt a$)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> per $\dfrac{x^2}{9} + \dfrac{y^2}{25} = 1$, calcolare $e = \dfrac{4}{3} \gt 1$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> l'eccentricità di un'ellisse è <strong>sempre</strong> compresa in $[0, 1)$. Un valore $\gt 1$ identifica un'iperbole!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> al denominatore di $e = \dfrac{c}{\text{semiasse maggiore}}$ metti sempre il più grande tra $a$ e $b$: qui $e = \dfrac{4}{5} = 0{,}8$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Dimenticare che $Ax^2 + By^2 = C$ richiede segni concordi</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> classificare $4x^2 + 9y^2 = -36$ come ellisse.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il primo membro è sempre $\ge 0$ per ogni $(x, y) \in \mathbb{R}^2$, mentre il secondo è negativo: l'equazione non ha alcuna soluzione reale!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> verifica sempre che i coefficienti $A, B, C$ abbiano tutti lo stesso segno (eventualmente moltiplicando l'equazione per $-1$).</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>Equazione canonica: $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1$ ($a, b \gt 0$), inscritta nel rettangolo $[-a, a] \times [-b, b]$.</li>
    <li>Vertici: $(\pm a, 0)$ e $(0, \pm b)$. Semidistanza focale: $c = \sqrt{|a^2 - b^2|}$ (i fuochi stanno sempre sull'asse <strong>maggiore</strong>).</li>
    <li>Eccentricità: $e = \dfrac{c}{\max(a, b)}$, sempre $0 \le e \lt 1$ ($e = 0$ per la circonferenza $a = b$).</li>
    <li>Area dell'ellisse: $\mathcal{A} = \pi ab$.</li>
    <li>Ellisse traslata di centro $C(x_0, y_0)$: $\dfrac{(x - x_0)^2}{a^2} + \dfrac{(y - y_0)^2}{b^2} = 1$.</li>
    <li>Per riconoscere $Ax^2 + By^2 = C$: $A, B, C$ devono essere non nulli e concordi (dividi sempre per $C$ prima di leggere $a$ e $b$).</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Data l'ellisse di equazione $16x^2 + 9y^2 = 144$, determina semiassi, vertici, fuochi, eccentricità e area.</p>`,
      answer: String.raw`$a = 3, b = 4$; vertici $(\pm 3, 0)$ e $(0, \pm 4)$; fuochi $(0, \pm \sqrt{7})$; $e = \frac{\sqrt{7}}{4}$; $\mathcal{A} = 12\pi$.`,
      solution: String.raw`
<ol>
  <li>Dividiamo per $144$: $\dfrac{x^2}{9} + \dfrac{y^2}{16} = 1$.</li>
  <li>Semiassi: $a = 3$, $b = 4$. Vertici: $(\pm 3, 0)$ e $(0, \pm 4)$.</li>
  <li>Poiché $b = 4 \gt 3 = a$, i fuochi si trovano sull'<strong>asse $y$</strong>: $c = \sqrt{b^2 - a^2} = \sqrt{16 - 9} = \sqrt{7}$, quindi $F_1(0, -\sqrt{7})$ e $F_2(0, \sqrt{7})$.</li>
  <li>Eccentricità: $e = \dfrac{c}{b} = \dfrac{\sqrt{7}}{4}$. Area: $\mathcal{A} = \pi ab = 12\pi$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Scrivi l'equazione canonica dell'ellisse centrata nell'origine con semiassi $a = 6$ e $b = 2$, e verifica se i punti $P(3, \sqrt{3})$ e $Q(4, 2)$ le appartengono.</p>`,
      answer: String.raw`$\frac{x^2}{36} + \frac{y^2}{4} = 1$; $P$ appartiene, $Q$ non appartiene (è esterno).`,
      solution: String.raw`
<ol>
  <li>Equazione canonica: $\dfrac{x^2}{6^2} + \dfrac{y^2}{2^2} = 1 \implies \dfrac{x^2}{36} + \dfrac{y^2}{4} = 1$.</li>
  <li>Per $P(3, \sqrt{3})$: $\dfrac{9}{36} + \dfrac{3}{4} = \dfrac{1}{4} + \dfrac{3}{4} = 1 \implies P$ <strong>appartiene</strong> all'ellisse.</li>
  <li>Per $Q(4, 2)$: $\dfrac{16}{36} + \dfrac{4}{4} = \dfrac{4}{9} + 1 \gt 1 \implies Q$ <strong>non appartiene</strong> (è esterno).</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Determina l'equazione canonica dell'ellisse con centro nell'origine e fuochi sull'asse $x$ avente eccentricità $e = \dfrac{3}{5}$ e asse minore di lunghezza $8$.</p>`,
      answer: String.raw`$\dfrac{x^2}{25} + \dfrac{y^2}{16} = 1$.`,
      solution: String.raw`
<ol>
  <li>Poiché i fuochi sono sull'asse $x$, si ha $a \gt b$, l'asse minore è $2b = 8 \implies b = 4$ ($b^2 = 16$).</li>
  <li>L'eccentricità è $e = \dfrac{c}{a} = \dfrac{3}{5} \implies e^2 = \dfrac{c^2}{a^2} = \dfrac{9}{25}$.</li>
  <li>Ricordiamo che $e^2 = 1 - \dfrac{b^2}{a^2}$:
  $$1 - \frac{16}{a^2} = \frac{9}{25} \implies \frac{16}{a^2} = \frac{16}{25} \implies a^2 = 25 \implies a = 5.$$</li>
  <li>L'equazione cercata è $\dfrac{x^2}{25} + \dfrac{y^2}{16} = 1$. (Verifica: $c = \sqrt{25 - 16} = 3$, $e = \frac{3}{5}$.)</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Determina centro, semiassi, eccentricità e area dell'ellisse di equazione $x^2 + 4y^2 + 6x - 8y + 9 = 0$.</p>`,
      answer: String.raw`Centro $C(-3, 1)$, semiassi $a = 2$ e $b = 1$, $e = \frac{\sqrt{3}}{2}$, $\mathcal{A} = 2\pi$.`,
      solution: String.raw`
<ol>
  <li>Raggruppiamo i termini: $(x^2 + 6x) + 4(y^2 - 2y) = -9$.</li>
  <li>Completiamo i quadrati:
  $$\big((x + 3)^2 - 9\big) + 4\big((y - 1)^2 - 1\big) = -9$$
  $$(x + 3)^2 + 4(y - 1)^2 = -9 + 9 + 4 = 4.$$</li>
  <li>Dividiamo per $4$:
  $$\frac{(x + 3)^2}{4} + \frac{(y - 1)^2}{1} = 1.$$</li>
  <li>Centro $C(-3, 1)$, $a = 2$, $b = 1$. Essendo $a \gt b$, $c = \sqrt{4 - 1} = \sqrt{3}$, $e = \dfrac{\sqrt{3}}{2}$, $\mathcal{A} = \pi \cdot 2 \cdot 1 = 2\pi$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Per quali valori reali del parametro $k$ l'equazione $\dfrac{x^2}{9 - k} + \dfrac{y^2}{k - 2} = 1$ rappresenta un'ellisse con i <strong>fuochi sull'asse $y$</strong> (circonferenza esclusa)?</p>`,
      options: [
        { label: "A", text: String.raw`$2 \lt k \lt 9$` },
        { label: "B", text: String.raw`$\dfrac{11}{2} \lt k \lt 9$` },
        { label: "C", text: String.raw`$2 \lt k \lt \dfrac{11}{2}$` },
        { label: "D", text: String.raw`$k \gt \dfrac{11}{2}$` },
        { label: "E", text: String.raw`$k \lt 9$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Affinché rappresenti un'ellisse con fuochi sull'asse $y$, entrambi i denominatori devono essere <strong>positivi</strong> (condizione di realtà dell'ellisse) e inoltre $b^2 \gt a^2$:</p>
$$\begin{cases} 9 - k \gt 0 \\ k - 2 \gt 0 \\ k - 2 \gt 9 - k \end{cases}$$
<ul>
  <li>$9 - k \gt 0 \implies k \lt 9$.</li>
  <li>$k - 2 \gt 0 \implies k \gt 2$.</li>
  <li>$k - 2 \gt 9 - k \implies 2k \gt 11 \implies k \gt \dfrac{11}{2}$.</li>
</ul>
<p>Intersecando le tre condizioni si ottiene $\dfrac{11}{2} \lt k \lt 9$. Risposta corretta: <strong>B</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($2 \lt k \lt 9$):</strong> è la condizione per avere una qualsiasi ellisse (inclusa la circonferenza per $k = \frac{11}{2}$ e i fuochi su $x$ per $k \lt \frac{11}{2}$).</li>
    <li><strong>C ($2 \lt k \lt \frac{11}{2}$):</strong> dà i fuochi sull'asse <em>$x$</em> ($a^2 \gt b^2$), non sull'asse $y$.</li>
    <li><strong>D ($k \gt \frac{11}{2}$):</strong> dimentica la condizione $9 - k \gt 0$ (per $k \ge 9$ non è più un'ellisse!).</li>
    <li><strong>E ($k \lt 9$):</strong> dimentica sia $k \gt 2$ sia $b^2 \gt a^2$.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale tra le seguenti affermazioni riferite all'ellisse $4x^2 + y^2 = 16$ è <strong>falsa</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`Il suo asse maggiore misura $8$.` },
        { label: "B", text: String.raw`I suoi fuochi appartengono all'asse $y$.` },
        { label: "C", text: String.raw`L'area racchiusa dall'ellisse vale $8\pi$.` },
        { label: "D", text: String.raw`La somma delle distanze di un suo punto dai due fuochi è $8$.` },
        { label: "E", text: String.raw`La sua eccentricità vale $\dfrac{\sqrt{3}}{4}$.` }
      ],
      correctOption: "E",
      solution: String.raw`
<p>Dividiamo per $16$: $\dfrac{x^2}{4} + \dfrac{y^2}{16} = 1$, quindi $a = 2$, $b = 4$.</p>
<ul>
  <li><strong>A vera:</strong> asse maggiore $2b = 2 \cdot 4 = 8$.</li>
  <li><strong>B vera:</strong> $b \gt a$, quindi fuochi sull'asse $y$.</li>
  <li><strong>C vera:</strong> $\mathcal{A} = \pi ab = \pi \cdot 2 \cdot 4 = 8\pi$.</li>
  <li><strong>D vera:</strong> somma delle distanze dai fuochi = lunghezza asse maggiore = $2b = 8$.</li>
  <li><strong>E falsa:</strong> $c = \sqrt{b^2 - a^2} = \sqrt{16 - 4} = \sqrt{12} = 2\sqrt{3}$, quindi $e = \dfrac{c}{b} = \dfrac{2\sqrt{3}}{4} = \dfrac{\sqrt{3}}{2}$ (non $\frac{\sqrt{3}}{4}$!).</li>
</ul>
<p>Risposta corretta (l'affermazione falsa): <strong>E</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A, B, C, D:</strong> sono tutte proprietà verificate direttamente dai parametri $a = 2, b = 4$. In E il distrattore sfrutta l'errore tipico di dimenticare il fattore $2$ portando fuori radice $\sqrt{12} = 2\sqrt{3}$.</li>
  </ul>
</div>
`
    }
  ]
};
