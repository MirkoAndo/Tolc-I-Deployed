window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m1-03"] = {
  id: "m1-03",
  sections: {
    intro: String.raw`
<p>La retta è la curva più semplice e più importante del piano cartesiano: algebricamente corrisponde a un'equazione di <strong>primo grado</strong> in due incognite $x$ e $y$. Saper passare con disinvoltura da un'equazione al grafico e, viceversa, da informazioni geometriche (un punto e una direzione, due punti, le intercette sugli assi) all'equazione della retta è una competenza di base assoluta per il TOLC-I.</p>
<p>Questa lezione costruisce l'intero repertorio delle forme dell'equazione di una retta — implicita, esplicita, segmentaria, rette speciali e fasci — preparando il terreno allo studio di pendenza, parallelismo, perpendicolarità e intersezioni nella lezione successiva.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Riconoscere e convertire tra forma <strong>implicita</strong> $ax + by + c = 0$, forma <strong>esplicita</strong> $y = mx + q$ e forma <strong>segmentaria</strong> $\frac{x}{p} + \frac{y}{q} = 1$.</li>
  <li>Identificare e rappresentare rapidamente rette parallele agli assi ($x = k$, $y = k$), rette passanti per l'origine ($y = mx$) e bisettrici ($y = \pm x$).</li>
  <li>Scrivere l'equazione di una retta passante per un punto dato con pendenza nota oppure passante per due punti distinti.</li>
  <li>Comprendere i fasci propri e impropri di rette e saper individuare il centro di un fascio proprio dipendente da un parametro $k$.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Lezioni 1.1 (piano cartesiano, equazioni degli assi e delle bisettrici) e 1.2 (distanza tra due punti e punto medio). È richiesta dimestichezza con le equazioni lineari e la manipolazione algebrica elementare.</p>
`,
    theory: String.raw`
<h3>1. Forma implicita ed esplicita</h3>
<p>Ogni retta del piano cartesiano è rappresentata da un'equazione lineare del tipo:</p>
$$ax + by + c = 0 \qquad \text{con } a, b, c \in \mathbb{R} \text{ e } (a, b) \neq (0, 0)$$
<p>Questa è la <strong>forma implicita</strong>. Il vincolo $(a, b) \neq (0, 0)$ (cioè $a$ e $b$ non entrambi nulli) è essenziale: se $a = b = 0$, l'equazione perderebbe entrambe le variabili e rappresenterebbe tutto il piano (se $c = 0$) oppure l'insieme vuoto (se $c \neq 0$).</p>
<p>Quando $b \neq 0$ (cioè la retta <em>non</em> è verticale), possiamo isolare la $y$ ottenendo la <strong>forma esplicita</strong>:</p>
$$y = mx + q \qquad \text{dove } m = -\frac{a}{b}, \quad q = -\frac{c}{b}$$
<ul>
  <li>$m$ è il <strong>coefficiente angolare</strong> (determina la pendenza e l'inclinazione della retta).</li>
  <li>$q$ è l'<strong>ordinata all'origine</strong> o <strong>intercetta verticale</strong>: sostituendo $x = 0$ si ottiene $y = q$, quindi la retta taglia l'asse $y$ nel punto $Q(0, q)$.</li>
</ul>
<p>Perché conviene conoscere entrambe le forme? Perché la forma esplicita permette di leggere subito pendenza e intercetta sull'asse $y$, ma <strong>non riesce a rappresentare le rette verticali</strong> ($x = k$). La forma implicita invece le descrive <em>tutte</em>, senza eccezioni.</p>

<h3>2. Rette particolari</h3>
<ul>
  <li><strong>Rette parallele all'asse $x$ (orizzontali):</strong> $a = 0, b \neq 0 \implies y = q$ (hanno $m = 0$). In particolare $y = 0$ è l'asse $x$.</li>
  <li><strong>Rette parallele all'asse $y$ (verticali):</strong> $b = 0, a \neq 0 \implies x = k$ (<em>non</em> hanno coefficiente angolare definito!). In particolare $x = 0$ è l'asse $y$.</li>
  <li><strong>Rette passanti per l'origine:</strong> $c = 0 \implies y = mx$ (se non verticali) oppure $x = 0$.</li>
  <li><strong>Bisettrici dei quadranti:</strong> $y = x$ ($m = 1, q = 0$, I e III quadrante) e $y = -x$ ($m = -1, q = 0$, II e IV quadrante).</li>
</ul>

<h3>3. Condizione di appartenenza e costruzione dell'equazione</h3>
<p>Un punto $P(x_P, y_P)$ <strong>appartiene</strong> a una retta $r$ se e solo se le sue coordinate rendono vera l'equazione di $r$ (sostituendo $x = x_P$ e $y = y_P$ si ottiene un'identità).</p>
<p>Per scrivere l'equazione di una retta incognita si incontrano due casi standard:</p>
<ol>
  <li><strong>Retta per un punto $P(x_0, y_0)$ con coefficiente angolare $m$ noto:</strong> $y - y_0 = m(x - x_0)$. Questa formula rappresenta tutte le rette non verticali passanti per $P$.</li>
  <li><strong>Retta per due punti distinti $A(x_1, y_1)$ e $B(x_2, y_2)$:</strong> se $x_1 = x_2$, la retta è verticale ($x = x_1$); se $y_1 = y_2$, è orizzontale ($y = y_1$); se entrambi differiscono, si calcola $m = \frac{y_2 - y_1}{x_2 - x_1}$ e si applica la formula precedente, oppure la forma simmetrica $\frac{y - y_1}{y_2 - y_1} = \frac{x - x_1}{x_2 - x_1}$.</li>
</ol>

<h3>4. Fasci di rette (improprio e proprio)</h3>
<p>Un'equazione lineare contenente un parametro reale $k$ descrive una famiglia infinita di rette detta <strong>fascio di rette</strong>:</p>
<ul>
  <li><strong>Fascio improprio:</strong> l'insieme di tutte le rette parallele a una retta assegnata (stesso $m$, varia solo l'intercetta $q$): $y = m_0 x + k$. Il parametro $k$ non compare mai nel coefficiente angolare.</li>
  <li><strong>Fascio proprio:</strong> l'insieme di tutte le rette passanti per un punto fisso $C(x_0, y_0)$ detto <strong>centro del fascio</strong>: $y - y_0 = k(x - x_0)$ (che lascia esclusa la sola retta verticale $x = x_0$). Più in generale, dato un fascio in forma implicita $(a_1 x + b_1 y + c_1) + k(a_2 x + b_2 y + c_2) = 0$ con due rette generatrici incidenti, il centro $C$ è l'intersezione tra le due generatrici!</li>
</ul>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Equazione lineare della retta</div>
  <p>Si chiama <strong>retta</strong> nel piano cartesiano il luogo geometrico dei punti $P(x, y)$ le cui coordinate soddisfano un'equazione di primo grado $ax + by + c = 0$, con $a, b, c \in \mathbb{R}$ e $a, b$ non entrambi nulli.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Forma esplicita, coefficiente angolare e intercetta</div>
  <p>Per ogni retta non verticale ($b \neq 0$), la scrittura unica $y = mx + q$ è detta <strong>forma esplicita</strong>: il numero $m = -\frac{a}{b}$ è il <strong>coefficiente angolare</strong> e il numero $q = -\frac{c}{b}$ è l'<strong>ordinata all'origine</strong> (o intercetta con l'asse $y$).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Forma segmentaria</div>
  <p>Una retta non passante per l'origine ($c \neq 0$) e non parallela agli assi ($a \neq 0, b \neq 0$) interseca l'asse $x$ in $(p, 0)$ e l'asse $y$ in $(0, q)$, con $p, q \neq 0$. La sua equazione in <strong>forma segmentaria</strong> è $\dfrac{x}{p} + \dfrac{y}{q} = 1$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Fascio proprio e improprio di rette</div>
  <p>Un <strong>fascio improprio</strong> è l'insieme di tutte le rette parallele a una retta data. Un <strong>fascio proprio</strong> è l'insieme di tutte le rette passanti per un punto fisso $C$ detto <strong>centro del fascio</strong>. Le due rette indipendenti usate per scrivere il fascio come combinazione lineare $r_1 + k r_2 = 0$ si dicono <strong>generatrici</strong> (con $r_2$ esclusa dai valori finiti di $k$).</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Conversione implicita ↔ esplicita ↔ segmentaria</div>
  $$ax + by + c = 0 \;\xrightarrow{\;b \neq 0\;}\; y = \underbrace{-\frac{a}{b}}_{m}\,x + \underbrace{\left(-\frac{c}{b}\right)}_{q}$$
  $$\frac{x}{p} + \frac{y}{q} = 1 \qquad \text{con } p = -\frac{c}{a} \text{ (intercetta } x\text{)},\quad q = -\frac{c}{b} \text{ (intercetta } y\text{)}, \quad a, b, c \neq 0$$
</div>

<div class="formula-box">
  <div class="formula-box-title">Equazione della retta per un punto o per due punti</div>
  <ul>
    <li><strong>Per $P(x_0, y_0)$ con coefficiente angolare $m$:</strong>
      $$y - y_0 = m(x - x_0)$$</li>
    <li><strong>Per due punti $A(x_1, y_1)$ e $B(x_2, y_2)$ (caso generale $x_1 \neq x_2$ e $y_1 \neq y_2$):</strong>
      $$\frac{y - y_1}{y_2 - y_1} = \frac{x - x_1}{x_2 - x_1} \qquad \text{oppure} \qquad m = \frac{y_2 - y_1}{x_2 - x_1}$$</li>
    <li><strong>Casi degeneri per due punti:</strong> se $x_1 = x_2 \implies x = x_1$; se $y_1 = y_2 \implies y = y_1$.</li>
    <li><strong>Forma sempre valida (senza divisioni):</strong> $(y_2 - y_1)(x - x_1) - (x_2 - x_1)(y - y_1) = 0$.</li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Tipo di retta</th>
        <th>Condizione sui coefficienti di $ax+by+c=0$</th>
        <th>Equazione semplificata</th>
        <th>Coefficiente angolare $m$</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Orizzontale (parallela asse $x$)</td>
        <td>$a = 0,\; b \neq 0$</td>
        <td>$y = q$</td>
        <td>$m = 0$</td>
      </tr>
      <tr>
        <td>Verticale (parallela asse $y$)</td>
        <td>$b = 0,\; a \neq 0$</td>
        <td>$x = k$</td>
        <td>Non definito</td>
      </tr>
      <tr>
        <td>Passante per l'origine</td>
        <td>$c = 0,\; b \neq 0$</td>
        <td>$y = mx$</td>
        <td>$m = -a/b$</td>
      </tr>
      <tr>
        <td>Bisettrice I–III quadrante</td>
        <td>$b = -a,\; c = 0$</td>
        <td>$y = x$</td>
        <td>$m = 1$</td>
      </tr>
      <tr>
        <td>Bisettrice II–IV quadrante</td>
        <td>$b = a,\; c = 0$</td>
        <td>$y = -x$</td>
        <td>$m = -1$</td>
      </tr>
      <tr>
        <td>Generica obliqua</td>
        <td>$a \neq 0,\; b \neq 0,\; c \neq 0$</td>
        <td>$y = mx + q$</td>
        <td>$m = -a/b \neq 0$</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Perché la retta per $A(x_1, y_1)$ e $B(x_2, y_2)$ ha equazione $\frac{y-y_1}{y_2-y_1} = \frac{x-x_1}{x_2-x_1}$</div>
  <p>Supponiamo $x_1 \neq x_2$ e $y_1 \neq y_2$, e sia $P(x, y)$ un terzo punto qualsiasi della retta $AB$. Tracciando le parallele agli assi per $A, B, P$, i due triangoli rettangoli formati dai segmenti $AB$ e $AP$ hanno gli angoli corrispondenti congruenti (essendo i lati paralleli e l'ipotenusa sulla stessa retta $AB$), quindi sono <strong>simili</strong>.</p>
  <p>Dalla proporzionalità tra i cateti corrispondenti (tenendo conto dei segni delle differenze, che sono concordi rispetto al verso della retta) si ricava:</p>
  $$\frac{y - y_1}{x - x_1} = \frac{y_2 - y_1}{x_2 - x_1}$$
  <p>Il rapporto costante $\frac{y_2 - y_1}{x_2 - x_1}$ è proprio il coefficiente angolare $m$, quindi moltiplicando entrambi i membri per $(x - x_1)$ si ottiene $y - y_1 = m(x - x_1)$. Dividendo invece per $(y_2 - y_1)$ si ottiene la forma simmetrica $\frac{y - y_1}{y_2 - y_1} = \frac{x - x_1}{x_2 - x_1}$. $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Perché l'intersezione delle generatrici è il centro del fascio proprio</div>
  <p>Consideriamo il fascio $(a_1 x + b_1 y + c_1) + k(a_2 x + b_2 y + c_2) = 0$ e sia $C(x_0, y_0)$ il punto di intersezione delle due rette generatrici $r_1$ e $r_2$. Per definizione di appartenenza, $C$ soddisfa sia $a_1 x_0 + b_1 y_0 + c_1 = 0$ sia $a_2 x_0 + b_2 y_0 + c_2 = 0$.</p>
  <p>Sostituendo $(x_0, y_0)$ nell'equazione del fascio si ottiene $0 + k \cdot 0 = 0$, identità <strong>vera per ogni $k \in \mathbb{R}$</strong>. Dunque tutte le rette del fascio passano per $C$! Viceversa, se un punto $P$ non sta su $r_2$ (quindi $a_2 x_P + b_2 y_P + c_2 \neq 0$), esiste un unico valore $k = -\frac{a_1 x_P + b_1 y_P + c_1}{a_2 x_P + b_2 y_P + c_2}$ che seleziona la retta del fascio passante per $P$. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Conversione tra le tre forme e intercette sugli assi</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Data la retta di equazione $3x - 2y + 12 = 0$, scrivila in forma esplicita e in forma segmentaria, individuando coefficiente angolare e intersezioni con entrambi gli assi.</p>
    <ol class="step-list">
      <li><strong>Forma esplicita:</strong> isoliamo $y$: $-2y = -3x - 12 \implies y = \dfrac{3}{2}x + 6$. Si legge subito $m = \dfrac{3}{2}$ e $q = 6$.</li>
      <li><strong>Intersezione con l'asse $y$ ($x = 0$):</strong> $y = 6 \implies Q(0, 6)$.</li>
      <li><strong>Intersezione con l'asse $x$ ($y = 0$):</strong> $3x + 12 = 0 \implies x = -4 \implies P(-4, 0)$.</li>
      <li><strong>Forma segmentaria:</strong> spostiamo il termine noto a destra ($3x - 2y = -12$) e dividiamo tutto per $-12$:
      $$\frac{x}{-4} + \frac{y}{6} = 1$$
      (Si notino ai denominatori esattamente $p = -4$ e $q = 6$, le intercette sugli assi!)</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Retta passante per due punti e verifica di allineamento</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Trova l'equazione della retta $r$ passante per $A(-2, 5)$ e $B(4, -1)$, poi stabilisci se il punto $C(1, 2)$ è allineato con $A$ e $B$.</p>
    <ol class="step-list">
      <li>Verifichiamo che $x_A \neq x_B$ ($-2 \neq 4$) e $y_A \neq y_B$ ($5 \neq -1$), quindi la retta non è né verticale né orizzontale.</li>
      <li>Calcoliamo il coefficiente angolare:
      $$m = \frac{y_B - y_A}{x_B - x_A} = \frac{-1 - 5}{4 - (-2)} = \frac{-6}{6} = -1.$$</li>
      <li>Applichiamo $y - y_A = m(x - x_A)$ usando $A(-2, 5)$:
      $$y - 5 = -1(x + 2) \implies y = -x + 3 \quad (\text{in forma implicita: } x + y - 3 = 0).$$</li>
      <li><strong>Controllo su $B(4, -1)$:</strong> $4 + (-1) - 3 = 0$, corretto.</li>
      <li><strong>Controllo di allineamento su $C(1, 2)$:</strong> sostituiamo nell'equazione: $1 + 2 - 3 = 0$. L'identità è verificata, quindi <strong>$C$ appartiene a $r$</strong>: i tre punti sono allineati. (Si noti inoltre che $C$ è il punto medio di $AB$!)</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Riconoscere e trovare il centro di un fascio proprio</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Determina il centro $C$ del fascio di rette di equazione $(k + 1)x + (2 - k)y - 3 = 0$ e trova per quale valore di $k$ la retta del fascio passa per $P(2, -1)$.</p>
    <ol class="step-list">
      <li>Raccogliamo i termini senza $k$ e quelli con $k$:
      $$(x + 2y - 3) + k(x - y) = 0.$$</li>
      <li>Le due generatrici sono $r_1: x + 2y - 3 = 0$ e $r_2: x - y = 0$ (cioè $y = x$). Il centro $C$ è la loro intersezione:
      $$\begin{cases} x + 2y - 3 = 0 \\ y = x \end{cases} \implies x + 2x = 3 \implies x = 1,\; y = 1.$$
      Il centro del fascio è dunque $C(1, 1)$.</li>
      <li><strong>Retta del fascio passante per $P(2, -1)$:</strong> sostituiamo $x = 2$ e $y = -1$ nell'equazione del fascio:
      $$(2 + 2(-1) - 3) + k(2 - (-1)) = 0 \implies -3 + 3k = 0 \implies k = 1.$$</li>
      <li><strong>Verifica:</strong> per $k = 1$ la retta è $2x + y - 3 = 0$; passa sia per $C(1,1)$ ($2+1-3=0$) sia per $P(2,-1)$ ($4-1-3=0$).</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 640 380" width="640" height="380" role="img" aria-label="Piano cartesiano con la retta 3x - 2y + 12 = 0, le rette x = 2, y = -2 e la bisettrice y = x">
    <!-- Griglia (O in 340, 250; scala 1u = 36px) -->
    <g stroke="#262c36" stroke-width="1">
      <line x1="88" y1="20" x2="88" y2="358"></line>
      <line x1="124" y1="20" x2="124" y2="358"></line>
      <line x1="160" y1="20" x2="160" y2="358"></line>
      <line x1="196" y1="20" x2="196" y2="358"></line>
      <line x1="232" y1="20" x2="232" y2="358"></line>
      <line x1="268" y1="20" x2="268" y2="358"></line>
      <line x1="304" y1="20" x2="304" y2="358"></line>
      <line x1="376" y1="20" x2="376" y2="358"></line>
      <line x1="412" y1="20" x2="412" y2="358"></line>
      <line x1="448" y1="20" x2="448" y2="358"></line>
      <line x1="484" y1="20" x2="484" y2="358"></line>
      <line x1="520" y1="20" x2="520" y2="358"></line>
      <line x1="70" y1="34" x2="550" y2="34"></line>
      <line x1="70" y1="70" x2="550" y2="70"></line>
      <line x1="70" y1="106" x2="550" y2="106"></line>
      <line x1="70" y1="142" x2="550" y2="142"></line>
      <line x1="70" y1="178" x2="550" y2="178"></line>
      <line x1="70" y1="214" x2="550" y2="214"></line>
      <line x1="70" y1="286" x2="550" y2="286"></line>
      <line x1="70" y1="322" x2="550" y2="322"></line>
    </g>

    <!-- Assi -->
    <line x1="60" y1="250" x2="562" y2="250" stroke="#c9d1d9" stroke-width="2"></line>
    <polygon points="570,250 559,244 559,256" fill="#c9d1d9"></polygon>
    <text x="576" y="255" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3">x</text>

    <line x1="340" y1="362" x2="340" y2="18" stroke="#c9d1d9" stroke-width="2"></line>
    <polygon points="340,10 334,21 346,21" fill="#c9d1d9"></polygon>
    <text x="350" y="18" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3">y</text>

    <!-- Retta verticale x = 3 -> x = 448 -->
    <line x1="448" y1="24" x2="448" y2="352" stroke="#f78166" stroke-width="2.2" stroke-dasharray="6,4"></line>
    <text x="455" y="42" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#f78166">x = 3 (m non def.)</text>

    <!-- Retta orizzontale y = -2 -> y = 322 -->
    <line x1="76" y1="322" x2="546" y2="322" stroke="#3fb950" stroke-width="2.2" stroke-dasharray="6,4"></line>
    <text x="82" y="314" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#3fb950">y = −2 (m = 0)</text>

    <!-- Bisettrice y = x: (-2.5, -2.5) -> (250, 340) a (5.5, 5.5) -> (538, 52) -->
    <line x1="250" y1="340" x2="538" y2="52" stroke="#e3b341" stroke-width="1.8" stroke-dasharray="4,4"></line>
    <text x="506" y="102" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e3b341">y = x</text>

    <!-- Retta principale y = (3/2)x + 6:
         x = -6 -> y = -3 -> (124, 358)
         x = -4 -> y = 0  -> (196, 250)
         x = 0  -> y = 6  -> (340, 34)
         x = 0.4 -> y = 6.6 -> (354.4, 12.4) -->
    <line x1="124" y1="358" x2="352" y2="16" stroke="#58a6ff" stroke-width="2.8"></line>
    <text x="166" y="150" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#58a6ff" text-anchor="middle">y = (3/2)x + 6</text>
    <text x="166" y="167" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">x/(−4) + y/6 = 1</text>

    <!-- Intercette -->
    <circle cx="196" cy="250" r="5.5" fill="#58a6ff" stroke="#0d1117" stroke-width="1.5"></circle>
    <text x="188" y="238" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#58a6ff" text-anchor="end">P(-4, 0)</text>

    <circle cx="340" cy="34" r="5.5" fill="#58a6ff" stroke="#0d1117" stroke-width="1.5"></circle>
    <text x="350" y="38" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#58a6ff">Q(0, 6)</text>

    <!-- Origine -->
    <circle cx="340" cy="250" r="4" fill="#e6edf3"></circle>
    <text x="330" y="266" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="end">O</text>
  </svg>
  <div class="visual-caption">Figura 1 — Confronto tra la retta obliqua dell'Esempio 1 ($3x - 2y + 12 = 0$), una retta verticale ($x = 3$), una retta orizzontale ($y = -2$) e la bisettrice $y = x$.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 640 280" width="640" height="280" role="img" aria-label="Confronto visivo tra fascio improprio di rette parallele e fascio proprio centrato in C(1,1)">
    <!-- Pannello sinistro: Fascio improprio y = 0.7x + k -->
    <rect x="20" y="18" width="285" height="244" rx="8" fill="#161b22" stroke="#30363d"></rect>
    <text x="162" y="42" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3" text-anchor="middle">Fascio improprio (y = mx + k)</text>
    <line x1="42" y1="150" x2="282" y2="150" stroke="#8b949e" stroke-width="1.4"></line>
    <line x1="162" y1="244" x2="162" y2="58" stroke="#8b949e" stroke-width="1.4"></line>
    <line x1="56" y1="138" x2="262" y2="58" stroke="#58a6ff" stroke-width="1.8" opacity="0.7"></line>
    <line x1="56" y1="176" x2="268" y2="92" stroke="#58a6ff" stroke-width="2"></line>
    <line x1="56" y1="214" x2="268" y2="130" stroke="#58a6ff" stroke-width="2.2"></line>
    <line x1="94" y1="238" x2="268" y2="168" stroke="#58a6ff" stroke-width="1.8" opacity="0.7"></line>
    <text x="162" y="250" font-family="system-ui, sans-serif" font-size="11.2" fill="#9aa4b2" text-anchor="middle">Stesso m, varia l'intercetta q</text>

    <!-- Pannello destro: Fascio proprio per C(1,1) -->
    <rect x="335" y="18" width="285" height="244" rx="8" fill="#161b22" stroke="#30363d"></rect>
    <text x="477" y="42" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3" text-anchor="middle">Fascio proprio (centro C)</text>
    <line x1="357" y1="158" x2="597" y2="158" stroke="#8b949e" stroke-width="1.4"></line>
    <line x1="452" y1="244" x2="452" y2="58" stroke="#8b949e" stroke-width="1.4"></line>
    <!-- Centro C in (482, 128) -->
    <line x1="372" y1="128" x2="592" y2="128" stroke="#39c5cf" stroke-width="1.8" opacity="0.8"></line>
    <line x1="382" y1="228" x2="564" y2="56" stroke="#39c5cf" stroke-width="2"></line>
    <line x1="418" y1="234" x2="546" y2="58" stroke="#39c5cf" stroke-width="2"></line>
    <line x1="380" y1="78" x2="584" y2="218" stroke="#39c5cf" stroke-width="1.8" opacity="0.8"></line>
    <line x1="482" y1="58" x2="482" y2="232" stroke="#f78166" stroke-width="1.6" stroke-dasharray="4,4"></line>
    <circle cx="482" cy="128" r="5" fill="#e3b341" stroke="#0d1117" stroke-width="1.5"></circle>
    <text x="494" y="122" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e3b341">C(x₀, y₀)</text>
    <text x="477" y="250" font-family="system-ui, sans-serif" font-size="11.2" fill="#9aa4b2" text-anchor="middle">Retta verticale tratteggiata esclusa da y-y₀=k(x-x₀)</text>
  </svg>
  <div class="visual-caption">Figura 2 — Differenza strutturale tra un fascio improprio (rette parallele) e un fascio proprio (rette concorrenti nel centro $C$).</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Sbagliare il segno di $m$ nel passaggio da implicita a esplicita</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> per $2x + 3y - 6 = 0$, affermare che $m = \frac{2}{3}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> spostando $2x$ a destra dell'uguale cambia segno: $3y = -2x + 6$, da cui $m = -\frac{2}{3}$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa la formula $m = -\dfrac{a}{b}$ facendo attenzione al meno davanti, oppure isola sempre esplicitamente la $y$ passaggio per passaggio.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Dividere per zero nella formula della retta per due punti</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> per $A(3, -1)$ e $B(3, 7)$, scrivere $m = \dfrac{7 - (-1)}{3 - 3} = \dfrac{8}{0}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la divisione per $0$ non esiste. Due punti con la stessa ascissa individuano una retta verticale, che non ammette forma esplicita né coefficiente angolare.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> controlla <em>prima</em> se $x_1 = x_2$ (nel qual caso la retta è subito $x = 3$) oppure se $y_1 = y_2$ (nel qual caso è $y = y_1$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Dimenticare che $y - y_0 = k(x - x_0)$ esclude la retta verticale</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> in un problema che chiede «tutte le rette per $P(2, 1)$ con una certa proprietà», risolvere solo per $k$ e perdere la soluzione $x = 2$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> nessun valore reale finito di $k$ produce la retta verticale $x = x_0$. Nel TOLC-I è una trappola classica nei quesiti di tangenza a una circonferenza!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> quando cerchi una retta per $P(x_0, y_0)$, verifica sempre a parte se la retta verticale $x = x_0$ soddisfa la richiesta del problema.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere i segni nelle intercette della forma segmentaria</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> da $2x - 5y = 10$, dedurre che l'intercetta sull'asse $y$ sia $2$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> dividendo per $10$ si ottiene $\frac{x}{5} - \frac{y}{2} = 1$, cioè $\frac{x}{5} + \frac{y}{-2} = 1$. Il segno meno appartiene al denominatore!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> per non sbagliare mai, trova l'intercetta su $x$ ponendo $y = 0$ ($x = 5$) e quella su $y$ ponendo $x = 0$ ($y = -2$).</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>Forma implicita universale: $ax + by + c = 0$ con $(a, b) \neq (0, 0)$ (include anche le rette verticali).</li>
    <li>Forma esplicita ($b \neq 0$): $y = mx + q$, con $m = -\frac{a}{b}$ e $q = -\frac{c}{b}$ (intercetta verticale $(0, q)$).</li>
    <li>Forma segmentaria ($a, b, c \neq 0$): $\frac{x}{p} + \frac{y}{q} = 1$ con intercette $(p, 0)$ e $(0, q)$.</li>
    <li>Rette speciali: orizzontali $y = q$ ($m = 0$), verticali $x = k$ ($m$ non definito), per l'origine $y = mx$, bisettrici $y = \pm x$.</li>
    <li>Retta per un punto noto $m$: $y - y_0 = m(x - x_0)$ (controllare sempre a parte la verticale $x = x_0$!).</li>
    <li>Fascio improprio: $y = m_0 x + k$ (rette parallele). Fascio proprio: $r_1 + k r_2 = 0$, con centro $C = r_1 \cap r_2$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Data la retta di equazione $4x + 5y - 20 = 0$: (a) scrivila in forma esplicita individuando $m$ e $q$; (b) scrivila in forma segmentaria; (c) verifica se i punti $A(5, 0)$ e $B(1, 3)$ appartengono alla retta.</p>`,
      answer: String.raw`(a) $y = -\frac{4}{5}x + 4$ ($m=-\frac{4}{5}, q=4$); (b) $\frac{x}{5}+\frac{y}{4}=1$; (c) $A \in r$, $B \notin r$.`,
      solution: String.raw`
<ol>
  <li><strong>Forma esplicita:</strong> $5y = -4x + 20 \implies y = -\dfrac{4}{5}x + 4$, quindi $m = -\dfrac{4}{5}$ e $q = 4$.</li>
  <li><strong>Forma segmentaria:</strong> $4x + 5y = 20 \xrightarrow{:20} \dfrac{x}{5} + \dfrac{y}{4} = 1$.</li>
  <li><strong>Appartenenza:</strong>
    <ul>
      <li>Per $A(5, 0)$: $4(5) + 5(0) - 20 = 20 - 20 = 0$ $\Rightarrow$ $A \in r$.</li>
      <li>Per $B(1, 3)$: $4(1) + 5(3) - 20 = 4 + 15 - 20 = -1 \neq 0$ $\Rightarrow$ $B \notin r$.</li>
    </ul>
  </li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Scrivi l'equazione della retta passante per ciascuna coppia di punti: (a) $A(-1, 2)$ e $B(3, 10)$; (b) $C(4, -5)$ e $D(4, 9)$; (c) $E(-6, 3)$ e $F(2, 3)$.</p>`,
      answer: String.raw`(a) $y = 2x + 4$; (b) $x = 4$; (c) $y = 3$.`,
      solution: String.raw`
<ol>
  <li><strong>(a) $A(-1, 2)$, $B(3, 10)$:</strong> $m = \dfrac{10 - 2}{3 - (-1)} = \dfrac{8}{4} = 2$. Quindi $y - 2 = 2(x + 1) \implies y = 2x + 4$.</li>
  <li><strong>(b) $C(4, -5)$, $D(4, 9)$:</strong> hanno la stessa ascissa $x = 4$, quindi la retta è verticale: $x = 4$.</li>
  <li><strong>(c) $E(-6, 3)$, $F(2, 3)$:</strong> hanno la stessa ordinata $y = 3$, quindi la retta è orizzontale: $y = 3$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Determina l'area del triangolo formato dalla retta $r: 2x - 3y + 6 = 0$ con gli assi cartesiani $x$ e $y$.</p>`,
      answer: String.raw`$\mathcal{A} = 3$.`,
      solution: String.raw`
<ol>
  <li>Troviamo l'intersezione $A$ con l'asse $x$ ($y = 0$): $2x + 6 = 0 \implies x = -3$, quindi $A(-3, 0)$.</li>
  <li>Troviamo l'intersezione $B$ con l'asse $y$ ($x = 0$): $-3y + 6 = 0 \implies y = 2$, quindi $B(0, 2)$.</li>
  <li>Il triangolo $AOB$ è rettangolo nell'origine $O(0, 0)$, con cateti $OA = |-3| = 3$ e $OB = |2| = 2$.</li>
  <li>L'area vale: $\mathcal{A} = \dfrac{1}{2} \cdot OA \cdot OB = \dfrac{1}{2} \cdot 3 \cdot 2 = 3$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Dato il fascio di rette $(2 + k)x + (1 - k)y - 4 - k = 0$: (a) verifica che è un fascio proprio e trova il centro $C$; (b) determina la retta del fascio passante per l'origine $O(0, 0)$.</p>`,
      answer: String.raw`(a) $C\!\left(\frac{5}{3}, \frac{2}{3}\right)$; (b) $y = \frac{2}{5}x$ (ossia $2x - 5y = 0$), ottenuta per $k = -4$.`,
      solution: String.raw`
<ol>
  <li>Separiamo i termini indipendenti da $k$ e quelli moltiplicati per $k$:
  $$(2x + y - 4) + k(x - y - 1) = 0.$$</li>
  <li>Le generatrici sono $r_1: 2x + y - 4 = 0$ e $r_2: x - y - 1 = 0$. I loro coefficienti angolari sono $-2$ e $1$ (diversi), quindi sono incidenti: è un <strong>fascio proprio</strong>.</li>
  <li>Risolviamo il sistema sommando le due equazioni:
  $$(2x + y - 4) + (x - y - 1) = 0 \implies 3x - 5 = 0 \implies x = \frac{5}{3}$$
  Dalla seconda: $y = x - 1 = \dfrac{5}{3} - 1 = \dfrac{2}{3}$. Centro: $C\!\left(\frac{5}{3}, \frac{2}{3}\right)$.</li>
  <li>Imponiamo il passaggio per $O(0, 0)$: $-4 - k = 0 \implies k = -4$. Sostituendo $k = -4$ nel fascio:
  $$(2 - 4)x + (1 + 4)y = 0 \implies -2x + 5y = 0 \implies y = \frac{2}{5}x.$$</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale delle seguenti equazioni rappresenta la retta passante per $P(-1, 3)$ e per $Q(3, 1)$?</p>`,
      options: [
        { label: "A", text: String.raw`$x + 2y - 5 = 0$` },
        { label: "B", text: String.raw`$x - 2y + 7 = 0$` },
        { label: "C", text: String.raw`$2x + y - 1 = 0$` },
        { label: "D", text: String.raw`$x + 2y + 5 = 0$` },
        { label: "E", text: String.raw`$2x - y + 5 = 0$` }
      ],
      correctOption: "A",
      solution: String.raw`
<p>Calcoliamo il coefficiente angolare: $m = \dfrac{1 - 3}{3 - (-1)} = \dfrac{-2}{4} = -\dfrac{1}{2}$. Imponiamo il passaggio per $P(-1, 3)$:</p>
$$y - 3 = -\frac{1}{2}(x + 1) \implies 2y - 6 = -x - 1 \implies x + 2y - 5 = 0.$$
<p><em>Trucco rapido TOLC-I:</em> basta testare $P(-1, 3)$ e $Q(3, 1)$ nelle opzioni! In <strong>A</strong>: $-1 + 6 - 5 = 0$ e $3 + 2 - 5 = 0$. Entrambi verificati! Risposta corretta: <strong>A</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>B ($x-2y+7=0$):</strong> passa per $P(-1,3)$ ma non per $Q(3,1)$ ($3-2+7=8\neq 0$); errore di segno su $m$ ($+\frac{1}{2}$ anziché $-\frac{1}{2}$).</li>
    <li><strong>C ($2x+y-1=0$):</strong> passa per $P(-1,3)$ ma ha $m = -2$ (frazione $\Delta x/\Delta y$ invertita!).</li>
    <li><strong>D ($x+2y+5=0$):</strong> errore di segno nel termine noto $c$.</li>
    <li><strong>E ($2x-y+5=0$):</strong> passa per $P(-1,3)$ ma ha $m = +2$, non soddisfa $Q(3,1)$.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Nel piano cartesiano, per quale valore reale del parametro $k$ la retta di equazione $(2k - 1)x + (k + 3)y - 10 = 0$ è <strong>parallela all'asse delle ascisse</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`$k = -3$` },
        { label: "B", text: String.raw`$k = 0$` },
        { label: "C", text: String.raw`$k = \dfrac{1}{2}$` },
        { label: "D", text: String.raw`$k = -\dfrac{1}{2}$` },
        { label: "E", text: String.raw`$k = 3$` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Una retta $ax + by + c = 0$ è parallela all'asse delle ascisse (cioè <strong>orizzontale</strong>, $y = q$) se e solo se si annulla il coefficiente della $x$ ($a = 0$) mentre resta non nullo quello della $y$ ($b \neq 0$):</p>
$$2k - 1 = 0 \implies k = \frac{1}{2}$$
<p>Controllo su $b$: per $k = \frac{1}{2}$, si ha $b = \frac{1}{2} + 3 = \frac{7}{2} \neq 0$, e l'equazione diventa $\frac{7}{2}y = 10 \implies y = \frac{20}{7}$, retta orizzontale! Risposta corretta: <strong>C</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($k = -3$):</strong> annulla $b$ (il coefficiente della $y$), rendendo la retta parallela all'asse delle <em>ordinate</em> ($x = -\frac{10}{7}$).</li>
    <li><strong>B ($k = 0$):</strong> dà $-x + 3y - 10 = 0$, retta obliqua con $m = \frac{1}{3}$.</li>
    <li><strong>D ($k = -\frac{1}{2}$):</strong> errore di segno nel risolvere $2k - 1 = 0$.</li>
    <li><strong>E ($k = 3$):</strong> errore di segno pensando che $k + 3 = 0$ dia $k = 3$ (e comunque sarebbe verticale).</li>
  </ul>
</div>
`
    }
  ]
};
