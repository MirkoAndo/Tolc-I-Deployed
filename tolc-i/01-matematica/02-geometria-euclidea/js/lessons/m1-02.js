window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m1-02"] = {
  id: "m1-02",
  sections: {
    intro: String.raw`
<p>Dopo i segmenti, il secondo mattone della geometria euclidea è l'<strong>angolo</strong>. Nella preparazione al TOLC-I gli angoli intervengono praticamente ovunque: nello studio delle rette parallele, nei triangoli e nei poligoni regolari, nella circonferenza, nei problemi sulle lancette dell'orologio e come collegamento diretto con la trigonometria (dove la misura in <strong>radianti</strong> diventa lo standard).</p>
<p>Una padronanza sicura della classificazione degli angoli, delle relazioni tra coppie di angoli (complementari, supplementari, esplementari, adiacenti, opposti al vertice) e dei calcoli nel sistema sessagesimale evita errori di lettura e accelera notevolmente la risoluzione dei quesiti a risposta multipla.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Definire correttamente un angolo come parte di piano e distinguere angoli convessi e concavi.</li>
  <li>Classificare gli angoli in nullo, acuto, retto, ottuso, piatto e giro, precisandone l'ampiezza in gradi e in radianti.</li>
  <li>Riconoscere e usare le proprietà di angoli consecutivi, adiacenti, opposti al vertice, complementari, supplementari ed esplementari.</li>
  <li>Applicare il concetto di bisettrice e dimostrare l'ortogonalità tra le bisettrici di due angoli adiacenti.</li>
  <li>Eseguire operazioni in sistema sessagesimale ($^\circ, ', ''$) e convertire rapidamente da gradi a radianti e viceversa.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Dalla lezione <a href="#lesson/m1-01">1.1 — Segmenti: proprietà e misure</a> si richiamano i concetti di semiretta, retta, congruenza, somma/differenza tra grandezze omogenee e uso di proporzioni e formule somma-differenza.</p>
`,
    theory: String.raw`
<h3>1. Angolo come regione del piano: convesso e concavo</h3>
<p>Due semirette $a$ e $b$ aventi la stessa origine $V$ dividono il piano in <strong>due</strong> regioni distinte, entrambe chiamate <strong>angoli</strong> di vertice $V$ e lati $a$ e $b$. Quando le due semirette non sono opposte né coincidenti:</p>
<ul>
  <li>una delle due regioni è <strong>convessa</strong>: non contiene i prolungamenti dei propri lati e, presi due punti qualsiasi al suo interno, il segmento che li unisce è interamente contenuto nella regione;</li>
  <li>l'altra regione è <strong>concava</strong>: contiene i prolungamenti di entrambi i lati ed è possibile trovare due punti interni il cui segmento congiungente esce dall'angolo.</li>
</ul>
<p>Per convenzione, quando si scrive $\widehat{AVB}$ o $\angle AVB$ senza ulteriori precisazioni, ci si riferisce sempre all'<strong>angolo convesso</strong> (cioè quello di ampiezza compresa tra $0^\circ$ e $180^\circ$).</p>

<h3>2. Classificazione in base all'ampiezza</h3>
<p>L'ampiezza di un angolo misura la rotazione necessaria per sovrapporre un lato all'altro attorno al vertice $V$. Fissata come unità il <strong>grado sessagesimale</strong> ($1^\circ = \frac{1}{360}$ dell'angolo giro), si distinguono sei categorie fondamentali: nullo ($0^\circ$), acuto ($0^\circ \lt \alpha \lt 90^\circ$), retto ($\alpha = 90^\circ$), ottuso ($90^\circ \lt \alpha \lt 180^\circ$), piatto ($\alpha = 180^\circ$), concavo ($180^\circ \lt \alpha \lt 360^\circ$) e giro ($\alpha = 360^\circ$).</p>
<p>Nota terminologica importante: gli angoli nullo, acuto, retto, ottuso e piatto sono tutti <em>convessi</em> (per il piatto i lati sono semirette opposte e ogni segmento tra due suoi punti resta nel semipiano).</p>

<h3>3. Posizione reciproca e relazione metrica tra due angoli</h3>
<p>È essenziale tenere separati i termini che descrivono la <strong>posizione geometrica</strong> da quelli che descrivono la <strong>somma delle ampiezze</strong>:</p>
<ul>
  <li><em>Posizione:</em> due angoli sono <strong>consecutivi</strong> se condividono il vertice e un lato (senza punti interni comuni); sono <strong>adiacenti</strong> se sono consecutivi e i due lati non comuni giacciono sulla stessa retta (sono semirette opposte); sono <strong>opposti al vertice</strong> se i lati dell'uno sono i prolungamenti dei lati dell'altro.</li>
  <li><em>Somma metrica:</em> due angoli sono <strong>complementari</strong> se la loro somma è $90^\circ$, <strong>supplementari</strong> se è $180^\circ$, <strong>esplementari</strong> se è $360^\circ$. Due angoli adiacenti sono sempre supplementari, ma due angoli supplementari non devono necessariamente essere adiacenti (basti pensare a due angoli di un rettangolo).</li>
</ul>

<h3>4. Bisettrice e sistema sessagesimale</h3>
<p>La <strong>bisettrice</strong> di un angolo è la semiretta uscente dal vertice che divide l'angolo in due angoli congruenti. Nello spazio delle misure angolari convivono due sistemi principali nel TOLC-I:</p>
<ul>
  <li><strong>Sistema sessagesimale</strong> (base $60$): ogni grado è diviso in $60$ <em>primi</em> ($1^\circ = 60'$) e ogni primo in $60$ <em>secondi</em> ($1' = 60''$), per cui $1^\circ = 3600''$. Quando si sommano o sottraggono misure angolari occorre gestire i riporti e i prestiti in base $60$, <em>non</em> in base $100$.</li>
  <li><strong>Radianti ($\text{rad}$):</strong> un radiante è l'ampiezza dell'angolo al centro di una circonferenza che sottende un arco di lunghezza uguale al raggio. Poiché l'intera circonferenza misura $2\pi r$, l'angolo giro misura esattamente $2\pi\text{ rad}$ e l'angolo piatto $\pi\text{ rad}$.</li>
</ul>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Angolo, angolo convesso e angolo concavo</div>
  <p>Si definisce <strong>angolo</strong> ciascuna delle due parti in cui il piano è diviso da due semirette aventi la stessa origine (comprese le semirette stesse). L'origine comune è il <strong>vertice</strong> e le due semirette sono i <strong>lati</strong> dell'angolo.</p>
  <p>Un angolo è <strong>convesso</strong> se non contiene i prolungamenti dei suoi lati (ampiezza $\le 180^\circ$); è <strong>concavo</strong> se contiene i prolungamenti dei suoi lati (ampiezza compresa strettamente tra $180^\circ$ e $360^\circ$).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Coppie di angoli notevoli (posizione)</div>
  <ul>
    <li><strong>Consecutivi:</strong> hanno lo stesso vertice, un lato in comune e nessun punto interno in comune.</li>
    <li><strong>Adiacenti:</strong> sono consecutivi e i lati non comuni sono semirette opposte (formano quindi un angolo piatto).</li>
    <li><strong>Opposti al vertice:</strong> i lati di un angolo sono i prolungamenti dei lati dell'altro (si formano all'intersezione di due rette incidenti).</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Angoli complementari, supplementari ed esplementari</div>
  <ul>
    <li><strong>Complementari:</strong> due angoli $\alpha, \beta$ tali che $\alpha + \beta = 90^\circ$ ($\frac{\pi}{2}\text{ rad}$).</li>
    <li><strong>Supplementari:</strong> due angoli $\alpha, \beta$ tali che $\alpha + \beta = 180^\circ$ ($\pi\text{ rad}$).</li>
    <li><strong>Esplementari:</strong> due angoli $\alpha, \beta$ tali che $\alpha + \beta = 360^\circ$ ($2\pi\text{ rad}$).</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Bisettrice e radiante</div>
  <ul>
    <li>La <strong>bisettrice</strong> di un angolo $\widehat{AVB}$ è la semiretta di origine $V$ interna all'angolo tale che $\widehat{AVP} \cong \widehat{PVB}$, dove $P$ è un punto qualsiasi della bisettrice distinto da $V$.</li>
    <li>Il <strong>radiante</strong> ($\text{rad}$) è l'angolo al centro che sottende un arco congruente al raggio $r$ della circonferenza: $\alpha_{\text{rad}} = \dfrac{s}{r}$ (rapporto adimensionale tra lunghezza dell'arco $s$ e raggio $r$).</li>
  </ul>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Relazioni algebriche tra angoli associati</div>
  <p>Dato un angolo $\alpha$ (con $0^\circ \le \alpha \le 90^\circ$ per il complementare, $0^\circ \le \alpha \le 180^\circ$ per il supplementare, $0^\circ \le \alpha \le 360^\circ$ per l'esplementare):</p>
  $$\alpha_{\text{compl}} = 90^\circ - \alpha, \qquad \alpha_{\text{suppl}} = 180^\circ - \alpha, \qquad \alpha_{\text{espl}} = 360^\circ - \alpha$$
  <p><em>Proprietà rapida utile al TOLC-I:</em> se $\alpha$ è acuto, il suo supplementare supera sempre il suo complementare di esattamente $90^\circ$: $(180^\circ - \alpha) - (90^\circ - \alpha) = 90^\circ$.</p>
</div>

<div class="formula-box">
  <div class="formula-box-title">Conversione gradi sessagesimali $\leftrightarrow$ radianti</div>
  $$\frac{\alpha^\circ}{180^\circ} = \frac{\alpha_{\text{rad}}}{\pi} \qquad\Longrightarrow\qquad \alpha_{\text{rad}} = \alpha^\circ \cdot \frac{\pi}{180^\circ}, \qquad \alpha^\circ = \alpha_{\text{rad}} \cdot \frac{180^\circ}{\pi}$$
  <p><em>Forma sessagesimale $\leftrightarrow$ decimale:</em> $\alpha^\circ\,m'\,s'' = \left(\alpha + \dfrac{m}{60} + \dfrac{s}{3600}\right)^\circ$.</p>
</div>

<div class="formula-box">
  <div class="formula-box-title">Formula dell'angolo tra le lancette dell'orologio (classico TOLC-I)</div>
  <p>All'ora $H:M$ (con $H \in \{0, \dots, 11\}$ e $M \in [0, 60)$): la lancetta dei minuti si muove a $6^\circ/\text{min}$ e quella delle ore a $0{,}5^\circ/\text{min}$ (cioè $30^\circ/\text{h}$). L'angolo convesso tra esse è:</p>
  $$\theta = \min\left(\Delta,\; 360^\circ - \Delta\right), \qquad \text{dove } \Delta = \left|30H - 5{,}5M\right|$$
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Classificazione / Angolo notevole</th>
        <th>Ampiezza in gradi</th>
        <th>Ampiezza in radianti</th>
        <th>Convessità</th>
        <th>Esempio o nota</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Angolo nullo</td>
        <td>$0^\circ$</td>
        <td>$0$</td>
        <td>Convesso</td>
        <td>Lati coincidenti, regione ridotta a una semiretta</td>
      </tr>
      <tr>
        <td>Angolo acuto</td>
        <td>$0^\circ \lt \alpha \lt 90^\circ$</td>
        <td>$0 \lt \alpha \lt \frac{\pi}{2}$</td>
        <td>Convesso</td>
        <td>Notevoli: $30^\circ = \frac{\pi}{6}$, $45^\circ = \frac{\pi}{4}$, $60^\circ = \frac{\pi}{3}$</td>
      </tr>
      <tr>
        <td>Angolo retto</td>
        <td>$90^\circ$</td>
        <td>$\frac{\pi}{2}$</td>
        <td>Convesso</td>
        <td>Lati perpendicolari</td>
      </tr>
      <tr>
        <td>Angolo ottuso</td>
        <td>$90^\circ \lt \alpha \lt 180^\circ$</td>
        <td>$\frac{\pi}{2} \lt \alpha \lt \pi$</td>
        <td>Convesso</td>
        <td>Notevoli: $120^\circ = \frac{2\pi}{3}$, $135^\circ = \frac{3\pi}{4}$, $150^\circ = \frac{5\pi}{6}$</td>
      </tr>
      <tr>
        <td>Angolo piatto</td>
        <td>$180^\circ$</td>
        <td>$\pi$</td>
        <td>Convesso</td>
        <td>Lati opposti (un semipiano)</td>
      </tr>
      <tr>
        <td>Angolo concavo</td>
        <td>$180^\circ \lt \alpha \lt 360^\circ$</td>
        <td>$\pi \lt \alpha \lt 2\pi$</td>
        <td>Concavo</td>
        <td>Contiene i prolungamenti di entrambi i lati</td>
      </tr>
      <tr>
        <td>Angolo giro</td>
        <td>$360^\circ$</td>
        <td>$2\pi$</td>
        <td>Intero piano</td>
        <td>Lati coincidenti, ricopre l'intero piano</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Teorema degli angoli opposti al vertice</div>
  <p><strong>Enunciato:</strong> Due angoli opposti al vertice sono sempre congruenti.</p>
  <ol>
    <li>Siano $r$ e $s$ due rette incidenti nel punto $V$ che formano quattro angoli convessi: $\alpha, \beta, \gamma, \delta$ in ordine ciclico, con $\alpha$ e $\gamma$ opposti al vertice.</li>
    <li>L'angolo $\alpha$ e l'angolo $\beta$ sono <strong>adiacenti</strong> (condividono un lato e gli altri due giacciono sulla retta $r$), quindi sono supplementari: $\alpha + \beta = 180^\circ$.</li>
    <li>Allo stesso modo, $\beta$ e $\gamma$ sono adiacenti lungo la retta $s$, quindi anch'essi sono supplementari: $\beta + \gamma = 180^\circ$.</li>
    <li>Poiché due angoli supplementari dello stesso angolo $\beta$ sono congruenti (sottraendo $\beta$ da entrambe le uguaglianze):
    $$\alpha = 180^\circ - \beta = \gamma \implies \alpha \cong \gamma.$$</li>
    <li>Con identico ragionamento si ottiene $\beta \cong \delta$. $\square$</li>
  </ol>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Le bisettrici di due angoli adiacenti sono perpendicolari</div>
  <p><strong>Enunciato:</strong> Se $\alpha = \widehat{AVB}$ e $\beta = \widehat{BVC}$ sono due angoli adiacenti, l'angolo formato dalle loro bisettrici $p$ e $q$ è sempre un angolo retto ($90^\circ$).</p>
  <ol>
    <li>Poiché $\alpha$ e $\beta$ sono adiacenti, la loro somma è un angolo piatto: $\alpha + \beta = 180^\circ$.</li>
    <li>La bisettrice $p$ divide $\alpha$ in due angoli di ampiezza $\frac{\alpha}{2}$, e la bisettrice $q$ divide $\beta$ in due angoli di ampiezza $\frac{\beta}{2}$.</li>
    <li>L'angolo $\theta$ compreso tra $p$ e $q$ è la somma delle due metà adiacenti al lato comune $VB$:
    $$\theta = \frac{\alpha}{2} + \frac{\beta}{2} = \frac{\alpha + \beta}{2} = \frac{180^\circ}{2} = 90^\circ.$$</li>
    <li>Pertanto le bisettrici $p$ e $q$ sono tra loro perpendicolari. $\square$</li>
  </ol>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Operazioni nel sistema sessagesimale (somma e sottrazione)</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Dati $\alpha = 38^\circ\,45'\,50''$ e $\beta = 24^\circ\,32'\,25''$, calcola $\alpha + \beta$ e il complementare di $\alpha$.</p>
    <ol class="step-list">
      <li><strong>Somma colonna per colonna:</strong>
      $$38^\circ + 24^\circ = 62^\circ, \qquad 45' + 32' = 77', \qquad 50'' + 25'' = 75''.$$</li>
      <li><strong>Normalizzazione in base $60$ (partendo dai secondi):</strong>
      $75'' = 60'' + 15'' = 1'\,15''$. Sommiamo $1'$ ai primi: $77' + 1' = 78'$. Poi $78' = 60' + 18' = 1^\circ\,18'$. Sommiamo $1^\circ$ ai gradi: $62^\circ + 1^\circ = 63^\circ$.</li>
      <li><strong>Risultato somma:</strong> $\alpha + \beta = 63^\circ\,18'\,15''$.</li>
      <li><strong>Complementare di $\alpha$:</strong> per calcolare $90^\circ - 38^\circ\,45'\,50''$, riscriviamo $90^\circ$ con prestiti esatti: $90^\circ = 89^\circ\,60' = 89^\circ\,59'\,60''$.</li>
      <li><strong>Sottrazione colonna per colonna:</strong> $(89 - 38)^\circ\,(59 - 45)'\,(60 - 50)'' = 51^\circ\,14'\,10''$. (Verifica: $38^\circ\,45'\,50'' + 51^\circ\,14'\,10'' = 89^\circ\,59'\,60'' = 90^\circ$.)</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Relazione tra complementare e supplementare</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Trova l'ampiezza (in gradi e in radianti) di un angolo acuto $\alpha$ sapendo che il suo supplementare è il triplo del suo complementare.</p>
    <ol class="step-list">
      <li><strong>Traduzione algebrica:</strong> il supplementare è $180^\circ - \alpha$; il complementare è $90^\circ - \alpha$. Impostiamo l'equazione:
      $$180^\circ - \alpha = 3(90^\circ - \alpha).$$</li>
      <li><strong>Risoluzione:</strong> sviluppiamo il secondo membro: $180^\circ - \alpha = 270^\circ - 3\alpha$. Portiamo i termini con $\alpha$ a sinistra e quelli noti a destra: $2\alpha = 90^\circ \implies \alpha = 45^\circ$.</li>
      <li><strong>Verifica:</strong> il complementare di $45^\circ$ è $45^\circ$, il supplementare è $135^\circ$, ed effettivamente $135^\circ = 3 \times 45^\circ$.</li>
      <li><strong>Conversione in radianti:</strong> $\alpha_{\text{rad}} = 45^\circ \cdot \dfrac{\pi}{180^\circ} = \dfrac{\pi}{4}\text{ rad}$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Angolo convesso tra le lancette di un orologio</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Che ampiezza ha l'angolo convesso formato dalle lancette delle ore e dei minuti di un orologio analogico alle ore $3:20$?</p>
    <ol class="step-list">
      <li><strong>Posizione della lancetta dei minuti:</strong> a $20\text{ min}$ dalla posizione delle $12$, l'angolo percorso è $20 \times 6^\circ = 120^\circ$ (esattamente sul numero $4$).</li>
      <li><strong>Posizione della lancetta delle ore:</strong> alle $3:00$ si trova a $3 \times 30^\circ = 90^\circ$. Nei $20\text{ min}$ successivi avanza ancora di $20 \times 0{,}5^\circ = 10^\circ$ (cioè $\frac{1}{3}$ del tratto tra $3$ e $4$). Quindi si trova a $90^\circ + 10^\circ = 100^\circ$.</li>
      <li><strong>Differenza angolare:</strong> $\Delta = |120^\circ - 100^\circ| = 20^\circ$.</li>
      <li><strong>Controllo con la formula sintetica:</strong> $|30 \cdot 3 - 5{,}5 \cdot 20| = |90 - 110| = 20^\circ$. Poiché $20^\circ \le 180^\circ$, è già l'angolo convesso cercato!</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 700 220" width="700" height="220" role="img" aria-label="Rappresentazione di angoli opposti al vertice e bisettrici di angoli adiacenti">
    <!-- Left panel: Vertically opposite angles -->
    <rect x="16" y="16" width="320" height="188" rx="10" fill="#161b22" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="176" y="40" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#e6edf3" text-anchor="middle">Angoli opposti al vertice</text>
    <!-- Intersecting lines centered at (176, 118) -->
    <!-- Arcs -->
    <path d="M 176,118 L 222,118 A 46,46 0 0 0 212,88 Z" fill="#58a6ff" fill-opacity="0.2" stroke="#58a6ff" stroke-width="2"></path>
    <path d="M 176,118 L 130,118 A 46,46 0 0 0 140,148 Z" fill="#58a6ff" fill-opacity="0.2" stroke="#58a6ff" stroke-width="2"></path>
    <path d="M 176,118 L 212,88 A 36,36 0 0 0 140,118 Z" fill="#e3b341" fill-opacity="0.16" stroke="#e3b341" stroke-width="2"></path>
    <path d="M 176,118 L 140,148 A 36,36 0 0 0 212,118 Z" fill="#e3b341" fill-opacity="0.16" stroke="#e3b341" stroke-width="2"></path>
    <line x1="72" y1="118" x2="280" y2="118" stroke="#c9d1d9" stroke-width="2.2"></line>
    <line x1="94" y1="184" x2="258" y2="52" stroke="#c9d1d9" stroke-width="2.2"></line>
    <circle cx="176" cy="118" r="4.2" fill="#e6edf3"></circle>
    <text x="176" y="139" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e6edf3" text-anchor="middle">V</text>
    <text x="234" y="106" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#58a6ff">α</text>
    <text x="111" y="138" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#58a6ff">γ</text>
    <text x="164" y="75" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#e3b341">β</text>
    <text x="186" y="168" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#e3b341">δ</text>
    <text x="176" y="191" font-family="system-ui, sans-serif" font-size="12" fill="#9aa4b2" text-anchor="middle">α ≅ γ  e  β ≅ δ  (α + β = 180°)</text>

    <!-- Right panel: Bisectors of adjacent angles -->
    <rect x="364" y="16" width="320" height="188" rx="10" fill="#161b22" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="524" y="40" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#e6edf3" text-anchor="middle">Bisettrici di angoli adiacenti</text>
    <!-- Base straight line -->
    <line x1="396" y1="158" x2="652" y2="158" stroke="#c9d1d9" stroke-width="2.2"></line>
    <!-- Dividing ray at 60 deg from right (x=524+100*0.5=574, y=158-100*0.866=71) -->
    <line x1="524" y1="158" x2="574" y2="71" stroke="#c9d1d9" stroke-width="2.2"></line>
    <!-- Bisector p of alpha (30 deg from right) -->
    <line x1="524" y1="158" x2="611" y2="108" stroke="#3fb950" stroke-width="2.4" stroke-dasharray="6,4"></line>
    <!-- Bisector q of beta (120 deg from right, i.e., 60 deg from left) -->
    <line x1="524" y1="158" x2="474" y2="71" stroke="#d2a8ff" stroke-width="2.4" stroke-dasharray="6,4"></line>
    <!-- Right angle square between p (30 deg) and q (120 deg) -->
    <polyline points="541,148 531,131 514,141" fill="none" stroke="#39c5cf" stroke-width="2"></polyline>
    <!-- Arc highlights -->
    <path d="M 524,158 L 574,158 A 50,50 0 0 0 549,115 Z" fill="#3fb950" fill-opacity="0.14" stroke="#3fb950" stroke-width="1.4"></path>
    <path d="M 524,158 L 549,115 A 50,50 0 0 0 474,158 Z" fill="#d2a8ff" fill-opacity="0.12" stroke="#d2a8ff" stroke-width="1.4"></path>
    <circle cx="524" cy="158" r="4.2" fill="#e6edf3"></circle>
    <text x="524" y="176" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#e6edf3" text-anchor="middle">V</text>
    <text x="617" y="106" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#3fb950">p</text>
    <text x="462" y="70" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#d2a8ff">q</text>
    <text x="587" y="139" font-family="system-ui, sans-serif" font-size="11.5" fill="#3fb950">α/2</text>
    <text x="456" y="138" font-family="system-ui, sans-serif" font-size="11.5" fill="#d2a8ff">β/2</text>
    <text x="524" y="106" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#39c5cf" text-anchor="middle">90°</text>
    <text x="524" y="191" font-family="system-ui, sans-serif" font-size="12" fill="#9aa4b2" text-anchor="middle">α/2 + β/2 = (α + β)/2 = 90°  (p ⊥ q)</text>
  </svg>
  <div class="visual-caption">Figura 1 — A sinistra: gli angoli opposti al vertice formati da due rette incidenti sono congruenti. A destra: le bisettrici $p$ e $q$ di due angoli adiacenti formano sempre un angolo retto.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 700 130" width="700" height="130" role="img" aria-label="Schema comparativo tra angoli convessi e concavi con ampiezze in gradi e radianti">
    <line x1="50" y1="68" x2="650" y2="68" stroke="#444c56" stroke-width="6" stroke-linecap="round"></line>
    <!-- Segments: 0 to 90 (50..200), 90 to 180 (200..350), 180 to 360 (350..650) -->
    <line x1="50" y1="68" x2="200" y2="68" stroke="#3fb950" stroke-width="6"></line>
    <line x1="200" y1="68" x2="350" y2="68" stroke="#58a6ff" stroke-width="6"></line>
    <line x1="350" y1="68" x2="650" y2="68" stroke="#f78166" stroke-width="6"></line>
    <!-- Key markers -->
    <circle cx="50" cy="68" r="6" fill="#e6edf3"></circle>
    <circle cx="200" cy="68" r="6" fill="#39c5cf"></circle>
    <circle cx="350" cy="68" r="6" fill="#e3b341"></circle>
    <circle cx="650" cy="68" r="6" fill="#d2a8ff"></circle>
    <g font-family="system-ui, sans-serif" font-size="12" font-weight="700" text-anchor="middle">
      <text x="50" y="48" fill="#e6edf3">0° (0)</text>
      <text x="200" y="48" fill="#39c5cf">90° (π/2)</text>
      <text x="350" y="48" fill="#e3b341">180° (π)</text>
      <text x="650" y="48" fill="#d2a8ff">360° (2π)</text>
      <text x="125" y="92" fill="#3fb950">ACUTI</text>
      <text x="275" y="92" fill="#58a6ff">OTTUSI</text>
      <text x="500" y="92" fill="#f78166">CONCAVI</text>
    </g>
    <g font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">
      <text x="50" y="112">nullo</text>
      <text x="200" y="112">retto</text>
      <text x="350" y="112">piatto</text>
      <text x="650" y="112">giro</text>
      <text x="200" y="25" fill="#9aa4b2">←——— ANGOLI CONVESSI (≤ 180°) ———→</text>
    </g>
  </svg>
  <div class="visual-caption">Figura 2 — Mappa lineare delle ampiezze angolari in gradi e radianti: da $0$ a $\pi$ gli angoli sono convessi; tra $\pi$ e $2\pi$ sono concavi.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Usare riporti e prestiti in base $100$ invece che in base $60$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> $90^\circ - 35^\circ\,40' = 54^\circ\,60'$ oppure $15^\circ\,40' + 20^\circ\,30' = 35^\circ\,70'$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> un grado vale $60'$, non $100'$, e un primo vale $60''$, non $100''$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> scrivi $90^\circ = 89^\circ\,60'$, così $89^\circ\,60' - 35^\circ\,40' = 54^\circ\,20'$. Nella somma, converti $70'$ in $1^\circ\,10'$, ottenendo $36^\circ\,10'$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Scambiare «complementari» con «supplementari»</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> scrivere che due angoli supplementari hanno somma $90^\circ$ o che un angolo adiacente a $110^\circ$ misura $250^\circ$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> si confondono i prefissi/soglie ($90^\circ, 180^\circ, 360^\circ$).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa l'ordine alfabetico <strong>C</strong>omplementari → <strong>S</strong>upplementari → <strong>E</strong>splementari associato a $90^\circ \lt 180^\circ \lt 360^\circ$ (in ordine crescente).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Credere che due angoli supplementari siano sempre adiacenti</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Se $\alpha + \beta = 180^\circ$, allora $\alpha$ e $\beta$ hanno sicuramente un lato in comune».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la proprietà «supplementari» è solo metrica (riguarda la somma delle ampiezze) e non impone alcun vincolo sulla posizione nel piano.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> ricorda l'implicazione univoca: <em>adiacenti $\Rightarrow$ supplementari</em>, ma non il viceversa.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Dimenticare che nei problemi dell'orologio la lancetta delle ore si muove continuamente</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> alle $3:30$ dire che la lancetta delle ore è ferma sul $3$ ($90^\circ$) e quella dei minuti sul $6$ ($180^\circ$), ottenendo $90^\circ$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> in mezz'ora la lancetta delle ore percorre metà dell'intervallo tra $3$ e $4$, cioè $15^\circ$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> calcola sempre lo spostamento di entrambe le lancette ($0{,}5^\circ/\text{min}$ per le ore, $6^\circ/\text{min}$ per i minuti). Alle $3:30$ l'angolo esatto è $180^\circ - 105^\circ = 75^\circ$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>Un angolo è <strong>convesso</strong> se $\alpha \le 180^\circ$ ($\pi$), <strong>concavo</strong> se $180^\circ \lt \alpha \lt 360^\circ$.</li>
    <li><strong>Consecutivi</strong> (stesso vertice e un lato in comune), <strong>adiacenti</strong> (consecutivi con lati esterni opposti), <strong>opposti al vertice</strong> (lati prolungamenti l'uno dell'altro, sempre congruenti).</li>
    <li>Somma: <strong>complementari</strong> $= 90^\circ$, <strong>supplementari</strong> $= 180^\circ$, <strong>esplementari</strong> $= 360^\circ$.</li>
    <li>Le bisettrici di due angoli adiacenti sono sempre <strong>perpendicolari</strong> ($\theta = 90^\circ$).</li>
    <li>Sistema sessagesimale in <strong>base $60$</strong>: $1^\circ = 60'$, $1' = 60''$, $1^\circ = 3600''$.</li>
    <li>Conversione gradi–radianti: $\alpha_{\text{rad}} = \alpha^\circ \cdot \frac{\pi}{180^\circ}$ (ricorda $30^\circ = \frac{\pi}{6}$, $45^\circ = \frac{\pi}{4}$, $60^\circ = \frac{\pi}{3}$, $90^\circ = \frac{\pi}{2}$, $180^\circ = \pi$).</li>
    <li>Sull'orologio: $\Delta = |30H - 5{,}5M|$, poi prendi $\min(\Delta, 360^\circ - \Delta)$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Calcola il supplementare e l'esplementare dell'angolo $\alpha = 64^\circ\,28'\,15''$.</p>`,
      answer: String.raw`Supplementare: $115^\circ\,31'\,45''$; esplementare: $295^\circ\,31'\,45''$.`,
      solution: String.raw`
<ol>
  <li><strong>Supplementare ($180^\circ - \alpha$):</strong> riscriviamo $180^\circ = 179^\circ\,59'\,60''$.
  $$(179 - 64)^\circ\,(59 - 28)'\,(60 - 15)'' = 115^\circ\,31'\,45''.$$</li>
  <li><strong>Esplementare ($360^\circ - \alpha$):</strong> notiamo che $360^\circ - \alpha = (180^\circ - \alpha) + 180^\circ$, quindi:
  $$115^\circ\,31'\,45'' + 180^\circ = 295^\circ\,31'\,45''.$$</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Converti in radianti gli angoli $120^\circ$ e $210^\circ$, e converti in gradi sessagesimali gli angoli $\dfrac{5\pi}{4}\text{ rad}$ e $\dfrac{7\pi}{6}\text{ rad}$.</p>`,
      answer: String.raw`$120^\circ = \frac{2\pi}{3}$, $210^\circ = \frac{7\pi}{6}$; $\frac{5\pi}{4} = 225^\circ$, $\frac{7\pi}{6} = 210^\circ$.`,
      solution: String.raw`
<ul>
  <li>$120^\circ \cdot \dfrac{\pi}{180^\circ} = \dfrac{12}{18}\pi = \dfrac{2\pi}{3}\text{ rad}$.</li>
  <li>$210^\circ \cdot \dfrac{\pi}{180^\circ} = \dfrac{21}{18}\pi = \dfrac{7\pi}{6}\text{ rad}$.</li>
  <li>$\dfrac{5\pi}{4} \cdot \dfrac{180^\circ}{\pi} = 5 \times 45^\circ = 225^\circ$.</li>
  <li>$\dfrac{7\pi}{6} \cdot \dfrac{180^\circ}{\pi} = 7 \times 30^\circ = 210^\circ$.</li>
</ul>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Due angoli $\alpha$ e $\beta$ sono complementari e $\alpha$ è i $\frac{2}{3}$ di $\beta$. Determina le ampiezze di $\alpha$, $\beta$ e l'angolo formato dalle bisettrici dei due angoli nel caso in cui siano consecutivi.</p>`,
      answer: String.raw`$\alpha = 36^\circ$, $\beta = 54^\circ$; angolo tra le bisettrici $= 45^\circ$.`,
      solution: String.raw`
<ol>
  <li>Poniamo $\alpha = 2u$ e $\beta = 3u$. Poiché sono complementari: $2u + 3u = 5u = 90^\circ \implies u = 18^\circ$.</li>
  <li>Quindi $\alpha = 2 \times 18^\circ = 36^\circ$ e $\beta = 3 \times 18^\circ = 54^\circ$.</li>
  <li>Se sono consecutivi, l'angolo compreso tra le rispettive bisettrici è la somma delle loro metà:
  $$\frac{\alpha}{2} + \frac{\beta}{2} = \frac{\alpha + \beta}{2} = \frac{90^\circ}{2} = 45^\circ.$$</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Due rette incidenti formano quattro angoli convessi. Un angolo ottuso supera di $34^\circ$ il triplo di un angolo acuto adiacente. Calcola le ampiezze di tutti e quattro gli angoli.</p>`,
      answer: String.raw`Due angoli acuti da $36^\circ\,30'$ e due angoli ottusi da $143^\circ\,30'$.`,
      solution: String.raw`
<ol>
  <li>Indichiamo con $\alpha$ l'angolo acuto e con $\beta$ quello ottuso adiacente. Sono supplementari: $\alpha + \beta = 180^\circ$.</li>
  <li>Dal testo si ha $\beta = 3\alpha + 34^\circ$.</li>
  <li>Sostituendo nella prima relazione:
  $$\alpha + (3\alpha + 34^\circ) = 180^\circ \implies 4\alpha = 146^\circ \implies \alpha = 36{,}5^\circ = 36^\circ\,30'.$$</li>
  <li>L'angolo ottuso è $\beta = 180^\circ - 36^\circ\,30' = 143^\circ\,30'$. (Verifica: $3 \times 36{,}5^\circ + 34^\circ = 109{,}5^\circ + 34^\circ = 143{,}5^\circ$.)</li>
  <li>Poiché gli angoli opposti al vertice sono congruenti, i quattro angoli misurano $36^\circ\,30'$, $143^\circ\,30'$, $36^\circ\,30'$ e $143^\circ\,30'$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Un angolo acuto $\alpha$ è tale che la somma del suo complementare e del suo supplementare è uguale ai $\frac{7}{4}$ dell'angolo stesso. Quanto misura $\alpha$ in radianti?</p>`,
      options: [
        { label: "A", text: String.raw`$\dfrac{\pi}{3}$` },
        { label: "B", text: String.raw`$\dfrac{2\pi}{5}$` },
        { label: "C", text: String.raw`$\dfrac{4\pi}{9}$` },
        { label: "D", text: String.raw`$\dfrac{3\pi}{8}$` },
        { label: "E", text: String.raw`$\dfrac{\pi}{4}$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Traducendo l'enunciato in gradi:</p>
$$(90^\circ - \alpha) + (180^\circ - \alpha) = \frac{7}{4}\alpha$$
$$270^\circ - 2\alpha = \frac{7}{4}\alpha \implies 270^\circ = \left(2 + \frac{7}{4}\right)\alpha = \frac{15}{4}\alpha$$
$$\alpha = 270^\circ \cdot \frac{4}{15} = 18^\circ \cdot 4 = 72^\circ.$$
<p>Convertiamo $72^\circ$ in radianti:</p>
$$\alpha_{\text{rad}} = 72^\circ \cdot \frac{\pi}{180^\circ} = \frac{2\pi}{5}.$$
<p>Verifica rapida: complementare $= 18^\circ$, supplementare $= 108^\circ$, somma $= 126^\circ$; e $\frac{7}{4} \cdot 72^\circ = 7 \cdot 18^\circ = 126^\circ$.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($\frac{\pi}{3} = 60^\circ$):</strong> darebbe somma $30^\circ + 120^\circ = 150^\circ \neq \frac{7}{4} \cdot 60^\circ = 105^\circ$.</li>
    <li><strong>C ($\frac{4\pi}{9} = 80^\circ$):</strong> errore di chi arrotonda $270/3{,}375$ o somma $90^\circ$ e $180^\circ$ in modo errato.</li>
    <li><strong>D ($\frac{3\pi}{8} = 67{,}5^\circ$):</strong> deriva dal risolvere erroneamente $4\alpha = 270^\circ$ (dimenticando il coefficiente $\frac{7}{4}$).</li>
    <li><strong>E ($\frac{\pi}{4} = 45^\circ$):</strong> è l'angolo per cui il supplementare è il triplo del complementare, non la condizione data.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Qual è l'ampiezza dell'angolo <strong>convesso</strong> formato dalle lancette delle ore e dei minuti alle $8:24$?</p>`,
      options: [
        { label: "A", text: String.raw`$96^\circ$` },
        { label: "B", text: String.raw`$108^\circ$` },
        { label: "C", text: String.raw`$112^\circ$` },
        { label: "D", text: String.raw`$120^\circ$` },
        { label: "E", text: String.raw`$252^\circ$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Applichiamo il calcolo diretto della posizione di entrambe le lancette rispetto alle ore $12$:</p>
<ul>
  <li><strong>Lancetta dei minuti ($24\text{ min}$):</strong> $24 \times 6^\circ = 144^\circ$.</li>
  <li><strong>Lancetta delle ore ($8\text{ h } 24\text{ min}$):</strong> $8 \times 30^\circ + 24 \times 0{,}5^\circ = 240^\circ + 12^\circ = 252^\circ$.</li>
</ul>
<p>Differenza angolare: $\Delta = |252^\circ - 144^\circ| = 108^\circ$. Poiché $108^\circ \le 180^\circ$, è già l'angolo convesso.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($96^\circ$):</strong> è ciò che si ottiene trascurando il movimento della lancetta delle ore ($240^\circ - 144^\circ = 96^\circ$)!</li>
    <li><strong>C ($112^\circ$):</strong> errore aritmetico nel calcolare $24 \times 0{,}5^\circ$ o $24 \times 6^\circ$.</li>
    <li><strong>D ($120^\circ$):</strong> stima grossolana di $4$ ore di distanza senza tenere conto dei $24$ minuti esatti.</li>
    <li><strong>E ($252^\circ$):</strong> è l'angolo <em>concavo</em> ($360^\circ - 108^\circ$), mentre il testo chiede espressamente l'angolo convesso!</li>
  </ul>
</div>
`
    }
  ]
};
