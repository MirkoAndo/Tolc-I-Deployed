window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m3-04"] = {
  id: "m3-04",
  sections: {
    intro: String.raw`
<p>Questa lezione chiude la geometria piana raccogliendo e integrando tutte le tecniche di calcolo di <strong>perimetri e aree</strong>: dal quadro unificato delle formule piane alla <strong>formula di Erone</strong>, dalle figure <strong>composte/ombreggiate</strong> (calcolate per somma, sottrazione o spostamento di parti) fino ai problemi di <strong>scala ($k$ e $k^2$)</strong>, conversioni di unità di superficie ($\text{m}^2, \text{cm}^2, \text{mm}^2, \text{ha}$) e <strong>confronto isoperimetrico</strong>.</p>
<p>Nel <strong>TOLC-I</strong> una grandissima percentuale di quesiti geometrici chiede di determinare l'area di una regione ombreggiata ottenuta sottraendo cerchi, semicerchi o triangoli da quadrati, rettangoli o esagoni. Saper scegliere la strategia più veloce evita errori di calcolo e abbatte il tempo di risoluzione.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Distinguere con rigore figure <em>congruenti</em>, <em>equivalenti</em> (stessa area) e <em>isoperimetriche</em> (stesso perimetro).</li>
  <li>Padroneggiare tutte le formule di area per triangoli (inclusa <strong>Erone</strong> e triangolo equilatero), quadrilateri, poligoni regolari e regioni circolari.</li>
  <li>Risolvere problemi di <strong>aree ombreggiate</strong> tramite composizione, sottrazione e ricomposizione (equiscomponibilità).</li>
  <li>Convertire correttamente le unità di misura di superficie (fattore $100$ per ogni gradino, non $10$!) e applicare il <strong>principio isoperimetrico</strong>.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Questa lezione sintetizza tutto il Modulo 2 e le lezioni <a href="#lesson/m3-01">3.1</a>–<a href="#lesson/m3-03">3.3</a>: triangoli notevoli, Pitagora, similitudine, quadrilateri notevoli, cerchio/settore e poligoni regolari.</p>
`,
    theory: String.raw`
<h3>1. Equivalenza, equiscomponibilità e isoperimetria</h3>
<p>Due figure piane si dicono:</p>
<ul>
  <li><strong>equivalenti</strong> (o equiestese, $\mathcal{F}_1 \doteq \mathcal{F}_2$) se hanno la <em>stessa area</em>;</li>
  <li><strong>equiscomponibili</strong> se possono essere suddivise nello stesso numero finito di parti a due a due congruenti (ogni coppia di figure equiscomponibili è equivalente);</li>
  <li><strong>isoperimetriche</strong> se hanno lo <em>stesso perimetro</em>.</li>
</ul>
<p>Attenzione a non confondere le implicazioni: due figure <em>congruenti</em> sono sempre sia equivalenti sia isoperimetriche; ma due figure equivalenti <em>non</em> sono in generale isoperimetriche, e due figure isoperimetriche <em>non</em> sono in generale equivalenti! Un esempio immediato è un rettangolo $1 \times 9$ (area $9$, perimetro $20$) confrontato con un quadrato $5 \times 5$ (area $25$, perimetro $20$).</p>

<h3>2. La formula di Erone (area dai soli tre lati)</h3>
<p>Quando di un triangolo sono note soltanto le lunghezze dei tre lati $a, b, c$ (e non si conosce alcuna altezza né alcun angolo), la <strong>formula di Erone</strong> permette di calcolare l'area direttamente dal semiperimetro $p = \dfrac{a + b + c}{2}$:</p>
$$\mathcal{A} = \sqrt{p(p - a)(p - b)(p - c)}.$$
<p>È inoltre utile ricordare la formula dell'area di un triangolo dati due lati e l'angolo compreso $\gamma$: $\mathcal{A} = \frac{1}{2}ab\sin\gamma$ (in particolare, per $\gamma = 30^\circ$ o $150^\circ$ si ha $\sin\gamma = \frac{1}{2}$; per $\gamma = 60^\circ$ o $120^\circ$ si ha $\sin\gamma = \frac{\sqrt{3}}{2}$).</p>

<h3>3. Strategie per le aree ombreggiate (stile TOLC-I)</h3>
<p>Davanti a una figura irregolare ombreggiata inscritta in una figura semplice, usa questa sequenza decisionale:</p>
<ol>
  <li><strong>Sottrazione diretta:</strong> $\mathcal{A}_{\text{ombr}} = \mathcal{A}_{\text{contenitore}} - \sum \mathcal{A}_{\text{bianche}}$ (il metodo più frequente, ad esempio quadrato meno $4$ quarti di cerchio).</li>
  <li><strong>Scomposizione additiva:</strong> suddividi la regione in triangoli, rettangoli, trapezi o settori circolari non sovrapposti.</li>
  <li><strong>Ricomposizione per simmetria («taglia e sposta»):</strong> quando vedi lobi, foglie o archi ripetuti simmetricamente, verifica se spostando una parte congruente la regione ombreggiata diventa un triangolo, un semicerchio o un rettangolo!</li>
  <li><strong>Rapporto tramite similitudine / griglia:</strong> se non vengono date misure numeriche assolute ma viene chiesto un <em>rapporto</em> o una <em>percentuale</em>, puoi assegnare una lunghezza comoda (es. lato $= 2$ o raggio $= 1$) senza perdita di generalità!</li>
</ol>

<h3>4. Disuguaglianza isoperimetrica</h3>
<p>A parità di perimetro $2p$, quale figura piana racchiude l'<strong>area massima</strong>?</p>
<ul>
  <li>Tra tutti i rettangoli di dato perimetro, il <strong>quadrato</strong> ha area massima.</li>
  <li>Tra tutti i triangoli di dato perimetro, il <strong>triangolo equilatero</strong> ha area massima.</li>
  <li>Tra tutti i poligoni di $n$ lati di dato perimetro, il <strong>poligono regolare</strong> di $n$ lati ha area massima; al crescere di $n$ l'area aumenta sempre di più.</li>
  <li>Tra <em>tutte</em> le figure piane di dato perimetro, il <strong>cerchio</strong> ha l'area massima assoluta ($\mathcal{A}_{\text{cerchio}} = \dfrac{(2p)^2}{4\pi}$).</li>
</ul>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Perimetro e area</div>
  <ul>
    <li>Il <strong>perimetro</strong> ($2p$) di una figura piana è la lunghezza totale del suo contorno (grandezza lineare, unità SI: $\text{m}$). Il <strong>semiperimetro</strong> si indica con $p = \frac{2p}{2}$.</li>
    <li>L'<strong>area</strong> ($\mathcal{A}$) è la misura della superficie racchiusa dal contorno (grandezza superficiale, unità SI: $\text{m}^2$).</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Equivalenza e isoperimetria</div>
  <ul>
    <li>Due figure sono <strong>equivalenti</strong> se hanno la stessa area ($\mathcal{A}_1 = \mathcal{A}_2$).</li>
    <li>Due figure sono <strong>isoperimetriche</strong> se hanno lo stesso perimetro ($2p_1 = 2p_2$).</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Unità agrarie ricorrenti</div>
  <p>Nelle conversioni di superficie si incontrano talvolta la <strong>centiara</strong> ($1\text{ ca} = 1\text{ m}^2$), l'<strong>ara</strong> ($1\text{ a} = 1\text{ dam}^2 = 100\text{ m}^2$) e l'<strong>ettaro</strong> ($1\text{ ha} = 1\text{ hm}^2 = 10\,000\text{ m}^2$).</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Conversioni di unità di superficie (scala $10^2 = 100$ per ogni gradino!)</div>
  $$1\text{ km}^2 = 10^6\text{ m}^2, \qquad 1\text{ ha} = 1\text{ hm}^2 = 10^4\text{ m}^2, \qquad 1\text{ dam}^2 = 100\text{ m}^2$$
  $$1\text{ m}^2 = 100\text{ dm}^2 = 10\,000\text{ cm}^2 = 1\,000\,000\text{ mm}^2$$
  <p><em>Attenzione:</em> ogni gradino verso destra moltiplica per <strong>$100$</strong> ($10^2$), non per $10$! Ogni gradino verso sinistra divide per $100$.</p>
</div>

<div class="formula-box">
  <div class="formula-box-title">Formula di Erone e formule speciali per i triangoli</div>
  $$\mathcal{A} = \sqrt{p(p - a)(p - b)(p - c)} \qquad \left(p = \frac{a + b + c}{2}\right)$$
  $$\text{Triangolo equilatero: } \mathcal{A} = \frac{l^2\sqrt{3}}{4} = \frac{h^2\sqrt{3}}{3} \qquad\qquad \text{Quadrilatero con diag. }\perp\text{: } \mathcal{A} = \frac{d_1 \cdot d_2}{2}$$
  <p><em>Nota generale per poligoni convessi di lato noto:</em> la formula $\mathcal{A} = \frac{1}{2} d_1 d_2$ vale non solo per il rombo e il quadrato, ma per <strong>qualsiasi quadrilatero con diagonali perpendicolari</strong> (come il deltoide)!</p>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Figura piana</th>
        <th>Perimetro $2p$ (o contorno)</th>
        <th>Area $\mathcal{A}$</th>
        <th>Note e condizioni</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Triangolo qualsiasi</td>
        <td>$a + b + c$</td>
        <td>$\dfrac{b \cdot h}{2}$ oppure Erone</td>
        <td>Ogni lato può essere base con la propria altezza</td>
      </tr>
      <tr>
        <td>Triangolo rettangolo</td>
        <td>$a + b + i$</td>
        <td>$\dfrac{a \cdot b}{2} = \dfrac{i \cdot h_i}{2}$</td>
        <td>Cateti $a, b$ fungono da base e altezza</td>
      </tr>
      <tr>
        <td>Triangolo equilatero</td>
        <td>$3l$</td>
        <td>$\dfrac{l^2\sqrt{3}}{4}$</td>
        <td>$h = \frac{l\sqrt{3}}{2}$</td>
      </tr>
      <tr>
        <td>Rettangolo</td>
        <td>$2(b + h)$</td>
        <td>$b \cdot h$</td>
        <td>$d = \sqrt{b^2 + h^2}$</td>
      </tr>
      <tr>
        <td>Quadrato</td>
        <td>$4l$</td>
        <td>$l^2 = \dfrac{d^2}{2}$</td>
        <td>$d = l\sqrt{2}$</td>
      </tr>
      <tr>
        <td>Parallelogramma</td>
        <td>$2(a + b)$</td>
        <td>$b \cdot h$</td>
        <td><strong>$h$ è la distanza</strong> tra le basi, NON il lato obliquo!</td>
      </tr>
      <tr>
        <td>Rombo (e deltoide)</td>
        <td>$4l$ (rombo)</td>
        <td>$\dfrac{d_1 \cdot d_2}{2}$</td>
        <td>Rombo: anche $l \cdot h$</td>
      </tr>
      <tr>
        <td>Trapezio</td>
        <td>$B + b + l_1 + l_2$</td>
        <td>$\dfrac{(B + b)\cdot h}{2} = m \cdot h$</td>
        <td>$m = \frac{B+b}{2}$ base media</td>
      </tr>
      <tr>
        <td>Poligono regolare ($n$ lati)</td>
        <td>$n \cdot l$</td>
        <td>$p \cdot a = \dfrac{n \cdot l \cdot a}{2}$</td>
        <td>Esagono: $\frac{3\sqrt{3}}{2}l^2$</td>
      </tr>
      <tr>
        <td>Cerchio / Settore</td>
        <td>$2\pi r$ / $2r + l$</td>
        <td>$\pi r^2$ / $\pi r^2 \frac{\alpha^\circ}{360^\circ}$</td>
        <td>Corona: $\pi(R^2 - r^2)$</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — A parità di perimetro il quadrato ha area maggiore di ogni altro rettangolo</div>
  <p>Consideriamo un rettangolo di perimetro fissato $2p = 4l$ (dunque semiperimetro $a + b = 2l$). Poniamo $a = l + x$ e $b = l - x$ con $0 \le x \lt l$ (dove $l$ è il lato del quadrato isoperimetrico).</p>
  <ol>
    <li>Il perimetro è effettivamente $2(a + b) = 2(l + x + l - x) = 4l$.</li>
    <li>Calcoliamo l'area del rettangolo usando la differenza di quadrati:
    $$\mathcal{A}_{\text{rett}} = a \cdot b = (l + x)(l - x) = l^2 - x^2.$$</li>
    <li>Poiché $x^2 \ge 0$ per ogni $x \in \mathbb{R}$ (con $x^2 = 0 \iff x = 0$), segue:
    $$\mathcal{A}_{\text{rett}} = l^2 - x^2 \le l^2 = \mathcal{A}_{\text{quadrato}},$$
    con uguaglianza <strong>se e solo se $x = 0$</strong>, cioè $a = b = l$ (il rettangolo è un quadrato!). $\square$</li>
  </ol>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Formula dell'area del trapezio ($\mathcal{A} = \frac{(B+b)h}{2}$)</div>
  <p>Sia $ABCD$ un trapezio con basi parallele $AB = B$ e $CD = b$ e altezza $h$.</p>
  <ol>
    <li>Tracciamo la diagonale $AC$, che divide il trapezio nei due triangoli $ABC$ e $ACD$.</li>
    <li>Il triangolo $ABC$ ha base $AB = B$ e altezza uguale alla distanza tra le rette parallele $AB$ e $CD$, cioè $h$; dunque $\mathcal{A}(ABC) = \frac{B \cdot h}{2}$.</li>
    <li>Analogamente, il triangolo $ACD$ ha base $CD = b$ e la <em>stessa altezza</em> $h$ (distanza tra le stesse parallele!); dunque $\mathcal{A}(ACD) = \frac{b \cdot h}{2}$.</li>
    <li>Sommando le due aree e raccogliendo $\frac{h}{2}$:
    $$\mathcal{A}(ABCD) = \frac{B \cdot h}{2} + \frac{b \cdot h}{2} = \frac{(B + b)\cdot h}{2}. \quad \square$$</li>
  </ol>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Area di un triangolo scaleno con la formula di Erone</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un triangolo ha i lati di lunghezza $13\text{ cm}$, $14\text{ cm}$ e $15\text{ cm}$. Calcola la sua area e l'altezza relativa al lato lungo $14\text{ cm}$.</p>
    <ol class="step-list">
      <li><strong>Semiperimetro $p$:</strong> $p = \dfrac{13 + 14 + 15}{2} = \dfrac{42}{2} = 21\text{ cm}$.</li>
      <li><strong>Fattori di Erone:</strong> $p - a = 21 - 13 = 8$, $p - b = 21 - 14 = 7$, $p - c = 21 - 15 = 6$.</li>
      <li><strong>Calcolo smart della radice (senza moltiplicare tutto subito!):</strong> scomponiamo in fattori primi sotto radice:
      $$\mathcal{A} = \sqrt{21 \cdot 8 \cdot 7 \cdot 6} = \sqrt{(3 \cdot 7) \cdot (2^3) \cdot 7 \cdot (2 \cdot 3)} = \sqrt{2^4 \cdot 3^2 \cdot 7^2} = 2^2 \cdot 3 \cdot 7 = 84\text{ cm}^2.$$</li>
      <li><strong>Altezza relativa a $b = 14\text{ cm}$:</strong> $h_{14} = \dfrac{2\mathcal{A}}{b} = \dfrac{168}{14} = 12\text{ cm}$. (Nota: il triangolo $(13,14,15)$ è l'unione dei due triangoli pitagorici $(5,12,13)$ e $(9,12,14? \text{ no } 9,12,15)$ lungo l'altezza $12$!)</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Regione ombreggiata «a lente/foglia» in un quadrato</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> In un quadrato $ABCD$ di lato $L = 6\text{ cm}$ si tracciano due archi di circonferenza di raggio $6\text{ cm}$, uno centrato in $A$ e uno centrato in $C$, che uniscono i vertici $B$ e $D$. Calcola l'area esatta e il perimetro della regione a «foglia» racchiusa tra i due archi.</p>
    <ol class="step-list">
      <li><strong>Strategia (doppia sottrazione o mezza foglia):</strong> tracciamo la diagonale $BD$. Essa divide la foglia in due <em>segmenti circolari congruenti</em>!</li>
      <li><strong>Area di mezza foglia:</strong> il quarto di cerchio $ABD$ (centro $A$, raggio $6$) ha area $\frac{1}{4}\pi \cdot 6^2 = 9\pi\text{ cm}^2$. Il triangolo rettangolo isoscele $ABD$ ha area $\frac{6 \cdot 6}{2} = 18\text{ cm}^2$. Sottraendo:
      $$\mathcal{A}_{\text{mezza foglia}} = 9\pi - 18\text{ cm}^2.$$</li>
      <li><strong>Area dell'intera foglia:</strong> raddoppiamo:
      $$\mathcal{A}_{\text{foglia}} = 2(9\pi - 18) = 18\pi - 36 = 18(\pi - 2)\text{ cm}^2 \approx 20{,}55\text{ cm}^2.$$</li>
      <li><strong>Perimetro della foglia:</strong> è formato da due archi da $90^\circ$ di raggio $6$, cioè insieme una <em>semicirconferenza</em> di raggio $6$:
      $$2p_{\text{foglia}} = 2 \cdot \frac{2\pi \cdot 6}{4} = 6\pi\text{ cm}.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Confronto isoperimetrico: cerchio vs quadrato vs triangolo equilatero</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un filo lungo $12\text{ m}$ viene piegato una prima volta a formare un triangolo equilatero, una seconda volta un quadrato e una terza volta una circonferenza. Calcola e ordina in modo crescente le tre aree ottenute.</p>
    <ol class="step-list">
      <li><strong>Triangolo equilatero:</strong> lato $l_T = \frac{12}{3} = 4\text{ m} \implies \mathcal{A}_T = \dfrac{4^2\sqrt{3}}{4} = 4\sqrt{3} \approx 6{,}93\text{ m}^2$.</li>
      <li><strong>Quadrato:</strong> lato $l_Q = \frac{12}{4} = 3\text{ m} \implies \mathcal{A}_Q = 3^2 = 9\text{ m}^2$.</li>
      <li><strong>Cerchio:</strong> da $2\pi r = 12$ ricaviamo $r = \dfrac{6}{\pi}\text{ m}$, dunque:
      $$\mathcal{A}_C = \pi r^2 = \pi \cdot \frac{36}{\pi^2} = \frac{36}{\pi} \approx \frac{36}{3{,}1416} \approx 11{,}46\text{ m}^2.$$</li>
      <li><strong>Ordinamento crescente:</strong> $\mathcal{A}_T \lt \mathcal{A}_Q \lt \mathcal{A}_C$ ($6{,}93 \lt 9 \lt 11{,}46\text{ m}^2$). Il cerchio vince nettamente!</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 700 225" width="700" height="225" role="img" aria-label="Due classici di aree ombreggiate: foglia inscritta nel quadrato e quadrato meno 4 quarti di cerchio">
    <!-- Left panel: Leaf in a square -->
    <rect x="16" y="16" width="320" height="193" rx="10" fill="#161b22" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="176" y="38" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">«Foglia» in un quadrato di lato L</text>
    <!-- Square: A(112, 174), B(232, 174), C(232, 54), D(112, 54) -> L = 120 -->
    <rect x="112" y="54" width="120" height="120" fill="none" stroke="#c9d1d9" stroke-width="2"></rect>
    <!-- Leaf region using two quarter circle arcs of radius 120 -->
    <path d="M 112,54 A 120,120 0 0 1 232,174 A 120,120 0 0 1 112,54 Z" fill="#3fb950" fill-opacity="0.22" stroke="#3fb950" stroke-width="2.4"></path>
    <!-- Diagonal BD -->
    <line x1="112" y1="54" x2="232" y2="174" stroke="#e3b341" stroke-width="1.6" stroke-dasharray="5,4"></line>
    <g font-family="system-ui, sans-serif" font-size="11.5" font-weight="700">
      <text x="98" y="180" fill="#e6edf3">A</text>
      <text x="237" y="180" fill="#e6edf3">B</text>
      <text x="237" y="58" fill="#e6edf3">C</text>
      <text x="98" y="58" fill="#e6edf3">D</text>
      <text x="96" y="118" fill="#9aa4b2" text-anchor="end">L</text>
    </g>
    <text x="176" y="198" font-family="system-ui, sans-serif" font-size="11.3" fill="#3fb950" text-anchor="middle">Area = L²(π/2 − 1)  ·  Perimetro = πL</text>

    <!-- Right panel: Square minus 4 quarter circles (astroid-like star) -->
    <rect x="364" y="16" width="320" height="193" rx="10" fill="#161b22" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="524" y="38" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Quadrato meno 4 quarti di cerchio</text>
    <!-- Square [464..584] x [54..174], L=120, r=60 -->
    <!-- Shaded central region first -->
    <path d="M 524,54 A 60,60 0 0 0 584,114 A 60,60 0 0 0 524,174 A 60,60 0 0 0 464,114 A 60,60 0 0 0 524,54 Z" fill="#58a6ff" fill-opacity="0.25" stroke="#58a6ff" stroke-width="2.4"></path>
    <!-- Four corner arcs -->
    <rect x="464" y="54" width="120" height="120" fill="none" stroke="#c9d1d9" stroke-width="2"></rect>
    <!-- Dotted hint: 4 quarter circles = 1 whole circle of radius L/2 -->
    <g font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">
      <text x="480" y="75">¼</text>
      <text x="568" y="75">¼</text>
      <text x="480" y="161">¼</text>
      <text x="568" y="161">¼</text>
      <text x="450" y="118" text-anchor="end" font-weight="700">L = 2r</text>
    </g>
    <text x="524" y="198" font-family="system-ui, sans-serif" font-size="11.3" fill="#58a6ff" text-anchor="middle">Area = L² − π(L/2)² = r²(4 − π)</text>
  </svg>
  <div class="visual-caption">Figura 1 — Due motivi ricorrenti del TOLC-I: la «foglia» ottenuta da due archi centrati nei vertici opposti (sinistra) e la stella ottenuta sottraendo $4$ quarti di cerchio, cioè $1$ cerchio intero di raggio $L/2$ (destra).</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Convertire $\text{m}^2$ in $\text{cm}^2$ moltiplicando per $100$ invece che per $10\,000$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> $1\text{ m}^2 = 100\text{ cm}^2$ oppure $3\text{ m}^2 = 300\text{ cm}^2$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> un quadrato di lato $1\text{ m} = 100\text{ cm}$ ha area $100\text{ cm} \times 100\text{ cm} = 10\,000\text{ cm}^2$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> eleva sempre al quadrato il fattore lineare: tra $\text{m}$ e $\text{cm}$ ci sono $2$ gradini ($10^2$), quindi per le aree il fattore è $(10^2)^2 = 10^4 = 10\,000$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Calcolare l'area del parallelogramma moltiplicando i due lati consecutivi</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Un parallelogramma di lati $8\text{ cm}$ e $5\text{ cm}$ ha area $40\text{ cm}^2$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $a \cdot b$ è l'area del <em>rettangolo</em> (angolo $90^\circ$); inclinando i lati, l'altezza $h$ diventa strettamente minore del lato obliquo $b$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa sempre $\mathcal{A} = \text{base} \times \text{altezza}$. Con lati $a, b$ e angolo $\alpha$, l'area è $a b \sin\alpha \le ab$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Dimenticare il fattore $\frac{1}{2}$ in triangoli, rombi e trapezi</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> scrivere $\mathcal{A}_{\text{rombo}} = d_1 \cdot d_2$ oppure $\mathcal{A}_{\text{trapezio}} = (B + b)\cdot h$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $d_1 \cdot d_2$ è l'area del rettangolo circoscritto al rombo (esattamente il doppio del rombo!).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> ricorda sempre di dividere per $2$ quando compaiono triangoli, rombi/deltoidi e trapezi.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere perimetro e area in presenza di parti rimosse</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Togliendo un quadratino di lato $2$ da un angolo di un rettangolo $10 \times 6$, sia l'area sia il perimetro diminuiscono».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> l'area diminuisce davvero (di $4$), ma togliendo un angolo si rimuovono due lati lunghi $2$ e se ne creano esattamente altri due lunghi $2$ che rientrano: il <strong>perimetro resta identico</strong>!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> per il perimetro di figure scavate o a gradini, segui sempre il bordo effettivo lato per lato (e nota quando i tratti orizzontali/verticali si proiettano interamente sul rettangolo iniziale).</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Equivalenti</strong> = stessa area; <strong>isoperimetriche</strong> = stesso perimetro (nessuna implica l'altra!).</li>
    <li><strong>Formula di Erone:</strong> $\mathcal{A} = \sqrt{p(p-a)(p-b)(p-c)}$, con $p = \frac{a+b+c}{2}$.</li>
    <li><strong>Conversioni di superficie:</strong> fattore <strong>$100$</strong> per ogni gradino ($1\text{ m}^2 = 10^4\text{ cm}^2$, $1\text{ ha} = 10^4\text{ m}^2$).</li>
    <li><strong>Aree ombreggiate:</strong> usa sottrazione (contenitore $-$ parti bianche), ricomposizione simmetrica o scelta di un lato unitario se è chiesto solo un rapporto.</li>
    <li><strong>Principio isoperimetrico:</strong> a parità di perimetro, $\mathcal{A}_{\text{triang. eq.}} \lt \mathcal{A}_{\text{quadrato}} \lt \mathcal{A}_{\text{esag. reg.}} \lt \mathcal{A}_{\text{cerchio}}$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Calcola l'area di un triangolo i cui lati misurano $10\text{ cm}$, $17\text{ cm}$ e $21\text{ cm}$, e ricava la misura dell'altezza relativa al lato maggiore.</p>`,
      answer: String.raw`$\mathcal{A} = 84\text{ cm}^2$; altezza relativa al lato di $21\text{ cm}$ pari a $8\text{ cm}$.`,
      solution: String.raw`
<ol>
  <li>Semiperimetro: $p = \dfrac{10 + 17 + 21}{2} = \dfrac{48}{2} = 24\text{ cm}$.</li>
  <li>Formula di Erone:
  $$\mathcal{A} = \sqrt{24 \cdot (24-10) \cdot (24-17) \cdot (24-21)} = \sqrt{24 \cdot 14 \cdot 7 \cdot 3}$$
  Scomponendo: $\sqrt{(8 \cdot 3) \cdot (2 \cdot 7) \cdot 7 \cdot 3} = \sqrt{16 \cdot 9 \cdot 49} = 4 \cdot 3 \cdot 7 = 84\text{ cm}^2$.</li>
  <li>Altezza sul lato di $21\text{ cm}$: $h_{21} = \dfrac{2 \cdot 84}{21} = 8\text{ cm}$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Converti in metri quadrati ($\text{m}^2$) e somma le seguenti superfici: $0{,}02\text{ ha} + 3{,}5\text{ dam}^2 + 4500\text{ dm}^2 + 50\,000\text{ cm}^2$.</p>`,
      answer: String.raw`$600\text{ m}^2$.`,
      solution: String.raw`
<ul>
  <li>$0{,}02\text{ ha} = 0{,}02 \times 10\,000 = 200\text{ m}^2$.</li>
  <li>$3{,}5\text{ dam}^2 = 3{,}5 \times 100 = 350\text{ m}^2$.</li>
  <li>$4500\text{ dm}^2 = 4500 \div 100 = 45\text{ m}^2$.</li>
  <li>$50\,000\text{ cm}^2 = 50\,000 \div 10\,000 = 5\text{ m}^2$.</li>
</ul>
<p>Somma totale: $200 + 350 + 45 + 5 = 600\text{ m}^2$.</p>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un quadrato e un rettangolo sono isoperimetrici e il loro perimetro comune è $40\text{ cm}$. Sapendo che nel rettangolo una dimensione è i $\frac{2}{3}$ dell'altra, determina l'area di ciascuna figura e la differenza tra l'area del quadrato e quella del rettangolo.</p>`,
      answer: String.raw`Quadrato: $100\text{ cm}^2$; rettangolo: $96\text{ cm}^2$; differenza: $4\text{ cm}^2$.`,
      solution: String.raw`
<ol>
  <li><strong>Quadrato:</strong> lato $l = \frac{40}{4} = 10\text{ cm} \implies \mathcal{A}_Q = 10^2 = 100\text{ cm}^2$.</li>
  <li><strong>Rettangolo:</strong> semiperimetro $b + h = \frac{40}{2} = 20\text{ cm}$. Ponendo $h = 2u$ e $b = 3u$: $5u = 20 \implies u = 4\text{ cm}$, quindi $h = 8\text{ cm}$ e $b = 12\text{ cm}$.</li>
  <li>Area rettangolo: $\mathcal{A}_R = 12 \times 8 = 96\text{ cm}^2$.</li>
  <li>Differenza: $100 - 96 = 4\text{ cm}^2$ (coerente con $\mathcal{A}_R = l^2 - x^2 = 10^2 - 2^2 = 96$!).</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Da un rettangolo $ABCD$ con $\overline{AB} = 12\text{ cm}$ e $\overline{BC} = 8\text{ cm}$ si rimuove un rettangolo d'angolo di lati $3\text{ cm}$ e $2\text{ cm}$ (adiacente al vertice $C$) e si ritaglia internamente un semicerchio avente per diametro il lato verticale $AD$. Calcola l'area e il perimetro della figura residua.</p>`,
      answer: String.raw`Area $= 90 - 8\pi\text{ cm}^2$; perimetro $= 32 + 4\pi\text{ cm}$.`,
      solution: String.raw`
<ol>
  <li><strong>Area residua:</strong>
    <ul>
      <li>Rettangolo iniziale: $12 \times 8 = 96\text{ cm}^2$.</li>
      <li>Rettangolo d'angolo rimosso: $3 \times 2 = 6\text{ cm}^2$.</li>
      <li>Semicerchio rimosso (diametro $8\text{ cm} \implies$ raggio $r = 4\text{ cm}$): $\frac{1}{2}\pi \cdot 4^2 = 8\pi\text{ cm}^2$.</li>
    </ul>
    Quindi $\mathcal{A} = 96 - 6 - 8\pi = 90 - 8\pi\text{ cm}^2$.</li>
  <li><strong>Perimetro residuo:</strong> il taglio d'angolo rettangolare <em>non cambia</em> il contributo dei lati $AB, BC, CD$ (che resta $12 + 8 + 12 = 32\text{ cm}$!), mentre il lato sinistro $AD = 8\text{ cm}$ viene sostituito dalla semicirconferenza di raggio $4\text{ cm}$ (lunga $\pi r = 4\pi\text{ cm}$). Pertanto:
  $$2p = 32 + 4\pi\text{ cm}.$$</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Un cerchio di raggio $r = 10\text{ cm}$ è inscritto in un quadrato. Nei quattro angoli del quadrato si colora la parte esterna al cerchio. Quale percentuale (approssimata all'intero più vicino) dell'area del quadrato è stata colorata?</p>`,
      options: [
        { label: "A", text: String.raw`$14\%$` },
        { label: "B", text: String.raw`$21\%$` },
        { label: "C", text: String.raw`$27\%$` },
        { label: "D", text: String.raw`$36\%$` },
        { label: "E", text: String.raw`$79\%$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Il lato del quadrato circoscritto è pari al diametro: $L = 2r = 20\text{ cm}$.</p>
<ul>
  <li>Area del quadrato: $\mathcal{A}_Q = (2r)^2 = 4r^2$.</li>
  <li>Area del cerchio: $\mathcal{A}_C = \pi r^2$.</li>
  <li>Frazione colorata (esterna al cerchio):
  $$\frac{\mathcal{A}_Q - \mathcal{A}_C}{\mathcal{A}_Q} = \frac{4r^2 - \pi r^2}{4r^2} = 1 - \frac{\pi}{4} \approx 1 - \frac{3{,}1416}{4} = 1 - 0{,}7854 = 0{,}2146 = 21{,}46\%.$$</li>
</ul>
<p>Approssimata all'intero più vicino, la percentuale è <strong>$21\%$</strong> (il cerchio occupa circa il $78{,}5\% \approx 79\%$, gli angoli circa il $21{,}5\% \approx 21\%$).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>E ($79\%$):</strong> è la percentuale occupata dal <em>cerchio</em> ($\frac{\pi}{4}$), non dagli angoli esterni!</li>
    <li><strong>A ($14\%$):</strong> deriva da stime errate usando $3{,}14$ senza dividere correttamente per $4$.</li>
    <li><strong>C ($27\%$) e D ($36\%$):</strong> valori che sovrastimano lo spazio degli angoli (il secondo corrisponde quasi al caso opposto di quadrato inscritto nel cerchio: $1 - \frac{2}{\pi} \approx 36{,}3\%$!).</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Una piazza è formata da un quadrato di lato $4\text{ m}$ circondato su due lati opposti da due semicerchi esterni (di diametro $4\text{ m}$ ciascuno). Quale delle seguenti coppie fornisce correttamente <strong>area</strong> e <strong>perimetro esterno</strong> della piazza?</p>`,
      options: [
        { label: "A", text: String.raw`Area $= 16 + 4\pi\text{ m}^2$, perimetro $= 8 + 4\pi\text{ m}$` },
        { label: "B", text: String.raw`Area $= 16 + 4\pi\text{ m}^2$, perimetro $= 16 + 4\pi\text{ m}$` },
        { label: "C", text: String.raw`Area $= 16 + 8\pi\text{ m}^2$, perimetro $= 8 + 4\pi\text{ m}$` },
        { label: "D", text: String.raw`Area $= 16 + 4\pi\text{ m}^2$, perimetro $= 8 + 8\pi\text{ m}$` },
        { label: "E", text: String.raw`Area $= 16 + 2\pi\text{ m}^2$, perimetro $= 8 + 2\pi\text{ m}$` }
      ],
      correctOption: "A",
      solution: String.raw`
<p>I due semicerchi di diametro $4\text{ m}$ (raggio $r = 2\text{ m}$) formano insieme esattamente <strong>un cerchio intero</strong> di raggio $2\text{ m}$.</p>
<ul>
  <li><strong>Area:</strong> quadrato $+$ cerchio $= 4^2 + \pi \cdot 2^2 = 16 + 4\pi\text{ m}^2$.</li>
  <li><strong>Perimetro esterno:</strong> restano esposti soltanto <em>due</em> lati del quadrato ($2 \times 4 = 8\text{ m}$, poiché gli altri due lati sono interni alla piazza!) più la circonferenza intera ($2\pi \cdot 2 = 4\pi\text{ m}$). Totale: $8 + 4\pi\text{ m}$.</li>
</ul>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>B ($16 + 4\pi$):</strong> trappola classica di chi somma anche i due lati interni del quadrato al perimetro esterno!</li>
    <li><strong>C ($16 + 8\pi$):</strong> errore di chi usa $r = 4$ (diametro!) al posto di $r = 2$ nell'area del cerchio.</li>
    <li><strong>D ($8 + 8\pi$):</strong> errore di chi usa $r = 4$ nella circonferenza ($2\pi \cdot 4 = 8\pi$).</li>
    <li><strong>E ($16 + 2\pi$):</strong> conta un solo semicerchio invece di due.</li>
  </ul>
</div>
`
    }
  ]
};
