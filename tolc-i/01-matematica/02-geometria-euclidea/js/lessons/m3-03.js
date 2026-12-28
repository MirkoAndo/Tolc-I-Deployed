window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m3-03"] = {
  id: "m3-03",
  sections: {
    intro: String.raw`
<p>Dai triangoli e quadrilateri si passa naturalmente ai <strong>poligoni di $n$ lati</strong> (pentagoni, esagoni, ottagoni, decagoni...) e in particolare ai <strong>poligoni regolari</strong>, che uniscono massima simmetria ed eleganza algebrica.</p>
<p>Nel <strong>TOLC-I</strong> i quesiti su questa lezione sono rapidi e molto premianti per chi padroneggia le tre formule cardinali: somma degli angoli interni $(n-2)\cdot 180^\circ$, somma degli angoli esterni ($360^\circ$, indipendente da $n$!) e numero di diagonali $\frac{n(n-3)}{2}$, oltre alle proprietà metriche dell'<strong>esagono regolare</strong> e dell'<strong>ottagono regolare</strong>.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Distinguere poligoni convessi e concavi, equilateri, equiangoli e regolari.</li>
  <li>Calcolare e invertire le formule della <strong>somma degli angoli interni</strong>, degli <strong>angoli esterni</strong> e del <strong>numero di diagonali</strong>.</li>
  <li>Determinare angolo interno, angolo esterno e angolo al centro di un poligono regolare di $n$ lati.</li>
  <li>Applicare il concetto di <strong>apotema</strong>, numeri fissi e scomposizione in $n$ triangoli isosceli congruenti (e $6$ triangoli equilateri nell'esagono regolare).</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Dalle lezioni <a href="#lesson/m2-01">2.1</a>, <a href="#lesson/m2-02">2.2</a>, <a href="#lesson/m2-04">2.4</a> e <a href="#lesson/m3-02">3.2</a> si utilizzano somma degli angoli di un triangolo, triangoli notevoli, proprietà di rettangoli/rombi/quadrati e relazioni di inscrivibilità e circoscrivibilità.</p>
`,
    theory: String.raw`
<h3>1. Poligoni convessi e concavi</h3>
<p>Una spezzata chiusa non intrecciata di $n \ge 3$ segmenti delimita una regione del piano detta <strong>poligono</strong>. Un poligono si dice <strong>convesso</strong> se giace interamente in uno stesso semipiano rispetto alla retta di ciascun lato (equivalentemente, se tutti gli angoli interni sono $\lt 180^\circ$ o se ogni segmento che unisce due suoi punti resta interno al poligono); si dice <strong>concavo</strong> se esiste almeno un angolo interno maggiore di $180^\circ$ (il prolungamento di qualche lato «entra» nel poligono).</p>
<p>La disuguaglianza triangolare si generalizza a ogni poligono: ciascun lato deve essere strettamente minore della somma di tutti gli altri $n - 1$ lati.</p>

<h3>2. Somma degli angoli interni, angoli esterni e diagonali</h3>
<p>Scegliendo un vertice di un poligono convesso di $n$ lati e tracciando tutte le diagonali uscenti da quel vertice, il poligono viene scomposto esattamente in <strong>$n - 2$ triangoli</strong>. Ne consegue che la somma degli angoli interni è $S_i = (n - 2)\cdot 180^\circ$. Al contrario, la somma degli angoli <strong>esterni</strong> (uno per vertice) è <strong>sempre $360^\circ$</strong> per <em>qualunque</em> poligono convesso, indipendentemente dal numero di lati! Questo fatto è potentissimo nei quesiti inversi.</p>
<p>Una <strong>diagonale</strong> congiunge due vertici non consecutivi. Da ciascuno degli $n$ vertici escono $n - 3$ diagonali (escludiamo il vertice stesso e i due adiacenti). Moltiplicando per $n$ ogni diagonale viene contata due volte (dai suoi due estremi), quindi il totale è $D = \dfrac{n(n - 3)}{2}$.</p>

<h3>3. Poligoni regolari: simmetria, angoli e centro</h3>
<p>Un poligono convesso si dice <strong>regolare</strong> se è contemporaneamente <strong>equilatero</strong> (tutti i lati congruenti) ed <strong>equiangolo</strong> (tutti gli angoli congruenti). Attenzione: per $n = 3$ (triangoli) equilatero $\iff$ equiangolo, ma già per $n \ge 4$ occorrono <em>entrambe</em> le condizioni (un rombo è equilatero ma non equiangolo; un rettangolo è equiangolo ma non equilatero!).</p>
<p>Ogni poligono regolare è sempre sia inscrivibile sia circoscrivibile con uno stesso centro $O$. Congiungendo $O$ con gli $n$ vertici, il poligono si divide in <strong>$n$ triangoli isosceli congruenti</strong>, ciascuno con angolo al centro $\gamma = \dfrac{360^\circ}{n}$ (uguale all'angolo esterno $\alpha_{\text{est}}$!) e altezza uguale all'<strong>apotema</strong> $a$.</p>

<h3>4. L'apotema, il numero fisso e i casi notevoli</h3>
<p>Poiché tutti i poligoni regolari con lo stesso numero di lati $n$ sono <strong>simili</strong> tra loro, il rapporto tra l'apotema $a$ e il lato $l$ è una costante che dipende soltanto da $n$, chiamata <strong>numero fisso</strong> $f_n = \dfrac{a}{l}$. L'area di un poligono regolare si calcola sempre con $\mathcal{A} = p \cdot a = \dfrac{n \cdot l \cdot a}{2} = \varphi_n \cdot l^2$.</p>
<p>Il poligono regolare di gran lunga più importante nel TOLC-I dopo triangolo e quadrato è l'<strong>esagono regolare</strong> ($n = 6$): angolo al centro $= 60^\circ$, angolo interno $= 120^\circ$, composto da $6$ triangoli equilateri di lato $l$, apotema $a = \frac{l\sqrt{3}}{2}$ e area $\mathcal{A} = \frac{3\sqrt{3}}{2}l^2$. Utile anche l'<strong>ottagono regolare</strong> ($n = 8$, angolo interno $= 135^\circ$, angolo esterno $= 45^\circ$), ottenibile tagliando i quattro angoli di un quadrato con triangoli rettangoli isosceli.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Poligono convesso, concavo e diagonale</div>
  <ul>
    <li>Un poligono si dice <strong>convesso</strong> se ogni suo angolo interno è minore di $180^\circ$; si dice <strong>concavo</strong> se possiede almeno un angolo interno maggiore di $180^\circ$.</li>
    <li>Si chiama <strong>diagonale</strong> di un poligono ogni segmento che congiunge due vertici <em>non consecutivi</em>.</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Poligono regolare</div>
  <p>Un poligono convesso di $n \ge 3$ lati si dice <strong>regolare</strong> se ha tutti i lati congruenti (<em>equilatero</em>) e tutti gli angoli interni congruenti (<em>equiangolo</em>). Il numero di assi di simmetria di un poligono regolare di $n$ lati è esattamente $n$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Apotema e numero fisso</div>
  <p>L'<strong>apotema</strong> ($a$) di un poligono regolare è la distanza del centro $O$ da ciascun lato (coincide con il raggio della circonferenza inscritta $r$). Il <strong>numero fisso</strong> $f_n = \dfrac{a}{l}$ è il rapporto costante tra apotema e lato per tutti i poligoni regolari di $n$ lati.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Formule generali per poligoni convessi di $n$ lati ($n \ge 3$)</div>
  $$\text{Somma angoli interni: } S_i = (n - 2)\cdot 180^\circ = (n - 2)\pi$$
  $$\text{Somma angoli esterni: } S_e = 360^\circ = 2\pi \qquad (\text{indipendente da } n!)$$
  $$\text{Numero di diagonali: } D = \frac{n(n - 3)}{2}$$
  <p><em>Casi limite:</em> per $n = 3$ (triangolo) si ha $D = 0$; per $n = 4$ (quadrilatero) $D = 2$. Solo per $n = 5$ (pentagono) il numero di diagonali uguaglia il numero di lati ($D = 5 = n$).</p>
</div>

<div class="formula-box">
  <div class="formula-box-title">Poligono regolare di $n$ lati (lato $l$, apotema $a$)</div>
  $$\alpha_{\text{est}} = \gamma_{\text{centro}} = \frac{360^\circ}{n}, \qquad \alpha_{\text{int}} = 180^\circ - \frac{360^\circ}{n} = \frac{(n - 2)\cdot 180^\circ}{n}$$
  $$2p = n \cdot l, \qquad a = f_n \cdot l, \qquad \mathcal{A} = p \cdot a = \frac{2p \cdot a}{2} = \frac{n \cdot l \cdot a}{2}$$
  <p><em>Esagono regolare (da ricordare a memoria):</em></p>
  $$\alpha_{\text{int}} = 120^\circ, \qquad a = \frac{l\sqrt{3}}{2}, \qquad d_{\max} = 2l, \qquad d_{\min} = l\sqrt{3}, \qquad \mathcal{A} = \frac{3\sqrt{3}}{2}l^2$$
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Poligono regolare</th>
        <th>Lati $n$</th>
        <th>Diagonali $D$</th>
        <th>Ang. interno $\alpha_i$</th>
        <th>Ang. esterno / centro</th>
        <th>Apotema $a/l$ ($f_n$)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Triangolo equilatero</td>
        <td>$3$</td>
        <td>$0$</td>
        <td>$60^\circ$</td>
        <td>$120^\circ$</td>
        <td>$\frac{\sqrt{3}}{6} \approx 0{,}289$</td>
      </tr>
      <tr>
        <td>Quadrato</td>
        <td>$4$</td>
        <td>$2$</td>
        <td>$90^\circ$</td>
        <td>$90^\circ$</td>
        <td>$\frac{1}{2} = 0{,}500$</td>
      </tr>
      <tr>
        <td>Pentagono regolare</td>
        <td>$5$</td>
        <td>$5$</td>
        <td>$108^\circ$</td>
        <td>$72^\circ$</td>
        <td>$\approx 0{,}688$</td>
      </tr>
      <tr>
        <td><strong>Esagono regolare</strong></td>
        <td><strong>$6$</strong></td>
        <td><strong>$9$</strong></td>
        <td><strong>$120^\circ$</strong></td>
        <td><strong>$60^\circ$</strong></td>
        <td><strong>$\frac{\sqrt{3}}{2} \approx 0{,}866$</strong></td>
      </tr>
      <tr>
        <td>Ottagono regolare</td>
        <td>$8$</td>
        <td>$20$</td>
        <td>$135^\circ$</td>
        <td>$45^\circ$</td>
        <td>$\frac{1+\sqrt{2}}{2} \approx 1{,}207$</td>
      </tr>
      <tr>
        <td>Decagono regolare</td>
        <td>$10$</td>
        <td>$35$</td>
        <td>$144^\circ$</td>
        <td>$36^\circ$</td>
        <td>$\approx 1{,}539$</td>
      </tr>
      <tr>
        <td>Dodecagono regolare</td>
        <td>$12$</td>
        <td>$54$</td>
        <td>$150^\circ$</td>
        <td>$30^\circ$</td>
        <td>$1 + \frac{\sqrt{3}}{2} \approx 1{,}866$</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Somma degli angoli interni ($S_i$) e somma degli angoli esterni ($S_e$)</div>
  <p>Consideriamo un poligono convesso di $n$ lati.</p>
  <ol>
    <li><strong>Angoli interni:</strong> fissiamo un punto interno $O$ e colleghiamolo a tutti gli $n$ vertici. Si ottengono $n$ triangoli la cui somma complessiva degli angoli è $n \cdot 180^\circ$. Gli angoli attorno al punto $O$ formano esattamente un angolo giro ($360^\circ$) e non sono angoli interni del poligono. Sottraendoli:
    $$S_i = n \cdot 180^\circ - 360^\circ = (n - 2)\cdot 180^\circ.$$</li>
    <li><strong>Angoli esterni:</strong> in ciascuno degli $n$ vertici, la somma tra angolo interno e angolo esterno (adiacenti) vale $180^\circ$. Quindi la somma totale $S_i + S_e$ vale $n \cdot 180^\circ$. Sottraendo $S_i$:
    $$S_e = n \cdot 180^\circ - (n - 2)\cdot 180^\circ = 2 \cdot 180^\circ = 360^\circ. \quad \square$$</li>
  </ol>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Formula del numero di diagonali ($D = \frac{n(n-3)}{2}$)</div>
  <p>Sia $P$ un poligono di $n \ge 3$ vertici.</p>
  <ol>
    <li>Scegliamo un vertice $V_k$ qualsiasi. Tra gli $n$ vertici totali, $V_k$ <strong>non</strong> può essere congiunto con sé stesso ($1$ vertice) né con i due vertici adiacenti (che genererebbero <em>lati</em>, non diagonali).</li>
    <li>Pertanto da ogni vertice escono esattamente $n - 3$ diagonali.</li>
    <li>Ripetendo il conteggio per tutti gli $n$ vertici si ottiene $n(n - 3)$. Tuttavia ogni diagonale $V_i V_j$ è stata contata esattamente <em>due volte</em>: una partendo da $V_i$ e una partendo da $V_j$.</li>
    <li>Dividendo per $2$ si ottiene la formula esatta: $D = \dfrac{n(n - 3)}{2}$. $\square$</li>
  </ol>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Trovare il numero di lati dall'angolo interno (metodo rapido)</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Ciascun angolo interno di un poligono regolare misura $156^\circ$. Quanti lati e quante diagonali ha il poligono?</p>
    <ol class="step-list">
      <li><strong>Scorciatoia tramite angolo esterno:</strong> invece di impostare $\frac{(n-2)\cdot 180^\circ}{n} = 156^\circ$, calcoliamo l'angolo esterno supplementare:
      $$\alpha_{\text{est}} = 180^\circ - 156^\circ = 24^\circ.$$</li>
      <li><strong>Numero di lati $n$:</strong> poiché $n \cdot \alpha_{\text{est}} = 360^\circ$:
      $$n = \frac{360^\circ}{24^\circ} = 15\text{ lati (pentadecagono regolare)}.$$</li>
      <li><strong>Numero di diagonali:</strong> $D = \dfrac{15 \cdot (15 - 3)}{2} = \dfrac{15 \cdot 12}{2} = 90$ diagonali.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Esagono regolare: diagonali maggiori, minori e area</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un esagono regolare $ABCDEF$ ha il lato di $6\text{ cm}$. Determina la lunghezza della diagonale maggiore $AD$, della diagonale minore $AC$ e l'area esatta del triangolo $ACD$.</p>
    <ol class="step-list">
      <li><strong>Diagonale maggiore $AD$:</strong> passa per il centro $O$, quindi è il doppio del raggio ($R = l = 6\text{ cm}$): $\overline{AD} = 2 \cdot 6 = 12\text{ cm}$.</li>
      <li><strong>Diagonale minore $AC$:</strong> nel triangolo isoscele $ABC$ ($\overline{AB} = \overline{BC} = 6$, angolo al vertice $\hat{B} = 120^\circ$), l'altezza $BH$ lo divide in due triangoli $30^\circ$–$60^\circ$–$90^\circ$ di ipotenusa $6$. Quindi $\overline{AH} = 3\sqrt{3}\text{ cm}$ e $\overline{AC} = 2 \cdot 3\sqrt{3} = 6\sqrt{3}\text{ cm}$ (esattamente il doppio dell'apotema!).</li>
      <li><strong>Area del triangolo $ACD$:</strong> essendo $AD$ un diametro della circonferenza circoscritta, il triangolo $ACD$ è <strong>rettangolo in $C$</strong>! I suoi cateti sono $\overline{AC} = 6\sqrt{3}\text{ cm}$ e $\overline{CD} = 6\text{ cm}$, dunque:
      $$\mathcal{A}(ACD) = \frac{6\sqrt{3} \cdot 6}{2} = 18\sqrt{3}\text{ cm}^2.$$
      (Verifica: l'esagono ha area $\frac{3\sqrt{3}}{2}\cdot 36 = 54\sqrt{3}\text{ cm}^2$, e il triangolo $ACD$ ne è esattamente $\frac{1}{3}$!)</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Ottagono regolare ricavato tagliando gli angoli di un quadrato</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Da un quadrato di lato $L = 6\text{ cm}$ si tagliano via quattro triangoli rettangoli isosceli congruenti ai quattro angoli, in modo da ottenere un <strong>ottagono regolare</strong>. Quanto misura il lato $s$ dell'ottagono?</p>
    <ol class="step-list">
      <li><strong>Geometria del taglio:</strong> siano $x$ i cateti di ciascun triangolino tagliato agli angoli. L'ipotenusa di quel triangolo $45^\circ$–$45^\circ$–$90^\circ$ diventa un lato obliquo dell'ottagono, quindi deve essere $s = x\sqrt{2}$.</li>
      <li><strong>Lato orizzontale dell'ottagono:</strong> lungo il lato del quadrato di lunghezza $L = 6\text{ cm}$, togliendo due cateti $x$ alle estremità rimane il tratto centrale lungo $6 - 2x$, che è un altro lato dell'ottagono!</li>
      <li><strong>Uguaglianza dei lati (regolarità):</strong>
      $$6 - 2x = x\sqrt{2} \implies 6 = x(2 + \sqrt{2}) \implies x = \frac{6}{2 + \sqrt{2}}.$$</li>
      <li><strong>Razionalizzazione e calcolo di $s$:</strong>
      $$x = \frac{6(2 - \sqrt{2})}{4 - 2} = 3(2 - \sqrt{2})\text{ cm}.$$
      Pertanto il lato dell'ottagono è:
      $$s = x\sqrt{2} = 3\sqrt{2}(2 - \sqrt{2}) = 6(\sqrt{2} - 1)\text{ cm} \approx 2{,}49\text{ cm}.$$</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 700 225" width="700" height="225" role="img" aria-label="Diagonali di un esagono regolare e costruzione di un ottagono regolare da un quadrato">
    <!-- Left panel: Regular Hexagon diagonals -->
    <rect x="16" y="16" width="320" height="193" rx="10" fill="#161b22" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="176" y="38" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Esagono regolare (n = 6, α = 120°)</text>
    <!-- Center (176, 118), R = 64
         Vertices: A(112,118), B(144,63), C(208,63), D(240,118), E(208,173), F(144,173) -->
    <polygon points="112,118 144,63 208,63 240,118 208,173 144,173" fill="#58a6ff" fill-opacity="0.08" stroke="#c9d1d9" stroke-width="2.2"></polygon>
    <!-- Right triangle ACD highlighted -->
    <polygon points="112,118 208,63 240,118" fill="#3fb950" fill-opacity="0.14" stroke="none"></polygon>
    <!-- Major diagonal AD = 2l -->
    <line x1="112" y1="118" x2="240" y2="118" stroke="#e3b341" stroke-width="2.4"></line>
    <!-- Minor diagonal AC = l*sqrt(3) -->
    <line x1="112" y1="118" x2="208" y2="63" stroke="#39c5cf" stroke-width="2.4"></line>
    <!-- Side CD highlighted -->
    <line x1="208" y1="63" x2="240" y2="118" stroke="#3fb950" stroke-width="2.6"></line>
    <!-- Right angle at C -->
    <polyline points="200,68 205,76 213,71" fill="none" stroke="#3fb950" stroke-width="1.6"></polyline>
    <circle cx="176" cy="118" r="3.5" fill="#e3b341"></circle>
    <g font-family="system-ui, sans-serif" font-size="11.5" font-weight="700">
      <text x="99" y="122" fill="#e6edf3">A</text>
      <text x="136" y="55" fill="#e6edf3">B</text>
      <text x="210" y="55" fill="#e6edf3">C</text>
      <text x="246" y="122" fill="#e6edf3">D</text>
      <text x="210" y="186" fill="#e6edf3">E</text>
      <text x="136" y="186" fill="#e6edf3">F</text>
      <text x="176" y="133" fill="#e3b341" text-anchor="middle">d_max = 2l</text>
      <text x="148" y="88" fill="#39c5cf">l√3</text>
      <text x="230" y="88" fill="#3fb950">l</text>
    </g>
    <text x="176" y="201" font-family="system-ui, sans-serif" font-size="11.3" fill="#9aa4b2" text-anchor="middle">∠ACD = 90°  ·  Area(esagono) = (3√3/2) l²</text>

    <!-- Right panel: Regular Octagon cut from square -->
    <rect x="364" y="16" width="320" height="193" rx="10" fill="#161b22" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="524" y="38" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Ottagono regolare da un quadrato</text>
    <!-- Square centered at (524, 118), half-side = 60 -> [464..584] x [58..178], L = 120
         Cut x = 120*(2-sqrt(2))/2 = 120*0.2929 = 35.15 -->
    <rect x="464" y="58" width="120" height="120" fill="none" stroke="#6e7681" stroke-width="1.6" stroke-dasharray="5,4"></rect>
    <!-- Corner triangles shaded red -->
    <polygon points="464,58 499,58 464,93" fill="#f78166" fill-opacity="0.18"></polygon>
    <polygon points="584,58 549,58 584,93" fill="#f78166" fill-opacity="0.18"></polygon>
    <polygon points="464,178 499,178 464,143" fill="#f78166" fill-opacity="0.18"></polygon>
    <polygon points="584,178 549,178 584,143" fill="#f78166" fill-opacity="0.18"></polygon>
    <!-- Regular Octagon -->
    <polygon points="499,58 549,58 584,93 584,143 549,178 499,178 464,143 464,93" fill="#d2a8ff" fill-opacity="0.12" stroke="#d2a8ff" stroke-width="2.3"></polygon>
    <g font-family="system-ui, sans-serif" font-size="11" font-weight="700">
      <text x="524" y="52" fill="#d2a8ff" text-anchor="middle">s = x√2</text>
      <text x="480" y="52" fill="#f78166" text-anchor="middle">x</text>
      <text x="568" y="52" fill="#f78166" text-anchor="middle">x</text>
      <text x="448" y="122" fill="#9aa4b2" text-anchor="end">L</text>
      <text x="602" y="114" fill="#d2a8ff">α = 135°</text>
      <text x="602" y="130" fill="#9aa4b2" font-size="10">est = 45°</text>
    </g>
    <text x="524" y="201" font-family="system-ui, sans-serif" font-size="11.3" fill="#9aa4b2" text-anchor="middle">L = 2x + x√2  ⇒  s = L(√2 - 1)</text>
  </svg>
  <div class="visual-caption">Figura 1 — A sinistra: geometria esatta dell'esagono regolare (con triangolo rettangolo $ACD$). A destra: costruzione dell'ottagono regolare tagliando quattro triangoli $45^\circ$–$45^\circ$–$90^\circ$ dagli angoli di un quadrato.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Dimenticare di dividere per $2$ nella formula delle diagonali</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Un esagono ha $6 \times (6 - 3) = 18$ diagonali».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> si conta ogni diagonale due volte (una per ciascuno dei suoi due estremi).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa sempre $D = \dfrac{n(n - 3)}{2}$ (per l'esagono: $\frac{6 \cdot 3}{2} = 9$ diagonali).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Pensare che «equilatero» implichi «regolare» (o che «equiangolo» implichi «regolare»)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Un poligono con tutti i lati uguali ha necessariamente tutti gli angoli uguali».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> questa implicazione vale <em>solo</em> per i triangoli ($n = 3$)! Già per $n = 4$ un rombo è equilatero senza essere regolare, e un rettangolo è equiangolo senza essere regolare.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> per $n \ge 4$ verifica sempre <strong>entrambe</strong> le condizioni: lati congruenti <em>e</em> angoli congruenti.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Confondere la somma degli angoli esterni con $S_i = (n-2)\cdot 180^\circ$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> pensare che aumentando i lati di un poligono aumenti anche la somma degli angoli esterni.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> percorrendo il bordo di qualunque poligono convesso e tornando al punto di partenza si compie sempre esattamente <em>un solo giro</em> ($360^\circ$)!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $S_e = 360^\circ$ è costante per ogni poligono convesso. Nei poligoni regolari, usa sempre $\alpha_e = \frac{360^\circ}{n}$ per trovare $n$ o $\alpha_i = 180^\circ - \alpha_e$ in un secondo!</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere tutte le diagonali di un esagono regolare come uguali</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> pensare che un esagono regolare abbia tutte e $9$ le diagonali lunghe $2l$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> ci sono <em>due tipi</em> di diagonali: $3$ diagonali <strong>maggiori</strong> (lunghe $2l$, passanti per il centro) e $6$ diagonali <strong>minori</strong> (lunghe $l\sqrt{3}$, che saltano un solo vertice).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> distingui sempre la lunghezza della diagonale maggiore ($2l$) da quella della diagonale minore ($l\sqrt{3}$).</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>Per ogni poligono convesso di $n \ge 3$ lati: $S_i = (n-2)\cdot 180^\circ$, $S_e = 360^\circ$ (sempre!), $D = \dfrac{n(n-3)}{2}$.</li>
    <li>Un poligono regolare è <strong>sia equilatero sia equiangolo</strong> (per $n \ge 4$ una sola delle due non basta!).</li>
    <li>In un poligono regolare: $\alpha_{\text{est}} = \gamma_{\text{centro}} = \dfrac{360^\circ}{n}$ e $\alpha_{\text{int}} = 180^\circ - \dfrac{360^\circ}{n}$.</li>
    <li><strong>Apotema ($a$) e area:</strong> $\mathcal{A} = p \cdot a = \dfrac{n \cdot l \cdot a}{2}$, con $a = f_n \cdot l$.</li>
    <li><strong>Esagono regolare:</strong> $\alpha_i = 120^\circ$, $R = l$, $a = \frac{l\sqrt{3}}{2}$, $d_{\max} = 2l$, $d_{\min} = l\sqrt{3}$, $\mathcal{A} = \frac{3\sqrt{3}}{2}l^2$.</li>
    <li><strong>Ottagono regolare:</strong> $\alpha_i = 135^\circ$, $\alpha_e = 45^\circ$; inscritto in un quadrato di lato $L$ ha lato $s = L(\sqrt{2}-1)$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Calcola la somma degli angoli interni, l'ampiezza di ciascun angolo interno, l'angolo al centro e il numero totale di diagonali di un <strong>dodecagono regolare</strong> ($n = 12$).</p>`,
      answer: String.raw`$S_i = 1800^\circ$, $\alpha_i = 150^\circ$, $\gamma = 30^\circ$, $D = 54$ diagonali.`,
      solution: String.raw`
<ul>
  <li>Somma angoli interni: $S_i = (12 - 2)\cdot 180^\circ = 10 \cdot 180^\circ = 1800^\circ$.</li>
  <li>Angolo al centro (uguale all'esterno): $\gamma = \dfrac{360^\circ}{12} = 30^\circ$.</li>
  <li>Angolo interno: $\alpha_i = 180^\circ - 30^\circ = 150^\circ$.</li>
  <li>Diagonali: $D = \dfrac{12 \cdot (12 - 3)}{2} = \dfrac{12 \cdot 9}{2} = 54$.</li>
</ul>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>La somma degli angoli interni di un poligono convesso è $1260^\circ$. Determina quanti lati ha il poligono e quante diagonali escono da uno stesso vertice.</p>`,
      answer: String.raw`$n = 9$ lati (ennagono); $6$ diagonali da ciascun vertice.`,
      solution: String.raw`
<ol>
  <li>Impostiamo $(n - 2)\cdot 180^\circ = 1260^\circ \implies n - 2 = \dfrac{1260}{180} = 7 \implies n = 9$ lati.</li>
  <li>Da ciascun vertice escono esattamente $n - 3 = 9 - 3 = 6$ diagonali.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un poligono convesso ha esattamente $35$ diagonali. Quanti lati ha? Se fosse regolare, quale sarebbe l'ampiezza in gradi e in radianti del suo angolo interno?</p>`,
      answer: String.raw`$n = 10$ lati (decagono); $\alpha_i = 144^\circ = \dfrac{4\pi}{5}\text{ rad}$.`,
      solution: String.raw`
<ol>
  <li>Risolviamo $\dfrac{n(n - 3)}{2} = 35 \implies n^2 - 3n - 70 = 0$.</li>
  <li>Cerchiamo due interi con differenza $3$ e prodotto $70$: sono $10$ e $7$, dunque $(n - 10)(n + 7) = 0$. Scartando la radice negativa, si ottiene $n = 10$ lati (decagono).</li>
  <li>Angolo esterno: $\alpha_e = \dfrac{360^\circ}{10} = 36^\circ$; angolo interno: $\alpha_i = 180^\circ - 36^\circ = 144^\circ$.</li>
  <li>In radianti: $144^\circ \cdot \dfrac{\pi}{180^\circ} = \dfrac{4\pi}{5}\text{ rad}$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>In un esagono regolare $ABCDEF$ l'area è pari a $54\sqrt{3}\text{ cm}^2$. Calcola la lunghezza del lato, il perimetro, l'apotema e la lunghezza di una diagonale minore $AC$.</p>`,
      answer: String.raw`$l = 6\text{ cm}$, $2p = 36\text{ cm}$, $a = 3\sqrt{3}\text{ cm}$, $\overline{AC} = 6\sqrt{3}\text{ cm}$.`,
      solution: String.raw`
<ol>
  <li>Usiamo la formula esatta dell'area dell'esagono regolare: $\mathcal{A} = \dfrac{3\sqrt{3}}{2}l^2$.</li>
  <li>Uguagliando a $54\sqrt{3}$:
  $$\frac{3\sqrt{3}}{2}l^2 = 54\sqrt{3} \implies \frac{3}{2}l^2 = 54 \implies l^2 = 36 \implies l = 6\text{ cm}.$$</li>
  <li>Perimetro: $2p = 6 \times 6 = 36\text{ cm}$.</li>
  <li>Apotema: $a = \dfrac{l\sqrt{3}}{2} = \dfrac{6\sqrt{3}}{2} = 3\sqrt{3}\text{ cm}$.</li>
  <li>Diagonale minore: $\overline{AC} = l\sqrt{3} = 6\sqrt{3}\text{ cm}$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>In un poligono convesso il numero delle diagonali è esattamente il <strong>doppio</strong> del numero dei lati. Quanto vale la somma degli angoli interni del poligono?</p>`,
      options: [
        { label: "A", text: String.raw`$540^\circ$` },
        { label: "B", text: String.raw`$720^\circ$` },
        { label: "C", text: String.raw`$900^\circ$` },
        { label: "D", text: String.raw`$1080^\circ$` },
        { label: "E", text: String.raw`$1260^\circ$` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Impostiamo l'equazione $D = 2n$:</p>
$$\frac{n(n - 3)}{2} = 2n.$$
<p>Poiché $n \ge 3$ (quindi $n \neq 0$), possiamo dividere entrambi i membri per $n$:</p>
$$\frac{n - 3}{2} = 2 \implies n - 3 = 4 \implies n = 7\text{ (ettagono)}.$$
<p>Calcoliamo infine la somma degli angoli interni:</p>
$$S_i = (7 - 2) \cdot 180^\circ = 5 \cdot 180^\circ = 900^\circ.$$
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($540^\circ$, $n=5$):</strong> è il caso in cui $D = n$ (diagonali <em>uguali</em> ai lati), non il doppio!</li>
    <li><strong>B ($720^\circ$, $n=6$):</strong> dà $D = 9$ (non $12$).</li>
    <li><strong>D ($1080^\circ$, $n=8$):</strong> errore di chi dimentica il fattore $2$ e risolve $n - 3 = 5$ oppure calcola $6 \cdot 180^\circ$.</li>
    <li><strong>E ($1260^\circ$, $n=9$):</strong> è $7 \cdot 180^\circ$ (errore di chi fa $n \cdot 180^\circ$ invece di $(n-2)\cdot 180^\circ$!).</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Un triangolo equilatero e un esagono regolare hanno lo <strong>stesso perimetro</strong>. Qual è il rapporto $\dfrac{\mathcal{A}_{\text{esagono}}}{\mathcal{A}_{\text{triangolo}}}$ tra le loro aree?</p>`,
      options: [
        { label: "A", text: String.raw`$1$` },
        { label: "B", text: String.raw`$\dfrac{4}{3}$` },
        { label: "C", text: String.raw`$\dfrac{3}{2}$` },
        { label: "D", text: String.raw`$2$` },
        { label: "E", text: String.raw`$\dfrac{3\sqrt{3}}{2}$` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Indichiamo con $P$ il perimetro comune (possiamo anche scegliere un numero comodo, come $P = 6$!):</p>
<ul>
  <li><strong>Triangolo equilatero:</strong> lato $l_T = \dfrac{6}{3} = 2$. È divisibile in <strong>$4$ triangolini equilateri di lato $1$</strong> (usando i punti medi dei lati!).</li>
  <li><strong>Esagono regolare:</strong> lato $l_E = \dfrac{6}{6} = 1$. È composto da <strong>$6$ triangolini equilateri di lato $1$</strong>!</li>
</ul>
<p>Confrontando direttamente il numero di triangolini equilateri congruenti di lato $1$:</p>
$$\frac{\mathcal{A}_{\text{esagono}}}{\mathcal{A}_{\text{triangolo}}} = \frac{6}{4} = \frac{3}{2}.$$
<p>Questo trucco della tassellazione è amatissimo nel TOLC-I perché evita completamente i radicali!</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>D ($2$):</strong> è il rapporto tra il numero di lati ($6/3 = 2$), che vale solo a parità di <em>apotema</em> o <em>raggio</em>? No, neppure in quel caso (a parità di lato $l$, l'esagono ha area $6$ volte il triangolo equilatero!).</li>
    <li><strong>A ($1$):</strong> erroneamente pensa che stesso perimetro implichi stessa area (falso: a parità di perimetro l'area cresce all'aumentare del numero di lati!).</li>
    <li><strong>B ($\frac{4}{3}$) ed E ($\frac{3\sqrt{3}}{2}$):</strong> errori di calcolo con le formule esplicite o confusione con il fattore $\sqrt{3}$ che qui si semplifica completamente.</li>
  </ul>
</div>
`
    }
  ]
};
