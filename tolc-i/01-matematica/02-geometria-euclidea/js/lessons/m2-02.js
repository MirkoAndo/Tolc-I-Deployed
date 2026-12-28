window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m2-02"] = {
  id: "m2-02",
  sections: {
    intro: String.raw`
<p><em>Integrazione TOLC-I essenziale:</em> benché non sempre elencati separatamente nei programmi sintetici, i <strong>teoremi di Pitagora e di Euclide</strong> e i <strong>triangoli rettangoli notevoli ($45^\circ$-$45^\circ$-$90^\circ$ e $30^\circ$-$60^\circ$-$90^\circ$)</strong> sono lo strumento metrico più utilizzato in assoluto nella geometria del TOLC-I — tanto nel piano quanto nello spazio 3D (altezze, diagonali, apotemi, corde, distanze).</p>
<p>Memorizzare le <strong>terne pitagoriche primitive</strong> più comuni e i rapporti fissi nei triangoli $45^\circ$-$45^\circ$-$90^\circ$ e $30^\circ$-$60^\circ$-$90^\circ$ consente di risparmiare decine di secondi preziosi per quesito durante la prova a tempo.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Applicare il teorema di Pitagora, il suo inverso e riconoscere rapidamente il tipo di triangolo (acutangolo, rettangolo, ottusangolo) dal confronto tra $c^2$ e $a^2 + b^2$.</li>
  <li>Riconoscere e sfruttare i multipli delle principali <strong>terne pitagoriche</strong> ($(3,4,5)$, $(5,12,13)$, $(8,15,17)$, $(7,24,25)$).</li>
  <li>Padroneggiare il <strong>primo e il secondo teorema di Euclide</strong> e calcolare rapidamente l'altezza relativa all'ipotenusa ($h = \frac{ab}{c}$).</li>
  <li>Applicare con immediatezza le relazioni metriche nei triangoli rettangoli notevoli ($45^\circ$-$45^\circ$-$90^\circ$ e $30^\circ$-$60^\circ$-$90^\circ$), nella diagonale del quadrato e nell'altezza del triangolo equilatero.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Dalle lezioni <a href="#lesson/m1-03">1.3</a> e <a href="#lesson/m2-01">2.1</a> si utilizzano proiezione ortogonale, proprietà dei triangoli rettangoli, isosceli ed equilateri e algebra dei radicali (semplificazione e razionalizzazione).</p>
`,
    theory: String.raw`
<h3>1. Il teorema di Pitagora e la sua estensione classificativa</h3>
<p>In ogni triangolo rettangolo $ABC$ (retto in $C$), il quadrato costruito sull'ipotenusa $c$ è equivalente alla somma dei quadrati costruiti sui due cateti $a$ e $b$: $c^2 = a^2 + b^2$. È cruciale sapere che vale anche il <strong>teorema inverso</strong>: se un triangolo ha lati $a \le b \le c$ tali che $c^2 = a^2 + b^2$, allora il triangolo è necessariamente <em>rettangolo</em> (con angolo retto opposto a $c$).</p>
<p>Più in generale, confrontando $c^2$ con $a^2 + b^2$ (dove $c$ è sempre il <strong>lato più lungo</strong> e la terna verifica la disuguaglianza triangolare $c \lt a + b$), è possibile stabilire subito se un triangolo è acutangolo, rettangolo o ottusangolo senza conoscere alcun angolo:</p>
<ul>
  <li>se $c^2 \lt a^2 + b^2 \implies$ <strong>acutangolo</strong>;</li>
  <li>se $c^2 = a^2 + b^2 \implies$ <strong>rettangolo</strong>;</li>
  <li>se $c^2 \gt a^2 + b^2 \implies$ <strong>ottusangolo</strong>.</li>
</ul>

<h3>2. Terne pitagoriche</h3>
<p>Una <strong>terna pitagorica</strong> è una terna di numeri interi positivi $(a, b, c)$ tali che $a^2 + b^2 = c^2$. Se $a, b, c$ sono primi tra loro ($\operatorname{MCD}(a,b,c)=1$), la terna si dice <strong>primitiva</strong>. Moltiplicando una terna primitiva per un qualsiasi intero $k \ge 1$ si ottiene un'altra terna pitagorica valida: ad esempio da $(3, 4, 5)$ nascono $(6, 8, 10)$, $(9, 12, 15)$, $(15, 20, 25)$, $(30, 40, 50)$ e persino terne decimali come $(0{,}3;\, 0{,}4;\, 0{,}5)$!</p>

<h3>3. Primo e secondo teorema di Euclide</h3>
<p>Sia $ABC$ un triangolo rettangolo in $C$, e sia $CH = h$ l'altezza relativa all'ipotenusa $AB = c$. Il piede $H$ divide l'ipotenusa in due <strong>proiezioni ortogonali</strong> dei cateti: $p_a = \overline{HB}$ (proiezione del cateto $a$) e $p_b = \overline{AH}$ (proiezione del cateto $b$), con $p_a + p_b = c$. L'altezza $CH$ genera due triangoli rettangoli $ACH$ e $CBH$ entrambi <em>simili</em> al triangolo grande $ABC$, dando origine ai due celebri teoremi di Euclide:</p>
<ul>
  <li><strong>I teorema di Euclide:</strong> in un triangolo rettangolo, ogni cateto è <em>medio proporzionale</em> tra l'ipotenusa e la sua proiezione sull'ipotenusa ($c : a = a : p_a$, cioè $a^2 = c \cdot p_a$). Geometricamente: il quadrato sul cateto è equivalente al rettangolo avente per lati l'ipotenusa e la proiezione di quel cateto.</li>
  <li><strong>II teorema di Euclide:</strong> in un triangolo rettangolo, l'altezza relativa all'ipotenusa è <em>media proporzionale</em> tra le proiezioni dei due cateti sull'ipotenusa ($p_a : h = h : p_b$, cioè $h^2 = p_a \cdot p_b$). Geometricamente: il quadrato sull'altezza è equivalente al rettangolo delle due proiezioni.</li>
</ul>

<h3>4. Triangoli rettangoli notevoli</h3>
<p>Due triangoli rettangoli si presentano così spesso nei quesiti TOLC-I da meritare riconoscimento istantaneo (evitando la trigonometria):</p>
<ul>
  <li><strong>Triangolo $45^\circ$–$45^\circ$–$90^\circ$ (mezzo quadrato):</strong> triangolo rettangolo isoscele con due cateti congruenti $l$. L'ipotenusa (diagonale del quadrato) vale $l\sqrt{2}$. Inversamente, nota l'ipotenusa $d$, il cateto vale $\dfrac{d}{\sqrt{2}} = \dfrac{d\sqrt{2}}{2}$.</li>
  <li><strong>Triangolo $30^\circ$–$60^\circ$–$90^\circ$ (mezzo triangolo equilatero):</strong> tagliando un triangolo equilatero di lato $l$ lungo un'altezza si ottengono due triangoli rettangoli con ipotenusa $l$, cateto corto (opposto a $30^\circ$) pari a $\dfrac{l}{2}$ e cateto lungo (opposto a $60^\circ$, cioè l'altezza del triangolo equilatero) pari a $\dfrac{l\sqrt{3}}{2}$.</li>
</ul>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Cateti, ipotenusa e proiezioni</div>
  <p>In un triangolo rettangolo $ABC$ (con angolo retto in $C$): i lati $a = \overline{BC}$ e $b = \overline{AC}$ adiacenti all'angolo retto sono i <strong>cateti</strong>; il lato $c = \overline{AB}$ opposto all'angolo retto è l'<strong>ipotenusa</strong> (sempre il lato più lungo). Se $H$ è la proiezione ortogonale di $C$ su $AB$, $h = \overline{CH}$ è l'altezza relativa all'ipotenusa, mentre $p_a = \overline{HB}$ e $p_b = \overline{AH}$ sono le proiezioni dei cateti sull'ipotenusa.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Media proporzionale</div>
  <p>Un segmento (o numero positivo) $x$ si dice <strong>medio proporzionale</strong> tra $u$ e $v$ se vale la proporzione $u : x = x : v$, ossia $x^2 = u \cdot v \iff x = \sqrt{u \cdot v}$ (media geometrica di $u$ e $v$).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Terna pitagorica primitiva</div>
  <p>Una terna di interi positivi $(a, b, c)$ è una <strong>terna pitagorica</strong> se $a^2 + b^2 = c^2$; è <strong>primitiva</strong> se $\operatorname{MCD}(a, b, c) = 1$ (nessun fattore primo comune a tutti e tre i numeri).</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Teorema di Pitagora e formule inverse</div>
  $$c^2 = a^2 + b^2 \quad\Longleftrightarrow\quad c = \sqrt{a^2 + b^2}, \qquad a = \sqrt{c^2 - b^2}, \qquad b = \sqrt{c^2 - a^2}$$
  <p><strong>Altezza relativa all'ipotenusa (da doppia espressione dell'area):</strong></p>
  $$\mathcal{A} = \frac{a \cdot b}{2} = \frac{c \cdot h}{2} \implies h = \frac{a \cdot b}{c}$$
  <p><strong>Mediana relativa all'ipotenusa:</strong> $m_c = \dfrac{c}{2}$ (uguale al raggio della circonferenza circoscritta!).</p>
</div>

<div class="formula-box">
  <div class="formula-box-title">Primo e secondo teorema di Euclide (con $c = p_a + p_b$)</div>
  $$\text{I Euclide:}\quad a^2 = c \cdot p_a, \qquad b^2 = c \cdot p_b \qquad\left(\text{quindi } \frac{a^2}{b^2} = \frac{p_a}{p_b}\right)$$
  $$\text{II Euclide:}\quad h^2 = p_a \cdot p_b \qquad\Longleftrightarrow\qquad h = \sqrt{p_a \cdot p_b}$$
  <p><em>Condizione di validità:</em> valgono <strong>esclusivamente nei triangoli rettangoli</strong>, con $h$ tracciata perpendicolarmente all'<em>ipotenusa</em>.</p>
</div>

<div class="formula-box">
  <div class="formula-box-title">Triangoli rettangoli notevoli e applicazioni immediate</div>
  <ul>
    <li><strong>$45^\circ$–$45^\circ$–$90^\circ$ (rapporto lati $1 : 1 : \sqrt{2}$):</strong> ipotenusa $= l\sqrt{2}$; cateto $= \dfrac{d}{\sqrt{2}} = \dfrac{d\sqrt{2}}{2}$.</li>
    <li><strong>$30^\circ$–$60^\circ$–$90^\circ$ (rapporto lati $1 : \sqrt{3} : 2$):</strong> se ipotenusa $= 2x$, cateto opposto a $30^\circ = x$, cateto opposto a $60^\circ = x\sqrt{3}$.</li>
    <li><strong>Triangolo equilatero di lato $l$:</strong> altezza $h = \dfrac{l\sqrt{3}}{2}$; lato da altezza $l = \dfrac{2h}{\sqrt{3}} = \dfrac{2h\sqrt{3}}{3}$.</li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Terna pitagorica primitiva</th>
        <th>Verifica ($a^2 + b^2 = c^2$)</th>
        <th>Multipli più frequenti nel TOLC-I</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>$(3,\; 4,\; 5)$</strong></td>
        <td>$9 + 16 = 25$</td>
        <td>$(6,8,10)$, $(9,12,15)$, $(12,16,20)$, $(15,20,25)$, $(30,40,50)$</td>
      </tr>
      <tr>
        <td><strong>$(5,\; 12,\; 13)$</strong></td>
        <td>$25 + 144 = 169$</td>
        <td>$(10,24,26)$, $(15,36,39)$</td>
      </tr>
      <tr>
        <td><strong>$(8,\; 15,\; 17)$</strong></td>
        <td>$64 + 225 = 289$</td>
        <td>$(16,30,34)$</td>
      </tr>
      <tr>
        <td><strong>$(7,\; 24,\; 25)$</strong></td>
        <td>$49 + 576 = 625$</td>
        <td>$(14,48,50)$</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Teorema di Pitagora (scomposizione in un quadrato di lato $a + b$)</div>
  <p>Consideriamo un quadrato grande di lato $a + b$, la cui area è $(a + b)^2 = a^2 + 2ab + b^2$.</p>
  <ol>
    <li>Su ciascuno dei quattro lati segniamo il punto che li divide in due segmenti di lunghezza $a$ e $b$ (in ordine ciclico attorno al quadrato).</li>
    <li>Congiungendo i quattro punti otteniamo <strong>quattro triangoli rettangoli</strong> congruenti (per LAL, di cateti $a, b$ e ipotenusa $c$) agli angoli, e al centro un quadrilatero di lato $c$.</li>
    <li>In ciascun vertice interno, l'angolo $\theta$ del quadrilatero centrale è supplementare alla somma dei due angoli acuti $\alpha, \beta$ del triangolo rettangolo; poiché $\alpha + \beta = 90^\circ$, si ha $\theta = 180^\circ - 90^\circ = 90^\circ$. Quindi il quadrilatero centrale è esattamente un <strong>quadrato di area $c^2$</strong>!</li>
    <li>Uguagliando l'area totale alla somma delle cinque parti interne:
    $$(a + b)^2 = c^2 + 4 \cdot \frac{ab}{2} \implies a^2 + 2ab + b^2 = c^2 + 2ab \implies a^2 + b^2 = c^2. \quad \square$$</li>
  </ol>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — I e II teorema di Euclide (e deduzione algebrica di Pitagora)</div>
  <p>Nel triangolo rettangolo $ABC$ (retto in $C$), tracciamo l'altezza $CH = h$ sull'ipotenusa $AB = c$. Poniamo $\alpha = \hat{A}$, sicché $\hat{B} = 90^\circ - \alpha$.</p>
  <ol>
    <li>Nel triangolo rettangolo $ACH$ (retto in $H$), l'angolo in $C$ vale $90^\circ - \alpha = \hat{B}$. Analogamente, in $CBH$ l'angolo in $C$ vale $\alpha = \hat{A}$.</li>
    <li>Pertanto i tre triangoli $ABC$, $ACH$ e $CBH$ hanno tutti gli stessi angoli ($\alpha, 90^\circ - \alpha, 90^\circ$), quindi sono <strong>simili</strong>: i rapporti tra lati opposti ad angoli uguali coincidono.</li>
    <li>Da $ABC \sim CBH$ (ipotenusa / cateto opposto a $\alpha$): $\dfrac{c}{a} = \dfrac{a}{p_a} \implies a^2 = c \cdot p_a$ (<strong>I Euclide</strong>). Analogamente $b^2 = c \cdot p_b$.</li>
    <li>Da $ACH \sim CBH$ (cateto opposto a $\alpha$ / cateto opposto a $90^\circ-\alpha$): $\dfrac{h}{p_b} = \dfrac{p_a}{h} \implies h^2 = p_a \cdot p_b$ (<strong>II Euclide</strong>).</li>
    <li><em>Bonus elegante:</em> sommando i due risultati del I teorema otteniamo subito Pitagora: $a^2 + b^2 = c p_a + c p_b = c(p_a + p_b) = c \cdot c = c^2$. $\square$</li>
  </ol>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Classificare un triangolo e riconoscere multipli di terne pitagoriche</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> (a) Un triangolo rettangolo ha ipotenusa $39\text{ cm}$ e un cateto $15\text{ cm}$. Trova l'altro cateto e l'altezza relativa all'ipotenusa. (b) Stabilisci se un triangolo di lati $7, 9, 12$ è acutangolo, rettangolo o ottusangolo.</p>
    <ol class="step-list">
      <li><strong>(a) Riconoscimento rapido della terna:</strong> dividiamo $15$ e $39$ per $\operatorname{MCD}(15,39) = 3$: otteniamo $5$ e $13$! È un multiplo $\times 3$ della terna primitiva $(5, 12, 13)$. Quindi l'altro cateto è $a = 12 \times 3 = 36\text{ cm}$.</li>
      <li><strong>Altezza relativa all'ipotenusa:</strong> $h = \dfrac{a \cdot b}{c} = \dfrac{36 \times 15}{39} = \dfrac{36 \times 5}{13} = \dfrac{180}{13}\text{ cm} \approx 13{,}85\text{ cm}$.</li>
      <li><strong>(b) Classificazione di $(7, 9, 12)$:</strong> verifichiamo prima l'esistenza: $12 \lt 7 + 9 = 16$ (esiste). Confrontiamo il quadrato del lato più lungo con la somma dei quadrati degli altri due:
      $$c^2 = 12^2 = 144, \qquad a^2 + b^2 = 7^2 + 9^2 = 49 + 81 = 130.$$
      Poiché $144 \gt 130$ ($c^2 \gt a^2 + b^2$), il triangolo è <strong>ottusangolo</strong>.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Applicazione combinata dei due teoremi di Euclide</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> In un triangolo rettangolo le proiezioni dei cateti sull'ipotenusa misurano $p_a = 9\text{ cm}$ e $p_b = 16\text{ cm}$. Calcola l'ipotenusa, l'altezza relativa all'ipotenusa, i due cateti e il perimetro.</p>
    <ol class="step-list">
      <li><strong>Ipotenusa:</strong> $c = p_a + p_b = 9 + 16 = 25\text{ cm}$.</li>
      <li><strong>Altezza (II teorema di Euclide):</strong> $h = \sqrt{p_a \cdot p_b} = \sqrt{9 \times 16} = \sqrt{144} = 12\text{ cm}$.</li>
      <li><strong>Cateti (I teorema di Euclide):</strong>
      $$a = \sqrt{c \cdot p_a} = \sqrt{25 \times 9} = 5 \times 3 = 15\text{ cm}, \qquad b = \sqrt{c \cdot p_b} = \sqrt{25 \times 16} = 5 \times 4 = 20\text{ cm}.$$</li>
      <li><strong>Verifica e perimetro:</strong> $(15, 20, 25)$ è esattamente $5 \times (3, 4, 5)$, e $h = \frac{15 \times 20}{25} = 12\text{ cm}$! Perimetro: $2p = 15 + 20 + 25 = 60\text{ cm}$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Triangolo non rettangolo risolto scomponendo in due triangoli notevoli</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> In un triangolo $ABC$, si ha $\hat{A} = 45^\circ$, $\hat{B} = 60^\circ$ e il lato $\overline{AC} = 6\sqrt{2}\text{ cm}$. Determina la lunghezza dei lati $BC$ e $AB$.</p>
    <ol class="step-list">
      <li><strong>Strategia:</strong> tracciamo l'altezza $CH$ relativa alla base $AB$ (che cade <em>internamente</em> perché $\hat{A}$ e $\hat{B}$ sono entrambi acuti). Il triangolo $ABC$ viene così diviso in due triangoli rettangoli notevoli!</li>
      <li><strong>Triangolo $AHC$ ($45^\circ$–$45^\circ$–$90^\circ$):</strong> l'ipotenusa è $\overline{AC} = 6\sqrt{2}\text{ cm}$. Dividendo per $\sqrt{2}$ otteniamo immediatamente i due cateti congruenti:
      $$\overline{AH} = \overline{CH} = \frac{6\sqrt{2}}{\sqrt{2}} = 6\text{ cm}.$$</li>
      <li><strong>Triangolo $BHC$ ($30^\circ$–$60^\circ$–$90^\circ$):</strong> il cateto opposto all'angolo di $60^\circ$ è $\overline{CH} = 6\text{ cm}$. Poiché esso è uguale a $\overline{BH}\sqrt{3}$, ricaviamo il cateto corto (opposto a $30^\circ$):
      $$\overline{BH} = \frac{6}{\sqrt{3}} = \frac{6\sqrt{3}}{3} = 2\sqrt{3}\text{ cm}.$$
      L'ipotenusa $BC$ è il doppio del cateto corto: $\overline{BC} = 2\overline{BH} = 4\sqrt{3}\text{ cm}$.</li>
      <li><strong>Base totale $AB$:</strong> $\overline{AB} = \overline{AH} + \overline{BH} = 6 + 2\sqrt{3}\text{ cm}$.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 700 225" width="700" height="225" role="img" aria-label="Triangolo rettangolo con altezza sull'ipotenusa e teoremi di Euclide">
    <!-- Left panel: Euclid geometry -->
    <rect x="16" y="16" width="320" height="193" rx="10" fill="#161b22" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="176" y="38" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Teoremi di Euclide</text>
    <!-- Right triangle: A(48, 162), B(304, 162), c=256. Pick p_b=163.84 -> H(212, 162), p_a=92.16.
         h = sqrt(164*92) = 122.8 -> wait slightly flatter for fit: take c=250 (A=50, B=300), p_b=160 (H=210), p_a=90. Wait h=sqrt(160*90)=120 -> C=(210,42) too high.
         Scale 0.72: c=250, use p_b=180, p_a=70 -> h=sqrt(180*70)=112 -> C(230, 50) no, pick c=240, H at 3/4? p_b=153.6, p_a=86.4 -> h=115.2.
         Scale down height nicely using true semicircle of radius 110 centered at (176, 164):
         A(66,164), B(286,164) -> c=220, R=110. Pick C at x = 176+66 = 242 -> dx=66, dy=sqrt(110^2-66^2)=88 -> C(242, 76)! PERFECT RIGHT ANGLE! -->
    <polygon points="66,164 286,164 242,76" fill="#58a6ff" fill-opacity="0.08" stroke="#c9d1d9" stroke-width="2.2"></polygon>
    <!-- Altitude h from C(242,76) to H(242,164) -->
    <line x1="242" y1="76" x2="242" y2="164" stroke="#3fb950" stroke-width="2.5"></line>
    <!-- Projections highlighted on hypotenuse -->
    <line x1="66" y1="164" x2="242" y2="164" stroke="#e3b341" stroke-width="3.6"></line>
    <line x1="242" y1="164" x2="286" y2="164" stroke="#d2a8ff" stroke-width="3.6"></line>
    <!-- Right angle markers at C and H -->
    <!-- Vector CA=(-176,88) unit=(-0.894,0.447); CB=(44,88) unit=(0.447,0.894) -->
    <polyline points="232,81 237,91 247,86" fill="none" stroke="#c9d1d9" stroke-width="1.6"></polyline>
    <polyline points="242,153 253,153 253,164" fill="none" stroke="#3fb950" stroke-width="1.6"></polyline>
    <g font-family="system-ui, sans-serif" font-size="12" font-weight="700">
      <text x="53" y="169" fill="#e6edf3">A</text>
      <text x="292" y="169" fill="#e6edf3">B</text>
      <text x="242" y="67" fill="#e6edf3" text-anchor="middle">C (90°)</text>
      <text x="242" y="181" fill="#3fb950" text-anchor="middle">H</text>
      <text x="142" y="114" fill="#58a6ff">b</text>
      <text x="271" y="118" fill="#58a6ff">a</text>
      <text x="228" y="128" fill="#3fb950">h</text>
      <text x="154" y="181" fill="#e3b341" text-anchor="middle">p_b</text>
      <text x="268" y="181" fill="#d2a8ff" text-anchor="middle">p_a</text>
    </g>
    <text x="176" y="199" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">a² = c·p_a · b² = c·p_b · h² = p_a·p_b</text>

    <!-- Right panel: Special right triangles -->
    <rect x="364" y="16" width="320" height="193" rx="10" fill="#161b22" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="524" y="38" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Triangoli rettangoli notevoli</text>
    <!-- 45-45-90 triangle (left inside right panel) -->
    <polygon points="388,162 478,162 388,72" fill="#39c5cf" fill-opacity="0.1" stroke="#39c5cf" stroke-width="2.2"></polygon>
    <polyline points="388,151 399,151 399,162" fill="none" stroke="#39c5cf" stroke-width="1.5"></polyline>
    <g font-family="system-ui, sans-serif" font-size="11.5" font-weight="700">
      <text x="433" y="178" fill="#39c5cf" text-anchor="middle">x</text>
      <text x="377" y="118" fill="#39c5cf" text-anchor="middle">x</text>
      <text x="447" y="110" fill="#e6edf3">x√2</text>
      <text x="404" y="102" fill="#9aa4b2" font-size="10.5">45°</text>
      <text x="451" y="156" fill="#9aa4b2" font-size="10.5">45°</text>
      <text x="433" y="198" fill="#9aa4b2" text-anchor="middle">1 : 1 : √2</text>
    </g>
    <!-- 30-60-90 triangle (right inside right panel): base 64 (30-60-90: height = 64*1.732 = 110.8) -> base 58, height 100 -->
    <polygon points="546,162 604,162 546,62" fill="#e3b341" fill-opacity="0.1" stroke="#e3b341" stroke-width="2.2"></polygon>
    <polyline points="546,151 557,151 557,162" fill="none" stroke="#e3b341" stroke-width="1.5"></polyline>
    <g font-family="system-ui, sans-serif" font-size="11.5" font-weight="700">
      <text x="575" y="178" fill="#e3b341" text-anchor="middle">x</text>
      <text x="530" y="116" fill="#e3b341" text-anchor="middle">x√3</text>
      <text x="588" y="109" fill="#e6edf3">2x</text>
      <text x="551" y="96" fill="#9aa4b2" font-size="10.5">30°</text>
      <text x="581" y="156" fill="#9aa4b2" font-size="10.5">60°</text>
      <text x="584" y="198" fill="#9aa4b2" text-anchor="middle">1 : √3 : 2</text>
    </g>
  </svg>
  <div class="visual-caption">Figura 1 — A sinistra: schema del primo e secondo teorema di Euclide (costruito su una semicirconferenza per garantire l'angolo retto esatto in $C$). A destra: proporzioni fisse nei triangoli rettangoli notevoli.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Applicare Pitagora sommando $\sqrt{a^2 + b^2} = a + b$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> $\sqrt{3^2 + 4^2} = 3 + 4 = 7$ oppure $\sqrt{a^2 - b^2} = a - b$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la radice quadrata <em>non è distributiva</em> rispetto all'addizione o alla sottrazione!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> calcola prima i quadrati, poi somma o sottrai, e <em>solo alla fine</em> estrai la radice: $\sqrt{9 + 16} = \sqrt{25} = 5$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Confondere il lato opposto a $30^\circ$ con quello opposto a $60^\circ$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> in un triangolo $30^\circ$–$60^\circ$–$90^\circ$ con ipotenusa $10$, dire che il lato opposto a $30^\circ$ è $5\sqrt{3}$ e quello opposto a $60^\circ$ è $5$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> viola la regola che a <em>angolo minore sta opposto lato minore</em> ($30^\circ \lt 60^\circ$ e $5 \lt 5\sqrt{3} \approx 8{,}66$).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> associa sempre la metà dell'ipotenusa ($x$) all'angolo più piccolo ($30^\circ$) e $x\sqrt{3}$ all'angolo di $60^\circ$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Scambiare le ipotesi del primo e secondo teorema di Euclide</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> scrivere $a^2 = p_a \cdot p_b$ oppure $h^2 = c \cdot p_a$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> nel I teorema si moltiplica l'<em>intera ipotenusa</em> $c$ per la proiezione dello <em>stesso</em> cateto; nel II teorema si moltiplicano le due <em>proiezioni</em> tra loro.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> verifica visivamente i due triangoli: il <strong>cateto</strong> guarda l'ipotenusa tutta ($a^2 = c \cdot p_a$); l'<strong>altezza</strong> sta in mezzo alle due proiezioni ($h^2 = p_a \cdot p_b$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Classificare il triangolo confrontando il lato sbagliato con gli altri due</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> per $(5, 7, 10)$ calcolare $5^2 \lt 7^2 + 10^2$ e concludere erroneamente «acutangolo».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il test di ottusità va eseguito esclusivamente rispetto all'angolo <em>maggiore</em>, che è opposto al lato più lungo ($10$).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> ordina sempre i lati dal più piccolo al più grande e isola il maggiore a sinistra: $10^2 = 100 \gt 5^2 + 7^2 = 74 \implies$ il triangolo è <strong>ottusangolo</strong>!</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Pitagora:</strong> $c^2 = a^2 + b^2$. Con $c$ lato maggiore (e $c \lt a+b$): $c^2 \lt a^2+b^2$ acutangolo, $=$ rettangolo, $\gt$ ottusangolo.</li>
    <li><strong>Terne primitive da ricordare:</strong> $(3,4,5)$, $(5,12,13)$, $(8,15,17)$, $(7,24,25)$ e tutti i loro multipli.</li>
    <li><strong>Altezza sull'ipotenusa:</strong> $h = \dfrac{ab}{c}$. <strong>Mediana sull'ipotenusa:</strong> $m_c = \dfrac{c}{2}$.</li>
    <li><strong>I Euclide:</strong> $a^2 = c \cdot p_a$ e $b^2 = c \cdot p_b$. <strong>II Euclide:</strong> $h^2 = p_a \cdot p_b$.</li>
    <li><strong>$45^\circ$–$45^\circ$–$90^\circ$:</strong> $x : x : x\sqrt{2}$ (diagonale del quadrato $d = l\sqrt{2}$).</li>
    <li><strong>$30^\circ$–$60^\circ$–$90^\circ$:</strong> $x : x\sqrt{3} : 2x$ (altezza del triangolo equilatero $h = \frac{l\sqrt{3}}{2}$).</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Un triangolo rettangolo ha un cateto di $16\text{ cm}$ e l'ipotenusa di $34\text{ cm}$. Determina l'altro cateto, il perimetro, l'area e l'altezza relativa all'ipotenusa.</p>`,
      answer: String.raw`Altro cateto $= 30\text{ cm}$, perimetro $= 80\text{ cm}$, area $= 240\text{ cm}^2$, $h = \frac{240}{17}\text{ cm} \approx 14{,}12\text{ cm}$.`,
      solution: String.raw`
<ol>
  <li>Riconosciamo $16 = 2 \cdot 8$ e $34 = 2 \cdot 17$, cioè un multiplo della terna primitiva $(8, 15, 17)$: quindi l'altro cateto è $a = 2 \cdot 15 = 30\text{ cm}$. (Verifica: $\sqrt{34^2 - 16^2} = \sqrt{1156 - 256} = \sqrt{900} = 30$.)</li>
  <li>Perimetro: $2p = 16 + 30 + 34 = 80\text{ cm}$.</li>
  <li>Area: $\mathcal{A} = \dfrac{16 \times 30}{2} = 240\text{ cm}^2$.</li>
  <li>Altezza sull'ipotenusa: $h = \dfrac{16 \times 30}{34} = \dfrac{480}{34} = \dfrac{240}{17}\text{ cm} \approx 14{,}12\text{ cm}$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Determina la diagonale di un quadrato di lato $5\sqrt{2}\text{ cm}$ e il lato di un triangolo equilatero la cui altezza misura $9\text{ cm}$.</p>`,
      answer: String.raw`Diagonale quadrato $= 10\text{ cm}$; lato triangolo equilatero $= 6\sqrt{3}\text{ cm}$.`,
      solution: String.raw`
<ol>
  <li><strong>Quadrato:</strong> $d = l\sqrt{2} = 5\sqrt{2} \cdot \sqrt{2} = 5 \cdot 2 = 10\text{ cm}$.</li>
  <li><strong>Triangolo equilatero:</strong> poiché $h = \dfrac{l\sqrt{3}}{2}$, si ricava:
  $$l = \frac{2h}{\sqrt{3}} = \frac{18}{\sqrt{3}} = \frac{18\sqrt{3}}{3} = 6\sqrt{3}\text{ cm}.$$</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>In un triangolo rettangolo un cateto misura $15\text{ cm}$ e la sua proiezione sull'ipotenusa misura $9\text{ cm}$. Determina la lunghezza dell'ipotenusa, la proiezione dell'altro cateto, l'altro cateto e l'altezza relativa all'ipotenusa.</p>`,
      answer: String.raw`$c = 25\text{ cm}$, $p_b = 16\text{ cm}$, $b = 20\text{ cm}$, $h = 12\text{ cm}$.`,
      solution: String.raw`
<ol>
  <li>Dal <strong>I teorema di Euclide</strong>: $a^2 = c \cdot p_a \implies 15^2 = c \cdot 9 \implies c = \dfrac{225}{9} = 25\text{ cm}$.</li>
  <li>L'altra proiezione si ottiene per differenza: $p_b = c - p_a = 25 - 9 = 16\text{ cm}$.</li>
  <li>Secondo cateto (I Euclide o Pitagora): $b = \sqrt{25 \cdot 16} = 20\text{ cm}$.</li>
  <li>Altezza relativa all'ipotenusa (II Euclide): $h = \sqrt{p_a \cdot p_b} = \sqrt{9 \cdot 16} = 12\text{ cm}$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>In un trapezio rettangolo la base maggiore è $18\text{ cm}$, la base minore è $10\text{ cm}$ e l'angolo acuto adiacente alla base maggiore misura $60^\circ$. Calcola la lunghezza del lato obliquo, dell'altezza e della diagonale minore.</p>`,
      answer: String.raw`Lato obliquo $= 16\text{ cm}$, altezza $= 8\sqrt{3}\text{ cm}$, diagonale minore $= 2\sqrt{73}\text{ cm}$.`,
      solution: String.raw`
<ol>
  <li>Tracciamo l'altezza $CH$ dall'estremo $C$ della base minore alla base maggiore $AB$. Si forma un triangolo rettangolo $CHB$ con angolo $\hat{B} = 60^\circ$ (quindi $30^\circ$–$60^\circ$–$90^\circ$).</li>
  <li>Il cateto corto (proiezione del lato obliquo) è $\overline{HB} = 18 - 10 = 8\text{ cm}$, opposto a $30^\circ$.</li>
  <li>Quindi il lato obliquo (ipotenusa) misura $\overline{CB} = 2 \times 8 = 16\text{ cm}$ e l'altezza misura $h = \overline{CH} = 8\sqrt{3}\text{ cm}$.</li>
  <li>La diagonale minore $AC$ è l'ipotenusa del triangolo rettangolo $AHC$ di cateti $\overline{AH} = 10\text{ cm}$ e $\overline{CH} = 8\sqrt{3}\text{ cm}$:
  $$\overline{AC} = \sqrt{10^2 + (8\sqrt{3})^2} = \sqrt{100 + 192} = \sqrt{292} = 2\sqrt{73}\text{ cm}.$$</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>In un triangolo rettangolo l'altezza relativa all'ipotenusa è lunga $6\text{ cm}$ e divide l'ipotenusa in due segmenti tali che uno è il quadruplo dell'altro. Quanto misura l'ipotenusa?</p>`,
      options: [
        { label: "A", text: String.raw`$12\text{ cm}$` },
        { label: "B", text: String.raw`$15\text{ cm}$` },
        { label: "C", text: String.raw`$18\text{ cm}$` },
        { label: "D", text: String.raw`$20\text{ cm}$` },
        { label: "E", text: String.raw`$30\text{ cm}$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Indichiamo con $x$ la proiezione minore; l'altra sarà $4x$. Applichiamo il <strong>secondo teorema di Euclide</strong>:</p>
$$h^2 = p_a \cdot p_b \implies 6^2 = x \cdot 4x \implies 36 = 4x^2 \implies x^2 = 9 \implies x = 3\text{ cm}$$
<p>(escludendo $x = -3$ perché una lunghezza è positiva). Le due proiezioni misurano quindi $3\text{ cm}$ e $12\text{ cm}$, e l'ipotenusa è:</p>
$$c = x + 4x = 5x = 5 \times 3 = 15\text{ cm}.$$
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($12\text{ cm}$):</strong> è solo la proiezione <em>maggiore</em> ($4x$), dimenticando di sommare la minore $x = 3$.</li>
    <li><strong>C ($18\text{ cm}$) e D ($20\text{ cm}$):</strong> nascono da errori nel gestire il fattore $4$ ($36 = 4x^2$) o nel confondere II e I teorema di Euclide.</li>
    <li><strong>E ($30\text{ cm}$):</strong> è il doppio dell'ipotenusa corretta, errore di chi confonde $x^2$ con $2x$.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Un rettangolo ha la diagonale lunga $12\text{ cm}$ che forma un angolo di $30^\circ$ con il lato maggiore. Qual è il <strong>perimetro</strong> del rettangolo?</p>`,
      options: [
        { label: "A", text: String.raw`$12(1 + \sqrt{2})\text{ cm}$` },
        { label: "B", text: String.raw`$6(1 + \sqrt{3})\text{ cm}$` },
        { label: "C", text: String.raw`$12(1 + \sqrt{3})\text{ cm}$` },
        { label: "D", text: String.raw`$24\text{ cm}$` },
        { label: "E", text: String.raw`$36\sqrt{3}\text{ cm}$` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>La diagonale divide il rettangolo in due triangoli rettangoli $30^\circ$–$60^\circ$–$90^\circ$ con ipotenusa $d = 12\text{ cm}$:</p>
<ul>
  <li>Il <strong>lato minore</strong> $h$ (opposto a $30^\circ$) vale la metà dell'ipotenusa: $h = \dfrac{12}{2} = 6\text{ cm}$.</li>
  <li>Il <strong>lato maggiore</strong> $b$ (adiacente a $30^\circ$, opposto a $60^\circ$) vale $b = 6\sqrt{3}\text{ cm}$.</li>
</ul>
<p>Il perimetro è quindi:</p>
$$2p = 2(b + h) = 2(6\sqrt{3} + 6) = 12(1 + \sqrt{3})\text{ cm}.$$
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>B ($6(1 + \sqrt{3})\text{ cm}$):</strong> è il <em>semiperimetro</em> ($b + h$), trappola tipicissima del TOLC-I!</li>
    <li><strong>A ($12(1 + \sqrt{2})\text{ cm}$):</strong> confonde il triangolo $30^\circ$–$60^\circ$–$90^\circ$ con il $45^\circ$–$45^\circ$–$90^\circ$.</li>
    <li><strong>D ($24\text{ cm}$):</strong> valore di $2d$ o errore di stima.</li>
    <li><strong>E ($36\sqrt{3}\text{ cm}$):</strong> è numericamente l'<em>area</em> ($6 \cdot 6\sqrt{3}$), non il perimetro!</li>
  </ul>
</div>
`
    }
  ]
};
