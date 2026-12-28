window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m1-02"] = {
  id: "m1-02",
  sections: {
    intro: String.raw`
<p>La <strong>circonferenza goniometrica</strong> è il laboratorio visivo dell'intera trigonometria: quasi ogni formula, segno, identità, equazione e disequazione trigonometrica può essere letta in pochi secondi su questo cerchio unitario senza dover memorizzare elenchi astratti di regole. Nel TOLC-I è lo strumento più efficace per rispondere rapidamente e con zero errori di segno.</p>
<p>In questa lezione costruiamo la circonferenza goniometrica nel piano cartesiano, leghiamo ogni angolo orientato $\alpha \in \mathbb{R}$ al punto $P_\alpha$ sulla circonferenza, visualizziamo geometricamente seno, coseno e tangente (tramite la retta $x = 1$), ricaviamo i punti esatti degli angoli notevoli e impariamo a leggere i segni nei quattro quadranti.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Descrivere la circonferenza goniometrica tramite l'equazione cartesiana $x^2 + y^2 = 1$ e individuare i punti quadrantali.</li>
  <li>Associare a ogni angolo reale $\alpha$ l'unico punto $P_\alpha = (\cos\alpha, \sin\alpha)$ sulla circonferenza.</li>
  <li>Visualizzare $\cos\alpha$ come ascissa, $\sin\alpha$ come ordinata e $\tan\alpha$ come ordinata del punto d'intersezione sulla retta tangente $x = 1$.</li>
  <li>Determinare i segni di seno, coseno e tangente in ciascuno dei quattro quadranti.</li>
  <li>Ricavare geometricamente le coordinate esatte corrispondenti a $\frac{\pi}{6}, \frac{\pi}{4}, \frac{\pi}{3}$ sfruttando triangolo equilatero e quadrato.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Misura degli angoli in radianti, orientamento antiorario/orario e angoli coterminali (<a href="#lesson/m1-01">Lezione 1.1</a>), oltre alle coordinate cartesiane e al teorema di Pitagora.</p>
`,
    theory: String.raw`
<h3>1. Costruzione e corrispondenza angolo $\mapsto$ punto</h3>
<p>Nel piano cartesiano $Oxy$ si chiama <strong>circonferenza goniometrica</strong> la circonferenza con centro nell'origine $O(0,0)$ e raggio unitario $r = 1$. La sua equazione cartesiana è:</p>
$$x^2 + y^2 = 1.$$
<p>Il punto di partenza fisso è $A(1, 0)$, sul semiasse positivo delle $x$. Fissato un qualsiasi angolo orientato $\alpha \in \mathbb{R}$ in posizione normale (cioè con lato origine coincidente con la semiretta $OA$ e verso positivo antiorario), il lato termine interseca la circonferenza goniometrica in un unico punto $P_\alpha(x_P, y_P)$.</p>
<p>Perché la scelta del raggio $r = 1$ è così comoda? Perché per un triangolo rettangolo di ipotenusa $1$ i rapporti $\frac{\text{cateto}}{\text{ipotenusa}}$ coincidono direttamente con la lunghezza dei cateti! Così, per definizione, l'<strong>ascissa</strong> di $P_\alpha$ è $\cos\alpha$ e l'<strong>ordinata</strong> di $P_\alpha$ è $\sin\alpha$:</p>
$$P_\alpha = (\cos\alpha,\; \sin\alpha).$$
<p>La corrispondenza $\alpha \mapsto P_\alpha$ trasforma un numero reale qualsiasi in un punto del cerchio. Essa <em>non</em> è iniettiva: angoli che differiscono di un multiplo intero di $2\pi$ (angoli coterminali) si sovrappongono esattamente nello stesso punto $P_\alpha$. È l'origine geometrica della <strong>periodicità</strong> $2\pi$.</p>

<h3>2. Lettura geometrica della tangente: la retta $x = 1$</h3>
<p>Per leggere geometricamente anche la tangente, tracciamo la retta verticale $t$ tangente alla circonferenza nel punto $A(1, 0)$, di equazione $x = 1$. Prolunghiamo la retta passante per $O$ e $P_\alpha$ fino a intersecare $t$ in un punto $T$.</p>
<p>Se $\cos\alpha \neq 0$ (cioè il punto $P_\alpha$ non si trova in $B(0, 1)$ né in $D(0, -1)$, ossia $\alpha \neq \frac{\pi}{2} + k\pi$), la retta $OP_\alpha$ non è parallela a $x = 1$ e il punto $T$ esiste ed è unico. Per similitudine tra il triangolo rettangolo $OHP_\alpha$ (con $H$ proiezione di $P_\alpha$ sull'asse $x$) e il triangolo rettangolo $OAT$ (che ha base $OA = 1$), vale:</p>
$$\frac{y_T}{OA} = \frac{y_P}{x_P} \implies y_T = \frac{\sin\alpha}{\cos\alpha} = \tan\alpha.$$
<p>Dunque $T = (1, \tan\alpha)$. Osserva un dettaglio fondamentale: quando $P_\alpha$ si trova nel <strong>II</strong> o nel <strong>III quadrante</strong>, il raggio $OP_\alpha$ punta a sinistra; per incontrare la retta $x = 1$ bisogna prolungare il raggio <em>dal lato opposto</em> rispetto all'origine! Ecco perché angoli opposti rispetto a $O$ (come $\alpha$ e $\alpha + \pi$) determinano lo stesso punto $T$ e quindi hanno la stessa tangente: la tangente ha periodo $\pi$, non $2\pi$.</p>

<h3>3. I quattro quadranti e i segni</h3>
<p>Poiché $\cos\alpha = x_P$, $\sin\alpha = y_P$ e $\tan\alpha = y_P/x_P$, il segno delle tre funzioni in ciascun quadrante discende senza sforzo dal segno delle coordinate cartesiane $(x_P, y_P)$:</p>
<ul>
  <li><strong>I quadrante</strong> ($0 \lt \alpha \lt \frac{\pi}{2}$): $x \gt 0, y \gt 0 \implies \cos \gt 0, \sin \gt 0, \tan \gt 0$.</li>
  <li><strong>II quadrante</strong> ($\frac{\pi}{2} \lt \alpha \lt \pi$): $x \lt 0, y \gt 0 \implies \cos \lt 0, \sin \gt 0, \tan \lt 0$.</li>
  <li><strong>III quadrante</strong> ($\pi \lt \alpha \lt \frac{3\pi}{2}$): $x \lt 0, y \lt 0 \implies \cos \lt 0, \sin \lt 0, \tan \gt 0$.</li>
  <li><strong>IV quadrante</strong> ($\frac{3\pi}{2} \lt \alpha \lt 2\pi$): $x \gt 0, y \lt 0 \implies \cos \gt 0, \sin \lt 0, \tan \lt 0$.</li>
</ul>
<p>Anche il coefficiente angolare della retta $OP_\alpha$ ha un significato immediato: $m = \frac{y_P - 0}{x_P - 0} = \tan\alpha$. Ciò spiega perché la retta bisettrice $y = x$ formi un angolo di $\frac{\pi}{4}$ ($45^\circ$, $\tan 45^\circ = 1$) e la bisettrice $y = -x$ corrisponda a $\frac{3\pi}{4}$ ($135^\circ$, $\tan 135^\circ = -1$).</p>

<h3>4. Verso la costruzione degli angoli notevoli</h3>
<p>Sulla circonferenza goniometrica i valori per $\frac{\pi}{6}, \frac{\pi}{4}, \frac{\pi}{3}$ si ricavano con due sole figure elementari: metà di un <strong>quadrato</strong> (per $\frac{\pi}{4} = 45^\circ$) e metà di un <strong>triangolo equilatero</strong> (per $\frac{\pi}{6} = 30^\circ$ e $\frac{\pi}{3} = 60^\circ$). Una volta noti i tre punti del I quadrante, tutti gli altri angoli notevoli del II, III e IV quadrante si ottengono per semplice simmetria rispetto agli assi o all'origine.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Circonferenza goniometrica</div>
  <p>Si definisce <strong>circonferenza goniometrica</strong> la circonferenza del piano cartesiano centrata nell'origine $O(0,0)$ e di raggio $r = 1$, descritta dall'equazione:</p>
  $$x^2 + y^2 = 1.$$
  <p>I suoi quattro punti di intersezione con gli assi (<em>punti quadrantali</em>) sono $A(1,0)$ ($\alpha = 0$), $B(0,1)$ ($\alpha = \frac{\pi}{2}$), $C(-1,0)$ ($\alpha = \pi$) e $D(0,-1)$ ($\alpha = \frac{3\pi}{2}$).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Punto goniometrico associato</div>
  <p>Per ogni $\alpha \in \mathbb{R}$, il <strong>punto goniometrico</strong> $P_\alpha$ è l'unico punto della circonferenza $x^2+y^2=1$ raggiunto partendo da $A(1,0)$ e percorrendo un arco orientato di lunghezza $|\alpha|$ (in senso antiorario se $\alpha \gt 0$, orario se $\alpha \lt 0$). Le sue coordinate definiscono coseno e seno: $P_\alpha = (\cos\alpha,\; \sin\alpha)$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Retta tangente geometrica</div>
  <p>La retta $t$ di equazione $x = 1$ (tangente alla circonferenza goniometrica in $A(1,0)$) è la sede geometrica dei valori della tangente: per ogni $\alpha \neq \frac{\pi}{2} + k\pi$, l'intersezione $T$ tra la retta $OP_\alpha$ e $t$ ha coordinate $T = (1,\; \tan\alpha)$.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Coordinate e vincoli geometrici sulla circonferenza</div>
  $$P_\alpha = (\cos\alpha,\; \sin\alpha) \in \{(x,y)\in\mathbb{R}^2 \mid x^2 + y^2 = 1\}$$
  <p>Dall'appartenenza al cerchio unitario discendono immediatamente:</p>
  <ul>
    <li>Identità pitagorica: $\cos^2\alpha + \sin^2\alpha = 1$ per ogni $\alpha \in \mathbb{R}$.</li>
    <li>Limitatezza: $-1 \le \cos\alpha \le 1$ e $-1 \le \sin\alpha \le 1$ per ogni $\alpha \in \mathbb{R}$.</li>
    <li>Pendenza della retta $OP_\alpha$: $m = \tan\alpha = \dfrac{\sin\alpha}{\cos\alpha}$ per $\alpha \neq \frac{\pi}{2} + k\pi$.</li>
    <li>Periodicità geometrica: $P_{\alpha + 2k\pi} = P_\alpha$ per ogni $k \in \mathbb{Z}$, mentre $T_{\alpha + k\pi} = T_\alpha$.</li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Quadrante / Intervallo di $\alpha$</th>
        <th>Segno di $\cos\alpha$ ($x$)</th>
        <th>Segno di $\sin\alpha$ ($y$)</th>
        <th>Segno di $\tan\alpha$ ($y/x$)</th>
        <th>Cresce/decresce ($\sin$ / $\cos$)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>I quadrante</strong> $\left(0, \frac{\pi}{2}\right)$</td>
        <td>$+$</td>
        <td>$+$</td>
        <td>$+$</td>
        <td>$\sin \nearrow$, $\cos \searrow$</td>
      </tr>
      <tr>
        <td><strong>II quadrante</strong> $\left(\frac{\pi}{2}, \pi\right)$</td>
        <td>$-$</td>
        <td>$+$</td>
        <td>$-$</td>
        <td>$\sin \searrow$, $\cos \searrow$</td>
      </tr>
      <tr>
        <td><strong>III quadrante</strong> $\left(\pi, \frac{3\pi}{2}\right)$</td>
        <td>$-$</td>
        <td>$-$</td>
        <td>$+$</td>
        <td>$\sin \searrow$, $\cos \nearrow$</td>
      </tr>
      <tr>
        <td><strong>IV quadrante</strong> $\left(\frac{3\pi}{2}, 2\pi\right)$</td>
        <td>$+$</td>
        <td>$-$</td>
        <td>$-$</td>
        <td>$\sin \nearrow$, $\cos \nearrow$</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Coordinate di $P_{\pi/4}$ (quadrato inscritto)</div>
  <p>Per $\alpha = \frac{\pi}{4} = 45^\circ$, il punto $P_{\pi/4}$ giace sulla bisettrice del I e III quadrante, quindi $x = y \gt 0$.</p>
  <ol>
    <li>Sostituiamo $y = x$ nell'equazione della circonferenza goniometrica $x^2 + y^2 = 1$:
    $$x^2 + x^2 = 1 \implies 2x^2 = 1 \implies x^2 = \frac{1}{2}.$$</li>
    <li>Poiché siamo nel I quadrante ($x \gt 0$), scartiamo la radice negativa e razionalizziamo:
    $$x = \frac{1}{\sqrt{2}} = \frac{\sqrt{2}}{2} = y.$$</li>
    <li>Pertanto $P_{\pi/4} = \left(\dfrac{\sqrt{2}}{2},\; \dfrac{\sqrt{2}}{2}\right)$, e $\tan\dfrac{\pi}{4} = \dfrac{y}{x} = 1$. $\square$</li>
  </ol>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Coordinate di $P_{\pi/3}$ e $P_{\pi/6}$ (triangolo equilatero)</div>
  <p>Consideriamo il punto $P_{\pi/3}$ ($\alpha = 60^\circ$) e il punto $A(1, 0)$.</p>
  <ol>
    <li>Il triangolo $OAP_{\pi/3}$ è isoscele perché $OA = OP_{\pi/3} = 1$, e l'angolo compreso al vertice $O$ è $60^\circ$. Di conseguenza anche gli altri due angoli valgono $60^\circ$: il triangolo è <strong>equilatero</strong> di lato $1$.</li>
    <li>L'altezza tracciata da $P_{\pi/3}$ cade nel punto medio $H$ della base $OA$, quindi l'ascissa di $P_{\pi/3}$ è $x = \dfrac{1}{2}$.</li>
    <li>Ricaviamo l'ordinata ($y \gt 0$) da $x^2 + y^2 = 1$:
    $$y = \sqrt{1 - \left(\frac{1}{2}\right)^2} = \sqrt{\frac{3}{4}} = \frac{\sqrt{3}}{2}.$$
    Dunque $P_{\pi/3} = \left(\dfrac{1}{2},\; \dfrac{\sqrt{3}}{2}\right)$.</li>
    <li>Per $\alpha = \frac{\pi}{6} = 30^\circ$, l'angolo formato con l'asse $y$ è $60^\circ$, dunque il punto $P_{\pi/6}$ è il simmetrico di $P_{\pi/3}$ rispetto alla bisettrice $y = x$: si scambiano ascissa e ordinata, ottenendo $P_{\pi/6} = \left(\dfrac{\sqrt{3}}{2},\; \dfrac{1}{2}\right)$. $\square$</li>
  </ol>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Individuare il punto goniometrico e i segni</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Stabilisci in quale quadrante si trova $P_\alpha$ e i segni di $\sin\alpha$, $\cos\alpha$ e $\tan\alpha$ per: (a) $\alpha = \frac{4\pi}{3}$; (b) $\alpha = -\frac{\pi}{6}$.</p>
    <ol class="step-list">
      <li><strong>(a) $\alpha = \frac{4\pi}{3}$ ($240^\circ$):</strong> poiché $\pi \lt \frac{4\pi}{3} \lt \frac{3\pi}{2}$, il punto si trova nel <strong>III quadrante</strong>, dove entrambe le coordinate sono negative: $\cos\alpha \lt 0$, $\sin\alpha \lt 0$, mentre il loro rapporto è positivo: $\tan\alpha \gt 0$.</li>
      <li><strong>(b) $\alpha = -\frac{\pi}{6}$ ($-30^\circ$):</strong> ruotando in senso orario di $30^\circ$ da $A(1,0)$ si entra nel <strong>IV quadrante</strong>, dove l'ascissa è positiva e l'ordinata negativa: $\cos\alpha \gt 0$, $\sin\alpha \lt 0$, $\tan\alpha \lt 0$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Verifica di appartenenza e calcolo dell'angolo</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Determina per quali valori reali del parametro $k$ il punto $P\left(k,\; -\frac{\sqrt{3}}{2}\right)$ appartiene alla circonferenza goniometrica e indica tutti gli angoli $\alpha \in [0, 2\pi)$ corrispondenti.</p>
    <ol class="step-list">
      <li>Imponiamo che le coordinate soddisfino $x^2 + y^2 = 1$:
      $$k^2 + \left(-\frac{\sqrt{3}}{2}\right)^2 = 1 \implies k^2 + \frac{3}{4} = 1 \implies k^2 = \frac{1}{4} \implies k = \pm\frac{1}{2}.$$</li>
      <li>Otteniamo due punti distinti nel semipiano inferiore ($y \lt 0$): $P_1\left(\frac{1}{2}, -\frac{\sqrt{3}}{2}\right)$ nel IV quadrante e $P_2\left(-\frac{1}{2}, -\frac{\sqrt{3}}{2}\right)$ nel III quadrante.</li>
      <li>Per simmetria rispetto a $P_{\pi/3}\left(\frac{1}{2}, \frac{\sqrt{3}}{2}\right)$:
        <ul>
          <li>$P_1$ (IV quadrante, simmetrico rispetto all'asse $x$) corrisponde ad $\alpha_1 = 2\pi - \frac{\pi}{3} = \dfrac{5\pi}{3}$ ($300^\circ$).</li>
          <li>$P_2$ (III quadrante, simmetrico rispetto all'origine) corrisponde ad $\alpha_2 = \pi + \frac{\pi}{3} = \dfrac{4\pi}{3}$ ($240^\circ$).</li>
        </ul>
      </li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Confronto tra $\sin\alpha$ e $\cos\alpha$ sulla circonferenza (Stile TOLC-I)</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Per quali angoli $\alpha \in [0, 2\pi)$ il punto $P_\alpha$ soddisfa simultaneamente $\sin\alpha \gt 0$ e $\cos\alpha \lt \sin\alpha$?</p>
    <ol class="step-list">
      <li>Geometricamente, $\sin\alpha \gt 0$ significa che $P_\alpha$ sta nel semipiano superiore ($y \gt 0$), cioè tra $0$ e $\pi$ (estremi esclusi).</li>
      <li>La condizione $\cos\alpha \lt \sin\alpha$ si traduce in $x \lt y$: il punto $P_\alpha$ deve trovarsi <strong>al di sopra</strong> della retta bisettrice $y = x$.</li>
      <li>Nel semipiano superiore, la retta $y = x$ taglia la circonferenza in $P_{\pi/4}$. Partendo da $A(1,0)$ in senso antiorario, si entra nella regione $y \gt x$ subito dopo $\frac{\pi}{4}$ e si resta con $y \gt 0$ fino a $\pi$ (escluso).</li>
      <li><strong>Risposta:</strong> $\dfrac{\pi}{4} \lt \alpha \lt \pi$.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 700 350" width="700" height="350" role="img" aria-label="Circonferenza goniometrica con coseno, seno, retta tangente x=1 e schema dei segni nei quadranti">
    <!-- Left: Unit circle with sin, cos, tan -->
    <text x="220" y="26" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#e6edf3" text-anchor="middle">Circonferenza goniometrica (x² + y² = 1)</text>
    <!-- Axes -->
    <line x1="65" y1="190" x2="395" y2="190" stroke="#8b949e" stroke-width="1.5"></line>
    <polygon points="399,190 390,185 390,195" fill="#8b949e"></polygon>
    <text x="404" y="194" font-family="system-ui, sans-serif" font-size="13" fill="#c9d1d9">x</text>
    <line x1="210" y1="325" x2="210" y2="48" stroke="#8b949e" stroke-width="1.5"></line>
    <polygon points="210,44 205,53 215,53" fill="#8b949e"></polygon>
    <text x="218" y="54" font-family="system-ui, sans-serif" font-size="13" fill="#c9d1d9">y</text>

    <!-- Tangent line x = 1 (at x = 320, r = 110) -->
    <line x1="320" y1="52" x2="320" y2="322" stroke="#e3b341" stroke-width="1.5" stroke-dasharray="5,4"></line>
    <text x="325" y="64" font-family="system-ui, sans-serif" font-size="11.5" fill="#e3b341">t: x = 1</text>

    <!-- Unit circle -->
    <circle cx="210" cy="190" r="110" fill="none" stroke="#c9d1d9" stroke-width="2"></circle>

    <!-- Angle alpha = 38 deg: cos=0.788, sin=0.6157, tan=0.7813 -->
    <!-- P = (210 + 86.7, 190 - 67.7) = (296.7, 122.3) -->
    <!-- T = (320, 190 - 85.9) = (320, 104.1) -->
    <!-- Shaded angle sector -->
    <path d="M 210 190 L 246 190 A 36 36 0 0 0 238.4 167.8 Z" fill="rgba(210, 168, 255, 0.22)" stroke="#d2a8ff" stroke-width="1.5"></path>
    <text x="250" y="178" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#d2a8ff">α</text>

    <!-- Radius extended to T -->
    <line x1="210" y1="190" x2="320" y2="104.1" stroke="#c9d1d9" stroke-width="1.8"></line>

    <!-- cos alpha segment (horizontal) -->
    <line x1="210" y1="190" x2="296.7" y2="190" stroke="#58a6ff" stroke-width="4"></line>
    <!-- sin alpha segment (vertical) -->
    <line x1="296.7" y1="190" x2="296.7" y2="122.3" stroke="#3fb950" stroke-width="4"></line>
    <!-- tan alpha segment on x = 1 -->
    <line x1="320" y1="190" x2="320" y2="104.1" stroke="#e3b341" stroke-width="4"></line>
    <!-- dashed horizontal to y-axis -->
    <line x1="210" y1="122.3" x2="296.7" y2="122.3" stroke="#3fb950" stroke-width="1.2" stroke-dasharray="4,4"></line>

    <!-- Right angle marker at H -->
    <polyline points="289.7,190 289.7,183 296.7,183" fill="none" stroke="#9aa4b2" stroke-width="1.2"></polyline>

    <!-- Key points -->
    <circle cx="210" cy="190" r="3" fill="#e6edf3"></circle>
    <circle cx="320" cy="190" r="3.5" fill="#c9d1d9"></circle>
    <circle cx="296.7" cy="122.3" r="4.5" fill="#d2a8ff"></circle>
    <circle cx="320" cy="104.1" r="4.5" fill="#e3b341"></circle>
    <circle cx="210" cy="80" r="3" fill="#c9d1d9"></circle>
    <circle cx="100" cy="190" r="3" fill="#c9d1d9"></circle>
    <circle cx="210" cy="300" r="3" fill="#c9d1d9"></circle>

    <!-- Labels -->
    <text x="197" y="206" font-family="system-ui, sans-serif" font-size="12" fill="#9aa4b2">O</text>
    <text x="200" y="75" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="end">B(0,1)</text>
    <text x="94" y="206" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="end">C(−1,0)</text>
    <text x="202" y="314" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="end">D(0,−1)</text>
    <text x="326" y="206" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2">A(1,0)</text>
    <text x="252" y="208" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#58a6ff" text-anchor="middle">cos α</text>
    <text x="287" y="156" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#3fb950" text-anchor="end">sin α</text>
    <text x="328" y="148" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e3b341">tan α</text>
    <text x="282" y="112" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#d2a8ff" text-anchor="end">P(cos α, sin α)</text>
    <text x="328" y="102" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e3b341">T(1, tan α)</text>

    <!-- Separator -->
    <line x1="425" y1="30" x2="425" y2="325" stroke="#30363d" stroke-width="1"></line>

    <!-- Right: Signs in the 4 quadrants -->
    <text x="562" y="26" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#e6edf3" text-anchor="middle">Segni nei quattro quadranti</text>
    <circle cx="562" cy="190" r="102" fill="none" stroke="#444c56" stroke-width="1.5"></circle>
    <!-- Quadrant tinted arcs/sectors -->
    <line x1="448" y1="190" x2="676" y2="190" stroke="#8b949e" stroke-width="1.5"></line>
    <line x1="562" y1="74" x2="562" y2="306" stroke="#8b949e" stroke-width="1.5"></line>

    <!-- Q1 -->
    <text x="605" y="128" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e6edf3" text-anchor="middle">I q.</text>
    <text x="605" y="146" font-family="system-ui, sans-serif" font-size="11.5" fill="#3fb950" text-anchor="middle">sin +</text>
    <text x="605" y="162" font-family="system-ui, sans-serif" font-size="11.5" fill="#58a6ff" text-anchor="middle">cos +</text>
    <text x="605" y="178" font-family="system-ui, sans-serif" font-size="11.5" fill="#e3b341" text-anchor="middle">tan +</text>

    <!-- Q2 -->
    <text x="519" y="128" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e6edf3" text-anchor="middle">II q.</text>
    <text x="519" y="146" font-family="system-ui, sans-serif" font-size="11.5" fill="#3fb950" text-anchor="middle">sin +</text>
    <text x="519" y="162" font-family="system-ui, sans-serif" font-size="11.5" fill="#f78166" text-anchor="middle">cos −</text>
    <text x="519" y="178" font-family="system-ui, sans-serif" font-size="11.5" fill="#f78166" text-anchor="middle">tan −</text>

    <!-- Q3 -->
    <text x="519" y="212" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e6edf3" text-anchor="middle">III q.</text>
    <text x="519" y="230" font-family="system-ui, sans-serif" font-size="11.5" fill="#f78166" text-anchor="middle">sin −</text>
    <text x="519" y="246" font-family="system-ui, sans-serif" font-size="11.5" fill="#f78166" text-anchor="middle">cos −</text>
    <text x="519" y="262" font-family="system-ui, sans-serif" font-size="11.5" fill="#e3b341" text-anchor="middle">tan +</text>

    <!-- Q4 -->
    <text x="605" y="212" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e6edf3" text-anchor="middle">IV q.</text>
    <text x="605" y="230" font-family="system-ui, sans-serif" font-size="11.5" fill="#f78166" text-anchor="middle">sin −</text>
    <text x="605" y="246" font-family="system-ui, sans-serif" font-size="11.5" fill="#58a6ff" text-anchor="middle">cos +</text>
    <text x="605" y="262" font-family="system-ui, sans-serif" font-size="11.5" fill="#f78166" text-anchor="middle">tan −</text>

    <text x="562" y="330" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">sin &gt; 0 sopra · cos &gt; 0 a destra · tan &gt; 0 in I e III</text>
  </svg>
  <div class="visual-caption">Figura 1 — Lettura geometrica di $\cos\alpha$ (ascissa di $P$), $\sin\alpha$ (ordinata di $P$) e $\tan\alpha$ (ordinata di $T$ su $x=1$), con riepilogo dei segni nei quattro quadranti.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Scambiare ascissa e ordinata del punto $P_\alpha$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> scrivere $P_\alpha = (\sin\alpha, \cos\alpha)$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> si confonde l'ordine alfabetico italiano con le coordinate cartesiane. Verifica subito su $\alpha = 0$: il punto è $A(1, 0)$, quindi $\cos 0 = 1$ (ascissa) e $\sin 0 = 0$ (ordinata).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> fissa in mente la corrispondenza alfabetica inglese/matematica: $(x, y) \leftrightarrow (\mathbf{c}\text{os}, \mathbf{s}\text{in})$ (la <em>c</em> viene prima della <em>s</em>, come la <em>x</em> prima della <em>y</em>).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Pensare che per $\alpha$ nel II o III quadrante la tangente si legga su $x = -1$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> cercare la tangente sulla retta $x = -1$ e concludere erroneamente che nel III quadrante $\tan\alpha \lt 0$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la tangente si legge <em>sempre</em> sulla stessa retta $x = 1$, prolungando la retta $OP_\alpha$ dal lato opposto all'origine quando $x_P \lt 0$. Nel III quadrante il prolungamento incontra $x = 1$ nel semipiano superiore ($y_T \gt 0$).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> ricorda la regola algebrica $\tan\alpha = \frac{\sin\alpha}{\cos\alpha}$: nel III quadrante $(-)/(-) = +$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Credere che la circonferenza goniometrica abbia un raggio qualsiasi</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> prendere un punto $P(3, 4)$ sulla circonferenza $x^2 + y^2 = 25$ e scrivere $\cos\alpha = 3$, $\sin\alpha = 4$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $\cos\alpha$ e $\sin\alpha$ sono sempre compresi in $[-1, 1]$! Le coordinate di $P$ coincidono con $\cos\alpha$ e $\sin\alpha$ <em>solo</em> se il raggio è $r = 1$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> su una circonferenza di raggio $r = \sqrt{x^2+y^2}$, dividi entrambe le coordinate per $r$: $\cos\alpha = \frac{3}{5}$, $\sin\alpha = \frac{4}{5}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere periodicità della tangente con quella di seno e coseno</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> affermare che se $\tan\alpha = \tan\beta$, allora $P_\alpha$ e $P_\beta$ coincidono.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> due punti diametralmente opposti ($P_\alpha$ e $P_{\alpha+\pi}$) stanno sulla stessa retta per $O$, quindi hanno lo stesso rapporto $y/x$ (stessa tangente) pur essendo punti distinti.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $\tan\alpha = \tan\beta \iff \beta = \alpha + k\pi$, cioè $P_\beta = P_\alpha$ oppure $P_\beta = -P_\alpha$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>La circonferenza goniometrica ha centro $O(0,0)$, raggio $1$ ed equazione $x^2 + y^2 = 1$.</li>
    <li>Ogni angolo orientato $\alpha \in \mathbb{R}$ individua il punto $P_\alpha = (\cos\alpha, \sin\alpha)$: il coseno è l'ascissa ($x$), il seno è l'ordinata ($y$).</li>
    <li>La tangente $\tan\alpha = \sin\alpha/\cos\alpha$ si legge come ordinata del punto d'intersezione $T(1, \tan\alpha)$ tra la retta $OP_\alpha$ e la retta verticale $x = 1$ (esiste per $\alpha \neq \frac{\pi}{2} + k\pi$).</li>
    <li>Segni nei quadranti: $\sin \gt 0$ in I e II; $\cos \gt 0$ in I e IV; $\tan \gt 0$ in I e III.</li>
    <li>I punti notevoli del I quadrante sono $P_{\pi/6}\!\left(\frac{\sqrt{3}}{2}, \frac{1}{2}\right)$, $P_{\pi/4}\!\left(\frac{\sqrt{2}}{2}, \frac{\sqrt{2}}{2}\right)$ e $P_{\pi/3}\!\left(\frac{1}{2}, \frac{\sqrt{3}}{2}\right)$; tutti gli altri seguono per simmetria.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Determina in quale quadrante si trova il punto $P_\alpha$ sapendo che:</p><ol><li>$\sin\alpha \lt 0$ e $\cos\alpha \gt 0$</li><li>$\tan\alpha \gt 0$ e $\sin\alpha \lt 0$</li><li>$\cos\alpha \lt 0$ e $\tan\alpha \lt 0$</li></ol>`,
      answer: String.raw`1) IV quadrante; 2) III quadrante; 3) II quadrante.`,
      solution: String.raw`
<ol>
  <li>$x = \cos\alpha \gt 0$ e $y = \sin\alpha \lt 0$: siamo nel semipiano destro e inferiore, cioè nel <strong>IV quadrante</strong>.</li>
  <li>$\tan\alpha = y/x \gt 0$ implica che $x$ e $y$ sono concordi (I o III quadrante). Poiché $y = \sin\alpha \lt 0$, deve essere anche $x \lt 0$: <strong>III quadrante</strong>.</li>
  <li>$\cos\alpha \lt 0$ esclude I e IV (restano II e III). Poiché $\tan\alpha \lt 0$, seno e coseno sono discordi, quindi $\sin\alpha \gt 0$: <strong>II quadrante</strong>.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Scrivi le coordinate esatte $(x, y)$ del punto $P_\alpha$ sulla circonferenza goniometrica e il valore di $\tan\alpha$ per: $\alpha = \dfrac{3\pi}{4}$, $\alpha = \dfrac{7\pi}{6}$ e $\alpha = \dfrac{3\pi}{2}$.</p>`,
      answer: String.raw`$P_{3\pi/4}\!\left(-\frac{\sqrt{2}}{2}, \frac{\sqrt{2}}{2}\right)$, $\tan = -1$; $P_{7\pi/6}\!\left(-\frac{\sqrt{3}}{2}, -\frac{1}{2}\right)$, $\tan = \frac{\sqrt{3}}{3}$; $P_{3\pi/2}(0, -1)$, $\tan$ non definita.`,
      solution: String.raw`
<ol>
  <li>$\alpha = \frac{3\pi}{4}$ ($135^\circ$, II quadrante): simmetrico di $P_{\pi/4}\!\left(\frac{\sqrt{2}}{2}, \frac{\sqrt{2}}{2}\right)$ rispetto all'asse $y$, quindi $P = \left(-\frac{\sqrt{2}}{2}, \frac{\sqrt{2}}{2}\right)$ e $\tan\frac{3\pi}{4} = -1$.</li>
  <li>$\alpha = \frac{7\pi}{6}$ ($210^\circ$, III quadrante): simmetrico di $P_{\pi/6}\!\left(\frac{\sqrt{3}}{2}, \frac{1}{2}\right)$ rispetto all'origine, quindi $P = \left(-\frac{\sqrt{3}}{2}, -\frac{1}{2}\right)$ e $\tan\frac{7\pi}{6} = \frac{-1/2}{-\sqrt{3}/2} = \frac{1}{\sqrt{3}} = \frac{\sqrt{3}}{3}$.</li>
  <li>$\alpha = \frac{3\pi}{2}$ ($270^\circ$, punto quadrantale inferiore): $P = (0, -1)$. Poiché $\cos\frac{3\pi}{2} = 0$, la retta $OP$ è l'asse $y$ (parallela a $x = 1$), quindi $\tan\frac{3\pi}{2}$ <strong>non è definita</strong>.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Il punto $Q(-5, 12)$ appartiene al lato termine di un angolo orientato $\alpha$ in posizione normale (ma <em>non</em> sta sulla circonferenza goniometrica). Trova il punto goniometrico $P_\alpha = (\cos\alpha, \sin\alpha)$ e calcola $\tan\alpha$.</p>`,
      answer: String.raw`$P_\alpha = \left(-\frac{5}{13},\; \frac{12}{13}\right)$, $\tan\alpha = -\frac{12}{5}$.`,
      solution: String.raw`
<ol>
  <li>Calcoliamo la distanza di $Q$ dall'origine (raggio della circonferenza passante per $Q$):
  $$r = \sqrt{(-5)^2 + 12^2} = \sqrt{25 + 144} = \sqrt{169} = 13.$$</li>
  <li>Per omotetia di rapporto $1/r = 1/13$ portiamo $Q$ sulla circonferenza unitaria:
  $$\cos\alpha = \frac{x_Q}{r} = -\frac{5}{13}, \qquad \sin\alpha = \frac{y_Q}{r} = \frac{12}{13}.$$
  Verifica: $\left(-\frac{5}{13}\right)^2 + \left(\frac{12}{13}\right)^2 = \frac{25+144}{169} = 1$.</li>
  <li>La tangente è il coefficiente angolare della retta $OQ$: $\tan\alpha = \dfrac{y_Q}{x_Q} = -\dfrac{12}{5}$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Sulla circonferenza goniometrica individua per quali angoli $\alpha \in [0, 2\pi)$ risultano verificate contemporaneamente le condizioni $\cos\alpha \le 0$ e $\tan\alpha \ge 0$.</p>`,
      answer: String.raw`$\pi \le \alpha \lt \dfrac{3\pi}{2}$.`,
      solution: String.raw`
<ol>
  <li>$\cos\alpha \le 0$ seleziona la semicirconferenza sinistra ($x \le 0$), ossia $\frac{\pi}{2} \le \alpha \le \frac{3\pi}{2}$.</li>
  <li>Dobbiamo escludere gli angoli in cui $\tan\alpha$ non esiste: $\alpha \neq \frac{\pi}{2}$ e $\alpha \neq \frac{3\pi}{2}$.</li>
  <li>Nell'intervallo rimasto, $\tan\alpha \ge 0$ è soddisfatta quando $\sin\alpha \le 0$ (III quadrante e punto $C(-1, 0)$ dove $\tan\pi = 0$), cioè per $\pi \le \alpha \lt \frac{3\pi}{2}$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale dei seguenti punti appartiene alla circonferenza goniometrica ed è associato a un angolo $\alpha$ del <strong>II quadrante</strong> tale che $\tan\alpha = -\dfrac{3}{4}$?</p>`,
      options: [
        { label: "A", text: String.raw`$\left(\dfrac{4}{5},\; -\dfrac{3}{5}\right)$` },
        { label: "B", text: String.raw`$\left(-\dfrac{4}{5},\; \dfrac{3}{5}\right)$` },
        { label: "C", text: String.raw`$\left(-\dfrac{3}{5},\; \dfrac{4}{5}\right)$` },
        { label: "D", text: String.raw`$\left(-4,\; 3\right)$` },
        { label: "E", text: String.raw`$\left(-\dfrac{4}{5},\; -\dfrac{3}{5}\right)$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Nel II quadrante occorre $x = \cos\alpha \lt 0$ e $y = \sin\alpha \gt 0$. Inoltre deve valere $\frac{y}{x} = \tan\alpha = -\frac{3}{4}$ e $x^2 + y^2 = 1$. Controlliamo $\left(-\frac{4}{5}, \frac{3}{5}\right)$: $x \lt 0$, $y \gt 0$, $\left(-\frac{4}{5}\right)^2 + \left(\frac{3}{5}\right)^2 = \frac{16+9}{25} = 1$, e $\frac{y}{x} = \frac{3/5}{-4/5} = -\frac{3}{4}$.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> ha $\tan\alpha = -\frac{3}{4}$ ma si trova nel IV quadrante ($x \gt 0, y \lt 0$).</li>
    <li><strong>C:</strong> sta nel II quadrante e sulla circonferenza, ma scambia seno e coseno ($\tan\alpha = -\frac{4}{3}$).</li>
    <li><strong>D:</strong> non sta sulla circonferenza goniometrica ($x^2+y^2 = 25 \neq 1$).</li>
    <li><strong>E:</strong> sta nel III quadrante ($\tan\alpha = +\frac{3}{4}$).</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Sulla circonferenza goniometrica sia $P_\alpha$ il punto associato all'angolo $\alpha = 2\text{ rad}$. Quale delle seguenti affermazioni è <strong>vera</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`$\sin 2 \gt 0$ e $\cos 2 \gt 0$` },
        { label: "B", text: String.raw`$\sin 2 \lt 0$ e $\cos 2 \lt 0$` },
        { label: "C", text: String.raw`$\sin 2 \gt 0$, $\cos 2 \lt 0$ e $\tan 2 \lt 0$` },
        { label: "D", text: String.raw`$\sin 2 \lt 0$, $\cos 2 \gt 0$ e $\tan 2 \lt 0$` },
        { label: "E", text: String.raw`$\sin 2 \gt 0$, $\cos 2 \lt 0$ e $\tan 2 \gt 0$` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Poiché $\frac{\pi}{2} \approx 1{,}57$ e $\pi \approx 3{,}14$, si ha $\frac{\pi}{2} \lt 2 \lt \pi$ (circa $114{,}6^\circ$). Pertanto il punto $P_2$ appartiene al <strong>II quadrante</strong>, dove l'ordinata è positiva ($\sin 2 \gt 0$), l'ascissa è negativa ($\cos 2 \lt 0$) e il loro rapporto è negativo ($\tan 2 \lt 0$).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> errore di chi interpreta $2$ come $2^\circ$ (I quadrante) anziché $2\text{ rad}$!</li>
    <li><strong>B e D:</strong> assegnano segni corrispondenti rispettivamente al III e al IV quadrante.</li>
    <li><strong>E:</strong> sbaglia la regola dei segni per il rapporto $\tan 2 = \frac{\sin 2}{\cos 2} = \frac{+}{-} = -$.</li>
  </ul>
</div>
`
    }
  ]
};
