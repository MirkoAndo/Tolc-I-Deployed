window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m5-01"] = {
  id: "m5-01",
  sections: {
    intro: String.raw`
<p>Abbandoniamo le facce piane dei poliedri per studiare i <strong>solidi di rotazione</strong> generati dal moto rigido di figure piane attorno a una retta (l'<em>asse</em>): il <strong>cilindro</strong> (rotazione di un rettangolo attorno a un lato) e il <strong>cono</strong> (rotazione di un triangolo rettangolo attorno a un cateto).</p>
<p>Nel <strong>TOLC-I</strong> sono classicissimi tre tipi di domande su cilindri e coni: (1) determinare il solido ottenuto ruotando una figura piana attorno a un lato o all'ipotenusa (doppio cono!), (2) riconoscere le relazioni semplificate nei casi <strong>equilateri</strong> (cilindro equilatero: $h = 2r$; cono equilatero: $a = 2r$), (3) collegare il raggio e l'apotema del cono all'angolo al centro del <strong>settore circolare</strong> ottenuto sviluppando la superficie laterale sul piano.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Descrivere cilindro e cono retti come solidi di rotazione e riconoscere il <strong>doppio cono</strong> generato dalla rotazione attorno all'ipotenusa.</li>
  <li>Padroneggiare le formule di superficie laterale, superficie totale e volume del <strong>cilindro</strong> e del <strong>cono</strong> (inclusi i casi equilateri).</li>
  <li>Sviluppare la superficie laterale del cono in un <strong>settore circolare</strong> di raggio $a$ e arco $2\pi r$, calcolando l'angolo al centro $\alpha = \frac{r}{a}\cdot 360^\circ$.</li>
  <li>Applicare il rapporto $1:3$ tra volume del cono e del cilindro di stessa base e altezza, e calcolare le misure del <strong>tronco di cono</strong>.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Dalle lezioni <a href="#lesson/m1-05">1.5</a>, <a href="#lesson/m2-02">2.2</a>, <a href="#lesson/m2-03">2.3</a>, <a href="#lesson/m3-01">3.1</a>, <a href="#lesson/m3-04">3.4</a> e Modulo 4 si utilizzano Pitagora, similitudine, circonferenza/settore circolare, aree piane e analogia con prismi e piramidi.</p>
`,
    theory: String.raw`
<h3>1. Solidi di rotazione: cilindro e cono retti</h3>
<p>Ruotando di $360^\circ$ una figura piana attorno a una retta $r$ del suo piano (che non l'attraversi) si ottiene un <strong>solido rotondo</strong> (o di rotazione):</p>
<ul>
  <li><strong>Cilindro circolare retto:</strong> si ottiene ruotando un <em>rettangolo</em> di dimensioni $r$ e $h$ attorno al lato di lunghezza $h$. Il lato parallelo all'asse descrive la superficie laterale; i due lati di lunghezza $r$ generano le due basi circolari congruenti e parallele. Attenzione: ruotare lo stesso rettangolo attorno al lato $b$ anziché $a$ genera due cilindri con <strong>volumi diversi</strong> ($V_1 = \pi a^2 b$ contro $V_2 = \pi b^2 a$), ma <strong>stessa superficie laterale</strong> ($2\pi ab$)!</li>
  <li><strong>Cono circolare retto:</strong> si ottiene ruotando un <em>triangolo rettangolo</em> attorno a uno dei suoi cateti (che diventa l'altezza $h$). L'altro cateto diventa il raggio di base $r$, mentre l'ipotenusa diventa l'<strong>apotema</strong> $a$ ($a = \sqrt{r^2 + h^2}$, sempre $a \gt r$ e $a \gt h$). Ruotando invece un triangolo rettangolo attorno alla propria <em>ipotenusa</em> si ottengono <strong>due coni uniti per la base</strong>, con raggio di base uguale all'altezza $h_i$ sull'ipotenusa e somma delle altezze uguale all'ipotenusa $i$!</li>
</ul>

<h3>2. Cilindro equilatero e cono equilatero</h3>
<p>Tagliando un cilindro o un cono retto con un piano passante per l'asse di rotazione si ottiene la <strong>sezione meridiana</strong> (un rettangolo $2r \times h$ nel cilindro; un triangolo isoscele di base $2r$, altezza $h$ e lati $a$ nel cono). Quando la sezione meridiana è un poligono regolare, il solido si dice <strong>equilatero</strong>:</p>
<ul>
  <li><strong>Cilindro equilatero:</strong> sezione meridiana = <strong>quadrato</strong> $\implies h = 2r$ (altezza uguale al diametro!).</li>
  <li><strong>Cono equilatero:</strong> sezione meridiana = <strong>triangolo equilatero</strong> $\implies a = 2r$ (apotema uguale al diametro!) e $h = r\sqrt{3}$.</li>
</ul>

<h3>3. Sviluppo piano del cilindro e del cono</h3>
<p>Srotolare la superficie laterale rende ovvie entrambe le formule di area:</p>
<ul>
  <li>Nel <strong>cilindro</strong>, la superficie laterale si apre in un <strong>rettangolo</strong> di base $2\pi r$ e altezza $h$: dunque $S_l = 2\pi r h$.</li>
  <li>Nel <strong>cono</strong>, la superficie laterale si apre in un <strong>settore circolare</strong> avente <em>raggio uguale all'apotema $a$</em> e <em>lunghezza dell'arco uguale alla circonferenza di base $2\pi r$</em>! Per la formula del settore $\mathcal{A}_{\text{sett}} = \frac{l \cdot R}{2}$ si ottiene subito $S_l = \frac{2\pi r \cdot a}{2} = \pi r a$!</li>
</ul>

<h3>4. Rapporto cono–cilindro ($1:3$) e tronco di cono</h3>
<p>Esattamente come tra piramide e prisma, il volume del cono è esattamente <strong>$\dfrac{1}{3}$ del volume del cilindro</strong> avente la stessa base e la stessa altezza ($V_{\text{cono}} = \frac{1}{3}\pi r^2 h$). Tagliando un cono con un piano parallelo alla base (con rapporto $k = \frac{h'}{h} = \frac{r'}{r} = \frac{a'}{a}$), si stacca in alto un cono simile e resta in basso un <strong>tronco di cono</strong> di raggi $R \gt r$, altezza $H$ e apotema $a_t = \sqrt{H^2 + (R - r)^2}$ (generato dalla rotazione di un <em>trapezio rettangolo</em> attorno al lato perpendicolare alle basi!).</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Cilindro circolare retto ed equilatero</div>
  <p>Il <strong>cilindro circolare retto</strong> è il solido generato dalla rotazione completa di un rettangolo attorno alla retta contenente uno dei suoi lati. La distanza tra le basi è l'<strong>altezza</strong> ($h$); il raggio dei cerchi di base è $r$. Si dice <strong>equilatero</strong> se $h = 2r$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Cono circolare retto ed equilatero</div>
  <p>Il <strong>cono circolare retto</strong> è il solido generato dalla rotazione completa di un triangolo rettangolo attorno alla retta contenente uno dei suoi cateti. Quel cateto è l'<strong>altezza</strong> ($h$), l'altro cateto è il <strong>raggio di base</strong> ($r$), l'ipotenusa è l'<strong>apotema</strong> ($a$). Si dice <strong>equilatero</strong> se $a = 2r$ (sezione meridiana = triangolo equilatero).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Tronco di cono retto</div>
  <p>Solido generato dalla rotazione completa di un <strong>trapezio rettangolo</strong> attorno alla retta contenente l'altezza (il lato perpendicolare alle basi). Le basi parallele diventano i raggi $R$ e $r$, l'altezza è $H$ e il lato obliquo è l'apotema $a_t$.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Cilindro circolare retto ($r, h$) e cilindro equilatero ($h = 2r$)</div>
  $$S_l = 2\pi r h, \qquad S_t = 2\pi r h + 2\pi r^2 = 2\pi r(h + r), \qquad V = \pi r^2 h$$
  $$\text{Cilindro equilatero } (h = 2r):\quad S_l = 4\pi r^2, \qquad S_t = 6\pi r^2, \qquad V = 2\pi r^3$$
</div>

<div class="formula-box">
  <div class="formula-box-title">Cono circolare retto ($r, h, a = \sqrt{r^2 + h^2}$) e cono equilatero ($a = 2r, h = r\sqrt{3}$)</div>
  $$S_l = \pi r a, \qquad S_t = \pi r a + \pi r^2 = \pi r(a + r), \qquad V = \frac{1}{3}\pi r^2 h$$
  $$\text{Cono equilatero } (a = 2r):\quad S_l = 2\pi r^2, \qquad S_t = 3\pi r^2, \qquad V = \frac{\sqrt{3}}{3}\pi r^3$$
  <p><strong>Angolo al centro dello sviluppo laterale del cono (settore circolare di raggio $a$):</strong></p>
  $$\alpha^\circ = \frac{r}{a} \cdot 360^\circ, \qquad \alpha_{\text{rad}} = \frac{2\pi r}{a}$$
  <p><em>Caso particolare notevole:</em> un cono equilatero ($r/a = 1/2$) si sviluppa esattamente in un <strong>semicerchio</strong> ($\alpha = 180^\circ$)! Un cono costruito arrotolando un quarto di cerchio ($\alpha = 90^\circ$) ha $r = \frac{a}{4}$.</p>
</div>

<div class="formula-box">
  <div class="formula-box-title">Tronco di cono retto (raggi $R \gt r$, altezza $H$, apotema $a_t = \sqrt{H^2 + (R - r)^2}$)</div>
  $$S_l = \pi (R + r)\,a_t, \qquad S_t = \pi(R + r)a_t + \pi R^2 + \pi r^2, \qquad V = \frac{\pi H}{3}\left(R^2 + r^2 + Rr\right)$$
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Rotazione di una figura piana ($360^\circ$)</th>
        <th>Asse di rotazione</th>
        <th>Solido generato</th>
        <th>Volume</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Rettangolo di lati $a, b$</td>
        <td>Lato $b$</td>
        <td>Cilindro ($r = a, h = b$)</td>
        <td>$\pi a^2 b$</td>
      </tr>
      <tr>
        <td>Triangolo rettangolo (cateti $a, b$, ipot. $i$)</td>
        <td>Cateto $b$</td>
        <td>Cono ($r = a, h = b, a_c = i$)</td>
        <td>$\frac{1}{3}\pi a^2 b$</td>
      </tr>
      <tr>
        <td>Triangolo rettangolo (cateti $a, b$, ipot. $i$)</td>
        <td><strong>Ipotenusa $i$</strong></td>
        <td><strong>Doppio cono</strong> ($r = h_i = \frac{ab}{i}$)</td>
        <td>$\frac{1}{3}\pi h_i^2 \cdot i = \frac{\pi a^2 b^2}{3i}$</td>
      </tr>
      <tr>
        <td>Trapezio rettangolo ($B, b, h$)</td>
        <td>Altezza $h$</td>
        <td>Tronco di cono ($R = B, r = b, H = h$)</td>
        <td>$\frac{\pi h}{3}(B^2 + b^2 + Bb)$</td>
      </tr>
      <tr>
        <td>Triangolo isoscele (base $b$, altezza $h$)</td>
        <td>Altezza $h$</td>
        <td>Cono ($r = \frac{b}{2}, h$)</td>
        <td>$\frac{1}{12}\pi b^2 h$</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Superficie laterale e angolo di sviluppo del cono</div>
  <p>Tagliando la superficie laterale di un cono retto lungo una generatrice (apotema $a$) e distendendola sul piano, tutti i punti della circonferenza di base distano esattamente $a$ dal vertice $V$: otteniamo dunque un <strong>settore circolare</strong> di raggio $a$.</p>
  <ol>
    <li>La lunghezza dell'arco del settore coincide con l'intera circonferenza di base del cono: $l_{\text{arco}} = 2\pi r$.</li>
    <li>Dalla proporzione tra angolo al centro $\alpha^\circ$ e arco (su una circonferenza intera di raggio $a$, lunga $2\pi a$):
    $$\frac{\alpha^\circ}{360^\circ} = \frac{2\pi r}{2\pi a} = \frac{r}{a} \implies \alpha^\circ = \frac{r}{a}\cdot 360^\circ.$$</li>
    <li>L'area del settore (cioè la superficie laterale $S_l$ del cono) è la stessa frazione dell'area del cerchio di raggio $a$:
    $$S_l = \frac{r}{a} \cdot (\pi a^2) = \pi r a. \quad \square$$</li>
  </ol>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Volume del doppio cono ottenuto ruotando un triangolo rettangolo attorno all'ipotenusa</div>
  <p>Sia $ABC$ un triangolo rettangolo di cateti $a, b$ e ipotenusa $i$. Sia $CH = h_i = \frac{ab}{i}$ l'altezza relativa all'ipotenusa, che divide $i$ nelle due proiezioni $p_a$ e $p_b$ (con $p_a + p_b = i$).</p>
  <ol>
    <li>Ruotando di $360^\circ$ attorno alla retta $AB$, il triangolo $ACH$ genera un cono di raggio $r = h_i$ e altezza $p_b$; il triangolo $BCH$ genera un secondo cono con lo stesso raggio $r = h_i$ e altezza $p_a$.</li>
    <li>Il volume totale è la somma dei due volumi:
    $$V = \frac{1}{3}\pi h_i^2 p_b + \frac{1}{3}\pi h_i^2 p_a = \frac{1}{3}\pi h_i^2 (p_b + p_a) = \frac{1}{3}\pi h_i^2 \cdot i.$$</li>
    <li>Sostituendo $h_i = \dfrac{ab}{i}$: $V = \dfrac{1}{3}\pi \dfrac{a^2 b^2}{i^2} \cdot i = \dfrac{\pi a^2 b^2}{3i}$. (E superficie totale $S_t = \pi h_i(a + b)$!) $\square$</li>
  </ol>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Cilindro equilatero e cono equivalente inscritto</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un cilindro equilatero ha il raggio di base $r = 5\text{ cm}$. Calcola la superficie laterale, la superficie totale e il volume del cilindro. Determina poi il volume del cono avente la stessa base e la stessa altezza del cilindro.</p>
    <ol class="step-list">
      <li><strong>Altezza del cilindro equilatero:</strong> $h = 2r = 10\text{ cm}$.</li>
      <li><strong>Superfici del cilindro:</strong>
      $$S_l = 2\pi r h = 2\pi(5)(10) = 100\pi\text{ cm}^2, \qquad S_t = 100\pi + 2\pi(5^2) = 150\pi\text{ cm}^2.$$
      (Verifica con formule rapide: $S_l = 4\pi r^2 = 100\pi$, $S_t = 6\pi r^2 = 150\pi$!)</li>
      <li><strong>Volume del cilindro:</strong> $V_{\text{cil}} = \pi r^2 h = \pi(25)(10) = 250\pi\text{ cm}^3$.</li>
      <li><strong>Volume del cono inscritto:</strong> esattamente un terzo del cilindro: $V_{\text{cono}} = \dfrac{250\pi}{3}\text{ cm}^3$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Costruire un cono da un settore circolare di carta</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Da un foglio circolare di raggio $10\text{ cm}$ si ritaglia un settore circolare con angolo al centro di $216^\circ$ e lo si arrotola unendo i due raggi per formare un cono (senza base). Calcola il raggio di base $r$, l'altezza $h$ e il volume $V$ del cono ottenuto.</p>
    <ol class="step-list">
      <li><strong>Apotema del cono:</strong> il raggio del settore circolare diventa l'apotema del cono: $a = 10\text{ cm}$.</li>
      <li><strong>Raggio di base $r$:</strong> dalla relazione $\dfrac{r}{a} = \dfrac{\alpha^\circ}{360^\circ}$:
      $$\frac{r}{10} = \frac{216}{360} = \frac{3}{5} \implies r = 10 \cdot \frac{3}{5} = 6\text{ cm}.$$</li>
      <li><strong>Altezza $h$ (terna pitagorica $(6, 8, 10)$!):</strong> $h = \sqrt{a^2 - r^2} = \sqrt{10^2 - 6^2} = 8\text{ cm}$.</li>
      <li><strong>Volume:</strong> $V = \dfrac{1}{3}\pi r^2 h = \dfrac{1}{3}\pi(36)(8) = 96\pi\text{ cm}^3$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Confronto dei volumi ruotando un rettangolo $3 \times 5$ attorno ai due lati</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un rettangolo ha i lati $a = 3\text{ cm}$ e $b = 5\text{ cm}$. Si chiama $V_1$ il volume del cilindro ottenuto ruotandolo attorno al lato più lungo ($5\text{ cm}$) e $V_2$ quello ottenuto ruotandolo attorno al lato più corto ($3\text{ cm}$). Calcola il rapporto $\dfrac{V_2}{V_1}$ e confronta le due superfici laterali $S_{l1}$ e $S_{l2}$.</p>
    <ol class="step-list">
      <li><strong>Cilindro 1 (asse $= 5$, raggio $= 3$):</strong> $V_1 = \pi(3^2)(5) = 45\pi\text{ cm}^3$; $S_{l1} = 2\pi(3)(5) = 30\pi\text{ cm}^2$.</li>
      <li><strong>Cilindro 2 (asse $= 3$, raggio $= 5$):</strong> $V_2 = \pi(5^2)(3) = 75\pi\text{ cm}^3$; $S_{l2} = 2\pi(5)(3) = 30\pi\text{ cm}^2$.</li>
      <li><strong>Confronto:</strong> il cilindro più «basso e largo» ha volume <strong>maggiore</strong>!
      $$\frac{V_2}{V_1} = \frac{75\pi}{45\pi} = \frac{5}{3} = \frac{b}{a}, \qquad\text{mentre}\qquad S_{l1} = S_{l2} = 30\pi\text{ cm}^2!$$
      Questo vale in generale: ruotare attorno al lato più corto massimizza sempre il volume perché il raggio compare <em>al quadrato</em>!</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 700 230" width="700" height="230" role="img" aria-label="Cono circolare retto con altezza, raggio e apotema e sviluppo laterale a settore circolare">
    <!-- Left panel: Cone + fundamental right triangle -->
    <rect x="16" y="16" width="320" height="198" rx="10" fill="#161b22" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="176" y="38" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Cono circolare retto (r, h, a)</text>
    <!-- Ellipse base centered at O(176, 166), rx=74, ry=20 -->
    <!-- Back half dashed -->
    <path d="M 102,166 A 74,20 0 0 1 250,166" fill="none" stroke="#6e7681" stroke-width="1.5" stroke-dasharray="4,4"></path>
    <!-- Front half solid -->
    <path d="M 102,166 A 74,20 0 0 0 250,166" fill="none" stroke="#c9d1d9" stroke-width="2.2"></path>
    <!-- Shaded right triangle VOB -->
    <polygon points="176,58 176,166 250,166" fill="#e3b341" fill-opacity="0.16" stroke="none"></polygon>
    <!-- Slant sides -->
    <line x1="176" y1="58" x2="102" y2="166" stroke="#c9d1d9" stroke-width="2.2"></line>
    <line x1="176" y1="58" x2="250" y2="166" stroke="#e3b341" stroke-width="2.6"></line>
    <!-- Height h and radius r -->
    <line x1="176" y1="58" x2="176" y2="166" stroke="#58a6ff" stroke-width="2.5"></line>
    <line x1="176" y1="166" x2="250" y2="166" stroke="#3fb950" stroke-width="2.5"></line>
    <polyline points="176,155 187,155 187,166" fill="none" stroke="#58a6ff" stroke-width="1.6"></polyline>
    <circle cx="176" cy="58" r="3.8" fill="#e6edf3"></circle>
    <circle cx="176" cy="166" r="3.5" fill="#58a6ff"></circle>
    <g font-family="system-ui, sans-serif" font-size="12" font-weight="700">
      <text x="176" y="51" fill="#e6edf3" text-anchor="middle">V</text>
      <text x="163" y="172" fill="#58a6ff">O</text>
      <text x="161" y="116" fill="#58a6ff">h</text>
      <text x="213" y="182" fill="#3fb950" text-anchor="middle">r</text>
      <text x="223" y="109" fill="#e3b341">a</text>
    </g>
    <text x="176" y="203" font-family="system-ui, sans-serif" font-size="11.3" fill="#9aa4b2" text-anchor="middle">a² = r² + h²  ·  Cono equilatero: a = 2r</text>

    <!-- Right panel: Unfolded sector net of cone -->
    <rect x="364" y="16" width="320" height="198" rx="10" fill="#161b22" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="524" y="38" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Sviluppo laterale del cono</text>
    <!-- Sector centered at V(524, 62), radius a = 96, angle = 130 deg (-65..+65 from down)
         Left endpoint: 524 - 96*sin65 = 524-87 = 437, y = 62+96*cos65 = 62+40.6 = 103
         Right endpoint: 524+87 = 611, y = 103 -->
    <path d="M 524,62 L 437,103 A 96,96 0 0 0 611,103 Z" fill="#d2a8ff" fill-opacity="0.16" stroke="#d2a8ff" stroke-width="2.2"></path>
    <!-- Base circle tangent at bottom (524, 158), radius r=24 -->
    <circle cx="524" cy="179" r="21" fill="#3fb950" fill-opacity="0.16" stroke="#3fb950" stroke-width="2"></circle>
    <!-- Angle arc alpha -->
    <path d="M 498,74 A 28,28 0 0 0 550,74" fill="none" stroke="#39c5cf" stroke-width="1.8"></path>
    <g font-family="system-ui, sans-serif" font-size="11.5" font-weight="700">
      <text x="524" y="55" fill="#e6edf3" text-anchor="middle">V</text>
      <text x="524" y="106" fill="#39c5cf" text-anchor="middle">α = (r/a)·360°</text>
      <text x="466" y="79" fill="#e3b341">a</text>
      <text x="576" y="79" fill="#e3b341">a</text>
      <text x="524" y="148" fill="#d2a8ff" text-anchor="middle">arco = 2πr</text>
      <text x="524" y="183" fill="#3fb950" text-anchor="middle">r</text>
    </g>
    <text x="564" y="184" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2">S_l = πra</text>
  </svg>
  <div class="visual-caption">Figura 1 — Corrispondenza tra cono retto (sinistra) e suo sviluppo piano (destra): il raggio del settore circolare è l'<strong>apotema $a$</strong> e la lunghezza dell'arco è la circonferenza di base $2\pi r$.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Usare $\pi r h$ al posto di $\pi r a$ per la superficie laterale del cono</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> calcolare $S_l = \pi r h$ oppure $V = \frac{1}{3}\pi r^2 a$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> si scambiano l'<em>apotema</em> $a$ (che forma la superficie curva esterna) e l'<em>altezza</em> $h$ (interna, perpendicolare alla base).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> fissa la coppia esatta: <strong>$S_l = \pi r a$</strong> e <strong>$V = \frac{1}{3}\pi r^2 h$</strong>, legati da $a^2 = r^2 + h^2$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Pensare che il cono equilatero abbia $h = 2r$ (confondendolo con il cilindro equilatero)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Un cono equilatero di raggio $r$ ha altezza $2r$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la sezione meridiana del cono equilatero è un <em>triangolo equilatero</em> di lato $2r$: è il <strong>lato obliquo (apotema $a$)</strong> a valere $2r$, non l'altezza!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> cilindro equilatero $\Rightarrow h = 2r$; cono equilatero $\Rightarrow a = 2r$ e $h = r\sqrt{3}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Credere che ruotare un rettangolo attorno al lato lungo o corto dia lo stesso volume</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Si tratta sempre dello stesso rettangolo, quindi i due cilindri hanno lo stesso volume».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> nella formula $V = \pi r^2 h$ il raggio è <em>al quadrato</em> mentre l'altezza è lineare: il volume non è simmetrico tra $r$ e $h$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> ruotando attorno al lato più <em>corto</em> (raggio più <em>grande</em>) si ottiene sempre il volume maggiore ($\frac{V_{\text{max}}}{V_{\text{min}}} = \frac{\text{lato lungo}}{\text{lato corto}}$). Resta identica solo la superficie laterale $S_l = 2\pi ab$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere il raggio dello sviluppo con il raggio di base del cono</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Arrotolo un semicerchio di raggio $10\text{ cm}$ e ottengo un cono di raggio di base $10\text{ cm}$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> il raggio del foglio di partenza ($10\text{ cm}$) diventa l'<strong>apotema $a$</strong> del cono; il raggio di base è strettamente minore!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa sempre $r = a \cdot \dfrac{\alpha^\circ}{360^\circ}$. Per un semicerchio ($\alpha = 180^\circ$), $r = \frac{10}{2} = 5\text{ cm}$ (cono equilatero!).</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Cilindro retto:</strong> $S_l = 2\pi r h$, $S_t = 2\pi r(h+r)$, $V = \pi r^2 h$. <em>Equilatero ($h=2r$):</em> $S_l = 4\pi r^2$, $S_t = 6\pi r^2$, $V = 2\pi r^3$.</li>
    <li><strong>Cono retto:</strong> $a^2 = r^2 + h^2$, $S_l = \pi r a$, $S_t = \pi r(a+r)$, $V = \frac{1}{3}\pi r^2 h$. <em>Equilatero ($a=2r, h=r\sqrt{3}$):</em> $S_l = 2\pi r^2$, $S_t = 3\pi r^2$.</li>
    <li><strong>Sviluppo laterale del cono:</strong> settore circolare di raggio $a$, arco $2\pi r$ e angolo $\alpha^\circ = \dfrac{r}{a}\cdot 360^\circ$ ($180^\circ$ per il cono equilatero!).</li>
    <li><strong>Rotazioni:</strong> rettangolo attorno al lato corto $\to$ volume maggiore; triangolo rettangolo attorno all'ipotenusa $\to$ doppio cono ($r = h_i = \frac{ab}{i}$, $V = \frac{\pi a^2 b^2}{3i}$).</li>
    <li><strong>Tronco di cono:</strong> $a_t = \sqrt{H^2 + (R-r)^2}$, $S_l = \pi(R+r)a_t$, $V = \frac{\pi H}{3}(R^2 + r^2 + Rr)$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Un cono circolare retto ha raggio di base $r = 6\text{ cm}$ e altezza $h = 8\text{ cm}$. Calcola l'apotema, la superficie laterale, la superficie totale, il volume e l'angolo al centro dello sviluppo piano della superficie laterale.</p>`,
      answer: String.raw`$a = 10\text{ cm}$, $S_l = 60\pi\text{ cm}^2$, $S_t = 96\pi\text{ cm}^2$, $V = 96\pi\text{ cm}^3$, $\alpha = 216^\circ$.`,
      solution: String.raw`
<ul>
  <li>Apotema (terna $(6, 8, 10)$): $a = \sqrt{6^2 + 8^2} = 10\text{ cm}$.</li>
  <li>Superficie laterale: $S_l = \pi r a = \pi(6)(10) = 60\pi\text{ cm}^2$.</li>
  <li>Superficie totale: $S_t = 60\pi + \pi(6^2) = 96\pi\text{ cm}^2$.</li>
  <li>Volume: $V = \dfrac{1}{3}\pi(6^2)(8) = 96\pi\text{ cm}^3$.</li>
  <li>Angolo dello sviluppo: $\alpha = \dfrac{6}{10}\cdot 360^\circ = 216^\circ$.</li>
</ul>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Un cilindro circolare retto ha superficie laterale di $80\pi\text{ cm}^2$ e volume di $200\pi\text{ cm}^3$. Determina il raggio di base $r$ e l'altezza $h$ del cilindro.</p>`,
      answer: String.raw`$r = 5\text{ cm}$, $h = 8\text{ cm}$.`,
      solution: String.raw`
<ol>
  <li>Dividiamo il volume per la superficie laterale per eliminare $h$ e $\pi$ in un colpo solo!
  $$\frac{V}{S_l} = \frac{\pi r^2 h}{2\pi r h} = \frac{r}{2}.$$</li>
  <li>Sostituendo i dati: $\dfrac{200\pi}{80\pi} = \dfrac{r}{2} \implies \dfrac{5}{2} = \dfrac{r}{2} \implies r = 5\text{ cm}$.</li>
  <li>Ricaviamo l'altezza da $S_l = 2\pi r h$: $80\pi = 10\pi h \implies h = 8\text{ cm}$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un triangolo rettangolo ha i cateti lunghi $a = 3\text{ cm}$ e $b = 4\text{ cm}$. Calcola la superficie totale e il volume del solido ottenuto facendo ruotare il triangolo di $360^\circ$ attorno alla propria <strong>ipotenusa</strong>.</p>`,
      answer: String.raw`$S_t = \dfrac{84\pi}{5}\text{ cm}^2 = 16{,}8\pi\text{ cm}^2$; $V = \dfrac{48\pi}{5}\text{ cm}^3 = 9{,}6\pi\text{ cm}^3$.`,
      solution: String.raw`
<ol>
  <li>Ipotenusa: $i = \sqrt{3^2 + 4^2} = 5\text{ cm}$.</li>
  <li>Il solido è un <strong>doppio cono</strong> avente raggio di base comune pari all'altezza relativa all'ipotenusa:
  $$r = h_i = \frac{a \cdot b}{i} = \frac{3 \times 4}{5} = \frac{12}{5} = 2{,}4\text{ cm}.$$</li>
  <li>La superficie totale è la somma delle due superfici laterali (con apotemi $a = 3$ e $b = 4$; le basi circolari sono interne!):
  $$S_t = \pi r a + \pi r b = \pi r(a + b) = \pi \cdot \frac{12}{5} \cdot (3 + 4) = \frac{84\pi}{5}\text{ cm}^2.$$</li>
  <li>Il volume è:
  $$V = \frac{1}{3}\pi r^2 i = \frac{1}{3}\pi \left(\frac{12}{5}\right)^2 \cdot 5 = \frac{1}{3}\pi \cdot \frac{144}{5} = \frac{48\pi}{5}\text{ cm}^3.$$</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un tronco di cono retto ha i raggi delle basi $R = 9\text{ cm}$ e $r = 3\text{ cm}$ e l'altezza $H = 8\text{ cm}$. Calcola l'apotema, la superficie totale e il volume del tronco.</p>`,
      answer: String.raw`$a_t = 10\text{ cm}$, $S_t = 210\pi\text{ cm}^2$, $V = 312\pi\text{ cm}^3$.`,
      solution: String.raw`
<ol>
  <li>Differenza dei raggi: $R - r = 9 - 3 = 6\text{ cm}$.</li>
  <li>Apotema (terna $(6, 8, 10)$): $a_t = \sqrt{H^2 + (R - r)^2} = \sqrt{8^2 + 6^2} = 10\text{ cm}$.</li>
  <li>Superficie laterale: $S_l = \pi(R + r)a_t = \pi(9 + 3)(10) = 120\pi\text{ cm}^2$.</li>
  <li>Superficie totale: $S_t = 120\pi + \pi(9^2) + \pi(3^2) = 120\pi + 81\pi + 9\pi = 210\pi\text{ cm}^2$.</li>
  <li>Volume: $V = \dfrac{\pi \cdot 8}{3}(9^2 + 3^2 + 9 \cdot 3) = \dfrac{8\pi}{3}(81 + 9 + 27) = \dfrac{8\pi}{3}\cdot 117 = 8\pi \cdot 39 = 312\pi\text{ cm}^3$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>In un cono circolare retto, la superficie laterale è esattamente il <strong>doppio</strong> dell'area della base. Qual è l'ampiezza dell'angolo al centro del settore circolare che rappresenta lo sviluppo piano della superficie laterale del cono?</p>`,
      options: [
        { label: "A", text: String.raw`$90^\circ$` },
        { label: "B", text: String.raw`$120^\circ$` },
        { label: "C", text: String.raw`$150^\circ$` },
        { label: "D", text: String.raw`$180^\circ$` },
        { label: "E", text: String.raw`$240^\circ$` }
      ],
      correctOption: "D",
      solution: String.raw`
<p>Imponiamo la condizione $S_l = 2 A_b$:</p>
$$\pi r a = 2\pi r^2.$$
<p>Dividendo entrambi i membri per $\pi r$ (con $r \gt 0$), ricaviamo subito:</p>
$$a = 2r \qquad (\text{è un \textbf{cono equilatero}!}).$$
<p>Quindi l'angolo al centro del settore circolare di sviluppo vale:</p>
$$\alpha^\circ = \frac{r}{a}\cdot 360^\circ = \frac{r}{2r}\cdot 360^\circ = \frac{360^\circ}{2} = 180^\circ.$$
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>B ($120^\circ$):</strong> corrisponde a $a = 3r$ ($S_l = 3A_b$), errore di chi confonde il doppio con il triplo o col fattore $\frac{1}{3}$ del volume.</li>
    <li><strong>A ($90^\circ$):</strong> corrisponde a $a = 4r$ ($S_l = 4A_b$).</li>
    <li><strong>E ($240^\circ$):</strong> corrisponde a $r/a = 2/3$, non compatibile con $a = 2r$.</li>
    <li><strong>C ($150^\circ$):</strong> valore errato privo di riscontro algebrico.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Un bicchiere a forma di <strong>cono rovesciato</strong> (vertice in basso) viene riempito d'acqua fino alla <strong>metà della sua altezza</strong>. Che frazione della capacità totale del bicchiere è occupata dall'acqua?</p>`,
      options: [
        { label: "A", text: String.raw`$\dfrac{1}{2}$` },
        { label: "B", text: String.raw`$\dfrac{1}{4}$` },
        { label: "C", text: String.raw`$\dfrac{1}{6}$` },
        { label: "D", text: String.raw`$\dfrac{1}{8}$` },
        { label: "E", text: String.raw`$\dfrac{7}{8}$` }
      ],
      correctOption: "D",
      solution: String.raw`
<p>La parte piena d'acqua (con il vertice in basso) è un cono <strong>simile</strong> al bicchiere intero, con rapporto lineare $k = \dfrac{h/2}{h} = \dfrac{1}{2}$.</p>
<p>Poiché il volume scala come il cubo del rapporto di similitudine ($k^3$):</p>
$$\frac{V_{\text{acqua}}}{V_{\text{totale}}} = k^3 = \left(\frac{1}{2}\right)^3 = \frac{1}{8}.$$
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($\frac{1}{2}$):</strong> è la risposta intuitiva ma <em>sbagliata</em> (varrebbe per un bicchiere <em>cilindrico</em>, non conico!).</li>
    <li><strong>B ($\frac{1}{4}$):</strong> usa $k^2$ (rapporto delle <em>aree</em> della superficie libera dell'acqua!) invece di $k^3$.</li>
    <li><strong>E ($\frac{7}{8}$):</strong> è la frazione ancora <em>vuota</em> del bicchiere, non quella riempita!</li>
    <li><strong>C ($\frac{1}{6}$):</strong> confonde il cubo di $\frac{1}{2}$ con il prodotto $\frac{1}{2}\cdot\frac{1}{3}$.</li>
  </ul>
</div>
`
    }
  ]
};
