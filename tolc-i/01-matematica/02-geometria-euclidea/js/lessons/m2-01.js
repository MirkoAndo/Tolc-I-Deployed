window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m2-01"] = {
  id: "m2-01",
  sections: {
    intro: String.raw`
<p>Il <strong>triangolo</strong> è il poligono più semplice ed è anche il blocco costitutivo di tutta la geometria piana e solida: qualunque poligono può essere scomposto in triangoli, ed è proprio la <em>rigidità</em> del triangolo (assegnati i tre lati, la forma è univocamente determinata) a renderlo insostituibile tanto in ingegneria quanto nelle dimostrazioni euclidee.</p>
<p>Nel <strong>TOLC-I</strong> i triangoli costituiscono una delle voci più frequenti dell'intera sezione Matematica: disuguaglianza triangolare («quale terna di segmenti può formare un triangolo?»), calcolo di angoli interni ed esterni, proprietà dei triangoli isosceli ed equilateri, criteri di congruenza e proprietà del <strong>baricentro</strong> ($2:1$) e del <strong>circocentro</strong> compaiono costantemente.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Classificare i triangoli in base ai lati (scaleno, isoscele, equilatero) e agli angoli (acutangolo, rettangolo, ottusangolo).</li>
  <li>Applicare la <strong>disuguaglianza triangolare</strong> per verificare l'esistenza di un triangolo e delimitare la lunghezza di un lato incognito.</li>
  <li>Padroneggiare il teorema della somma degli angoli interni ($180^\circ$) e il teorema dell'angolo esterno.</li>
  <li>Applicare correttamente i criteri di congruenza (LAL, ALA, LLL, e il criterio generalizzato) riconoscendo i falsi criteri (LLA, AAA).</li>
  <li>Distinguere altezza, mediana, bisettrice e asse e conoscere la posizione e le proprietà dei quattro <strong>punti notevoli</strong> (ortocentro, baricentro, incentro, circocentro).</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Dalle lezioni <a href="#lesson/m1-01">1.1</a>–<a href="#lesson/m1-04">1.4</a> si utilizzano segmenti e punti medi, angoli supplementari e adiacenti, rette parallele tagliate da una trasversale, asse e bisettrice come luoghi geometrici.</p>
`,
    theory: String.raw`
<h3>1. Classificazione e disuguaglianza triangolare</h3>
<p>Un triangolo è un poligono di tre lati, tre vertici e tre angoli interni. Si classifica secondo due criteri indipendenti:</p>
<ul>
  <li><strong>Per lati:</strong> <em>scaleno</em> (tre lati a due a due diversi), <em>isoscele</em> (almeno due lati congruenti; il terzo si chiama <em>base</em> e l'angolo opposto <em>angolo al vertice</em>), <em>equilatero</em> (tutti e tre i lati congruenti; è quindi un caso particolare di triangolo isoscele!).</li>
  <li><strong>Per angoli:</strong> <em>acutangolo</em> (tre angoli acuti), <em>rettangolo</em> (un angolo retto e due acuti complementari), <em>ottusangolo</em> (un angolo ottuso e due acuti). Un triangolo non può mai avere due angoli retti o ottusi, perché la somma degli angoli interni vale $180^\circ$.</li>
</ul>
<p>Non tre segmenti qualsiasi possono chiudersi a formare un triangolo: vale la <strong>disuguaglianza triangolare</strong>. Ciascun lato deve essere <em>strettamente minore</em> della somma degli altri due e <em>strettamente maggiore</em> del valore assoluto della loro differenza. Inoltre, in ogni triangolo, <strong>a lato maggiore sta opposto angolo maggiore</strong> (e viceversa).</p>

<h3>2. Angoli interni ed esterni</h3>
<p>Una conseguenza diretta del V postulato di Euclide è che la somma degli angoli interni di un qualunque triangolo piano vale sempre esattamente $180^\circ$ ($\pi\text{ rad}$). Da questo segue immediatamente il <strong>teorema dell'angolo esterno</strong>: ogni angolo esterno (adiacente a un angolo interno) è uguale alla <strong>somma dei due angoli interni non adiacenti</strong> a esso, ed è quindi strettamente maggiore di ciascuno dei due.</p>

<h3>3. Criteri di congruenza</h3>
<p>Due triangoli $ABC$ e $A'B'C'$ sono <strong>congruenti</strong> ($ABC \cong A'B'C'$) se possono essere sovrapposti tramite un movimento rigido del piano, così da avere ordinatamente congruenti tutti i $3$ lati e tutti i $3$ angoli. Per dimostrarlo non occorre verificare tutte e $6$ le uguaglianze: bastano i tre criteri classici:</p>
<ul>
  <li><strong>I criterio (LAL):</strong> due lati e l'angolo <em>compreso</em> ordinatamente congruenti.</li>
  <li><strong>II criterio (ALA):</strong> un lato e i due angoli adiacenti ordinatamente congruenti (esteso al caso <em>AAS/AAL</em>: un lato e due angoli in posizione corrispondente, perché il terzo angolo è determinato da $180^\circ - \alpha - \beta$).</li>
  <li><strong>III criterio (LLL):</strong> i tre lati ordinatamente congruenti.</li>
</ul>
<p>Nei <strong>triangoli rettangoli</strong> un angolo è già fissato ($90^\circ$), quindi bastano due elementi congruenti purché almeno uno sia un lato (ad esempio: ipotenusa e un cateto, oppure ipotenusa e un angolo acuto, oppure due cateti).</p>

<h3>4. Triangolo isoscele ed equilatero</h3>
<p>In un triangolo isoscele con base $BC$ e lati obliqui $\overline{AB} = \overline{AC}$: gli angoli alla base sono congruenti ($\hat{B} \cong \hat{C}$); inoltre l'<strong>altezza</strong>, la <strong>mediana</strong>, la <strong>bisettrice</strong> e l'<strong>asse</strong> relativi alla base <strong>coincidono</strong> in un unico segmento/retta di simmetria. In un triangolo <strong>equilatero</strong> ciò vale per tutti e tre i lati: ciascun angolo misura $60^\circ$ ($\frac{\pi}{3}\text{ rad}$) e i quattro punti notevoli coincidono in un unico punto.</p>

<h3>5. Segmenti notevoli e i quattro punti notevoli</h3>
<p>In ogni triangolo esistono quattro terne di rette/segmenti che risultano ciascuna concorrente in un unico punto:</p>
<ul>
  <li><strong>Altezze $\to$ Ortocentro ($H$):</strong> segmento perpendicolare da un vertice alla retta del lato opposto. Cade <em>interno</em> negli acutangoli, sul <em>vertice dell'angolo retto</em> nei rettangoli, <em>esterno</em> negli ottusangoli.</li>
  <li><strong>Mediane $\to$ Baricentro ($G$):</strong> segmento da un vertice al punto medio del lato opposto. È <em>sempre interno</em> e divide ogni mediana in due parti nel rapporto $2:1$ (la parte verso il vertice è il <strong>doppio</strong> di quella verso il lato).</li>
  <li><strong>Bisettrici $\to$ Incentro ($I$):</strong> semirette che dividono ciascun angolo a metà. È <em>sempre interno</em> ed è equidistante dai tre lati (centro della circonferenza inscritta).</li>
  <li><strong>Assi dei lati $\to$ Circocentro ($O$):</strong> rette perpendicolari ai lati nei loro punti medi. È equidistante dai tre vertici (centro della circonferenza circoscritta). Cade <em>interno</em> negli acutangoli, nel <em>punto medio dell'ipotenusa</em> nei rettangoli, <em>esterno</em> negli ottusangoli.</li>
</ul>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Disuguaglianza triangolare</div>
  <p>Tre numeri reali positivi $a, b, c$ possono essere le lunghezze dei lati di un triangolo non degenere <strong>se e solo se</strong> valgono tutte e tre le disuguaglianze strette: $a \lt b + c$, $b \lt a + c$ e $c \lt a + b$ (equivalentemente, preso il lato più lungo $c$, è sufficiente verificare $c \lt a + b$).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Segmenti notevoli di un triangolo</div>
  <ul>
    <li><strong>Altezza</strong> relativa a un lato: segmento di perpendicolare condotto dal vertice opposto alla retta contenente quel lato.</li>
    <li><strong>Mediana</strong> relativa a un lato: segmento che congiunge il vertice opposto con il punto medio del lato.</li>
    <li><strong>Bisettrice</strong> di un angolo interno: segmento di bisettrice compreso tra il vertice e il lato opposto.</li>
    <li><strong>Asse</strong> di un lato: retta perpendicolare al lato passante per il suo punto medio (non passa necessariamente per il vertice opposto!).</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — I quattro punti notevoli</div>
  <ul>
    <li><strong>Ortocentro ($H$):</strong> intersezione delle tre altezze.</li>
    <li><strong>Baricentro ($G$):</strong> intersezione delle tre mediane (centro di massa di una lamina triangolare omogenea).</li>
    <li><strong>Incentro ($I$):</strong> intersezione delle tre bisettrici (centro della circonferenza inscritta).</li>
    <li><strong>Circocentro ($O$):</strong> intersezione dei tre assi (centro della circonferenza circoscritta).</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Retta di Eulero (approfondimento utile)</div>
  <p>In ogni triangolo <em>non equilatero</em>, l'ortocentro $H$, il baricentro $G$ e il circocentro $O$ sono sempre <strong>allineati</strong> lungo una retta chiamata <em>retta di Eulero</em>, con il baricentro $G$ compreso tra $H$ e $O$ e tale che $\overline{HG} = 2\overline{GO}$.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Relazioni angolari fondamentali nel triangolo</div>
  $$\alpha + \beta + \gamma = 180^\circ = \pi\text{ rad}$$
  $$\alpha_{\text{est}} = \beta + \gamma \qquad (\text{quindi } \alpha_{\text{est}} \gt \beta \text{ e } \alpha_{\text{est}} \gt \gamma)$$
  <p><em>Triangolo isoscele</em> (con angolo al vertice $\gamma$ e angoli alla base $\alpha = \beta$):</p>
  $$\alpha = \beta = \frac{180^\circ - \gamma}{2} = 90^\circ - \frac{\gamma}{2}, \qquad \gamma = 180^\circ - 2\alpha$$
</div>

<div class="formula-box">
  <div class="formula-box-title">Condizione di esistenza per un lato incognito $x$</div>
  <p>Noti due lati $a$ e $b$ di un triangolo, il terzo lato $x$ deve soddisfare rigorosamente:</p>
  $$|a - b| \lt x \lt a + b$$
  <p><em>Attenzione:</em> se $x = |a - b|$ o $x = a + b$, i tre punti sono <strong>allineati</strong> (triangolo degenere di area zero), escluso nei quesiti standard di geometria.</p>
</div>

<div class="formula-box">
  <div class="formula-box-title">Proprietà metrica del baricentro $G$</div>
  <p>Se $AM_a$ è la mediana dal vertice $A$ al punto medio $M_a$ del lato $BC$:</p>
  $$\overline{AG} = \frac{2}{3}\overline{AM_a}, \qquad \overline{GM_a} = \frac{1}{3}\overline{AM_a}, \qquad \overline{AG} = 2\overline{GM_a}$$
  <p>Inoltre le tre mediane dividono il triangolo in <strong>$6$ triangolini equivalenti</strong> (tutti della stessa area $\frac{\mathcal{A}}{6}$), e le congiungenti $GA, GB, GC$ lo dividono in $3$ triangoli di area $\frac{\mathcal{A}}{3}$.</p>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Punto notevole</th>
        <th>Incontro di...</th>
        <th>Acutangolo</th>
        <th>Rettangolo</th>
        <th>Ottusangolo</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Ortocentro ($H$)</strong></td>
        <td>Altezze</td>
        <td>Interno</td>
        <td>Vertice angolo retto</td>
        <td><strong>Esterno</strong></td>
      </tr>
      <tr>
        <td><strong>Baricentro ($G$)</strong></td>
        <td>Mediane</td>
        <td>Interno</td>
        <td>Interno</td>
        <td>Interno</td>
      </tr>
      <tr>
        <td><strong>Incentro ($I$)</strong></td>
        <td>Bisettrici</td>
        <td>Interno</td>
        <td>Interno</td>
        <td>Interno</td>
      </tr>
      <tr>
        <td><strong>Circocentro ($O$)</strong></td>
        <td>Assi dei lati</td>
        <td>Interno</td>
        <td><strong>Punto medio ipotenusa</strong></td>
        <td><strong>Esterno</strong></td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Somma degli angoli interni ($\alpha + \beta + \gamma = 180^\circ$) e angolo esterno</div>
  <p>Sia $ABC$ un triangolo qualunque con angoli interni $\alpha$ (in $A$), $\beta$ (in $B$) e $\gamma$ (in $C$).</p>
  <ol>
    <li>Per il V postulato di Euclide, tracciamo l'unica retta $r$ passante per $C$ e parallela alla retta $AB$.</li>
    <li>La retta $r$ e i lati $AC$ e $BC$ formano sopra il vertice $C$ tre angoli adiacenti la cui somma è un angolo piatto ($180^\circ$): l'angolo $\alpha'$ a sinistra di $AC$, l'angolo interno $\gamma$ al centro e l'angolo $\beta'$ a destra di $BC$.</li>
    <li>Rispetto alle parallele $AB \parallel r$ tagliate dalla trasversale $AC$, gli angoli $\alpha$ e $\alpha'$ sono <strong>alterni interni</strong>, dunque $\alpha' = \alpha$.</li>
    <li>Analogamente, rispetto alla trasversale $BC$, $\beta$ e $\beta'$ sono <strong>alterni interni</strong>, dunque $\beta' = \beta$.</li>
    <li>Sostituendo nella somma dell'angolo piatto su $r$: $\alpha + \gamma + \beta = 180^\circ$.</li>
    <li>Inoltre, se $\gamma_{\text{est}}$ è l'angolo esterno in $C$, allora $\gamma_{\text{est}} = 180^\circ - \gamma = \alpha + \beta$. $\square$</li>
  </ol>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — In un triangolo isoscele gli angoli alla base sono congruenti (Pons Asinorum)</div>
  <p>Sia $ABC$ un triangolo con $\overline{AB} = \overline{AC}$.</p>
  <ol>
    <li>Tracciamo la <strong>bisettrice</strong> $AD$ dell'angolo al vertice $\widehat{BAC}$, con $D \in BC$.</li>
    <li>Confrontiamo i due triangoli $ABD$ e $ACD$: hanno $\overline{AB} = \overline{AC}$ per ipotesi, il lato $AD$ in comune e l'angolo compreso congruente ($\widehat{BAD} = \widehat{CAD}$ perché $AD$ è bisettrice).</li>
    <li>Per il <strong>primo criterio di congruenza (LAL)</strong>, si ha $ABD \cong ACD$.</li>
    <li>Da ciò seguono contemporaneamente tre risultati: $\hat{B} \cong \hat{C}$ (angoli alla base congruenti), $\overline{BD} = \overline{DC}$ ($AD$ è anche <em>mediana</em>) e $\widehat{ADB} = \widehat{ADC} = 90^\circ$ (essendo adiacenti e congruenti, quindi $AD$ è anche <em>altezza</em> e <em>asse</em>!). $\square$</li>
  </ol>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Contare i possibili triangoli con lati interi</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Due lati di un triangolo misurano $7\text{ cm}$ e $11\text{ cm}$. Quanti valori <strong>interi</strong> (in centimetri) può assumere la lunghezza del terzo lato $x$? Quale tra questi rende il triangolo isoscele?</p>
    <ol class="step-list">
      <li><strong>Disuguaglianza triangolare:</strong> deve valere $|11 - 7| \lt x \lt 11 + 7$, cioè $4 \lt x \lt 18$.</li>
      <li><strong>Conteggio dei valori interi:</strong> i valori interi strettamente compresi tra $4$ e $18$ vanno da $5$ a $17$ inclusi. Il loro numero è $17 - 5 + 1 = 13$ valori interi. (<em>Trucco rapido:</em> se $a \le b$, il numero di valori interi per il terzo lato è sempre $2a - 1$; qui $2 \times 7 - 1 = 13$!)</li>
      <li><strong>Triangoli isosceli:</strong> servono due lati uguali, quindi $x = 7$ (terna $7, 7, 11$) oppure $x = 11$ (terna $7, 11, 11$). Entrambi rientrano nell'intervallo $(4, 18)$, dunque entrambi sono validi.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Calcolo angolare con triangoli isosceli concatenati</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> In un triangolo $ABC$ con $\overline{AB} = \overline{AC}$, si sceglie un punto $D$ interno al lato $AC$ tale che $\overline{BC} = \overline{BD} = \overline{AD}$. Determina le ampiezze dei tre angoli interni di $ABC$.</p>
    <ol class="step-list">
      <li><strong>Impostazione dell'incognita:</strong> poniamo $\widehat{BAC} = x$. Poiché il triangolo $ABD$ è isoscele su base $AB$ ($\overline{AD} = \overline{BD}$), anche $\widehat{ABD} = x$.</li>
      <li><strong>Teorema dell'angolo esterno su $ABD$:</strong> l'angolo $\widehat{BDC}$ è esterno al triangolo $ABD$ in $D$, quindi vale la somma dei due angoli interni non adiacenti:
      $$\widehat{BDC} = \widehat{BAC} + \widehat{ABD} = x + x = 2x.$$</li>
      <li><strong>Triangolo $BCD$ isoscele su base $CD$ ($\overline{BC} = \overline{BD}$):</strong> ne segue $\widehat{BCD} = \widehat{BDC} = 2x$.</li>
      <li><strong>Triangolo grande $ABC$ isoscele su base $BC$ ($\overline{AB} = \overline{AC}$):</strong> anche l'angolo alla base $\widehat{ABC}$ misura $2x$!</li>
      <li><strong>Somma angoli interni in $ABC$:</strong> $x + 2x + 2x = 180^\circ \implies 5x = 180^\circ \implies x = 36^\circ$.</li>
      <li><strong>Conclusione:</strong> gli angoli interni di $ABC$ sono $36^\circ, 72^\circ, 72^\circ$ (il celebre «triangolo aureo»).</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Angolo formato dalle bisettrici di due angoli interni</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> In un triangolo qualsiasi $ABC$ l'angolo in $A$ misura $\alpha = 68^\circ$. Sia $I$ l'incentro del triangolo. Quanto misura l'angolo ottuso $\widehat{BIC}$?</p>
    <ol class="step-list">
      <li><strong>Somma degli angoli in $B$ e $C$ nel triangolo $ABC$:</strong>
      $$\beta + \gamma = 180^\circ - \alpha = 180^\circ - 68^\circ = 112^\circ.$$</li>
      <li><strong>Angoli del triangolo $BIC$:</strong> poiché $BI$ e $CI$ sono bisettrici di $\hat{B}$ e $\hat{C}$, si ha $\widehat{IBC} = \frac{\beta}{2}$ e $\widehat{ICB} = \frac{\gamma}{2}$.</li>
      <li><strong>Somma degli angoli interni in $BIC$:</strong>
      $$\widehat{BIC} = 180^\circ - \left(\frac{\beta}{2} + \frac{\gamma}{2}\right) = 180^\circ - \frac{\beta + \gamma}{2} = 180^\circ - \frac{112^\circ}{2} = 180^\circ - 56^\circ = 124^\circ.$$</li>
      <li><strong>Formula generale da fissare (molto utile nel TOLC-I!):</strong> $\widehat{BIC} = 90^\circ + \dfrac{\alpha}{2}$. Verifica: $90^\circ + \frac{68^\circ}{2} = 90^\circ + 34^\circ = 124^\circ$.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 700 235" width="700" height="235" role="img" aria-label="Dimostrazione della somma degli angoli interni di un triangolo e divisione 2:1 del baricentro">
    <!-- Left panel: Sum of interior angles = 180 -->
    <rect x="16" y="16" width="320" height="203" rx="10" fill="#161b22" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="176" y="38" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Somma degli angoli interni = 180°</text>
    <!-- Parallel line r through C(164, 72) -->
    <line x1="48" y1="72" x2="304" y2="72" stroke="#39c5cf" stroke-width="1.8" stroke-dasharray="6,4"></line>
    <!-- Triangle A(68,176), B(280,176), C(164,72) -->
    <polygon points="68,176 280,176 164,72" fill="#58a6ff" fill-opacity="0.1" stroke="#c9d1d9" stroke-width="2.2"></polygon>
    <!-- Angle highlights -->
    <path d="M 68,176 L 106,176 A 38,38 0 0 0 96,148 Z" fill="#3fb950" fill-opacity="0.28" stroke="#3fb950" stroke-width="1.5"></path>
    <path d="M 164,72 L 128,72 A 36,36 0 0 0 137,96 Z" fill="#3fb950" fill-opacity="0.28" stroke="#3fb950" stroke-width="1.5"></path>
    <path d="M 280,176 L 242,176 A 38,38 0 0 1 253,150 Z" fill="#e3b341" fill-opacity="0.28" stroke="#e3b341" stroke-width="1.5"></path>
    <path d="M 164,72 L 200,72 A 36,36 0 0 1 190,96 Z" fill="#e3b341" fill-opacity="0.28" stroke="#e3b341" stroke-width="1.5"></path>
    <path d="M 164,72 L 137,96 A 36,36 0 0 0 190,96 Z" fill="#d2a8ff" fill-opacity="0.28" stroke="#d2a8ff" stroke-width="1.5"></path>
    <g font-family="system-ui, sans-serif" font-size="12" font-weight="700">
      <text x="55" y="182" fill="#e6edf3">A</text>
      <text x="287" y="182" fill="#e6edf3">B</text>
      <text x="164" y="62" fill="#e6edf3" text-anchor="middle">C</text>
      <text x="292" y="66" fill="#39c5cf">r ∥ AB</text>
      <text x="108" y="167" fill="#3fb950">α</text>
      <text x="231" y="167" fill="#e3b341">β</text>
      <text x="115" y="88" fill="#3fb950">α</text>
      <text x="198" y="88" fill="#e3b341">β</text>
      <text x="164" y="114" fill="#d2a8ff" text-anchor="middle">γ</text>
    </g>
    <text x="176" y="203" font-family="system-ui, sans-serif" font-size="11.8" fill="#9aa4b2" text-anchor="middle">Alterni interni con r ⇒ α + γ + β = 180°</text>

    <!-- Right panel: Centroid G divides medians 2:1 -->
    <rect x="364" y="16" width="320" height="203" rx="10" fill="#161b22" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="524" y="38" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Mediane e Baricentro G (2 : 1)</text>
    <!-- Vertices: A(496, 62), B(412, 178), C(636, 178)
         Midpoints: Ma(524, 178), Mb(566, 120), Mc(454, 120)
         Centroid G = ((496+412+636)/3, (62+178+178)/3) = (514.7, 139.3) -->
    <polygon points="496,62 412,178 636,178" fill="#3fb950" fill-opacity="0.06" stroke="#c9d1d9" stroke-width="2.2"></polygon>
    <!-- Medians -->
    <line x1="496" y1="62" x2="524" y2="178" stroke="#58a6ff" stroke-width="2.2"></line>
    <line x1="412" y1="178" x2="566" y2="120" stroke="#9aa4b2" stroke-width="1.5" stroke-dasharray="4,3"></line>
    <line x1="636" y1="178" x2="454" y2="120" stroke="#9aa4b2" stroke-width="1.5" stroke-dasharray="4,3"></line>
    <!-- Highlight AG (2/3) vs GMa (1/3) -->
    <line x1="496" y1="62" x2="515" y2="139" stroke="#58a6ff" stroke-width="3.2"></line>
    <line x1="515" y1="139" x2="524" y2="178" stroke="#f78166" stroke-width="3.2"></line>
    <!-- Dots -->
    <circle cx="496" cy="62" r="4" fill="#e6edf3"></circle>
    <circle cx="412" cy="178" r="4" fill="#e6edf3"></circle>
    <circle cx="636" cy="178" r="4" fill="#e6edf3"></circle>
    <circle cx="524" cy="178" r="4" fill="#f78166"></circle>
    <circle cx="515" cy="139" r="5.5" fill="#e3b341"></circle>
    <g font-family="system-ui, sans-serif" font-size="11.5" font-weight="700">
      <text x="496" y="54" fill="#e6edf3" text-anchor="middle">A</text>
      <text x="399" y="182" fill="#e6edf3">B</text>
      <text x="642" y="182" fill="#e6edf3">C</text>
      <text x="524" y="193" fill="#f78166" text-anchor="middle">Mₐ</text>
      <text x="526" y="137" fill="#e3b341">G</text>
      <text x="478" y="106" fill="#58a6ff">2/3</text>
      <text x="492" y="164" fill="#f78166">1/3</text>
    </g>
    <text x="524" y="209" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">AG = 2 · GMₐ  (6 triangoli di area uguale A/6)</text>
  </svg>
  <div class="visual-caption">Figura 1 — A sinistra: dimostrazione euclidea di $\alpha + \beta + \gamma = 180^\circ$. A destra: il baricentro $G$ divide ogni mediana nel rapporto $2:1$ (la parte più lunga è sempre verso il vertice).</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Accettare la disuguaglianza triangolare debole ($a + b = c$)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «I segmenti $3, 4, 7$ formano un triangolo perché $3 + 4 = 7$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> quando il lato più lungo uguaglia la somma degli altri due, il «triangolo» si schiaccia completamente su un segmento (tre punti allineati, area nulla).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> verifica sempre la disuguaglianza <strong>stretta</strong>: lato maggiore $\lt$ somma degli altri due ($7 \not\lt 3 + 4$, quindi la terna $3, 4, 7$ è impossibile).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Usare i falsi criteri di congruenza AAA e LLA</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Due triangoli con i tre angoli congruenti sono congruenti» oppure «due lati e un angolo qualsiasi garantiscono congruenza».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> tre angoli uguali (<strong>AAA</strong>) garantiscono solo la <em>similitudine</em> (stessa forma, scala diversa!). Anche <strong>LLA</strong> (angolo <em>non</em> compreso) è ambiguo e può generare due triangoli distinti (salvo il caso di angolo retto o ottuso).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> accetta soltanto <strong>LAL</strong> (angolo <em>compreso</em>), <strong>ALA</strong> (e sua variante AAS) e <strong>LLL</strong>.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Scambiare il rapporto $2:1$ sul baricentro $G$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Il baricentro è al doppio della distanza dal lato rispetto al vertice», oppure dividere la mediana per $2$ invece che per $3$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> un rapporto $2:1$ significa $2 + 1 = 3$ parti totali; inoltre la porzione più lunga è quella adiacente al <em>vertice</em> (il peso del triangolo si concentra verso la base più larga).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> ricorda sempre $\overline{AG} = \frac{2}{3}m_a$ (vertice–baricentro) e $\overline{GM_a} = \frac{1}{3}m_a$ (baricentro–lato).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere i luoghi dei punti notevoli (ortocentro vs circocentro vs incentro)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «L'ortocentro è equidistante dai tre vertici» oppure «in un triangolo ottusangolo il baricentro cade fuori».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> l'equidistanza dai vertici appartiene al <em>circocentro</em> (assi), l'equidistanza dai lati all'<em>incentro</em> (bisettrici). Baricentro e incentro sono <strong>sempre interni</strong>.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> associa: <strong>A</strong>ssi $\to$ <strong>C</strong>ircocentro (vertici), <strong>B</strong>isettrici $\to$ <strong>I</strong>ncentro (lati), <strong>M</strong>ediane $\to$ <strong>B</strong>aricentro ($2:1$), <strong>A</strong>ltezze $\to$ <strong>O</strong>rtocentro.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Disuguaglianza triangolare:</strong> $|a - b| \lt c \lt a + b$ (stretta! Altrimenti triangolo degenere).</li>
    <li><strong>Angoli:</strong> $\alpha + \beta + \gamma = 180^\circ$; angolo esterno $=$ somma dei due interni non adiacenti.</li>
    <li><strong>Criteri di congruenza validi:</strong> LAL, ALA (e AAS), LLL. <em>Non validi:</em> AAA (dà similitudine) e LLA generale.</li>
    <li><strong>Triangolo isoscele:</strong> angoli alla base congruenti; altezza, mediana, bisettrice e asse relativi alla base coincidono.</li>
    <li><strong>Punti notevoli:</strong> Ortocentro (altezze), Baricentro (mediane, divide $2:1$, sempre interno), Incentro (bisettrici, equidistante dai lati, sempre interno), Circocentro (assi, equidistante dai vertici; in un triangolo rettangolo è il punto medio dell'ipotenusa).</li>
    <li>Formula rapida con incentro $I$: $\widehat{BIC} = 90^\circ + \frac{\alpha}{2}$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Stabilisci quali delle seguenti terne di numeri possono rappresentare le misure (in centimetri) dei lati di un triangolo non degenere:</p><ol><li>$(5,\; 8,\; 12)$</li><li>$(4,\; 6,\; 10)$</li><li>$(2{,}5,\; 3{,}1,\; 6)$</li><li>$(9,\; 9,\; 17)$</li></ol>`,
      answer: String.raw`Solo le terne (1) e (4) formano un triangolo.`,
      solution: String.raw`
<p>Per ciascuna terna basta verificare che il lato maggiore sia <em>strettamente minore</em> della somma degli altri due:</p>
<ol>
  <li>$12 \lt 5 + 8 = 13$: <strong>SÌ</strong>, triangolo scaleno.</li>
  <li>$10 \not\lt 4 + 6 = 10$: <strong>NO</strong> (triangolo degenere: i punti sono allineati).</li>
  <li>$6 \not\lt 2{,}5 + 3{,}1 = 5{,}6$: <strong>NO</strong>.</li>
  <li>$17 \lt 9 + 9 = 18$: <strong>SÌ</strong>, triangolo isoscele.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>In un triangolo $ABC$ un angolo esterno al vertice $C$ misura $132^\circ$ e l'angolo interno in $A$ supera di $14^\circ$ l'angolo interno in $B$. Determina le ampiezze dei tre angoli interni del triangolo e classificalo per angoli.</p>`,
      answer: String.raw`$\hat{A} = 73^\circ$, $\hat{B} = 59^\circ$, $\hat{C} = 48^\circ$ (triangolo acutangolo).`,
      solution: String.raw`
<ol>
  <li>L'angolo interno in $C$ è supplementare all'angolo esterno: $\hat{C} = 180^\circ - 132^\circ = 48^\circ$.</li>
  <li>Per il teorema dell'angolo esterno: $\hat{A} + \hat{B} = 132^\circ$. Inoltre sappiamo che $\hat{A} - \hat{B} = 14^\circ$.</li>
  <li>Applichiamo somma e differenza:
  $$\hat{A} = \frac{132^\circ + 14^\circ}{2} = 73^\circ, \qquad \hat{B} = \frac{132^\circ - 14^\circ}{2} = 59^\circ.$$</li>
  <li>Verifica: $73^\circ + 59^\circ + 48^\circ = 180^\circ$. Essendo tutti gli angoli minori di $90^\circ$, il triangolo è <strong>acutangolo</strong>.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>In un triangolo $ABC$ la mediana $AM$ relativa al lato $BC$ è lunga $18\text{ cm}$ e il baricentro $G$ divide un'altra mediana $BN$ in modo che $\overline{BG} = 14\text{ cm}$. Calcola: (a) le lunghezze $\overline{AG}$ e $\overline{GM}$; (b) la lunghezza totale della mediana $BN$ e del tratto $\overline{GN}$.</p>`,
      answer: String.raw`(a) $\overline{AG} = 12\text{ cm}$, $\overline{GM} = 6\text{ cm}$; (b) $\overline{GN} = 7\text{ cm}$, $\overline{BN} = 21\text{ cm}$.`,
      solution: String.raw`
<ol>
  <li><strong>Mediana $AM = 18\text{ cm}$:</strong> il baricentro $G$ la divide in rapporto $2:1$ (vertice:lato), quindi:
  $$\overline{AG} = \frac{2}{3} \cdot 18 = 12\text{ cm}, \qquad \overline{GM} = \frac{1}{3} \cdot 18 = 6\text{ cm}.$$</li>
  <li><strong>Mediana $BN$ con $\overline{BG} = 14\text{ cm}$:</strong> poiché $\overline{BG} = 2\overline{GN}$, segue:
  $$\overline{GN} = \frac{14}{2} = 7\text{ cm}, \qquad \overline{BN} = \overline{BG} + \overline{GN} = 14 + 7 = 21\text{ cm}.$$</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Il perimetro di un triangolo isoscele è $42\text{ cm}$ e ciascun lato obliquo è i $\frac{5}{4}$ della base. Determina la misura dei tre lati e verifica che la disuguaglianza triangolare sia soddisfatta. Stabilisci inoltre se l'angolo al vertice è minore o maggiore di $60^\circ$.</p>`,
      answer: String.raw`Base $= 12\text{ cm}$, lati obliqui $= 15\text{ cm}$; l'angolo al vertice è minore di $60^\circ$.`,
      solution: String.raw`
<ol>
  <li>Poniamo la base $b = 4u$; ciascun lato obliquo vale $l = 5u$.</li>
  <li>Il perimetro è $b + 2l = 4u + 10u = 14u = 42\text{ cm}$, da cui $u = 3\text{ cm}$.</li>
  <li>I lati misurano quindi $b = 12\text{ cm}$ e $l = 15\text{ cm}$. Verifica: $15 \lt 15 + 12$ e $12 \lt 15 + 15$, quindi il triangolo esiste.</li>
  <li><strong>Confronto con $60^\circ$:</strong> in un triangolo equilatero di lato $15\text{ cm}$, la base opposta a $60^\circ$ sarebbe lunga $15\text{ cm}$. Poiché qui la base è $12\text{ cm} \lt 15\text{ cm}$, l'angolo al vertice opposto alla base è <strong>strettamente minore di $60^\circ$</strong> (e i due angoli alla base sono maggiori di $60^\circ$).</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Qual è il <strong>massimo valore intero</strong> possibile per il perimetro di un triangolo i cui lati hanno lunghezze intere, sapendo che due lati misurano $9\text{ cm}$ e $16\text{ cm}$?</p>`,
      options: [
        { label: "A", text: String.raw`$48\text{ cm}$` },
        { label: "B", text: String.raw`$49\text{ cm}$` },
        { label: "C", text: String.raw`$50\text{ cm}$` },
        { label: "D", text: String.raw`$51\text{ cm}$` },
        { label: "E", text: String.raw`$40\text{ cm}$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Sia $x$ la lunghezza intera del terzo lato. Per la disuguaglianza triangolare:</p>
$$16 - 9 \lt x \lt 16 + 9 \implies 7 \lt x \lt 25.$$
<p>Il massimo valore <strong>intero</strong> consentito per $x$ è quindi $x_{\max} = 24\text{ cm}$. Di conseguenza il perimetro massimo è:</p>
$$2p_{\max} = 9 + 16 + 24 = 49\text{ cm}.$$
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>C ($50\text{ cm}$):</strong> corrisponde a $x = 25 = 9 + 16$, triangolo <em>degenere</em> (errata inclusione dell'estremo!).</li>
    <li><strong>A ($48\text{ cm}$):</strong> nasce dal prendere $x = 23$ per errore di conteggio.</li>
    <li><strong>D ($51\text{ cm}$):</strong> corrisponde a $x = 26 \gt 9 + 16$, geometricamente impossibile.</li>
    <li><strong>E ($40\text{ cm}$):</strong> è vicino al caso $x = 15$ (o $16$), non massimizza il perimetro.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>In un triangolo $ABC$ con $\hat{A} = 50^\circ$, sia $I$ l'incentro (punto d'incontro delle bisettrici). Quanto misura l'angolo $\widehat{BIC}$?</p>`,
      options: [
        { label: "A", text: String.raw`$100^\circ$` },
        { label: "B", text: String.raw`$115^\circ$` },
        { label: "C", text: String.raw`$125^\circ$` },
        { label: "D", text: String.raw`$130^\circ$` },
        { label: "E", text: String.raw`$65^\circ$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Poiché $\hat{A} + \hat{B} + \hat{C} = 180^\circ$, abbiamo $\hat{B} + \hat{C} = 180^\circ - 50^\circ = 130^\circ$.</p>
<p>Nel triangolo $BIC$ gli angoli in $B$ e in $C$ sono le metà di $\hat{B}$ e $\hat{C}$, quindi la loro somma è $\frac{130^\circ}{2} = 65^\circ$. Pertanto:</p>
$$\widehat{BIC} = 180^\circ - 65^\circ = 115^\circ.$$
<p>(Verifica con formula rapida: $\widehat{BIC} = 90^\circ + \frac{\hat{A}}{2} = 90^\circ + 25^\circ = 115^\circ$.)</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($100^\circ$):</strong> è il valore dell'angolo $\widehat{BOC}$ formato dal <em>circocentro</em> $O$ (doppio dell'angolo in $A$), trappola classica!</li>
    <li><strong>C ($125^\circ$):</strong> errore di chi somma $90^\circ$ con $35^\circ$ o confonde $180^\circ - 50^\circ = 130^\circ$.</li>
    <li><strong>D ($130^\circ$):</strong> è il supplementare di $\hat{A}$ (cioè $\widehat{BHC}$ formato dall'<em>ortocentro</em> $H$!), non dall'incentro $I$.</li>
    <li><strong>E ($65^\circ$):</strong> è la somma $\frac{\hat{B}+\hat{C}}{2}$, dimenticando di sottrarla da $180^\circ$.</li>
  </ul>
</div>
`
    }
  ]
};
