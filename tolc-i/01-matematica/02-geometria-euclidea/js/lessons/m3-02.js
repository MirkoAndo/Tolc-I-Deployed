window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m3-02"] = {
  id: "m3-02",
  sections: {
    intro: String.raw`
<p><em>Integrazione TOLC-I essenziale:</em> i quesiti su <strong>figure inscritte in una circonferenza</strong> o <strong>circoscritte a una circonferenza</strong> rappresentano un classico intramontabile del TOLC-I («un triangolo equilatero è inscritto in un cerchio di raggio $R$...», «un trapezio isoscele è circoscritto a una circonferenza...», «un triangolo rettangolo ha cateti $a, b$: quanto vale il raggio della circonferenza inscritta?»).</p>
<p>Saper riconoscere immediatamente le condizioni necessarie e sufficienti di inscrivibilità e circoscrivibilità dei quadrilateri, insieme alle formule esatte di $R$ (raggio circoscritto) e $r$ (raggio inscritto), trasforma problemi apparentemente articolati in calcoli immediati da poche righe.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Distinguere correttamente poligono <strong>inscritto</strong> (vertici sulla circonferenza, centro $=$ circocentro) e <strong>circoscritto</strong> (lati tangenti alla circonferenza, centro $=$ incentro).</li>
  <li>Applicare le condizioni di inscrivibilità (angoli opposti supplementari) e circoscrivibilità (somma lati opposti uguale) nei quadrilateri.</li>
  <li>Padroneggiare i casi fondamentali dei triangoli: rettangolo ($R = \frac{i}{2}$, $r = \frac{a+b-i}{2}$), equilatero ($R = 2r$) e la formula generale $\mathcal{A} = p \cdot r$.</li>
  <li>Ricavare istantaneamente le relazioni tra lato $l$, raggio circoscritto $R$ e apotema/raggio inscritto $r$ per triangolo equilatero, quadrato ed esagono regolare.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Dalle lezioni <a href="#lesson/m1-04">1.4</a>, <a href="#lesson/m2-01">2.1</a>, <a href="#lesson/m2-02">2.2</a>, <a href="#lesson/m2-04">2.4</a> e <a href="#lesson/m3-01">3.1</a> si utilizzano assi e bisettrici, triangoli notevoli, proprietà dei quadrilateri, angoli alla circonferenza e segmenti di tangenza.</p>
`,
    theory: String.raw`
<h3>1. Poligoni inscritti e poligoni circoscritti</h3>
<p>Un poligono si dice:</p>
<ul>
  <li><strong>inscritto</strong> in una circonferenza se <em>tutti i suoi vertici</em> appartengono alla circonferenza (la circonferenza è detta <em>circoscritta</em> al poligono, con raggio $R$). Condizione necessaria e sufficiente: gli <strong>assi dei suoi lati</strong> si incontrano tutti in uno stesso punto (il <em>circocentro</em>).</li>
  <li><strong>circoscritto</strong> a una circonferenza se <em>tutti i suoi lati</em> sono tangenti alla circonferenza (la circonferenza è detta <em>inscritta</em> nel poligono, con raggio $r$). Condizione necessaria e sufficiente: le <strong>bisettrici dei suoi angoli interni</strong> si incontrano tutti in uno stesso punto (l'<em>incentro</em>).</li>
</ul>
<p>Poiché in <strong>ogni triangolo</strong> sia i tre assi sia le tre bisettrici concorrono sempre in un unico punto, <em>tutti i triangoli sono sempre sia inscrivibili sia circoscrivibili</em>. Analogamente, <em>tutti i poligoni regolari</em> sono sempre sia inscrivibili sia circoscrivibili (con circocentro e incentro coincidenti nel centro del poligono).</p>

<h3>2. Quadrilateri inscrivibili e circoscrivibili</h3>
<p>Per i poligoni con $4$ o più lati l'inscrivibilità e la circoscrivibilità <em>non</em> sono garantite! Per i quadrilateri convessi valgono due teoremi celebri e rapidissimi da verificare:</p>
<ul>
  <li><strong>Inscrivibilità (angoli opposti):</strong> un quadrilatero convesso è inscrivibile in una circonferenza <strong>se e solo se</strong> la somma degli <strong>angoli opposti è $180^\circ$</strong> ($\hat{A} + \hat{C} = \hat{B} + \hat{D} = 180^\circ$). Conseguenze immediate: tutti i <em>rettangoli</em>, i <em>quadrati</em> e i <em>trapezi isosceli</em> sono sempre inscrivibili; un parallelogramma generico o un rombo non quadrato <strong>non</strong> sono mai inscrivibili!</li>
  <li><strong>Circoscrivibilità (teorema di Pitot):</strong> un quadrilatero convesso è circoscrivibile a una circonferenza <strong>se e solo se</strong> la somma di due lati opposti uguaglia la somma degli altri due ($\overline{AB} + \overline{CD} = \overline{AD} + \overline{BC}$). Conseguenze immediate: tutti i <em>rombi</em> e i <em>quadrati</em> sono sempre circoscrivibili; un rettangolo non quadrato <strong>non</strong> è mai circoscrivibile!</li>
</ul>

<h3>3. Triangolo rettangolo inscritto e circoscritto</h3>
<p>Nel triangolo rettangolo di cateti $a, b$ e ipotenusa $i$:</p>
<ul>
  <li>il <strong>circocentro</strong> coincide con il punto medio dell'ipotenusa, quindi l'ipotenusa è un <em>diametro</em> e vale $R = \dfrac{i}{2}$;</li>
  <li>il raggio della circonferenza <strong>inscritta</strong> si ricava immediatamente usando i segmenti di tangenza: $r = \dfrac{a + b - i}{2}$.</li>
</ul>

<h3>4. Formula universale dell'area per poligoni circoscritti</h3>
<p>Se un poligono <em>qualsiasi</em> è circoscritto a una circonferenza di raggio $r$ (chiamato <em>apotema</em> nel caso dei poligoni regolari), unendo il centro $I$ con tutti i vertici si scompone il poligono in triangoli aventi tutti la stessa altezza $r$. Sommando le loro aree si ottiene la formula generale $\mathcal{A} = p \cdot r$, dove $p = \frac{2p}{2}$ è il <strong>semiperimetro</strong>.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Circoraggio ($R$) e inraggio ($r$)</div>
  <ul>
    <li>Il <strong>raggio circoscritto</strong> (<em>circoraggio</em>, $R$) è il raggio della circonferenza passante per tutti i vertici del poligono (distanza dal circocentro a ciascun vertice).</li>
    <li>Il <strong>raggio inscritto</strong> (<em>inraggio</em>, $r$) è il raggio della circonferenza tangente a tutti i lati del poligono (distanza dall'incentro a ciascun lato). Nei poligoni regolari $r$ coincide con l'<strong>apotema</strong> ($a$).</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Quadrilatero ciclico e quadrilatero tangenziale</div>
  <ul>
    <li>Un quadrilatero inscrivibile in una circonferenza si dice anche <strong>ciclico</strong> (caratterizzato da $\hat{A} + \hat{C} = 180^\circ$).</li>
    <li>Un quadrilatero circoscrivibile a una circonferenza si dice anche <strong>tangenziale</strong> (caratterizzato da $a + c = b + d$, teorema di Pitot).</li>
  </ul>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Formule universali per $r$ e $R$</div>
  $$\text{Qualsiasi poligono circoscritto:}\quad \mathcal{A} = p \cdot r \iff r = \frac{\mathcal{A}}{p} \qquad\left(p = \text{semiperimetro}\right)$$
  $$\text{Triangolo rettangolo (cateti } a,b,\text{ ipot. } i\text{):}\quad R = \frac{i}{2}, \qquad r = \frac{a + b - i}{2}$$
  $$\text{Qualsiasi triangolo (lati } a,b,c\text{):}\quad R = \frac{abc}{4\mathcal{A}}, \qquad r = \frac{\mathcal{A}}{p}$$
  <p><em>Caso del trapezio circoscritto:</em> poiché $B + b = l_1 + l_2$, l'altezza è sempre $h = 2r$ (il diametro del cerchio inscritto!). Se inoltre il trapezio è isoscele: $l = \dfrac{B + b}{2}$ e $h = 2r = \sqrt{B \cdot b}$.</p>
</div>

<div class="formula-box">
  <div class="formula-box-title">Inscrivibilità e circoscrivibilità dei quadrilateri convessi</div>
  $$\text{Inscrivibile} \iff \hat{A} + \hat{C} = \hat{B} + \hat{D} = 180^\circ$$
  $$\text{Circoscrivibile (Pitot)} \iff \overline{AB} + \overline{CD} = \overline{AD} + \overline{BC}$$
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Poligono regolare (lato $l$)</th>
        <th>Raggio circoscritto $R$</th>
        <th>Raggio inscritto / apotema $r$</th>
        <th>Rapporto $R/r$</th>
        <th>Lato da $R$</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Triangolo equilatero</strong></td>
        <td>$R = \dfrac{l\sqrt{3}}{3} = \dfrac{2}{3}h$</td>
        <td>$r = \dfrac{l\sqrt{3}}{6} = \dfrac{1}{3}h$</td>
        <td><strong>$2$</strong></td>
        <td>$l = R\sqrt{3}$</td>
      </tr>
      <tr>
        <td><strong>Quadrato</strong></td>
        <td>$R = \dfrac{l\sqrt{2}}{2} = \dfrac{d}{2}$</td>
        <td>$r = \dfrac{l}{2}$</td>
        <td><strong>$\sqrt{2}$</strong></td>
        <td>$l = R\sqrt{2}$</td>
      </tr>
      <tr>
        <td><strong>Esagono regolare</strong></td>
        <td><strong>$R = l$</strong></td>
        <td>$r = \dfrac{l\sqrt{3}}{2}$</td>
        <td><strong>$\dfrac{2\sqrt{3}}{3}$</strong></td>
        <td><strong>$l = R$</strong></td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Formula dell'inraggio nel triangolo rettangolo ($r = \frac{a + b - i}{2}$)</div>
  <p>Consideriamo un triangolo rettangolo $ABC$ (retto in $C$) con cateti $a = \overline{BC}$, $b = \overline{AC}$ e ipotenusa $i = \overline{AB}$. Sia $I$ l'incentro e siano $D, E, F$ i punti di tangenza della circonferenza inscritta rispettivamente sui lati $BC, AC, AB$.</p>
  <ol>
    <li>I raggi $ID$ e $IE$ sono perpendicolari ai cateti $BC$ e $AC$; poiché anche $\hat{C} = 90^\circ$ e $\overline{ID} = \overline{IE} = r$, il quadrilatero $CEID$ è un <strong>quadrato di lato $r$</strong>! Dunque $\overline{CD} = \overline{CE} = r$.</li>
    <li>Per il teorema delle tangenti da un punto esterno:
    $$\overline{AF} = \overline{AE} = b - r, \qquad \overline{BF} = \overline{BD} = a - r.$$</li>
    <li>Poiché $F$ appartiene all'ipotenusa $AB$, si ha $\overline{AF} + \overline{BF} = i$:
    $$(b - r) + (a - r) = i \implies a + b - 2r = i \implies r = \frac{a + b - i}{2}. \quad \square$$</li>
  </ol>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Teorema di Pitot (condizione necessaria di circoscrivibilità)</div>
  <p>Se un quadrilatero convesso $ABCD$ è circoscritto a una circonferenza, indichiamo con $M, N, P, Q$ i punti di tangenza sui lati $AB, BC, CD, DA$.</p>
  <ol>
    <li>Per il teorema delle tangenti da un punto esterno, ciascun vertice genera due segmenti congruenti:
    $$\overline{AM} = \overline{AQ} = x, \quad \overline{BM} = \overline{BN} = y, \quad \overline{CN} = \overline{CP} = z, \quad \overline{DP} = \overline{DQ} = w.$$</li>
    <li>Calcoliamo la somma dei primi due lati opposti: $\overline{AB} + \overline{CD} = (x + y) + (z + w) = x + y + z + w$.</li>
    <li>Calcoliamo la somma degli altri due lati opposti: $\overline{AD} + \overline{BC} = (x + w) + (y + z) = x + y + z + w$.</li>
    <li>Le due somme sono identiche: $\overline{AB} + \overline{CD} = \overline{AD} + \overline{BC}$. (Vale anche il viceversa, dimostrabile per assurdo.) $\square$</li>
  </ol>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Circoraggio e inraggio di un triangolo rettangolo</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un triangolo rettangolo ha i cateti lunghi $9\text{ cm}$ e $12\text{ cm}$. Calcola il raggio $R$ della circonferenza circoscritta e il raggio $r$ della circonferenza inscritta.</p>
    <ol class="step-list">
      <li><strong>Ipotenusa:</strong> dalla terna $3 \times (3, 4, 5)$ ricaviamo subito $i = 15\text{ cm}$.</li>
      <li><strong>Circoraggio $R$:</strong> $R = \dfrac{i}{2} = \dfrac{15}{2} = 7{,}5\text{ cm}$.</li>
      <li><strong>Inraggio $r$ (due metodi equivalenti):</strong>
        <ul>
          <li>formula del triangolo rettangolo: $r = \dfrac{a + b - i}{2} = \dfrac{9 + 12 - 15}{2} = \dfrac{6}{2} = 3\text{ cm}$;</li>
          <li>verifica con $\mathcal{A} = p \cdot r$: $\mathcal{A} = \frac{9 \cdot 12}{2} = 54\text{ cm}^2$, semiperimetro $p = \frac{9+12+15}{2} = 18\text{ cm}$, dunque $r = \frac{54}{18} = 3\text{ cm}$.</li>
        </ul>
      </li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Trapezio isoscele circoscritto a una circonferenza</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un trapezio isoscele è circoscritto a una circonferenza di raggio $r = 6\text{ cm}$. Sapendo che la base maggiore misura $B = 18\text{ cm}$, determina la base minore $b$, il lato obliquo $l$ e l'area del trapezio.</p>
    <ol class="step-list">
      <li><strong>Altezza del trapezio:</strong> poiché le due basi parallele sono entrambe tangenti alla circonferenza in punti diametralmente opposti, l'altezza coincide con il diametro: $h = 2r = 12\text{ cm}$.</li>
      <li><strong>Teorema di Pitot:</strong> essendo il trapezio isoscele ($l_1 = l_2 = l$) e circoscritto, $2l = B + b$, quindi $l = \dfrac{18 + b}{2}$.</li>
      <li><strong>Applicazione di Pitagora al triangolo laterale:</strong> la proiezione del lato obliquo è $p = \dfrac{B - b}{2} = \dfrac{18 - b}{2}$. Dunque:
      $$\left(\frac{18 + b}{2}\right)^2 = 12^2 + \left(\frac{18 - b}{2}\right)^2 \implies \frac{(18+b)^2 - (18-b)^2}{4} = 144.$$</li>
      <li><strong>Semplificazione algebrica rapida:</strong> ricordiamo $(u+v)^2 - (u-v)^2 = 4uv$! Qui $4 \cdot 18b / 4 = 18b = 144 \implies b = \dfrac{144}{18} = 8\text{ cm}$! (Verifica con formula rapida: $h = \sqrt{B \cdot b} = \sqrt{18 \cdot 8} = \sqrt{144} = 12$!)</li>
      <li><strong>Lato obliquo e area:</strong> $l = \frac{18 + 8}{2} = 13\text{ cm}$ (terna $(5, 12, 13)$!), e area $\mathcal{A} = \frac{(18 + 8)\cdot 12}{2} = 156\text{ cm}^2$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Confronto tra aree di quadrato inscritto ed esagono circoscritto</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Una circonferenza ha raggio $R$. Qual è il rapporto tra l'area di un <strong>triangolo equilatero circoscritto</strong> alla circonferenza e quella di un <strong>triangolo equilatero inscritto</strong> nella stessa circonferenza?</p>
    <ol class="step-list">
      <li><strong>Ragionamento smart tramite similitudine:</strong> i due triangoli equilateri sono entrambi regolari con lo stesso numero di lati ($3$), quindi sono <strong>simili</strong>! Non serve calcolare le aree esplicite: basta trovare il rapporto $k$ tra i loro lati (o tra le loro altezze)!</li>
      <li><strong>Triangolo inscritto (circoraggio $= R$):</strong> il centro è il baricentro, che dista $R$ dal vertice e $\frac{R}{2}$ dal lato. Quindi l'altezza del triangolo inscritto è $h_{\text{in}} = R + \frac{R}{2} = \frac{3}{2}R$.</li>
      <li><strong>Triangolo circoscritto (inraggio $= R$):</strong> il centro dista $R$ dal lato e $2R$ dal vertice. Quindi l'altezza del triangolo circoscritto è $h_{\text{circ}} = R + 2R = 3R$.</li>
      <li><strong>Rapporto tra le altezze e tra le aree:</strong>
      $$k = \frac{h_{\text{circ}}}{h_{\text{in}}} = \frac{3R}{\frac{3}{2}R} = 2 \qquad\Longrightarrow\qquad \frac{\mathcal{A}_{\text{circ}}}{\mathcal{A}_{\text{in}}} = k^2 = 4!$$</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 700 225" width="700" height="225" role="img" aria-label="Triangolo equilatero inscritto, quadrato inscritto ed esagono regolare inscritto in una circonferenza di raggio R">
    <!-- Panel 1: Equilateral triangle -->
    <rect x="14" y="14" width="214" height="197" rx="10" fill="#161b22" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="121" y="36" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Triangolo equilatero</text>
    <!-- Circle O(121, 114), R=58 -->
    <circle cx="121" cy="114" r="58" fill="none" stroke="#9aa4b2" stroke-width="1.6"></circle>
    <!-- Inscribed circle r=29 -->
    <circle cx="121" cy="114" r="29" fill="#39c5cf" fill-opacity="0.08" stroke="#39c5cf" stroke-width="1.4" stroke-dasharray="4,3"></circle>
    <!-- Triangle vertices: top(121,56), BR(171.2,143), BL(70.8,143) -->
    <polygon points="121,56 171,143 71,143" fill="#58a6ff" fill-opacity="0.1" stroke="#58a6ff" stroke-width="2.2"></polygon>
    <line x1="121" y1="114" x2="121" y2="56" stroke="#e3b341" stroke-width="2"></line>
    <line x1="121" y1="114" x2="121" y2="143" stroke="#39c5cf" stroke-width="2"></line>
    <circle cx="121" cy="114" r="3.5" fill="#e6edf3"></circle>
    <text x="128" y="88" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#e3b341">R</text>
    <text x="128" y="132" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#39c5cf">r = R/2</text>
    <text x="121" y="191" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">l = R√3  ·  R = 2r</text>

    <!-- Panel 2: Square -->
    <rect x="243" y="14" width="214" height="197" rx="10" fill="#161b22" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="350" y="36" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Quadrato</text>
    <!-- Circle O(350, 114), R=58 -->
    <circle cx="350" cy="114" r="58" fill="none" stroke="#9aa4b2" stroke-width="1.6"></circle>
    <!-- Half-side = 58*0.707 = 41 -> Square [309..391] x [73..155] -->
    <circle cx="350" cy="114" r="41" fill="#39c5cf" fill-opacity="0.08" stroke="#39c5cf" stroke-width="1.4" stroke-dasharray="4,3"></circle>
    <rect x="309" y="73" width="82" height="82" fill="#3fb950" fill-opacity="0.1" stroke="#3fb950" stroke-width="2.2"></rect>
    <line x1="350" y1="114" x2="391" y2="73" stroke="#e3b341" stroke-width="2"></line>
    <line x1="350" y1="114" x2="350" y2="155" stroke="#39c5cf" stroke-width="2"></line>
    <circle cx="350" cy="114" r="3.5" fill="#e6edf3"></circle>
    <text x="373" y="88" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#e3b341">R</text>
    <text x="356" y="138" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#39c5cf">r = l/2</text>
    <text x="350" y="191" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">l = R√2  ·  R = r√2</text>

    <!-- Panel 3: Regular Hexagon -->
    <rect x="472" y="14" width="214" height="197" rx="10" fill="#161b22" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="579" y="36" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Esagono regolare</text>
    <!-- Circle O(579, 114), R=58; apothem r = 58*0.866 = 50.2 -->
    <circle cx="579" cy="114" r="58" fill="none" stroke="#9aa4b2" stroke-width="1.6"></circle>
    <circle cx="579" cy="114" r="50" fill="#39c5cf" fill-opacity="0.08" stroke="#39c5cf" stroke-width="1.4" stroke-dasharray="4,3"></circle>
    <!-- Hexagon vertices at 0,60,120,180,240,300 deg:
         (637,114), (608,164), (550,164), (521,114), (550,64), (608,64) -->
    <polygon points="637,114 608,164 550,164 521,114 550,64 608,64" fill="#d2a8ff" fill-opacity="0.1" stroke="#d2a8ff" stroke-width="2.2"></polygon>
    <!-- Highlight equilateral triangle -->
    <line x1="579" y1="114" x2="637" y2="114" stroke="#e3b341" stroke-width="2"></line>
    <line x1="579" y1="114" x2="608" y2="64" stroke="#e3b341" stroke-width="2"></line>
    <line x1="579" y1="114" x2="579" y2="164" stroke="#39c5cf" stroke-width="2"></line>
    <circle cx="579" cy="114" r="3.5" fill="#e6edf3"></circle>
    <text x="607" y="109" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#e3b341">R = l</text>
    <text x="584" y="143" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#39c5cf">r = l√3/2</text>
    <text x="579" y="191" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">6 triangoli equilateri di lato R</text>
  </svg>
  <div class="visual-caption">Figura 1 — Confronto visivo tra $R$ (circoraggio, oro) e $r$ (inraggio/apotema, ciano) nei tre poligoni regolari più frequenti nel TOLC-I.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Pensare che ogni parallelogramma sia inscrivibile o circoscrivibile</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Il rettangolo è circoscrivibile perché ha angoli opposti supplementari» oppure «il rombo è inscrivibile perché ha lati opposti uguali».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> si scambiano le due condizioni! Gli <em>angoli</em> governano l'inscrivibilità; i <em>lati</em> governano la circoscrivibilità.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> rettangolo = <strong>inscrivibile</strong> (angoli opposti $90^\circ + 90^\circ = 180^\circ$), ma non circoscrivibile se non è quadrato; rombo = <strong>circoscrivibile</strong> ($l+l = l+l$), ma non inscrivibile se non è quadrato!</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Scambiare $R$ con $r$ nei poligoni regolari</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> in un triangolo equilatero, scrivere $R = \frac{1}{3}h$ e $r = \frac{2}{3}h$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la circonferenza <em>circoscritta</em> è sempre più grande di quella <em>inscritta</em>, quindi deve sempre valere $R \gt r$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> controlla sempre il verso $R \gt r$: nel triangolo equilatero $R = \frac{2}{3}h$ e $r = \frac{1}{3}h$ ($R = 2r$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Scrivere $\mathcal{A} = 2p \cdot r$ al posto di $\mathcal{A} = p \cdot r$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> moltiplicare il <em>perimetro intero</em> per il raggio inscritto dimenticando il fattore $\frac{1}{2}$ dei triangoli.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> l'area di ciascun triangolo interno è $\frac{l_i \cdot r}{2}$, dunque sommando si ottiene $\frac{2p \cdot r}{2} = p \cdot r$ (semiperimetro per raggio).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa sempre $\mathcal{A} = p \cdot r$ (con $p = \text{semiperimetro}$) oppure scrivila esplicitamente $\mathcal{A} = \dfrac{2p \cdot r}{2}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere il lato dell'esagono regolare con il diametro invece che con il raggio</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Un esagono inscritto in una circonferenza di raggio $6\text{ cm}$ ha lato $12\text{ cm}$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la diagonale maggiore dell'esagono vale $2R = 12\text{ cm}$, ma l'esagono è formato da $6$ triangoli equilateri di lato $R$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> per l'esagono regolare inscritto vale l'uguaglianza esatta <strong>$l = R$</strong> (qui $l = 6\text{ cm}$, perimetro $= 36\text{ cm}$).</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>Ogni triangolo e ogni poligono regolare è sempre sia inscrivibile (centro $=$ circocentro) sia circoscrivibile (centro $=$ incentro).</li>
    <li><strong>Quadrilateri:</strong> inscrivibile $\iff$ angoli opposti supplementari ($\hat{A}+\hat{C}=180^\circ$); circoscrivibile (Pitot) $\iff \overline{AB}+\overline{CD}=\overline{AD}+\overline{BC}$.</li>
    <li><strong>Rettangolo:</strong> sempre inscrivibile. <strong>Rombo:</strong> sempre circoscrivibile. <strong>Trapezio isoscele:</strong> sempre inscrivibile.</li>
    <li><strong>Triangolo rettangolo:</strong> $R = \dfrac{i}{2}$ e $r = \dfrac{a+b-i}{2}$. Per ogni poligono circoscritto: $\mathcal{A} = p \cdot r$.</li>
    <li><strong>Poligoni regolari inscritti in $\mathcal{C}(O, R)$:</strong> triangolo equilatero $l = R\sqrt{3}$ ($R=2r$); quadrato $l = R\sqrt{2}$; esagono regolare $l = R$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Un triangolo equilatero è inscritto in una circonferenza di raggio $R = 8\text{ cm}$. Determina il lato, l'altezza, il raggio della circonferenza inscritta $r$ e l'area del triangolo.</p>`,
      answer: String.raw`$l = 8\sqrt{3}\text{ cm}$, $h = 12\text{ cm}$, $r = 4\text{ cm}$, $\mathcal{A} = 48\sqrt{3}\text{ cm}^2$.`,
      solution: String.raw`
<ul>
  <li>Lato: $l = R\sqrt{3} = 8\sqrt{3}\text{ cm}$.</li>
  <li>Raggio inscritto: $r = \dfrac{R}{2} = 4\text{ cm}$.</li>
  <li>Altezza: $h = R + r = 8 + 4 = 12\text{ cm}$ (verifica: $\frac{l\sqrt{3}}{2} = \frac{8\sqrt{3}\cdot\sqrt{3}}{2} = 12\text{ cm}$).</li>
  <li>Area: $\mathcal{A} = \dfrac{l \cdot h}{2} = \dfrac{8\sqrt{3} \cdot 12}{2} = 48\sqrt{3}\text{ cm}^2$.</li>
</ul>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Un quadrilatero $ABCD$ è inscritto in una circonferenza. Sapendo che $\hat{A} = 78^\circ$ e $\hat{B} = 112^\circ$, calcola le ampiezze degli angoli $\hat{C}$ e $\hat{D}$. Un altro quadrilatero $EFGH$ circoscritto ha $\overline{EF} = 7\text{ cm}$, $\overline{FG} = 11\text{ cm}$ e $\overline{GH} = 13\text{ cm}$: quanto misura $\overline{EH}$?</p>`,
      answer: String.raw`$\hat{C} = 102^\circ$, $\hat{D} = 68^\circ$; $\overline{EH} = 9\text{ cm}$.`,
      solution: String.raw`
<ol>
  <li><strong>Quadrilatero inscritto $ABCD$:</strong> gli angoli opposti sono supplementari:
  $$\hat{C} = 180^\circ - \hat{A} = 180^\circ - 78^\circ = 102^\circ, \qquad \hat{D} = 180^\circ - \hat{B} = 180^\circ - 112^\circ = 68^\circ.$$</li>
  <li><strong>Quadrilatero circoscritto $EFGH$ (Pitot):</strong>
  $$\overline{EF} + \overline{GH} = \overline{FG} + \overline{EH} \implies 7 + 13 = 11 + \overline{EH} \implies \overline{EH} = 20 - 11 = 9\text{ cm}.$$</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>In un triangolo qualsiasi il perimetro è $36\text{ cm}$ e l'area è $54\text{ cm}^2$. Quanto misura il raggio della circonferenza inscritta? Se il triangolo fosse invece rettangolo con ipotenusa $15\text{ cm}$, verifica che il valore ottenuto coincida con la formula $r = \frac{a+b-i}{2}$.</p>`,
      answer: String.raw`$r = 3\text{ cm}$. Verifica esatta: $a+b = 21$, $r = (21-15)/2 = 3\text{ cm}$.`,
      solution: String.raw`
<ol>
  <li>Il semiperimetro è $p = \dfrac{36}{2} = 18\text{ cm}$.</li>
  <li>Dalla formula universale $\mathcal{A} = p \cdot r$:
  $$r = \frac{\mathcal{A}}{p} = \frac{54}{18} = 3\text{ cm}.$$</li>
  <li>Se il triangolo è rettangolo con $i = 15\text{ cm}$, allora la somma dei cateti è $a + b = 2p - i = 36 - 15 = 21\text{ cm}$. La formula specifica dà:
  $$r = \frac{a + b - i}{2} = \frac{21 - 15}{2} = \frac{6}{2} = 3\text{ cm}.$$
  (È infatti il triangolo rettangolo $(9, 12, 15)$!)</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un rombo ha una diagonale lunga $12\text{ cm}$ e l'altra lunga $16\text{ cm}$. Calcola il raggio $r$ della circonferenza <strong>inscritta</strong> nel rombo.</p>`,
      answer: String.raw`$r = 4{,}8\text{ cm}$ (pari a $\frac{24}{5}\text{ cm}$).`,
      solution: String.raw`
<ol>
  <li>Le semidiagonali sono $6\text{ cm}$ e $8\text{ cm}$, quindi il lato del rombo è $l = \sqrt{6^2 + 8^2} = 10\text{ cm}$.</li>
  <li>Il perimetro è $2p = 40\text{ cm}$ (semiperimetro $p = 20\text{ cm}$) e l'area è $\mathcal{A} = \dfrac{12 \times 16}{2} = 96\text{ cm}^2$.</li>
  <li>Poiché il rombo è sempre circoscrivibile, applichiamo $\mathcal{A} = p \cdot r$:
  $$r = \frac{96}{20} = \frac{24}{5} = 4{,}8\text{ cm}.$$</li>
  <li><em>Verifica rapida:</em> $r$ è anche la metà dell'altezza del rombo ($h = \frac{96}{10} = 9{,}6\text{ cm} \implies r = \frac{h}{2} = 4{,}8\text{ cm}$).</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>In una stessa circonferenza di raggio $R$ sono inscritti un quadrato di area $\mathcal{A}_Q$ e un esagono regolare di area $\mathcal{A}_E$. Quanto vale il rapporto $\dfrac{\mathcal{A}_E}{\mathcal{A}_Q}$?</p>`,
      options: [
        { label: "A", text: String.raw`$\dfrac{3}{2}$` },
        { label: "B", text: String.raw`$\dfrac{3\sqrt{3}}{4}$` },
        { label: "C", text: String.raw`$\dfrac{3\sqrt{3}}{2}$` },
        { label: "D", text: String.raw`$\sqrt{3}$` },
        { label: "E", text: String.raw`$\dfrac{3\sqrt{2}}{4}$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Calcoliamo entrambe le aree in funzione del raggio circoscritto $R$:</p>
<ul>
  <li><strong>Quadrato inscritto:</strong> la diagonale è $2R$, dunque lato $l_Q = R\sqrt{2}$ e area:
  $$\mathcal{A}_Q = (R\sqrt{2})^2 = 2R^2.$$</li>
  <li><strong>Esagono regolare inscritto:</strong> è composto da $6$ triangoli equilateri di lato $R$, ciascuno di area $\dfrac{R^2\sqrt{3}}{4}$, dunque:
  $$\mathcal{A}_E = 6 \cdot \frac{R^2\sqrt{3}}{4} = \frac{3\sqrt{3}}{2}R^2.$$</li>
</ul>
<p>Facciamo il rapporto ($\mathcal{A}_E / \mathcal{A}_Q$):</p>
$$\frac{\mathcal{A}_E}{\mathcal{A}_Q} = \frac{\frac{3\sqrt{3}}{2}R^2}{2R^2} = \frac{3\sqrt{3}}{4}.$$
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>C ($\frac{3\sqrt{3}}{2}$):</strong> errore di chi assume erroneamente $\mathcal{A}_Q = R^2$ invece di $2R^2$ (confonde lato e raggio del quadrato)!</li>
    <li><strong>A ($\frac{3}{2}$):</strong> è il rapporto tra il numero di lati ($6/4 = 3/2$), falso perché l'area non è proporzionale al numero di lati.</li>
    <li><strong>D ($\sqrt{3}$):</strong> valore errato da semplificazione scorretta del fattore $3/4$.</li>
    <li><strong>E ($\frac{3\sqrt{2}}{4}$):</strong> scambia $\sqrt{3}$ (esagono) con $\sqrt{2}$ (quadrato).</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale delle seguenti affermazioni è <strong>certamente vera</strong> per un quadrilatero convesso $ABCD$?</p>`,
      options: [
        { label: "A", text: String.raw`Ogni parallelogramma è inscrivibile in una circonferenza.` },
        { label: "B", text: String.raw`Ogni rettangolo è circoscrivibile a una circonferenza.` },
        { label: "C", text: String.raw`Se un quadrilatero è sia inscrivibile sia circoscrivibile, allora è necessariamente un quadrato.` },
        { label: "D", text: String.raw`Ogni trapezio isoscele è inscrivibile in una circonferenza.` },
        { label: "E", text: String.raw`Un rombo non quadrato è inscrivibile ma non circoscrivibile.` }
      ],
      correctOption: "D",
      solution: String.raw`
<p>In ogni trapezio isoscele gli angoli adiacenti a una stessa base sono congruenti ($\hat{A} = \hat{B}$ e $\hat{C} = \hat{D}$) e gli angoli adiacenti a uno stesso lato obliquo sono supplementari ($\hat{A} + \hat{D} = 180^\circ$). Sostituendo $\hat{D}$ con $\hat{C}$, si ottiene $\hat{A} + \hat{C} = 180^\circ$ (e similmente $\hat{B} + \hat{D} = 180^\circ$): dunque gli angoli opposti sono sempre supplementari e il trapezio isoscele è <strong>sempre inscrivibile</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A falsa:</strong> in un parallelogramma non rettangolo gli angoli opposti sono entrambi acuti (somma $\lt 180^\circ$) o entrambi ottusi (somma $\gt 180^\circ$).</li>
    <li><strong>B falsa:</strong> per Pitot servirebbe $2a = 2b \iff a = b$ (solo il quadrato!).</li>
    <li><strong>C falsa (trappola sofisticata!):</strong> esistono quadrilateri <em>bicentrici</em> non quadrati (ad esempio un <em>deltoide con due angoli retti opposti</em>: angoli opposti supplementari e $a+c = b+d$!).</li>
    <li><strong>E falsa:</strong> invertita! Un rombo è sempre <em>circoscrivibile</em>, ma non inscrivibile se non ha angoli retti.</li>
  </ul>
</div>
`
    }
  ]
};
