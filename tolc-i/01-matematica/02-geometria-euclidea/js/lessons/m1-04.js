window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m1-04"] = {
  id: "m1-04",
  sections: {
    intro: String.raw`
<p>Uno dei concetti più eleganti e trasversali dell'intera matematica è il <strong>luogo geometrico</strong>: invece di descrivere una figura disegnandola, la si caratterizza come <em>l'insieme esatto di tutti e soli i punti che godono di una certa proprietà</em>. Questa prospettiva permette di collegare la geometria euclidea direttamente alla geometria analitica (rette, circonferenze, parabole, ellissi, iperboli) e ai punti notevoli dei triangoli.</p>
<p>Nel <strong>TOLC-I</strong> i luoghi geometrici compaiono sia in quesiti di logica e interpretazione geometrica («qual è il luogo dei punti del piano equidistanti da...?», spesso mescolati con la differenza tra <em>piano</em> e <em>spazio</em>!) sia in problemi di costruzione, ottimizzazione di distanze e intersezione tra due condizioni simultanee.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Comprendere il significato rigoroso della doppia inclusione («tutti e soli i punti») nella definizione di luogo geometrico.</li>
  <li>Riconoscere e applicare le proprietà di <strong>asse di un segmento</strong>, <strong>bisettrice di un angolo</strong>, <strong>circonferenza</strong> e <strong>coppia di rette parallele</strong>.</li>
  <li>Distinguere correttamente un luogo geometrico nel <em>piano</em> dal corrispondente luogo nello <em>spazio</em> (es. circonferenza vs sfera, asse vs piano asse).</li>
  <li>Determinare l'intersezione di due luoghi geometrici per individuare circocentro, incentro e punti vincolati da due condizioni metriche.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Dalle lezioni <a href="#lesson/m1-01">1.1</a>, <a href="#lesson/m1-02">1.2</a> e <a href="#lesson/m1-03">1.3</a> si richiamano il punto medio di un segmento, la bisettrice di un angolo, la distanza punto-retta, le rette perpendicolari e le rette parallele.</p>
`,
    theory: String.raw`
<h3>1. Che cosa significa «luogo geometrico»?</h3>
<p>In matematica una condizione $P(X)$ seleziona un sottoinsieme $\mathcal{L}$ dei punti del piano (o dello spazio). Dire che una certa figura $\mathcal{F}$ è il <strong>luogo geometrico</strong> dei punti che soddisfano $P$ richiede la verifica di <em>due affermazioni distinte</em> (doppia implicazione):</p>
<ol>
  <li><strong>Inclusione diretta (sufficienza):</strong> <em>ogni</em> punto appartenente a $\mathcal{F}$ soddisfa la proprietà $P$.</li>
  <li><strong>Inclusione inversa (necessità):</strong> <em>solo</em> i punti di $\mathcal{F}$ soddisfano la proprietà $P$ (cioè ogni punto che soddisfa $P$ appartiene a $\mathcal{F}$; nessun punto fuori da $\mathcal{F}$ la soddisfa).</li>
</ol>
<p>Per fare un esempio chiarificatore: il segmento $AB$ è contenuto nell'asse? No; il solo <em>punto medio</em> $M$ di $AB$ soddisfa $MA = MB$, ma non è l'intero luogo perché esistono infiniti altri punti equidistanti da $A$ e $B$.</p>

<h3>2. L'asse di un segmento</h3>
<p>Dato un segmento $AB$, la retta perpendicolare ad $AB$ passante per il suo punto medio $M$ si chiama <strong>asse del segmento</strong>. Nel piano, l'asse è il luogo geometrico di tutti e soli i punti equidistanti dagli estremi $A$ e $B$:</p>
$$P \in \text{asse}(AB) \iff \overline{PA} = \overline{PB}.$$
<p>Inoltre, l'asse divide il piano in due semipiani aperti: tutti i punti del semipiano contenente $A$ sono più vicini ad $A$ ($\overline{PA} \lt \overline{PB}$), mentre tutti i punti del semipiano contenente $B$ sono più vicini a $B$ ($\overline{PB} \lt \overline{PA}$).</p>

<h3>3. La bisettrice di un angolo (e il caso delle due rette incidenti)</h3>
<p>Dato un angolo convesso $\widehat{AVB}$, la sua <strong>bisettrice</strong> è la semiretta uscente da $V$ che lo divide in due angoli congruenti. Esclusa la verifica banale in $V$ (dove le distanze sono entrambe nulle), la bisettrice è il luogo geometrico dei punti <em>interni all'angolo</em> equidistanti dai due lati:</p>
$$P \in \text{bisettrice}(\widehat{AVB}) \iff d(P, \text{lato } a) = d(P, \text{lato } b).$$
<p><strong>Attenzione alla variante TOLC-I:</strong> se la domanda chiede il luogo dei punti equidistanti da <strong>due rette incidenti</strong> $r$ e $s$ (non da due semirette che formano un solo angolo!), allora il luogo è costituito dalla <strong>coppia di rette bisettrici</strong> dei quattro angoli formati da $r$ e $s$, che risultano sempre <strong>perpendicolari tra loro</strong> (poiché bisettrici di angoli adiacenti, come dimostrato nella lezione 1.2)!</p>

<h3>4. Circonferenza, cerchio e luoghi legati a rette parallele</h3>
<ul>
  <li><strong>Circonferenza</strong> di centro $O$ e raggio $r \gt 0$: luogo dei punti del piano aventi distanza <em>esattamente uguale</em> a $r$ da $O$ ($d(P, O) = r$). Il <strong>cerchio</strong> è invece il luogo definito dalla disuguaglianza $d(P, O) \le r$.</li>
  <li><strong>Distanza fissata $d \gt 0$ da una retta $r$:</strong> nel piano è costituito da una <strong>coppia di rette parallele</strong> a $r$, situate da parti opposte rispetto a $r$ alla distanza $d$ (cioè i due bordi esterni di una striscia di altezza $2d$ centrata su $r$).</li>
  <li><strong>Equidistanza da due rette parallele distinte $r \parallel s$:</strong> è l'unica retta parallela a entrambe posta esattamente a metà strada (la <em>retta mediana</em> o <em>asse della striscia</em>), distante $\frac{d(r,s)}{2}$ sia da $r$ sia da $s$.</li>
</ul>

<h3>5. Intersezione di luoghi geometrici</h3>
<p>Molti problemi geometrici chiedono di trovare i punti che soddisfano <em>contemporaneamente</em> due condizioni: la soluzione è l'<strong>intersezione</strong> dei due luoghi corrispondenti. Per esempio:</p>
<ul>
  <li>I punti equidistanti da tre punti non allineati $A, B, C$ si trovano intersecando l'asse di $AB$ e l'asse di $BC$. Tale punto unico è il <strong>circocentro</strong> del triangolo $ABC$ (centro della circonferenza circoscritta).</li>
  <li>I punti interni a un triangolo $ABC$ equidistanti dai tre lati si trovano intersecando le bisettrici degli angoli in $A$ e in $B$. Tale punto unico è l'<strong>incentro</strong> (centro della circonferenza inscritta).</li>
</ul>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Luogo geometrico</div>
  <p>Si definisce <strong>luogo geometrico</strong> di una proprietà $\mathcal{P}$ l'insieme $\mathcal{L} = \{X \mid X \text{ soddisfa } \mathcal{P}\}$ costituito da <strong>tutti e soli</strong> i punti (del piano o dello spazio, a seconda del contesto) che godono di quella proprietà.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Asse di un segmento</div>
  <p>L'<strong>asse</strong> di un segmento $AB$ (con $A \neq B$) nel piano è la retta perpendicolare ad $AB$ passante per il suo punto medio $M$. È il luogo dei punti del piano equidistanti da $A$ e da $B$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Bisettrice come luogo geometrico</div>
  <p>La <strong>bisettrice</strong> di un angolo convesso $\widehat{AVB}$ è il luogo geometrico dei punti dell'angolo equidistanti dalle semirette $VA$ e $VB$ (intesi come rette supporto quando il piede cade sul lato). Per due rette incidenti $r$ e $s$, il luogo dei punti equidistanti da $r$ e $s$ è l'unione di <strong>due rette perpendicolari</strong> (le bisettrici dei quattro angoli formati).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Circonferenza e luoghi paralleli</div>
  <ul>
    <li>La <strong>circonferenza</strong> $\mathcal{C}(O, r)$ è il luogo dei punti del piano la cui distanza dal punto fisso $O$ (centro) è uguale alla costante positiva $r$ (raggio).</li>
    <li>L'<strong>asse di una striscia</strong> delimitata da due rette parallele distinte $r, s$ è la retta parallela a entrambe ed equidistante da esse.</li>
  </ul>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Caratterizzazioni formali dei principali luoghi nel piano</div>
  $$\begin{aligned}
  \text{Asse di } AB: &\quad \{P \in \pi \mid \overline{PA} = \overline{PB}\} \\
  \text{Bisettrice di } \widehat{AVB}: &\quad \{P \in \widehat{AVB} \mid d(P, a) = d(P, b)\} \\
  \text{Circonferenza } (O, r): &\quad \{P \in \pi \mid \overline{PO} = r\} \qquad (r \gt 0) \\
  \text{Distanza } d \text{ da retta } r: &\quad \{P \in \pi \mid d(P, r) = d\} = r_1 \cup r_2 \quad (r_1 \parallel r \parallel r_2) \\
  \text{Equidist. da } r \parallel s: &\quad \{P \in \pi \mid d(P, r) = d(P, s)\} = m \quad \left(d(m,r)=d(m,s)=\tfrac{d(r,s)}{2}\right)
  \end{aligned}$$
  <p><em>Casi degeneri:</em> per la circonferenza, se $r = 0$ il luogo si riduce al solo punto $\{O\}$; se $r \lt 0$ il luogo è l'insieme vuoto $\varnothing$. Per $d = 0$ da una retta $r$, la coppia di parallele collassa nella sola retta $r$.</p>
</div>

<div class="formula-box">
  <div class="formula-box-title">Equazione cartesiana anticipata (ponte con Geometria analitica)</div>
  <p>Nel piano cartesiano, con $A(x_A, y_A)$, $B(x_B, y_B)$ e $O(x_0, y_0)$:</p>
  <ul>
    <li><strong>Circonferenza:</strong> $(x - x_0)^2 + (y - y_0)^2 = r^2$ (traduzione algebrica di $\overline{PO}^2 = r^2$).</li>
    <li><strong>Asse di $AB$:</strong> $(x - x_A)^2 + (y - y_A)^2 = (x - x_B)^2 + (y - y_B)^2$ (i termini quadratici $x^2, y^2$ si elidono e resta l'equazione di una retta!).</li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Condizione metrica</th>
        <th>Luogo nel PIANO ($\mathbb{R}^2$)</th>
        <th>Luogo nello SPAZIO ($\mathbb{R}^3$)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Distanza fissa $r \gt 0$ da un punto $O$</td>
        <td><strong>Circonferenza</strong> di centro $O$ e raggio $r$</td>
        <td><strong>Superficie sferica</strong> di centro $O$ e raggio $r$</td>
      </tr>
      <tr>
        <td>Equidistanza da due punti distinti $A, B$</td>
        <td><strong>Retta</strong> (asse del segmento $AB$)</td>
        <td><strong>Piano</strong> (piano asse $\perp AB$ per il punto medio $M$)</td>
      </tr>
      <tr>
        <td>Distanza fissa $d \gt 0$ da una retta $r$</td>
        <td><strong>Coppia di rette parallele</strong> a $r$</td>
        <td><strong>Superficie cilindrica</strong> circolare retta di asse $r$ e raggio $d$</td>
      </tr>
      <tr>
        <td>Equidistanza da due rette parallele $r, s$</td>
        <td><strong>Una retta</strong> parallela intermedia</td>
        <td><strong>Un piano</strong> parallelo alle rette ed equidistante da esse</td>
      </tr>
      <tr>
        <td>Equidistanza da due rette incidenti $r, s$</td>
        <td><strong>Coppia di rette perpendicolari</strong> (bisettrici)</td>
        <td><strong>Coppia di piani perpendicolari</strong> contenenti le bisettrici e $\perp$ al piano di $r, s$</td>
      </tr>
      <tr>
        <td>Distanza fissa $d \gt 0$ da un piano $\alpha$</td>
        <td>— (non applicabile in 2D)</td>
        <td><strong>Coppia di piani paralleli</strong> ad $\alpha$ a distanza $d$</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Caratterizzazione completa dell'asse di un segmento</div>
  <p>Sia $a$ l'asse del segmento $AB$, cioè la retta passante per il punto medio $M$ e perpendicolare ad $AB$. Dobbiamo dimostrare le due implicazioni.</p>
  <ol>
    <li><strong>Diretta ($P \in a \implies \overline{PA} = \overline{PB}$):</strong> se $P = M$, allora $\overline{MA} = \overline{MB}$ per definizione di punto medio. Se $P \neq M$, consideriamo i due triangoli rettangoli $AMP$ e $BMP$: hanno il cateto $PM$ in comune, i cateti $\overline{AM} = \overline{MB}$ congruenti e gli angoli compresi $\widehat{AMP} = \widehat{BMP} = 90^\circ$. Per il primo criterio di congruenza (LAL) sono congruenti, quindi le loro ipotenuse sono congruenti: $\overline{PA} = \overline{PB}$.</li>
    <li><strong>Inversa ($\overline{PA} = \overline{PB} \implies P \in a$):</strong> se $P$ appartiene alla retta $AB$ e $\overline{PA} = \overline{PB}$, allora $P = M \in a$. Se $P$ non appartiene ad $AB$, il triangolo $PAB$ è isoscele con base $AB$; la mediana $PM$ condotta dal vertice al punto medio della base è anche altezza, quindi $PM \perp AB$. Per l'unicità della perpendicolare ad $AB$ passante per $M$, il punto $P$ giace sull'asse $a$. $\square$</li>
  </ol>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Caratterizzazione della bisettrice di un angolo</div>
  <p>Sia $\widehat{AVB}$ un angolo convesso e $b$ la sua bisettrice. Per ogni punto $P$ interno all'angolo, siano $H$ e $K$ le proiezioni ortogonali di $P$ sui lati $VA$ e $VB$ (sicché $d(P, VA) = \overline{PH}$ e $d(P, VB) = \overline{PK}$).</p>
  <ol>
    <li><strong>Diretta ($P \in b \implies \overline{PH} = \overline{PK}$):</strong> i triangoli rettangoli $VHP$ e $VKP$ hanno l'ipotenusa $VP$ in comune e gli angoli acuti in $V$ congruenti ($\widehat{HVP} = \widehat{KVP}$ perché $b$ è bisettrice). Di conseguenza anche gli angoli in $P$ sono congruenti ($\widehat{VPH} = \widehat{VPK}$). Per il secondo criterio (ALA) i due triangoli sono congruenti, da cui $\overline{PH} = \overline{PK}$.</li>
    <li><strong>Inversa ($\overline{PH} = \overline{PK} \implies P \in b$):</strong> i triangoli rettangoli $VHP$ e $VKP$ hanno l'ipotenusa $VP$ in comune e un cateto congruente ($\overline{PH} = \overline{PK}$). Per il teorema di Pitagora hanno congruenti anche i secondi cateti $\overline{VH} = \overline{VK}$, quindi sono congruenti (LLL). Ne segue $\widehat{HVP} = \widehat{KVP}$, cioè $P$ appartiene alla bisettrice $b$. $\square$</li>
  </ol>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Individuare il punto di intersezione tra un asse e una retta</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Due paesi $A$ e $B$ distano $12\text{ km}$ in linea d'aria. Una linea ferroviaria rettilinea $r$ corre parallela alla congiungente $AB$ a una distanza di $4\text{ km}$ da essa. Quanti punti della ferrovia $r$ sono equidistanti da $A$ e da $B$, e quanto distano da ciascuno dei due paesi?</p>
    <ol class="step-list">
      <li><strong>Traduzione in intersezione di luoghi:</strong> il punto $P$ cercato deve appartenere contemporaneamente all'<strong>asse $a$ di $AB$</strong> (equidistanza da $A$ e $B$) e alla retta $r$.</li>
      <li><strong>Posizione reciproca di $a$ e $r$:</strong> poiché $a \perp AB$ e $r \parallel AB$, segue che $a \perp r$. Due rette perpendicolari si intersecano in <strong>un solo punto</strong> $P$.</li>
      <li><strong>Calcolo della distanza $\overline{PA} = \overline{PB}$:</strong> detto $M$ il punto medio di $AB$, si ha $\overline{AM} = \frac{12}{2} = 6\text{ km}$ e $\overline{PM} = d(r, AB) = 4\text{ km}$. Nel triangolo rettangolo $AMP$:
      $$\overline{PA} = \sqrt{\overline{AM}^2 + \overline{PM}^2} = \sqrt{6^2 + 4^2} = \sqrt{36 + 16} = \sqrt{52} = 2\sqrt{13}\text{ km} \approx 7{,}21\text{ km}.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Numero di punti che soddisfano due condizioni metriche</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Nel piano sono assegnati una retta $r$ e un punto $O$ che dista $5\text{ cm}$ da $r$. Quanti sono i punti del piano che distano contemporaneamente $3\text{ cm}$ da $O$ e $2\text{ cm}$ da $r$?</p>
    <ol class="step-list">
      <li><strong>Primo luogo ($\mathcal{L}_1$):</strong> i punti a distanza $3\text{ cm}$ da $O$ formano la circonferenza $\mathcal{C}(O, 3)$.</li>
      <li><strong>Secondo luogo ($\mathcal{L}_2$):</strong> i punti a distanza $2\text{ cm}$ da $r$ formano due rette parallele $r_1$ e $r_2$ poste da parti opposte rispetto a $r$.</li>
      <li><strong>Distanza di $O$ da $r_1$ e $r_2$:</strong> supponiamo $r_1$ sia dal <em>medesimo lato</em> di $O$ rispetto a $r$, e $r_2$ dal lato opposto. Allora:
        <ul>
          <li>$d(O, r_1) = |5 - 2| = 3\text{ cm}$: esattamente uguale al raggio di $\mathcal{C}$! Quindi $r_1$ è <strong>tangente</strong> alla circonferenza ($1$ punto di intersezione).</li>
          <li>$d(O, r_2) = 5 + 2 = 7\text{ cm} \gt 3\text{ cm}$: quindi $r_2$ è <strong>esterna</strong> alla circonferenza ($0$ punti di intersezione).</li>
        </ul>
      </li>
      <li><strong>Conclusione:</strong> esiste esattamente <strong>$1$ solo punto</strong> (il piede della perpendicolare condotta da $O$ verso $r$, distante $3\text{ cm}$ da $O$ e $2\text{ cm}$ da $r$).</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Luogo dei vertici di triangoli con base fissa e perimetro o altezza assegnati</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Nel piano è dato un segmento $AB$ di lunghezza $6\text{ cm}$. Qual è il luogo geometrico dei punti $P$ del piano (non allineati con $A$ e $B$) tali che il triangolo $ABP$ abbia area pari a $12\text{ cm}^2$?</p>
    <ol class="step-list">
      <li><strong>Formula dell'area con base fissa $AB$:</strong> $\mathcal{A} = \dfrac{\overline{AB} \cdot h}{2}$, dove $h = d(P, \text{retta } AB)$ è la distanza del punto $P$ dalla retta supporto del segmento $AB$.</li>
      <li><strong>Ricavo della distanza costante $h$:</strong>
      $$12 = \frac{6 \cdot h}{2} \implies 12 = 3h \implies h = 4\text{ cm}.$$</li>
      <li><strong>Identificazione del luogo:</strong> il problema equivale a cercare tutti i punti $P$ del piano che distano esattamente $4\text{ cm}$ dalla retta $AB$.</li>
      <li><strong>Conclusione:</strong> poiché $P$ può trovarsi nell'uno o nell'altro dei due semipiani individuati dalla retta $AB$, il luogo geometrico è la <strong>coppia di rette parallele</strong> alla retta $AB$, poste da parti opposte a distanza $4\text{ cm}$ da essa. (Nota: nessun punto di tali rette è allineato con $A$ e $B$, quindi non occorre escludere alcun punto.)</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 700 225" width="700" height="225" role="img" aria-label="Asse di un segmento AB e bisettrice di un angolo AVB come luoghi geometrici">
    <!-- Left panel: Perpendicular bisector -->
    <rect x="16" y="16" width="320" height="193" rx="10" fill="#161b22" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="176" y="40" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#e6edf3" text-anchor="middle">Asse del segmento AB</text>
    <!-- AB segment -->
    <line x1="86" y1="146" x2="266" y2="146" stroke="#c9d1d9" stroke-width="2.6"></line>
    <!-- Perpendicular bisector a -->
    <line x1="176" y1="54" x2="176" y2="180" stroke="#39c5cf" stroke-width="2.4" stroke-dasharray="6,4"></line>
    <!-- Right angle at M -->
    <polyline points="176,134 188,134 188,146" fill="none" stroke="#39c5cf" stroke-width="1.8"></polyline>
    <!-- Triangle PAB -->
    <line x1="176" y1="74" x2="86" y2="146" stroke="#58a6ff" stroke-width="2"></line>
    <line x1="176" y1="74" x2="266" y2="146" stroke="#58a6ff" stroke-width="2"></line>
    <!-- Tick marks AM = MB -->
    <line x1="131" y1="140" x2="131" y2="152" stroke="#e6edf3" stroke-width="1.6"></line>
    <line x1="221" y1="140" x2="221" y2="152" stroke="#e6edf3" stroke-width="1.6"></line>
    <!-- Points -->
    <circle cx="86" cy="146" r="4.5" fill="#e6edf3"></circle>
    <circle cx="266" cy="146" r="4.5" fill="#e6edf3"></circle>
    <circle cx="176" cy="146" r="4" fill="#39c5cf"></circle>
    <circle cx="176" cy="74" r="5" fill="#e3b341"></circle>
    <g font-family="system-ui, sans-serif" font-size="12.5" font-weight="700">
      <text x="72" y="162" fill="#e6edf3">A</text>
      <text x="272" y="162" fill="#e6edf3">B</text>
      <text x="163" y="163" fill="#39c5cf">M</text>
      <text x="187" y="70" fill="#e3b341">P</text>
      <text x="184" y="176" fill="#39c5cf" font-size="11.5">a (asse)</text>
      <text x="115" y="102" fill="#58a6ff" font-size="11.5">PA</text>
      <text x="226" y="102" fill="#58a6ff" font-size="11.5">PB</text>
    </g>
    <text x="176" y="196" font-family="system-ui, sans-serif" font-size="12" fill="#9aa4b2" text-anchor="middle">P ∈ asse(AB) ⇔ PA = PB</text>

    <!-- Right panel: Angle bisector -->
    <rect x="364" y="16" width="320" height="193" rx="10" fill="#161b22" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="524" y="40" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#e6edf3" text-anchor="middle">Bisettrice dell'angolo AV̂B</text>
    <!-- Vertex V(406, 152), side a along horizontal, side b at 52 deg up -->
    <!-- b endpoint: x = 406 + 170*0.616 = 511, y = 152 - 170*0.788 = 18 -->
    <!-- Adjusted b endpoint at 48 deg: cos=0.669, sin=0.743 -> L=140 -> (500, 48) wait keep below title: L=130 -> (493,55) -->
    <!-- Better: V(406, 156), side a at 0 deg (406,156)-(654,156), side b at 44 deg (406,156)-(595,-?) No: cos44=0.719, sin44=0.695 -> L=145 -> (510,55) -->
    <!-- Bisector at 22 deg: cos22=0.927, sin22=0.375; take VP = 172 -> P = (406+159, 156-64) = (565, 92) -->
    <!-- Projection H on side a: (565, 156); distance PH = 64 -->
    <!-- Projection K on side b (dir u=(0.719,-0.695)): dot((159,-64), u) = 114.3+44.5 = 158.8 -> K = (406+114.2, 156-110.4) = (520, 46) wait keep inside box! Use angle 40 deg & shorter VP -->
    <!-- V(406,158), side a: (652,158), side b (40 deg, cos=0.766, sin=0.643), L=158 -> (527, 56) -->
    <!-- Bisector 20 deg (cos=0.940, sin=0.342), VP=155 -> P(552, 105) -->
    <!-- H=(552, 158), PH=53 -->
    <!-- K: dot((146,-53),(0.766,-0.643)) = 111.8+34.1 = 145.9 -> K=(406+111.7, 158-93.8) = (518, 64) -->
    <line x1="406" y1="158" x2="652" y2="158" stroke="#c9d1d9" stroke-width="2.4"></line>
    <line x1="406" y1="158" x2="540" y2="46" stroke="#c9d1d9" stroke-width="2.4"></line>
    <!-- Bisector -->
    <line x1="406" y1="158" x2="634" y2="75" stroke="#3fb950" stroke-width="2.3" stroke-dasharray="6,4"></line>
    <!-- Perpendiculars PH and PK -->
    <line x1="552" y1="105" x2="552" y2="158" stroke="#f78166" stroke-width="2.2"></line>
    <line x1="552" y1="105" x2="518" y2="64" stroke="#f78166" stroke-width="2.2"></line>
    <!-- Right angle markers at H and K -->
    <polyline points="552,148 562,148 562,158" fill="none" stroke="#f78166" stroke-width="1.5"></polyline>
    <polyline points="510,70 516,78 524,71" fill="none" stroke="#f78166" stroke-width="1.5"></polyline>
    <!-- Equal angle arcs -->
    <path d="M 448,158 A 42,42 0 0 0 445,144" fill="none" stroke="#3fb950" stroke-width="1.6"></path>
    <path d="M 445,144 A 42,42 0 0 0 438,131" fill="none" stroke="#3fb950" stroke-width="1.6"></path>
    <!-- Points -->
    <circle cx="406" cy="158" r="4.5" fill="#e6edf3"></circle>
    <circle cx="552" cy="105" r="5" fill="#e3b341"></circle>
    <circle cx="552" cy="158" r="3.8" fill="#f78166"></circle>
    <circle cx="518" cy="64" r="3.8" fill="#f78166"></circle>
    <g font-family="system-ui, sans-serif" font-size="12.5" font-weight="700">
      <text x="391" y="168" fill="#e6edf3">V</text>
      <text x="559" y="99" fill="#e3b341">P</text>
      <text x="552" y="175" fill="#f78166" text-anchor="middle">H</text>
      <text x="502" y="61" fill="#f78166">K</text>
      <text x="640" y="75" fill="#3fb950" font-size="11.5">b</text>
      <text x="559" y="135" fill="#f78166" font-size="11">d</text>
      <text x="537" y="84" fill="#f78166" font-size="11">d</text>
    </g>
    <text x="524" y="196" font-family="system-ui, sans-serif" font-size="12" fill="#9aa4b2" text-anchor="middle">P ∈ b ⇔ d(P, VA) = d(P, VB)  (PH = PK)</text>
  </svg>
  <div class="visual-caption">Figura 1 — I due luoghi geometrici fondamentali basati sulla congruenza: l'asse del segmento (equidistanza da due punti) e la bisettrice (equidistanza da due semirette).</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 700 185" width="700" height="185" role="img" aria-label="Intersezione tra una circonferenza e la coppia di rette parallele a distanza d da r">
    <!-- Line r -->
    <line x1="70" y1="142" x2="630" y2="142" stroke="#c9d1d9" stroke-width="2.2"></line>
    <text x="82" y="158" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3">r</text>
    <!-- r1 at y=110 (dist 2cm -> 32px, scale 16px = 1cm) -->
    <line x1="70" y1="110" x2="630" y2="110" stroke="#39c5cf" stroke-width="2" stroke-dasharray="6,4"></line>
    <text x="82" y="103" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#39c5cf">r₁ (dist. 2 cm da r)</text>
    <!-- r2 at y=174 (dist 2cm below r) -->
    <line x1="70" y1="174" x2="630" y2="174" stroke="#39c5cf" stroke-width="1.6" stroke-dasharray="6,4" opacity="0.65"></line>
    <text x="82" y="168" font-family="system-ui, sans-serif" font-size="11.5" fill="#39c5cf" opacity="0.8">r₂ (esterna al cerchio)</text>
    <!-- Center O at (360, 62), dist(O, r) = 80px = 5cm -->
    <!-- Circle radius = 48px = 3cm -> bottom of circle at y = 62+48 = 110 (TANGENT to r1!) -->
    <circle cx="360" cy="62" r="48" fill="#58a6ff" fill-opacity="0.12" stroke="#58a6ff" stroke-width="2.4"></circle>
    <circle cx="360" cy="62" r="4.5" fill="#58a6ff"></circle>
    <text x="372" y="59" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#58a6ff">O  (R = 3 cm)</text>
    <!-- Vertical perpendicular line from O to r -->
    <line x1="360" y1="62" x2="360" y2="142" stroke="#9aa4b2" stroke-width="1.4" stroke-dasharray="3,3"></line>
    <!-- Unique intersection point P(360, 110) -->
    <circle cx="360" cy="110" r="6" fill="#3fb950"></circle>
    <text x="374" y="126" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#3fb950">P (unica soluzione)</text>
    <!-- Dimension callout on right -->
    <line x1="480" y1="62" x2="480" y2="142" stroke="#e3b341" stroke-width="1.6"></line>
    <line x1="474" y1="62" x2="486" y2="62" stroke="#e3b341" stroke-width="1.6"></line>
    <line x1="474" y1="142" x2="486" y2="142" stroke="#e3b341" stroke-width="1.6"></line>
    <text x="492" y="106" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e3b341">d(O, r) = 5 cm</text>
  </svg>
  <div class="visual-caption">Figura 2 — Rappresentazione in scala dell'Esempio 2: la circonferenza $\mathcal{C}(O, 3)$ risulta tangente alla retta parallela superiore $r_1$ in un unico punto $P$ e disgiunta da $r_2$.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Dimenticare una delle due rette parallele (luogo di distanza costante da $r$)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «I punti che distano $4\text{ cm}$ da una retta $r$ formano una retta parallela a $r$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> si considera uno solo dei due semipiani individuati da $r$, dimenticando che esistono punti alla stessa distanza $4\text{ cm}$ anche dall'altra parte!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> nel piano, il luogo dei punti a distanza fissata $d \gt 0$ da $r$ è sempre una <strong>coppia di rette parallele</strong> a $r$ (simmetriche rispetto a $r$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Rispondere con il luogo del piano quando il testo dice «nello spazio»</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Il luogo dei punti dello <em>spazio</em> equidistanti da due punti $A$ e $B$ è l'asse del segmento $AB$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> l'asse è solo una retta; nello spazio esistono interi piani di punti che soddisfano $\overline{PA} = \overline{PB}$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> leggi sempre le parole <em>«del piano»</em> vs <em>«dello spazio»</em>. Nello spazio, l'equidistanza da due punti è un <strong>piano</strong> perpendicolare ad $AB$ nel punto medio.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Fornire una sola bisettrice per due rette incidenti</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «I punti equidistanti da due rette incidenti $r$ e $s$ stanno su un'unica retta bisettrice».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> due rette incidenti formano quattro angoli (due acuti e due ottusi). Anche i punti appartenenti alle bisettrici degli angoli ottusi sono equidistanti da $r$ e $s$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> per un <em>angolo</em> (due semirette) il luogo è <strong>una semiretta</strong> bisettrice; per <em>due rette incidenti</em> il luogo è la <strong>coppia di rette perpendicolari</strong> bisettrici.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere circonferenza e cerchio</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Il luogo dei punti del piano che distano al massimo $5\text{ cm}$ da $O$ è la circonferenza di raggio $5\text{ cm}$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> «al massimo» traduce la disuguaglianza $\overline{PO} \le 5$, che include tutti i punti interni oltre al bordo.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $\overline{PO} = r$ è la <strong>circonferenza</strong> (solo bordo); $\overline{PO} \lt r$ è il <strong>cerchio aperto</strong>; $\overline{PO} \le r$ è il <strong>cerchio chiuso</strong>.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>Un <strong>luogo geometrico</strong> raccoglie <em>tutti e soli</em> i punti che soddisfano una data proprietà (doppia implicazione).</li>
    <li>Nel piano: equidistanza da $A, B$ $\Rightarrow$ <strong>asse</strong> di $AB$; equidistanza dai lati di un angolo $\Rightarrow$ <strong>bisettrice</strong> (semiretta); da due rette incidenti $\Rightarrow$ <strong>due rette perpendicolari</strong>.</li>
    <li>Nel piano: distanza $r \gt 0$ da $O$ $\Rightarrow$ <strong>circonferenza</strong>; distanza $\le r$ $\Rightarrow$ <strong>cerchio</strong>; distanza $d \gt 0$ da una retta $r$ $\Rightarrow$ <strong>coppia di parallele</strong>.</li>
    <li>Nello spazio i luoghi aumentano di una dimensione: punto fisso $\to$ <strong>sfera</strong>; coppia di punti $\to$ <strong>piano asse</strong>; retta fissa $\to$ <strong>superficie cilindrica</strong>.</li>
    <li>I problemi con due condizioni simultanee si risolvono come <strong>intersezione di due luoghi</strong> (es. assi $\to$ circocentro, bisettrici $\to$ incentro).</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Nel piano sono assegnate due rette parallele distinte $r$ e $s$ la cui distanza reciproca è $10\text{ cm}$. Descrivi con precisione i seguenti luoghi geometrici:</p><ol><li>$\mathcal{L}_1$: punti equidistanti da $r$ e da $s$.</li><li>$\mathcal{L}_2$: punti che distano $2\text{ cm}$ da $r$ e $8\text{ cm}$ da $s$.</li></ol>`,
      answer: String.raw`$\mathcal{L}_1$ è la retta parallela intermedia a $5\text{ cm}$ da $r$ e $s$; $\mathcal{L}_2$ è una sola retta parallela interna alla striscia, a $2\text{ cm}$ da $r$ (e $8\text{ cm}$ da $s$).`,
      solution: String.raw`
<ol>
  <li><strong>$\mathcal{L}_1$:</strong> poiché $r \parallel s$ con distanza $10\text{ cm}$, l'unico insieme di punti equidistanti da entrambe è la retta parallela $m$ posta internamente alla striscia, alla distanza $\frac{10}{2} = 5\text{ cm}$ sia da $r$ sia da $s$.</li>
  <li><strong>$\mathcal{L}_2$:</strong> i punti a $2\text{ cm}$ da $r$ sono due parallele: una <em>interna</em> alla striscia (che dista $10 - 2 = 8\text{ cm}$ da $s$) e una <em>esterna</em> alla striscia (che dista $10 + 2 = 12\text{ cm}$ da $s$). Poiché è richiesto che distino $8\text{ cm}$ da $s$, resta soltanto la retta parallela interna.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Un segmento $AB$ ha lunghezza $8\text{ cm}$. Considera un punto $P$ del piano tale che $\overline{PA} = \overline{PB} = 5\text{ cm}$. Su quale luogo geometrico giace $P$? Quanti punti $P$ del piano soddisfano queste condizioni e quanto distano dal segmento $AB$?</p>`,
      answer: String.raw`$P$ giace sull'intersezione tra l'asse di $AB$ e la circonferenza $\mathcal{C}(A,5)$; esistono $2$ punti, ciascuno distante $3\text{ cm}$ da $AB$.`,
      solution: String.raw`
<ol>
  <li>La condizione $\overline{PA} = \overline{PB}$ colloca $P$ sull'<strong>asse $a$</strong> del segmento $AB$ (che passa per il punto medio $M$, con $\overline{AM} = 4\text{ cm}$).</li>
  <li>La condizione $\overline{PA} = 5\text{ cm}$ colloca $P$ sulla circonferenza di centro $A$ e raggio $5\text{ cm}$.</li>
  <li>Poiché la distanza di $A$ dall'asse $a$ è $\overline{AM} = 4\text{ cm} \lt 5\text{ cm}$, l'asse taglia la circonferenza in <strong>$2$ punti distinti</strong> $P_1, P_2$, simmetrici rispetto ad $AB$.</li>
  <li>Per il teorema di Pitagora nel triangolo rettangolo $AMP_1$: $\overline{P_1M} = \sqrt{5^2 - 4^2} = \sqrt{25 - 16} = \sqrt{9} = 3\text{ cm}$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Nel piano sono assegnati due punti distinti $A$ e $B$ con $\overline{AB} = 10\text{ cm}$. Qual è il numero di punti $P$ del piano che soddisfano contemporaneamente $\overline{PA} = 6\text{ cm}$ e $\overline{PB} = 4\text{ cm}$? E se invece fosse $\overline{PA} = 6\text{ cm}$ e $\overline{PB} = 3\text{ cm}$?</p>`,
      answer: String.raw`Nel primo caso $1$ punto (sul segmento $AB$); nel secondo caso $0$ punti (insieme vuoto $\varnothing$).`,
      solution: String.raw`
<p>In entrambi i casi dobbiamo intersecare due circonferenze $\mathcal{C}_1(A, r_1)$ e $\mathcal{C}_2(B, r_2)$ con distanza tra i centri $d = \overline{AB} = 10\text{ cm}$:</p>
<ol>
  <li><strong>Caso 1 ($r_1 = 6$, $r_2 = 4$):</strong> la somma dei raggi è $r_1 + r_2 = 6 + 4 = 10 = d$. Le due circonferenze sono <strong>tangenti esternamente</strong> e si incontrano in esattamente <strong>$1$ punto</strong>, situato sul segmento $AB$ a $6\text{ cm}$ da $A$ e $4\text{ cm}$ da $B$.</li>
  <li><strong>Caso 2 ($r_1 = 6$, $r_2 = 3$):</strong> la somma dei raggi è $r_1 + r_2 = 9 \lt 10 = d$. Per la disuguaglianza triangolare non può esistere alcun punto $P$ tale che $\overline{PA} + \overline{PB} = 9 \lt \overline{AB} = 10$: le circonferenze sono esterne e l'intersezione è <strong>vuota ($0$ punti)</strong>.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un triangolo $ABC$ è isoscele con base $BC$ e vertice $A$. Dimostra che il luogo dei punti del piano equidistanti da $B$ e da $C$ passa per $A$ e contiene sia l'incentro sia il circocentro del triangolo $ABC$.</p>`,
      answer: String.raw`Dimostrazione completata tramite le proprietà dell'asse della base $BC$.`,
      solution: String.raw`
<ol>
  <li>Il luogo dei punti equidistanti da $B$ e da $C$ è l'<strong>asse $a$</strong> del segmento $BC$.</li>
  <li>Poiché il triangolo $ABC$ è isoscele su base $BC$, si ha $\overline{AB} = \overline{AC}$, quindi per la proprietà inversa dell'asse il vertice $A$ appartiene ad $a$.</li>
  <li>Il <strong>circocentro</strong> $O$ è equidistante dai tre vertici ($\overline{OA} = \overline{OB} = \overline{OC}$); in particolare $\overline{OB} = \overline{OC}$, dunque $O \in a$.</li>
  <li>La retta $a$ passante per $A$ e per il punto medio $M$ di $BC$ è mediana relativa alla base di un triangolo isoscele, quindi coincide anche con la <strong>bisettrice</strong> dell'angolo al vertice $\widehat{BAC}$. Poiché l'<strong>incentro</strong> $I$ appartiene a tutte e tre le bisettrici, appartiene in particolare a quella di $\widehat{BAC}$, cioè $I \in a$. $\square$</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Nello <strong>spazio tridimensionale</strong>, qual è il luogo geometrico dei punti che hanno la stessa distanza da due punti distinti $A$ e $B$ e contemporaneamente distano $R$ da un punto $M$, dove $M$ è il punto medio di $AB$ (con $R \gt 0$)?</p>`,
      options: [
        { label: "A", text: String.raw`Una coppia di punti simmetrici rispetto a $M$` },
        { label: "B", text: String.raw`Una superficie cilindrica di asse $AB$` },
        { label: "C", text: String.raw`Una circonferenza di centro $M$ e raggio $R$` },
        { label: "D", text: String.raw`Una superficie sferica di centro $M$ e raggio $R$` },
        { label: "E", text: String.raw`Un piano perpendicolare ad $AB$ passante per $M$` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Intersechiamo nello spazio $\mathbb{R}^3$ i due luoghi geometrici richiesti:</p>
<ol>
  <li><strong>Equidistanza da $A$ e $B$:</strong> nello spazio è il <strong>piano asse</strong> $\alpha$, perpendicolare al segmento $AB$ e passante per il suo punto medio $M$.</li>
  <li><strong>Distanza $R$ da $M$:</strong> nello spazio è la <strong>superficie sferica</strong> $\mathcal{S}$ di centro $M$ e raggio $R$.</li>
</ol>
<p>Poiché il piano $\alpha$ passa per il centro $M$ della sfera $\mathcal{S}$, la loro intersezione è una <strong>circonferenza massima</strong> di centro $M$ e raggio $R$ (giacente nel piano $\alpha$).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A (coppia di punti):</strong> è la risposta corretta nel <em>piano</em> $\mathbb{R}^2$ (intersezione tra retta asse e circonferenza), non nello spazio!</li>
    <li><strong>B (superficie cilindrica):</strong> è il luogo dei punti a distanza costante da una <em>retta</em>, non da due punti.</li>
    <li><strong>D (superficie sferica) ed E (piano):</strong> ciascuno rappresenta solo <em>una</em> delle due condizioni, non la loro intersezione simultanea.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Nel piano sono assegnate una circonferenza di centro $O$ e raggio $4\text{ cm}$ e una retta $r$ distante $1\text{ cm}$ da $O$. Quanti punti del piano soddisfano contemporaneamente le due condizioni: appartenere alla circonferenza e distare $3\text{ cm}$ dalla retta $r$?</p>`,
      options: [
        { label: "A", text: String.raw`$1$` },
        { label: "B", text: String.raw`$2$` },
        { label: "C", text: String.raw`$3$` },
        { label: "D", text: String.raw`$4$` },
        { label: "E", text: String.raw`Infiniti` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Dobbiamo contare i punti di intersezione tra la circonferenza $\mathcal{C}(O, 4)$ e le due rette parallele $r_1, r_2$ situate a distanza $3\text{ cm}$ da $r$ (da parti opposte rispetto a $r$):</p>
<ul>
  <li><strong>Retta $r_1$ (dallo stesso lato di $O$ rispetto a $r$):</strong> la distanza di $O$ da $r_1$ è $|1 - 3| = 2\text{ cm}$. Poiché $2 \lt 4$ (il raggio), $r_1$ è <strong>secante</strong> e taglia la circonferenza in <strong>$2$ punti</strong>.</li>
  <li><strong>Retta $r_2$ (dal lato opposto a $O$ rispetto a $r$):</strong> la distanza di $O$ da $r_2$ è $1 + 3 = 4\text{ cm}$. Poiché $4 = 4$ (il raggio), $r_2$ è <strong>tangente</strong> alla circonferenza e la incontra in <strong>$1$ solo punto</strong>.</li>
</ul>
<p>Sommando le intersezioni distinte (poiché $r_1 \parallel r_2$ non si incontrano): $2 + 1 = 3$ punti in totale.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($1$) e B ($2$):</strong> nascono dal considerare una sola delle due rette parallele ($r_2$ oppure $r_1$).</li>
    <li><strong>D ($4$):</strong> errore di chi suppone entrambe le rette secanti senza verificare che $1 + 3 = 4$ è esattamente uguale al raggio!</li>
    <li><strong>E (infiniti):</strong> falso perché una circonferenza può intersecare una retta in al più $2$ punti.</li>
  </ul>
</div>
`
    }
  ]
};
