window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m5-02"] = {
  id: "m5-02",
  sections: {
    intro: String.raw`
<p>La <strong>sfera</strong> è il solido perfettamente simmetrico della geometria euclidea: tutti i punti della sua superficie sono equidistanti dal centro $O$, e ogni piano che la taglia genera un cerchio. Proprio la sua simmetria estrema la rende una delle protagoniste preferite dei quesiti del <strong>TOLC-I</strong>, soprattutto in combinazione con <em>cubi</em> e <em>cilindri</em> (sfere inscritte e circoscritte, il celebre <strong>rapporto di Archimede</strong>).</p>
<p>Padroneggiare le formule esatte della superficie ($4\pi R^2$) e del volume ($\frac{4}{3}\pi R^3$), la relazione pitagorica delle <strong>sezioni piane</strong> ($r^2 = R^2 - d^2$) e le formule essenziali di calotta e segmento sferico permette di affrontare qualsiasi quesito sferico con sicurezza e rapidità.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Definire la sfera e la superficie sferica sia come luogo geometrico nello spazio sia come solido di rotazione.</li>
  <li>Calcolare e invertire le formule di <strong>superficie sferica</strong> ($S = 4\pi R^2$) e <strong>volume</strong> ($V = \frac{4}{3}\pi R^3$), inclusa la semisfera chiusa ($S_t = 3\pi R^2$!).</li>
  <li>Determinare il raggio e l'area di una <strong>sezione piana della sfera</strong> a distanza $d$ dal centro.</li>
  <li>Riconoscere calotta, zona e segmento sferico e risolvere i casi notevoli di <strong>sfera inscritta/circoscritta a cubo e cilindro equilatero</strong>.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Dalle lezioni <a href="#lesson/m1-05">1.5</a>, <a href="#lesson/m2-02">2.2</a>, <a href="#lesson/m3-01">3.1</a>, <a href="#lesson/m3-02">3.2</a>, <a href="#lesson/m4-01">4.1</a> e <a href="#lesson/m5-01">5.1</a> si utilizzano luoghi in 3D, Pitagora, cerchio, diagonale del cubo ($l\sqrt{3}$) e cilindro equilatero ($h = 2R$).</p>
`,
    theory: String.raw`
<h3>1. Superficie sferica e sfera</h3>
<p>Fissati nello spazio un punto $O$ (<strong>centro</strong>) e una lunghezza $R \gt 0$ (<strong>raggio</strong>):</p>
<ul>
  <li>la <strong>superficie sferica</strong> è il luogo geometrico dei punti dello spazio che hanno distanza <em>esattamente uguale</em> a $R$ da $O$ ($d(P, O) = R$);</li>
  <li>la <strong>sfera</strong> è il solido delimitato dalla superficie sferica, cioè il luogo dei punti con $d(P, O) \le R$.</li>
</ul>
<p>Come solido di rotazione, la sfera è generata dalla rotazione completa ($360^\circ$) di un <strong>semicerchio</strong> attorno al proprio diametro (che diventa asse di rotazione e diametro della sfera). La sfera non ammette uno <em>sviluppo piano</em> esatto (nessuna mappa piatta può conservare contemporaneamente tutte le distanze e le aree della superficie terrestre!).</p>

<h3>2. Superficie, volume e semisfera</h3>
<p>L'area della superficie sferica vale esattamente <strong>$4$ volte l'area di un cerchio massimo</strong>: $S = 4\pi R^2$. Il volume vale invece $V = \dfrac{4}{3}\pi R^3$. Si osservi l'armonia delle dipendenze dimensionali: $S$ dipende da $R^2$ (raddoppiando $R$, $S$ quadruplica), mentre $V$ dipende da $R^3$ (raddoppiando $R$, $V$ diventa $8$ volte più grande!).</p>
<p><em>Attenzione alla semisfera:</em> una mezza sfera cava (cupola) ha superficie curva $\frac{1}{2}(4\pi R^2) = 2\pi R^2$, mentre una <strong>semisfera solida (chiusa)</strong> ha superficie <em>totale</em> pari alla superficie curva più il cerchio di base: $S_t = 2\pi R^2 + \pi R^2 = \mathbf{3\pi R^2}$!</p>

<h3>3. Posizioni piano–sfera e sezioni piane</h3>
<p>Dato un piano $\alpha$ a distanza $d = d(O, \alpha)$ dal centro $O$ della sfera di raggio $R$:</p>
<ul>
  <li>se $d \gt R$: piano <strong>esterno</strong> (nessun punto comune);</li>
  <li>se $d = R$: piano <strong>tangente</strong> (un solo punto di tangenza $T$, con $OT \perp \alpha$);</li>
  <li>se $0 \le d \lt R$: piano <strong>secante</strong> — l'intersezione è sempre un <strong>cerchio</strong> il cui centro $H$ è la proiezione ortogonale di $O$ su $\alpha$ e il cui raggio soddisfa $r = \sqrt{R^2 - d^2}$. Nel caso $d = 0$ (piano passante per il centro) si ottiene un <strong>cerchio massimo</strong> ($r = R$, area massima $\pi R^2$).</li>
</ul>

<h3>4. Calotta, zona e segmento sferico (e il teorema di Archimede)</h3>
<p>Un piano secante divide la superficie sferica in due <strong>calotte sferiche</strong> e il volume della sfera in due <strong>segmenti sferici a una base</strong> (di altezze $h_1$ e $h_2$, con $h_1 + h_2 = 2R$). Due piani paralleli secanti racchiudono una <strong>zona sferica</strong> (superficie laterale) e un <strong>segmento sferico a due basi</strong> (volume). Sorprendentemente, l'area di una calotta o di una zona sferica dipende <em>solo dalla sua altezza $h$</em>: $S_{\text{calotta}} = S_{\text{zona}} = 2\pi R h$!</p>
<p>Infine, il celeberrimo <strong>teorema di Archimede</strong> (che volle inciso sulla propria tomba) confronta un <strong>cilindro equilatero</strong> di raggio $R$ ($h = 2R$), la <strong>sfera inscritta</strong> (raggio $R$) e un <strong>cono equilatero/inscritto</strong> di raggio $R$ e altezza $2R$: i loro volumi stanno nell'esatto rapporto <strong>$3 : 2 : 1$</strong>!</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Sfera, cerchio massimo e fusione sferica</div>
  <ul>
    <li><strong>Cerchio massimo:</strong> sezione ottenuta tagliando la sfera con un piano passante per il centro $O$ (ha raggio $R$).</li>
    <li><strong>Fuso sferico</strong> (superficie) e <strong>spicchio sferico</strong> (volume): parti della sfera comprese tra due semipiani aventi per origine lo stesso diametro (angolo diedro $\alpha^\circ$).</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Calotta, zona e segmento sferico</div>
  <ul>
    <li><strong>Calotta sferica:</strong> ciascuna delle due parti in cui la <em>superficie</em> sferica è divisa da un piano secante.</li>
    <li><strong>Segmento sferico a una base:</strong> ciascuna delle due parti in cui il <em>volume</em> della sfera è diviso da un piano secante.</li>
    <li><strong>Zona sferica</strong> e <strong>segmento sferico a due basi:</strong> rispettivamente la porzione di superficie e di volume compresa tra due piani paralleli secanti distanti $h$.</li>
  </ul>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Sfera, semisfera chiusa e spicchio/fuso sferico</div>
  $$\text{Sfera:}\quad S = 4\pi R^2 = \pi d^2, \qquad V = \frac{4}{3}\pi R^3 = \frac{\pi d^3}{6}$$
  $$\text{Semisfera solida (chiusa):}\quad S_{\text{curva}} = 2\pi R^2, \qquad S_t = 3\pi R^2, \qquad V = \frac{2}{3}\pi R^3$$
  $$\text{Fuso / Spicchio (diedro } \alpha^\circ\text{):}\quad S_{\text{fuso}} = 4\pi R^2 \frac{\alpha^\circ}{360^\circ}, \qquad V_{\text{spicchio}} = \frac{4}{3}\pi R^3 \frac{\alpha^\circ}{360^\circ}$$
  <p><em>Rapporto rapido superficie–volume:</em> $\dfrac{V}{S} = \dfrac{R}{3}$, ossia $R = \dfrac{3V}{S}$.</p>
</div>

<div class="formula-box">
  <div class="formula-box-title">Sezione piana, calotta/zona e segmento sferico a una base</div>
  $$\text{Sezione a distanza } d \text{ dal centro } (0 \le d \lt R):\quad r = \sqrt{R^2 - d^2}, \qquad \mathcal{A}_{\text{sez}} = \pi(R^2 - d^2)$$
  $$\text{Calotta / Zona di altezza } h:\quad S = 2\pi R h \qquad (\text{uguale alla } S_l \text{ del cilindro circoscritto della stessa altezza } h!)$$
  $$\text{Segmento sferico a 1 base (altezza } h\text{):}\quad V = \frac{1}{3}\pi h^2(3R - h)$$
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Configurazione di inscrizione / circoscrizione</th>
        <th>Raggio sfera $R$</th>
        <th>Note rapide per il TOLC-I</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Sfera <strong>inscritta in un cubo</strong> di spigolo $l$</td>
        <td><strong>$R = \dfrac{l}{2}$</strong></td>
        <td>$V_{\text{sfera}} / V_{\text{cubo}} = \dfrac{\pi}{6} \approx 52{,}4\%$</td>
      </tr>
      <tr>
        <td>Sfera <strong>circoscritta a un cubo</strong> di spigolo $l$</td>
        <td><strong>$R = \dfrac{l\sqrt{3}}{2}$</strong></td>
        <td>Il diametro $2R$ coincide con la <em>diagonale del cubo</em> $l\sqrt{3}$!</td>
      </tr>
      <tr>
        <td>Sfera <strong>circoscritta a un parallelepipedo</strong> ($a, b, c$)</td>
        <td>$R = \dfrac{\sqrt{a^2 + b^2 + c^2}}{2}$</td>
        <td>Il diametro è la diagonale spaziale $D$</td>
      </tr>
      <tr>
        <td>Sfera <strong>inscritta in un cilindro equilatero</strong> ($r, h=2r$)</td>
        <td><strong>$R = r$</strong></td>
        <td><strong>Archimede:</strong> $V_{\text{cil}} : V_{\text{sfera}} = 3 : 2$ e $S_{t,\text{cil}} : S_{\text{sfera}} = 3 : 2$!</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Il rapporto di Archimede ($V_{\text{cil}} : V_{\text{sfera}} : V_{\text{cono}} = 3 : 2 : 1$)</div>
  <p>Consideriamo un cilindro equilatero di raggio $R$ e altezza $h = 2R$, la sfera di raggio $R$ inscritta in esso e un cono avente la stessa base (raggio $R$) e la stessa altezza ($h = 2R$).</p>
  <ol>
    <li><strong>Volume del cilindro equilatero:</strong> $V_{\text{cil}} = \pi R^2 \cdot (2R) = 2\pi R^3 = \dfrac{6}{3}\pi R^3$.</li>
    <li><strong>Volume della sfera inscritta:</strong> $V_{\text{sfera}} = \dfrac{4}{3}\pi R^3$.</li>
    <li><strong>Volume del cono:</strong> $V_{\text{cono}} = \dfrac{1}{3}\pi R^2 \cdot (2R) = \dfrac{2}{3}\pi R^3$.</li>
    <li><strong>Confronto immediato:</strong>
    $$V_{\text{cil}} : V_{\text{sfera}} : V_{\text{cono}} = \frac{6}{3}\pi R^3 : \frac{4}{3}\pi R^3 : \frac{2}{3}\pi R^3 = 6 : 4 : 2 = 3 : 2 : 1!$$
    (Inoltre, anche le <em>superfici totali</em> di cilindro e sfera stanno nel rapporto $6\pi R^2 : 4\pi R^2 = 3 : 2$, e la superficie laterale del cilindro $4\pi R^2$ è <em>identica</em> a quella della sfera!) $\square$</li>
  </ol>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Formula del volume della sfera via principio di Cavalieri (scodella di Galileo)</div>
  <p>Consideriamo una <strong>semisfera</strong> di raggio $R$ appoggiata su un piano $\alpha$, e accanto ad essa un <strong>cilindro equilatero di raggio $R$ e altezza $R$</strong> dal quale è stato scavato un cono con vertice nel centro della base inferiore e base coincidente con la base superiore (la cosiddetta <em>anticlessidra</em> o scodella di Galileo).</p>
  <ol>
    <li>Tagliamo entrambi i solidi con un piano parallelo ad $\alpha$ posto a quota $d$ dal piano (con $0 \le d \le R$).</li>
    <li>La sezione della semisfera è un cerchio di raggio $r = \sqrt{R^2 - d^2}$, quindi di area $\mathcal{A}_1(d) = \pi(R^2 - d^2) = \pi R^2 - \pi d^2$.</li>
    <li>La sezione della scodella è una corona circolare di raggio esterno $R$ e raggio interno $d$ (poiché il cono ha altezza $R$ e raggio $R$, quindi a quota $d$ ha raggio $d$!): la sua area è $\mathcal{A}_2(d) = \pi R^2 - \pi d^2$.</li>
    <li>Le due sezioni hanno la <strong>stessa area a ogni altezza $d$</strong>! Per il principio di Cavalieri i due solidi hanno lo stesso volume:
    $$V_{\text{semisfera}} = V_{\text{cil}} - V_{\text{cono}} = \pi R^2 \cdot R - \frac{1}{3}\pi R^2 \cdot R = \frac{2}{3}\pi R^3.$$</li>
    <li>Raddoppiando si ottiene il volume dell'intera sfera: $V_{\text{sfera}} = \dfrac{4}{3}\pi R^3$. $\square$</li>
  </ol>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Sezione piana di una sfera (raggio e area del cerchio sezione)</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Una sfera ha superficie pari a $100\pi\text{ cm}^2$. Essa viene tagliata da un piano distante $3\text{ cm}$ dal centro. Determina il raggio della sfera, il raggio del cerchio sezione, l'area della sezione e il volume della sfera.</p>
    <ol class="step-list">
      <li><strong>Raggio della sfera:</strong> $4\pi R^2 = 100\pi \implies R^2 = 25 \implies R = 5\text{ cm}$.</li>
      <li><strong>Raggio della sezione (terna $(3, 4, 5)$):</strong> $r = \sqrt{R^2 - d^2} = \sqrt{5^2 - 3^2} = 4\text{ cm}$.</li>
      <li><strong>Area della sezione:</strong> $\mathcal{A}_{\text{sez}} = \pi r^2 = 16\pi\text{ cm}^2$.</li>
      <li><strong>Volume della sfera:</strong> $V = \dfrac{4}{3}\pi \cdot 5^3 = \dfrac{500\pi}{3}\text{ cm}^3$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Sfera inscritta e sfera circoscritta a un cubo</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Dato un cubo di spigolo $l$, si considerano la sfera <em>inscritta</em> nel cubo (raggio $r_i$) e la sfera <em>circoscritta</em> al cubo (raggio $R_c$). Calcola il rapporto tra le loro superfici e tra i loro volumi.</p>
    <ol class="step-list">
      <li><strong>Raggio della sfera inscritta:</strong> la sfera tocca le $6$ facce opposte, quindi il suo diametro è lo spigolo del cubo: $r_i = \dfrac{l}{2}$.</li>
      <li><strong>Raggio della sfera circoscritta:</strong> la sfera passa per gli $8$ vertici del cubo, quindi il suo diametro è la diagonale spaziale $l\sqrt{3}$: $R_c = \dfrac{l\sqrt{3}}{2}$.</li>
      <li><strong>Rapporto lineare $k$:</strong> $k = \dfrac{R_c}{r_i} = \dfrac{l\sqrt{3}/2}{l/2} = \sqrt{3}$!</li>
      <li><strong>Rapporti tra superfici ($k^2$) e volumi ($k^3$):</strong>
      $$\frac{S_{\text{circ}}}{S_{\text{in}}} = (\sqrt{3})^2 = 3, \qquad\qquad \frac{V_{\text{circ}}}{V_{\text{in}}} = (\sqrt{3})^3 = 3\sqrt{3}.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Fusione di sfere piccole in un'unica sfera grande</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Si fondono $8$ sfere metalliche identiche di raggio $r = 3\text{ cm}$ per ottenere una sola sfera più grande. Qual è il raggio $R$ della nuova sfera e qual è il rapporto tra la superficie della nuova sfera e la <em>somma</em> delle superfici delle $8$ sfere iniziali?</p>
    <ol class="step-list">
      <li><strong>Conservazione del volume:</strong>
      $$\frac{4}{3}\pi R^3 = 8 \cdot \frac{4}{3}\pi r^3 \implies R^3 = 8r^3 \implies R = \sqrt[3]{8}\,r = 2r = 6\text{ cm}.$$</li>
      <li><strong>Superficie della nuova sfera vs somma delle $8$ piccole:</strong>
      $$S_{\text{grande}} = 4\pi R^2 = 4\pi(2r)^2 = 4 \cdot (4\pi r^2), \qquad S_{\text{8 piccole}} = 8 \cdot (4\pi r^2).$$</li>
      <li><strong>Rapporto delle superfici:</strong>
      $$\frac{S_{\text{grande}}}{S_{\text{8 piccole}}} = \frac{4}{8} = \frac{1}{2}!$$
      La fusione <strong>dimezza</strong> la superficie esterna esposta pur conservando identico il volume!</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 700 225" width="700" height="225" role="img" aria-label="Sezione piana di una sfera e confronto di Archimede tra cilindro equilatero, sfera e cono">
    <!-- Left panel: Plane section of a sphere -->
    <rect x="16" y="16" width="320" height="193" rx="10" fill="#161b22" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="176" y="38" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Sezione piana della sfera</text>
    <!-- Sphere centered at O(176, 120), R=68 -->
    <circle cx="176" cy="120" r="68" fill="#58a6ff" fill-opacity="0.08" stroke="#c9d1d9" stroke-width="2"></circle>
    <!-- Great circle equator dashed -->
    <ellipse cx="176" cy="120" rx="68" ry="15" fill="none" stroke="#6e7681" stroke-width="1.2" stroke-dasharray="4,4"></ellipse>
    <!-- Horizontal section at d = 38px above center -> y = 82, r = sqrt(68^2 - 38^2) = 56.4 -->
    <ellipse cx="176" cy="82" rx="56" ry="13" fill="#3fb950" fill-opacity="0.2" stroke="#3fb950" stroke-width="2.2"></ellipse>
    <!-- Right triangle O(176,120), H(176,82), P(232,82) -->
    <polygon points="176,120 176,82 232,82" fill="#e3b341" fill-opacity="0.16" stroke="none"></polygon>
    <line x1="176" y1="120" x2="176" y2="82" stroke="#58a6ff" stroke-width="2.4"></line>
    <line x1="176" y1="82" x2="232" y2="82" stroke="#3fb950" stroke-width="2.4"></line>
    <line x1="176" y1="120" x2="232" y2="82" stroke="#e3b341" stroke-width="2.4"></line>
    <polyline points="176,92 186,92 186,82" fill="none" stroke="#58a6ff" stroke-width="1.4"></polyline>
    <circle cx="176" cy="120" r="3.6" fill="#e6edf3"></circle>
    <circle cx="176" cy="82" r="3.2" fill="#3fb950"></circle>
    <circle cx="232" cy="82" r="3.6" fill="#e3b341"></circle>
    <g font-family="system-ui, sans-serif" font-size="11.5" font-weight="700">
      <text x="163" y="132" fill="#e6edf3">O</text>
      <text x="163" y="80" fill="#3fb950">H</text>
      <text x="237" y="82" fill="#e3b341">P</text>
      <text x="162" y="105" fill="#58a6ff">d</text>
      <text x="204" y="75" fill="#3fb950" text-anchor="middle">r</text>
      <text x="210" y="110" fill="#e3b341">R</text>
    </g>
    <text x="176" y="201" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">r² = R² − d²  ·  Area sezione = π(R² − d²)</text>

    <!-- Right panel: Archimedes 3:2:1 -->
    <rect x="364" y="16" width="320" height="193" rx="10" fill="#161b22" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="524" y="38" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Teorema di Archimede (3 : 2 : 1)</text>
    <!-- Equilateral cylinder cross-section: x=466..582 (width=116, R=58), y=58..174 (height=116=2R) -->
    <rect x="466" y="58" width="116" height="116" fill="#58a6ff" fill-opacity="0.06" stroke="#58a6ff" stroke-width="2"></rect>
    <!-- Inscribed sphere circle center(524,116), R=58 -->
    <circle cx="524" cy="116" r="58" fill="#e3b341" fill-opacity="0.11" stroke="#e3b341" stroke-width="2.2"></circle>
    <!-- Inscribed cone (base bottom, apex top center) -->
    <polygon points="466,174 582,174 524,58" fill="#d2a8ff" fill-opacity="0.14" stroke="#d2a8ff" stroke-width="2"></polygon>
    <!-- Labels -->
    <g font-family="system-ui, sans-serif" font-size="11" font-weight="700">
      <text x="454" y="119" fill="#58a6ff" text-anchor="end">h = 2R</text>
      <text x="524" y="186" fill="#9aa4b2" text-anchor="middle">2R</text>
      <text x="600" y="88" fill="#58a6ff">Cilindro: 3</text>
      <text x="600" y="116" fill="#e3b341">Sfera: 2</text>
      <text x="600" y="144" fill="#d2a8ff">Cono: 1</text>
    </g>
    <text x="524" y="202" font-family="system-ui, sans-serif" font-size="11.2" fill="#9aa4b2" text-anchor="middle">V_cil : V_sfera : V_cono = 3 : 2 : 1  (stessi R e h=2R)</text>
  </svg>
  <div class="visual-caption">Figura 1 — A sinistra: triangolo rettangolo pitagorico $(d, r, R)$ di una sezione piana della sfera. A destra: sezione meridiana del teorema di Archimede con volumi nel rapporto esatto $3:2:1$.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Dimenticare il cerchio di base nella superficie totale di una semisfera solida</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «La superficie totale di una semisfera piena di raggio $R$ è $\frac{1}{2}(4\pi R^2) = 2\pi R^2$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $2\pi R^2$ è solo la <em>calotta curva</em>; tagliando la sfera compare una faccia piana circolare di area $\pi R^2$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa $2\pi R^2$ se il solido è una cupola aperta/cava, e <strong>$3\pi R^2$</strong> se è una semisfera solida chiusa.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Scambiare $R$ con il diametro $d$ in $\frac{4}{3}\pi R^3$ e $4\pi R^2$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Una sfera di diametro $6$ ha volume $\frac{4}{3}\pi \cdot 6^3$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> usando $d = 2R$ al posto di $R$, la superficie viene moltiplicata per $4$ e il volume per addirittura $8$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> dimezza sempre subito il diametro ($R = 3$) prima di applicare $S = 4\pi R^2 = 36\pi$ e $V = \frac{4}{3}\pi R^3 = 36\pi$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Scrivere $r = R - d$ invece di $r = \sqrt{R^2 - d^2}$ per una sezione piana</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «In una sfera di raggio $5$, un piano distante $3$ dal centro taglia un cerchio di raggio $5 - 3 = 2$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $R - d = 2$ è l'<em>altezza della calotta</em> $h$, non il raggio della circonferenza di taglio!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> per il raggio della sezione usa sempre Pitagora: $r = \sqrt{R^2 - d^2} = \sqrt{25 - 9} = 4$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere il coefficiente del volume della sfera ($\frac{4}{3}$) con quello della superficie ($4$)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> scrivere $V = 4\pi R^3$ oppure $V = \frac{3}{4}\pi R^3$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> verifica la coerenza con la derivata/unità: $\frac{d}{dR}\left(\frac{4}{3}\pi R^3\right) = 4\pi R^2 = S$! Inoltre il volume della sfera ($1{,}33\pi R^3$) deve essere minore di quello del cilindro equilatero circoscritto ($2\pi R^3$).</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Sfera (raggio $R$):</strong> $S = 4\pi R^2$, $V = \dfrac{4}{3}\pi R^3$ (rapporto $V/S = R/3$).</li>
    <li><strong>Semisfera chiusa:</strong> $S_t = 3\pi R^2$ ($2\pi R^2$ curva $+\; \pi R^2$ base), $V = \dfrac{2}{3}\pi R^3$.</li>
    <li><strong>Sezione piana a distanza $d$ ($0 \le d \lt R$):</strong> $r = \sqrt{R^2 - d^2}$, $\mathcal{A} = \pi(R^2 - d^2)$ (se $d=0$: cerchio massimo).</li>
    <li><strong>Calotta/zona di altezza $h$:</strong> $S = 2\pi R h$. <strong>Segmento sferico a 1 base:</strong> $V = \frac{1}{3}\pi h^2(3R - h)$.</li>
    <li><strong>Inscrizione nel cubo (lato $l$):</strong> inscritta $R = \frac{l}{2}$; circoscritta $R = \frac{l\sqrt{3}}{2}$.</li>
    <li><strong>Archimede (stessi $R$ e $h = 2R$):</strong> $V_{\text{cilindro}} : V_{\text{sfera}} : V_{\text{cono}} = 3 : 2 : 1$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Calcola la superficie e il volume di una sfera avente raggio $R = 3\text{ cm}$, e la superficie totale di una <strong>semisfera solida</strong> dello stesso raggio.</p>`,
      answer: String.raw`Sfera: $S = 36\pi\text{ cm}^2$, $V = 36\pi\text{ cm}^3$; semisfera chiusa: $S_t = 27\pi\text{ cm}^2$.`,
      solution: String.raw`
<ul>
  <li>Superficie sfera: $S = 4\pi(3^2) = 36\pi\text{ cm}^2$.</li>
  <li>Volume sfera: $V = \dfrac{4}{3}\pi(3^3) = \dfrac{4}{3}\pi(27) = 36\pi\text{ cm}^3$. (Curiosità: solo per $R = 3$ i valori numerici di $S$ e $V$ coincidono!)</li>
  <li>Superficie totale della semisfera chiusa: $S_t = 2\pi R^2 + \pi R^2 = 3\pi(3^2) = 27\pi\text{ cm}^2$.</li>
</ul>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Un piano taglia una sfera di raggio $R = 13\text{ cm}$ secondo un cerchio di area $144\pi\text{ cm}^2$. Determina la distanza del piano dal centro della sfera e l'altezza della calotta sferica minore.</p>`,
      answer: String.raw`$d = 5\text{ cm}$; altezza calotta minore $h = 8\text{ cm}$.`,
      solution: String.raw`
<ol>
  <li>Raggio del cerchio sezione: $\pi r^2 = 144\pi \implies r = 12\text{ cm}$.</li>
  <li>Distanza del piano dal centro (terna $(5, 12, 13)$): $d = \sqrt{R^2 - r^2} = \sqrt{13^2 - 12^2} = 5\text{ cm}$.</li>
  <li>Altezza della calotta minore: $h = R - d = 13 - 5 = 8\text{ cm}$ (area calotta $= 2\pi R h = 2\pi(13)(8) = 208\pi\text{ cm}^2$).</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Calcola l'area della calotta sferica e il volume del segmento sferico a una base di altezza $h = 2\text{ cm}$ tagliato da una sfera di raggio $R = 5\text{ cm}$.</p>`,
      answer: String.raw`$S_{\text{calotta}} = 20\pi\text{ cm}^2$; $V_{\text{segm}} = \dfrac{52\pi}{3}\text{ cm}^3$.`,
      solution: String.raw`
<ol>
  <li>Superficie della calotta: $S = 2\pi R h = 2\pi(5)(2) = 20\pi\text{ cm}^2$.</li>
  <li>Volume del segmento sferico a una base:
  $$V = \frac{1}{3}\pi h^2(3R - h) = \frac{1}{3}\pi(2^2)(3\cdot 5 - 2) = \frac{1}{3}\pi(4)(13) = \frac{52\pi}{3}\text{ cm}^3.$$</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Una sfera è circoscritta a un parallelepipedo rettangolo di dimensioni $2\text{ cm}$, $3\text{ cm}$ e $6\text{ cm}$. Calcola la superficie e il volume della sfera, e determina quanto vale lo spazio libero (volume della sfera meno volume del parallelepipedo).</p>`,
      answer: String.raw`$R = 3{,}5\text{ cm}$; $S = 49\pi\text{ cm}^2$; $V_{\text{sfera}} = \dfrac{343\pi}{6}\text{ cm}^3$; spazio libero $= \dfrac{343\pi}{6} - 36\text{ cm}^3$.`,
      solution: String.raw`
<ol>
  <li>Diagonale spaziale del parallelepipedo: $D = \sqrt{2^2 + 3^2 + 6^2} = \sqrt{4 + 9 + 36} = \sqrt{49} = 7\text{ cm}$.</li>
  <li>Raggio della sfera circoscritta: $R = \dfrac{D}{2} = \dfrac{7}{2} = 3{,}5\text{ cm}$.</li>
  <li>Superficie della sfera: $S = 4\pi R^2 = \pi D^2 = 49\pi\text{ cm}^2$.</li>
  <li>Volume della sfera: $V_{\text{sfera}} = \dfrac{4}{3}\pi \left(\dfrac{7}{2}\right)^3 = \dfrac{4}{3}\pi \cdot \dfrac{343}{8} = \dfrac{343\pi}{6}\text{ cm}^3$.</li>
  <li>Volume del parallelepipedo: $V_p = 2 \times 3 \times 6 = 36\text{ cm}^3$. Quindi lo spazio libero è $\dfrac{343\pi}{6} - 36\text{ cm}^3 \approx 143{,}6\text{ cm}^3$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Se il raggio di una sfera aumenta del $100\%$ (ossia raddoppia), di quale percentuale aumenta il suo <strong>volume</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`$100\%$` },
        { label: "B", text: String.raw`$200\%$` },
        { label: "C", text: String.raw`$300\%$` },
        { label: "D", text: String.raw`$700\%$` },
        { label: "E", text: String.raw`$800\%$` }
      ],
      correctOption: "D",
      solution: String.raw`
<p>Se il raggio raddoppia ($R' = 2R$, cioè fattore lineare $k = 2$), il volume scala con il cubo di $k$:</p>
$$V' = k^3 \cdot V = 2^3 \cdot V = 8V.$$
<p>Passare da $V$ a $8V$ significa che il volume diventa l'$800\%$ del valore iniziale, cioè subisce un <strong>aumento</strong> di:</p>
$$\Delta V = 8V - V = 7V \qquad\Longrightarrow\qquad +700\%!$$
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>E ($800\%$):</strong> trappola classica! È il <em>valore finale</em> ($8V = 800\% V$), non l'<em>aumento percentuale</em> ($+700\%$).</li>
    <li><strong>C ($300\%$):</strong> è l'aumento percentuale della <em>superficie</em> ($k^2 = 4 \implies +300\%$), non del volume!</li>
    <li><strong>A ($100\%$) e B ($200\%$):</strong> ignorano la dipendenza cubica dal raggio.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Un contenitore cilindrico equilatero è completamente pieno d'acqua. Si immerge completamente una sfera metallica di diametro uguale al diametro (e quindi all'altezza) del cilindro. Quale frazione dell'acqua iniziale <strong>rimane</strong> nel cilindro dopo l'immersione della sfera?</p>`,
      options: [
        { label: "A", text: String.raw`$\dfrac{1}{2}$` },
        { label: "B", text: String.raw`$\dfrac{1}{3}$` },
        { label: "C", text: String.raw`$\dfrac{2}{3}$` },
        { label: "D", text: String.raw`$\dfrac{1}{4}$` },
        { label: "E", text: String.raw`$\dfrac{1}{6}$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Per il <strong>teorema di Archimede</strong>, una sfera inscritta in un cilindro equilatero occupa esattamente i $\dfrac{2}{3}$ del volume del cilindro:</p>
$$\frac{V_{\text{sfera}}}{V_{\text{cil}}} = \frac{\frac{4}{3}\pi R^3}{2\pi R^3} = \frac{2}{3}.$$
<p>Tutta l'acqua spostata dalla sfera trabocca dal cilindro pieno; pertanto la frazione di acqua che <strong>rimane</strong> nel cilindro è:</p>
$$1 - \frac{2}{3} = \frac{1}{3}.$$
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>C ($\frac{2}{3}$):</strong> è la frazione d'acqua <em>traboccata</em> (pari al volume della sfera!), non quella rimasta!</li>
    <li><strong>A ($\frac{1}{2}$):</strong> stima intuitiva errata.</li>
    <li><strong>D ($\frac{1}{4}$) ed E ($\frac{1}{6}$):</strong> derivano da errori nel rapporto $\frac{4/3}{2}$ o confusione con il caso sfera–cubo ($1 - \frac{\pi}{6} \approx 47{,}6\%$).</li>
  </ul>
</div>
`
    }
  ]
};
