window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m1-01"] = {
  id: "m1-01",
  sections: {
    intro: String.raw`
<p>La geometria analitica nasce da una delle intuizioni più potenti della storia della matematica: tradurre oggetti geometrici (punti, segmenti, rette, curve, regioni) in oggetti algebrici (coppie ordinate, equazioni, disequazioni). Lo strumento che rende possibile questo ponte è il <strong>piano cartesiano</strong>.</p>
<p>Nel TOLC-I la padronanza del piano cartesiano è indispensabile fin dal primo minuto: sia nei quesiti diretti su coordinate, quadranti, simmetrie e disuguaglianze grafiche, sia come linguaggio di base per studiare rette, coniche e grafici di funzioni.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Descrivere con precisione un sistema di riferimento cartesiano ortogonale monometrico (assi, origine, unità di misura).</li>
  <li>Associare biunivocamente ogni punto del piano a una coppia ordinata di numeri reali $(x, y)$ e leggerne correttamente ascissa e ordinata.</li>
  <li>Riconoscere i segni delle coordinate nei quattro quadranti e le equazioni degli assi e dei semipiani.</li>
  <li>Determinare i simmetrici di un punto rispetto all'asse $x$, all'asse $y$, all'origine e alle bisettrici dei quadranti.</li>
  <li>Interpretare e rappresentare regioni elementari e luoghi geometrici semplici definiti da equazioni o disequazioni in $x$ e $y$.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Questa è la lezione d'apertura della macroarea. È sufficiente conoscere i numeri reali, l'ordinamento sulla retta numerica, il valore assoluto $|a|$ e il concetto elementare di coppia ordinata.</p>
`,
    theory: String.raw`
<h3>1. Costruzione del piano cartesiano ortogonale</h3>
<p>Si tracciano nel piano due rette reali tra loro <strong>perpendicolari</strong> (ortogonali), che si intersecano in un punto $O$ detto <strong>origine</strong>:</p>
<ul>
  <li>la retta orizzontale, orientata verso destra, è l'<strong>asse delle ascisse</strong> (o asse $x$);</li>
  <li>la retta verticale, orientata verso l'alto, è l'<strong>asse delle ordinate</strong> (o asse $y$).</li>
</ul>
<p>Quando si sceglie la stessa unità di misura su entrambi gli assi, il sistema si dice <strong>monometrico</strong> (o ortonormale). Questa scelta è cruciale in geometria analitica perché preserva le distanze reali e gli angoli retti (ad esempio, una circonferenza appare davvero come una circonferenza e non come un'ellisse schiacciata).</p>

<h3>2. Corrispondenza biunivoca tra punti e coppie ordinate</h3>
<p>Dato un punto qualsiasi $P$ nel piano, si tracciano da $P$ le proiezioni ortogonali sugli assi: il piede sull'asse $x$ individua un unico numero reale $x_P$ (l'<strong>ascissa</strong>), mentre il piede sull'asse $y$ individua un unico numero reale $y_P$ (l'<strong>ordinata</strong>). Viceversa, ogni coppia ordinata $(a, b) \in \mathbb{R}^2$ individua un solo punto $P(a, b)$.</p>
<p>Si dice <em>coppia ordinata</em> perché l'ordine dei due numeri conta: $(2, -3) \neq (-3, 2)$. In generale $(a, b) = (c, d)$ se e solo se $a = c$ <strong>e</strong> $b = d$.</p>

<h3>3. I quattro quadranti e i punti sugli assi</h3>
<p>Gli assi cartesiani dividono il piano in quattro regioni aperte dette <strong>quadranti</strong>, numerate in senso <em>antiorario</em> a partire da quello in alto a destra:</p>
<ul>
  <li><strong>I quadrante:</strong> $x \gt 0$ e $y \gt 0$ (entrambe positive).</li>
  <li><strong>II quadrante:</strong> $x \lt 0$ e $y \gt 0$ (ascissa negativa, ordinata positiva).</li>
  <li><strong>III quadrante:</strong> $x \lt 0$ e $y \lt 0$ (entrambe negative).</li>
  <li><strong>IV quadrante:</strong> $x \gt 0$ e $y \lt 0$ (ascissa positiva, ordinata negativa).</li>
</ul>
<p>Attenzione a una distinzione rigorosa: i punti situati sugli assi <strong>non appartengono a nessun quadrante</strong> (in senso stretto). In particolare, i punti sull'asse $x$ hanno ordinata nulla ($y = 0$), i punti sull'asse $y$ hanno ascissa nulla ($x = 0$), e l'origine ha coordinate $O(0, 0)$.</p>

<h3>4. Simmetrie fondamentali nel piano</h3>
<p>Le simmetrie rispetto agli elementi principali del riferimento trasformano le coordinate di $P(x, y)$ mediante semplici cambi di segno o scambi tra $x$ e $y$:</p>
<ul>
  <li><strong>Simmetria rispetto all'asse $x$:</strong> l'ascissa resta invariata, l'ordinata cambia segno, ottenendo $P_x(x, -y)$.</li>
  <li><strong>Simmetria rispetto all'asse $y$:</strong> l'ordinata resta invariata, l'ascissa cambia segno, ottenendo $P_y(-x, y)$.</li>
  <li><strong>Simmetria rispetto all'origine $O$ (simmetria centrale):</strong> cambiano segno entrambe le coordinate, ottenendo $P_O(-x, -y)$.</li>
  <li><strong>Simmetria rispetto alla bisettrice del I e III quadrante ($y = x$):</strong> le coordinate si scambiano, ottenendo $P'(y, x)$. Questa proprietà tornerà centrale nello studio della funzione inversa.</li>
  <li><strong>Simmetria rispetto alla bisettrice del II e IV quadrante ($y = -x$):</strong> si scambiano e cambiano segno, ottenendo $P''(-y, -x)$.</li>
</ul>

<h3>5. Regioni del piano e luoghi geometrici elementari</h3>
<p>Una condizione algebrica su $(x, y)$ seleziona il sottoinsieme dei punti del piano che la soddisfano:</p>
<ul>
  <li>L'equazione $x = k$ descrive una retta verticale (tutti i punti con ascissa $k$); la disequazione $x \gt k$ descrive il semipiano aperto a destra di essa.</li>
  <li>L'equazione $y = k$ descrive una retta orizzontale; la disequazione $y \le k$ descrive il semipiano chiuso sotto di essa (retta inclusa).</li>
  <li>Una doppia disuguaglianza del tipo $a \le x \le b$ e $c \le y \le d$ definisce un <strong>rettangolo</strong> (con lati paralleli agli assi) e la sua parte interna.</li>
  <li>Disuguaglianze con il segno del prodotto, come $xy \gt 0$, riuniscono i quadranti in cui $x$ e $y$ sono concordi (I e III quadrante), mentre $xy \lt 0$ individua II e IV quadrante.</li>
</ul>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Sistema di riferimento cartesiano ortogonale</div>
  <p>Un <strong>sistema di riferimento cartesiano ortogonale monometrico</strong> $Oxy$ è costituito da due rette reali orientate e perpendicolari passanti per lo stesso punto $O$ (origine) e dotate della medesima unità di misura $u$. L'insieme delle coppie ordinate di numeri reali è il prodotto cartesiano $\mathbb{R}^2 = \{(x, y) \mid x \in \mathbb{R},\; y \in \mathbb{R}\}$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Ascissa, ordinata e punto</div>
  <p>Dato $P(x_P, y_P)$ nel piano cartesiano, il primo numero $x_P$ si chiama <strong>ascissa</strong> di $P$ ed è la misura con segno del segmento di proiezione sull'asse $x$; il secondo numero $y_P$ si chiama <strong>ordinata</strong> di $P$ ed è la misura con segno del segmento di proiezione sull'asse $y$. I due numeri formano le <strong>coordinate cartesiane</strong> di $P$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Luogo geometrico</div>
  <p>Un <strong>luogo geometrico</strong> nel piano cartesiano è l'insieme di tutti e soli i punti $P(x, y)$ che soddisfano una determinata proprietà geometrica, tradotta algebricamente da una o più equazioni (o disequazioni) in $x$ e $y$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Bisettrici dei quadranti</div>
  <p>La <strong>bisettrice del I e III quadrante</strong> è il luogo dei punti con coordinate uguali ($y = x$). La <strong>bisettrice del II e IV quadrante</strong> è il luogo dei punti con coordinate opposte ($y = -x$). Entrambe passano per l'origine $O(0,0)$ e formano angoli di $45^\circ$ con gli assi.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Uguaglianza tra punti e appartenenza agli assi</div>
  $$P(x_1, y_1) = Q(x_2, y_2) \iff x_1 = x_2 \;\land\; y_1 = y_2$$
  <ul>
    <li><strong>Asse delle ascisse ($x$):</strong> $y = 0$.</li>
    <li><strong>Asse delle ordinate ($y$):</strong> $x = 0$.</li>
    <li><strong>Origine:</strong> $O(0, 0)$, unico punto comune ai due assi.</li>
  </ul>
</div>

<div class="formula-box">
  <div class="formula-box-title">Distanza di un punto dagli assi</div>
  <p>Per ogni punto $P(x_P, y_P)$:</p>
  $$d(P, \text{asse } x) = |y_P|, \qquad d(P, \text{asse } y) = |x_P|$$
  <p><em>Attenzione:</em> le distanze sono sempre <strong>non negative</strong>, quindi il valore assoluto è obbligatorio! La distanza dall'asse $x$ dipende da $y_P$ (e non da $x_P$).</p>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Trasformazione di $P(x, y)$</th>
        <th>Coordinate del punto immagine</th>
        <th>Condizione / Nota</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Simmetria rispetto all'asse $x$</td>
        <td>$(x, -y)$</td>
        <td>Punti uniti: tutto l'asse $x$ ($y = 0$)</td>
      </tr>
      <tr>
        <td>Simmetria rispetto all'asse $y$</td>
        <td>$(-x, y)$</td>
        <td>Punti uniti: tutto l'asse $y$ ($x = 0$)</td>
      </tr>
      <tr>
        <td>Simmetria rispetto all'origine $O$</td>
        <td>$(-x, -y)$</td>
        <td>Unico punto unito: $O(0, 0)$</td>
      </tr>
      <tr>
        <td>Simmetria rispetto a $y = x$</td>
        <td>$(y, x)$</td>
        <td>Punti uniti: bisettrice $y = x$</td>
      </tr>
      <tr>
        <td>Simmetria rispetto a $y = -x$</td>
        <td>$(-y, -x)$</td>
        <td>Punti uniti: bisettrice $y = -x$</td>
      </tr>
      <tr>
        <td>Simmetria rispetto a un punto $C(x_C, y_C)$</td>
        <td>$(2x_C - x,\; 2y_C - y)$</td>
        <td>$C$ è il punto medio tra $P$ e $P'$</td>
      </tr>
    </tbody>
  </table>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Regione del piano</th>
        <th>Condizione algebrica</th>
        <th>Segno del prodotto $xy$</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>I quadrante (aperto)</td>
        <td>$x \gt 0 \;\land\; y \gt 0$</td>
        <td>$xy \gt 0$</td>
      </tr>
      <tr>
        <td>II quadrante (aperto)</td>
        <td>$x \lt 0 \;\land\; y \gt 0$</td>
        <td>$xy \lt 0$</td>
      </tr>
      <tr>
        <td>III quadrante (aperto)</td>
        <td>$x \lt 0 \;\land\; y \lt 0$</td>
        <td>$xy \gt 0$</td>
      </tr>
      <tr>
        <td>IV quadrante (aperto)</td>
        <td>$x \gt 0 \;\land\; y \lt 0$</td>
        <td>$xy \lt 0$</td>
      </tr>
      <tr>
        <td>Assi cartesiani</td>
        <td>$x = 0 \;\lor\; y = 0$</td>
        <td>$xy = 0$</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Motivazione 1 — Perché la distanza di $P(x_P, y_P)$ dall'asse $x$ vale $|y_P|$</div>
  <p>Consideriamo la proiezione ortogonale $H$ di $P(x_P, y_P)$ sull'asse $x$. Per definizione di coordinate cartesiane, $H$ ha ascissa $x_P$ e ordinata $0$, quindi $H(x_P, 0)$. Il segmento $PH$ è perpendicolare all'asse $x$, perciò la sua lunghezza rappresenta esattamente la distanza di $P$ dall'asse $x$.</p>
  <p>Poiché $P$ e $H$ si trovano sulla stessa retta verticale (stessa ascissa $x_P$), la lunghezza del segmento $PH$ coincide con la distanza sulla retta reale verticale tra le ordinate $y_P$ e $0$, cioè $|y_P - 0| = |y_P|$. Analogamente, la proiezione su $y$ è $K(0, y_P)$ e $d(P, \text{asse } y) = |x_P - 0| = |x_P|$. $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Motivazione 2 — Composizione delle due simmetrie assiali = simmetria centrale</div>
  <p>Applichiamo in successione a $P(x, y)$ la simmetria rispetto all'asse $x$ e poi quella rispetto all'asse $y$:</p>
  <ol>
    <li>Simmetria rispetto all'asse $x$: $P(x, y) \mapsto P_1(x, -y)$.</li>
    <li>Simmetria rispetto all'asse $y$: $P_1(x, -y) \mapsto P_2(-x, -y)$.</li>
  </ol>
  <p>Il risultato coincide con il simmetrico di $P$ rispetto all'origine $O(0, 0)$ (che equivale anche a una rotazione di $180^\circ$ attorno a $O$). Si osserva inoltre che l'ordine non conta: invertendo le due simmetrie si ottiene $(x, y) \mapsto (-x, y) \mapsto (-x, -y)$. $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Motivazione 3 — Formula del simmetrico rispetto a un punto generico $C(x_C, y_C)$</div>
  <p>Per definizione di simmetria centrale di centro $C$, il punto $P'$ è il simmetrico di $P$ rispetto a $C$ se il segmento $PP'$ ha $C$ come punto di mezzo (ovvero gli spostamenti orizzontale e verticale da $P$ a $C$ coincidono con quelli da $C$ a $P'$):</p>
  $$x_C - x_P = x_{P'} - x_C \implies x_{P'} = 2x_C - x_P$$
  $$y_C - y_P = y_{P'} - y_C \implies y_{P'} = 2y_C - y_P$$
  <p>Nel caso particolare $C = O(0, 0)$ si ritrova immediatamente $P'(-x_P, -y_P)$. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Posizione e simmetrie di un punto</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Dato il punto $P(-3, 2)$, stabilisci in quale quadrante si trova, calcola la sua distanza dagli assi cartesiani e determina i suoi simmetrici rispetto all'asse $x$, all'asse $y$, all'origine e alla bisettrice $y = x$.</p>
    <ol class="step-list">
      <li><strong>Quadrante:</strong> l'ascissa è $x_P = -3 \lt 0$ e l'ordinata è $y_P = 2 \gt 0$. Quindi $P$ appartiene al <strong>II quadrante</strong>.</li>
      <li><strong>Distanza dagli assi:</strong> $d(P, \text{asse } x) = |y_P| = |2| = 2$; $d(P, \text{asse } y) = |x_P| = |-3| = 3$.</li>
      <li><strong>Simmetrico rispetto all'asse $x$:</strong> cambio solo il segno dell'ordinata $\Rightarrow P_x(-3, -2)$ (III quadrante).</li>
      <li><strong>Simmetrico rispetto all'asse $y$:</strong> cambio solo il segno dell'ascissa $\Rightarrow P_y(3, 2)$ (I quadrante).</li>
      <li><strong>Simmetrico rispetto all'origine $O$:</strong> cambio entrambi i segni $\Rightarrow P_O(3, -2)$ (IV quadrante).</li>
      <li><strong>Simmetrico rispetto a $y = x$:</strong> scambio le coordinate $\Rightarrow P'(2, -3)$ (IV quadrante).</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Parametro affinché un punto appartenga a un quadrante</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Determina per quali valori reali del parametro $k$ il punto $A(2k - 6,\; 4 - k)$ appartiene al IV quadrante (assi esclusi).</p>
    <ol class="step-list">
      <li>Un punto appartiene al IV quadrante se e solo se la sua ascissa è strettamente positiva e la sua ordinata è strettamente negativa:
      $$\begin{cases} 2k - 6 \gt 0 \\ 4 - k \lt 0 \end{cases}$$</li>
      <li>Risolviamo la prima disequazione: $2k \gt 6 \implies k \gt 3$.</li>
      <li>Risolviamo la seconda disequazione: $-k \lt -4 \implies k \gt 4$ (invertendo il verso quando si moltiplica per $-1$).</li>
      <li>L'intersezione delle due condizioni ($k \gt 3$ e $k \gt 4$) è $k \gt 4$, cioè $k \in (4, +\infty)$.</li>
      <li><strong>Verifica rapida:</strong> per $k = 5$ otteniamo $A(4, -1)$, effettivamente nel IV quadrante; per $k = 4$ otteniamo $A(2, 0)$, sull'asse $x$ (non ammesso).</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Riconoscere una regione definita da disuguaglianze</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Qual è l'area della regione $R$ del piano cartesiano definita dalle condizioni $|x| \le 3$ e $-1 \le y \le 4$?</p>
    <ol class="step-list">
      <li>Sciogliamo il modulo nella prima disuguaglianza: $|x| \le 3 \iff -3 \le x \le 3$.</li>
      <li>La regione $R$ è quindi l'insieme dei punti $(x, y)$ con $-3 \le x \le 3$ e $-1 \le y \le 4$: si tratta di un <strong>rettangolo</strong> con lati paralleli agli assi.</li>
      <li>Calcoliamo la lunghezza della base (lungo $x$): $b = 3 - (-3) = 6$.</li>
      <li>Calcoliamo la lunghezza dell'altezza (lungo $y$): $h = 4 - (-1) = 5$.</li>
      <li>L'area del rettangolo è $\mathcal{A} = b \cdot h = 6 \cdot 5 = 30$.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 640 400" width="640" height="400" role="img" aria-label="Piano cartesiano con i quattro quadranti, il punto P(-3,2) e i suoi simmetrici">
    <!-- Griglia -->
    <g stroke="#262c36" stroke-width="1">
      <line x1="80" y1="40" x2="80" y2="360"></line>
      <line x1="120" y1="40" x2="120" y2="360"></line>
      <line x1="160" y1="40" x2="160" y2="360"></line>
      <line x1="200" y1="40" x2="200" y2="360"></line>
      <line x1="240" y1="40" x2="240" y2="360"></line>
      <line x1="280" y1="40" x2="280" y2="360"></line>
      <line x1="360" y1="40" x2="360" y2="360"></line>
      <line x1="400" y1="40" x2="400" y2="360"></line>
      <line x1="440" y1="40" x2="440" y2="360"></line>
      <line x1="480" y1="40" x2="480" y2="360"></line>
      <line x1="520" y1="40" x2="520" y2="360"></line>
      <line x1="560" y1="40" x2="560" y2="360"></line>
      <line x1="60" y1="40" x2="580" y2="40"></line>
      <line x1="60" y1="80" x2="580" y2="80"></line>
      <line x1="60" y1="120" x2="580" y2="120"></line>
      <line x1="60" y1="160" x2="580" y2="160"></line>
      <line x1="60" y1="240" x2="580" y2="240"></line>
      <line x1="60" y1="280" x2="580" y2="280"></line>
      <line x1="60" y1="320" x2="580" y2="320"></line>
      <line x1="60" y1="360" x2="580" y2="360"></line>
    </g>

    <!-- Bisettrice y = x -->
    <line x1="160" y1="360" x2="480" y2="40" stroke="#e3b341" stroke-width="1.6" stroke-dasharray="6,5" opacity="0.85"></line>
    <text x="486" y="48" font-family="system-ui, sans-serif" font-size="12.5" font-weight="600" fill="#e3b341">y = x</text>

    <!-- Assi cartesiani (O in 320, 200; scala 1u = 40px) -->
    <line x1="50" y1="200" x2="592" y2="200" stroke="#c9d1d9" stroke-width="2"></line>
    <polygon points="600,200 589,194 589,206" fill="#c9d1d9"></polygon>
    <text x="606" y="205" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#e6edf3">x</text>

    <line x1="320" y1="370" x2="320" y2="28" stroke="#c9d1d9" stroke-width="2"></line>
    <polygon points="320,20 314,31 326,31" fill="#c9d1d9"></polygon>
    <text x="331" y="28" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#e6edf3">y</text>

    <!-- Numeri sugli assi -->
    <g font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">
      <text x="160" y="216">-4</text>
      <text x="200" y="216">-3</text>
      <text x="240" y="216">-2</text>
      <text x="280" y="216">-1</text>
      <text x="310" y="216">0</text>
      <text x="360" y="216">1</text>
      <text x="400" y="216">2</text>
      <text x="440" y="216">3</text>
      <text x="480" y="216">4</text>
    </g>
    <g font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="end">
      <text x="312" y="84">3</text>
      <text x="312" y="124">2</text>
      <text x="312" y="164">1</text>
      <text x="312" y="244">-1</text>
      <text x="312" y="284">-2</text>
      <text x="312" y="324">-3</text>
    </g>

    <!-- Etichette quadranti -->
    <g font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#8b949e">
      <text x="502" y="72">I quad. (+, +)</text>
      <text x="72" y="72">II quad. (-, +)</text>
      <text x="72" y="346">III quad. (-, -)</text>
      <text x="492" y="346">IV quad. (+, -)</text>
    </g>

    <!-- Rettangolo di proiezione e simmetrie assiali -->
    <rect x="200" y="120" width="240" height="160" fill="none" stroke="#58a6ff" stroke-width="1.3" stroke-dasharray="4,4" opacity="0.6"></rect>
    <!-- Diagonale simmetria centrale -->
    <line x1="200" y1="120" x2="440" y2="280" stroke="#f78166" stroke-width="1.3" stroke-dasharray="4,4" opacity="0.7"></line>
    <!-- Segmento perpendicolare rispetto a y = x tra P(-3,2) e P'(2,-3) -->
    <line x1="200" y1="120" x2="400" y2="320" stroke="#e3b341" stroke-width="1.3" stroke-dasharray="3,4" opacity="0.7"></line>

    <!-- Punti -->
    <circle cx="200" cy="120" r="6" fill="#58a6ff" stroke="#0d1117" stroke-width="1.5"></circle>
    <text x="190" y="110" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#58a6ff" text-anchor="end">P(-3, 2)</text>

    <circle cx="440" cy="120" r="5.5" fill="#3fb950" stroke="#0d1117" stroke-width="1.5"></circle>
    <text x="450" y="114" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#3fb950">P_y(3, 2)</text>

    <circle cx="200" cy="280" r="5.5" fill="#39c5cf" stroke="#0d1117" stroke-width="1.5"></circle>
    <text x="190" y="294" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#39c5cf" text-anchor="end">P_x(-3, -2)</text>

    <circle cx="440" cy="280" r="5.5" fill="#f78166" stroke="#0d1117" stroke-width="1.5"></circle>
    <text x="450" y="284" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#f78166">P_O(3, -2)</text>

    <circle cx="400" cy="320" r="5.5" fill="#e3b341" stroke="#0d1117" stroke-width="1.5"></circle>
    <text x="408" y="336" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e3b341">P'(2, -3)</text>

    <circle cx="320" cy="200" r="4" fill="#e6edf3"></circle>
  </svg>
  <div class="visual-caption">Figura 1 — Il punto $P(-3, 2)$ e le sue immagini tramite le simmetrie rispetto all'asse $y$ ($P_y$), all'asse $x$ ($P_x$), all'origine ($P_O$) e alla bisettrice $y = x$ ($P'$).</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 640 280" width="640" height="280" role="img" aria-label="Rappresentazione grafica della regione rettangolare definita da |x| minore o uguale a 3 e -1 minore o uguale a y minore o uguale a 4">
    <!-- Griglia (O in 320, 190; scala 1u = 34px) -->
    <g stroke="#262c36" stroke-width="1">
      <line x1="150" y1="30" x2="150" y2="250"></line>
      <line x1="184" y1="30" x2="184" y2="250"></line>
      <line x1="218" y1="30" x2="218" y2="250"></line>
      <line x1="252" y1="30" x2="252" y2="250"></line>
      <line x1="286" y1="30" x2="286" y2="250"></line>
      <line x1="354" y1="30" x2="354" y2="250"></line>
      <line x1="388" y1="30" x2="388" y2="250"></line>
      <line x1="422" y1="30" x2="422" y2="250"></line>
      <line x1="456" y1="30" x2="456" y2="250"></line>
      <line x1="490" y1="30" x2="490" y2="250"></line>
      <line x1="130" y1="54" x2="510" y2="54"></line>
      <line x1="130" y1="88" x2="510" y2="88"></line>
      <line x1="130" y1="122" x2="510" y2="122"></line>
      <line x1="130" y1="156" x2="510" y2="156"></line>
      <line x1="130" y1="224" x2="510" y2="224"></line>
    </g>

    <!-- Rettangolo R: x in [-3, 3] => [218, 422]; y in [-1, 4] => [54, 224] -->
    <rect x="218" y="54" width="204" height="170" fill="rgba(88, 166, 255, 0.16)" stroke="#58a6ff" stroke-width="2.4"></rect>

    <!-- Assi -->
    <line x1="120" y1="190" x2="516" y2="190" stroke="#c9d1d9" stroke-width="1.8"></line>
    <polygon points="524,190 513,185 513,195" fill="#c9d1d9"></polygon>
    <text x="530" y="194" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3">x</text>

    <line x1="320" y1="256" x2="320" y2="26" stroke="#c9d1d9" stroke-width="1.8"></line>
    <polygon points="320,18 315,29 325,29" fill="#c9d1d9"></polygon>
    <text x="330" y="25" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3">y</text>

    <!-- Etichette -->
    <text x="218" y="242" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#58a6ff" text-anchor="middle">-3</text>
    <text x="422" y="242" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#58a6ff" text-anchor="middle">3</text>
    <text x="308" y="58" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#58a6ff" text-anchor="end">4</text>
    <text x="308" y="236" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#58a6ff" text-anchor="end">-1</text>

    <text x="372" y="116" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3" text-anchor="middle">R: Area = 6 × 5 = 30</text>
    <text x="320" y="46" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">b = 3 − (−3) = 6</text>
    <text x="434" y="142" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2">h = 4 − (−1) = 5</text>
  </svg>
  <div class="visual-caption">Figura 2 — Interpretazione geometrica dell'Esempio 3: il sistema $|x| \le 3$ e $-1 \le y \le 4$ descrive un rettangolo chiuso di dimensioni $6 \times 5$.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Invertire ascissa e ordinata nel leggere o segnare un punto</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> collocare $P(2, -5)$ spostandosi di $2$ in verticale e di $-5$ in orizzontale.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la coppia è <em>ordinata</em>: il primo numero rappresenta sempre lo spostamento orizzontale (asse $x$), il secondo quello verticale (asse $y$).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> leggi sempre $(x, y)$ come «prima a destra/sinistra, poi in alto/basso»: $P(2, -5)$ sta nel IV quadrante.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Scambiare la distanza dall'asse $x$ con la distanza dall'asse $y$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> dire che la distanza di $P(-4, 7)$ dall'asse $x$ vale $4$ (e dimenticare il segno positivo).</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la distanza dall'asse <em>orizzontale</em> $x$ si misura in <em>verticale</em>, quindi dipende dall'ordinata $y_P$! L'ascissa $x_P$ misura invece la distanza orizzontale dall'asse verticale $y$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> memorizza l'inversione di lettere: $d(P, \text{asse } x) = |y_P| = 7$ e $d(P, \text{asse } y) = |x_P| = 4$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Confondere le equazioni degli assi ($x = 0$ e $y = 0$)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> pensare che l'equazione dell'asse $x$ sia $x = 0$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> sui punti dell'asse $x$ l'ascissa $x$ varia liberamente in tutto $\mathbb{R}$, mentre ciò che resta costantemente nullo è l'ordinata $y$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> ricorda che l'asse $x$ ha equazione $y = 0$ (e ogni retta orizzontale ha equazione $y = k$), mentre l'asse $y$ ha equazione $x = 0$ (e ogni retta verticale $x = k$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Numerare i quadranti in senso orario</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> indicare il punto $(3, -2)$ come appartenente al II quadrante.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la convenzione universale in matematica (e in trigonometria) numera i quadranti in senso <em>antiorario</em> a partire da $(+, +)$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> percorri la sequenza antioraria: I $(+, +) \to$ II $(-, +) \to$ III $(-, -) \to$ IV $(+, -)$. Il punto $(3, -2)$ è nel IV quadrante.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>Il piano cartesiano ortogonale monometrico stabilisce una corrispondenza biunivoca tra punti $P$ e coppie ordinate $(x, y) \in \mathbb{R}^2$.</li>
    <li>Quadranti in senso antiorario: I $(+,+)$, II $(-,+)$, III $(-,-)$, IV $(+,-)$; i punti con $x=0$ (asse $y$) o $y=0$ (asse $x$) non appartengono a nessun quadrante.</li>
    <li>Distanze dagli assi: $d(P, \text{asse } x) = |y_P|$ e $d(P, \text{asse } y) = |x_P|$.</li>
    <li>Simmetrie principali di $P(x, y)$: asse $x \to (x, -y)$, asse $y \to (-x, y)$, origine $\to (-x, -y)$, bisettrice $y=x \to (y, x)$, bisettrice $y=-x \to (-y, -x)$.</li>
    <li>Equazioni di base: rette verticali $x = k$, rette orizzontali $y = k$, bisettrici $y = \pm x$. Le disuguaglianze selezionano semipiani, strisce, rettangoli o coppie di quadranti ($xy \gt 0$ in I e III; $xy \lt 0$ in II e IV).</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Dato il punto $A(5, -3)$, determina: (a) il quadrante di appartenenza; (b) la distanza dall'asse $x$ e dall'asse $y$; (c) le coordinate dei simmetrici rispetto all'asse $x$, all'asse $y$, all'origine e alla bisettrice $y = -x$.</p>`,
      answer: String.raw`(a) IV quadrante; (b) $d_x = 3$, $d_y = 5$; (c) $A_x(5,3)$, $A_y(-5,-3)$, $A_O(-5,3)$, $A''(3,-5)$.`,
      solution: String.raw`
<ol>
  <li><strong>Quadrante:</strong> $x_A = 5 \gt 0$ e $y_A = -3 \lt 0$, quindi $A$ si trova nel <strong>IV quadrante</strong>.</li>
  <li><strong>Distanze dagli assi:</strong> $d(A, \text{asse } x) = |y_A| = |-3| = 3$; $d(A, \text{asse } y) = |x_A| = |5| = 5$.</li>
  <li><strong>Simmetrici:</strong>
    <ul>
      <li>Rispetto all'asse $x$: $(x, -y) \Rightarrow A_x(5, 3)$.</li>
      <li>Rispetto all'asse $y$: $(-x, y) \Rightarrow A_y(-5, -3)$.</li>
      <li>Rispetto all'origine: $(-x, -y) \Rightarrow A_O(-5, 3)$.</li>
      <li>Rispetto alla bisettrice $y = -x$: $(-y, -x) \Rightarrow A''(3, -5)$.</li>
    </ul>
  </li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Determina per quali valori dei parametri reali $a$ e $b$ i punti $P(a + 2,\; 3b - 1)$ e $Q(5 - a,\; b + 7)$ coincidono.</p>`,
      answer: String.raw`$a = \frac{3}{2}$, $b = 4$.`,
      solution: String.raw`
<p>Due punti coincidono se e solo se hanno la stessa ascissa e la stessa ordinata:</p>
$$\begin{cases} a + 2 = 5 - a \\ 3b - 1 = b + 7 \end{cases}$$
<ol>
  <li>Dalla prima equazione: $2a = 3 \implies a = \dfrac{3}{2}$.</li>
  <li>Dalla seconda equazione: $2b = 8 \implies b = 4$.</li>
</ol>
<p><strong>Verifica:</strong> sostituendo $a = \frac{3}{2}$ e $b = 4$, si ottiene $P\!\left(\frac{7}{2}, 11\right)$ e $Q\!\left(\frac{7}{2}, 11\right)$.</p>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Determina i valori reali di $k$ per i quali il punto $P(k^2 - 4,\; k - 1)$ appartiene al <strong>II quadrante</strong> (assi esclusi).</p>`,
      answer: String.raw`$1 \lt k \lt 2$, cioè $k \in (1, 2)$.`,
      solution: String.raw`
<p>Nel II quadrante si ha $x \lt 0$ e $y \gt 0$. Impostiamo il sistema:</p>
$$\begin{cases} k^2 - 4 \lt 0 \\ k - 1 \gt 0 \end{cases}$$
<ol>
  <li>La prima disequazione $(k-2)(k+2) \lt 0$ è soddisfatta per valori interni alle radici: $-2 \lt k \lt 2$.</li>
  <li>La seconda disequazione è soddisfatta per $k \gt 1$.</li>
  <li>L'intersezione tra $(-2, 2)$ e $(1, +\infty)$ è l'intervallo aperto $(1, 2)$, ossia $1 \lt k \lt 2$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Determina le coordinate del punto $P'$ simmetrico di $P(1, -4)$ rispetto al centro $C(-2, 3)$ e stabilisci in quale quadrante si trova $P'$.</p>`,
      answer: String.raw`$P'(-5, 10)$, II quadrante.`,
      solution: String.raw`
<p>Applichiamo le formule della simmetria centrale rispetto a $C(x_C, y_C)$:</p>
$$x_{P'} = 2x_C - x_P = 2(-2) - 1 = -4 - 1 = -5$$
$$y_{P'} = 2y_C - y_P = 2(3) - (-4) = 6 + 4 = 10$$
<p>Quindi $P'(-5, 10)$. Poiché $x_{P'} = -5 \lt 0$ e $y_{P'} = 10 \gt 0$, il punto $P'$ appartiene al <strong>II quadrante</strong>.</p>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Nel piano cartesiano, il punto $P(a, b)$ appartiene al III quadrante. In quale quadrante si trova il punto $Q(-b,\; a - b)$ sapendo inoltre che $|a| \gt |b|$?</p>`,
      options: [
        { label: "A", text: String.raw`I quadrante` },
        { label: "B", text: String.raw`II quadrante` },
        { label: "C", text: String.raw`III quadrante` },
        { label: "D", text: String.raw`IV quadrante` },
        { label: "E", text: String.raw`Sull'asse delle ascisse` }
      ],
      correctOption: "D",
      solution: String.raw`
<p>Poiché $P(a, b)$ sta nel III quadrante, abbiamo $a \lt 0$ e $b \lt 0$. Inoltre $|a| \gt |b|$ con entrambi negativi significa che $a$ è «più negativo» di $b$, cioè $a \lt b \lt 0$.</p>
<ul>
  <li><strong>Ascissa di $Q$:</strong> $-b$. Poiché $b \lt 0$, si ha $-b \gt 0$.</li>
  <li><strong>Ordinata di $Q$:</strong> $a - b$. Poiché $a \lt b$, si ha $a - b \lt 0$.</li>
</ul>
<p>Un punto con ascissa positiva e ordinata negativa si trova nel <strong>IV quadrante</strong>. (Verifica numerica: $a = -5, b = -2 \Rightarrow Q(2, -3)$, IV quadrante.)</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A (I quadrante):</strong> errore di chi crede che $a - b \gt 0$ perché $|a| \gt |b|$, dimenticando i segni negativi.</li>
    <li><strong>B (II quadrante):</strong> doppio errore di segno sia su $-b$ sia su $a - b$.</li>
    <li><strong>C (III quadrante):</strong> si ottiene sbagliando il segno di $-b$ (trattandolo come negativo).</li>
    <li><strong>E:</strong> sarebbe vero solo se $a = b$, escluso dall'ipotesi $|a| \gt |b|$.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale dei seguenti insiemi di punti del piano cartesiano è descritto dalla disequazione $(x - 1)(y + 2) \gt 0$?</p>`,
      options: [
        { label: "A", text: String.raw`L'unione del I e III quadrante` },
        { label: "B", text: String.raw`La regione compresa tra le rette $x = 1$ e $y = -2$` },
        { label: "C", text: String.raw`L'unione delle due regioni aperte $\{x \gt 1 \land y \gt -2\}$ e $\{x \lt 1 \land y \lt -2\}$` },
        { label: "D", text: String.raw`L'unione delle due regioni aperte $\{x \gt 1 \land y \lt -2\}$ e $\{x \lt 1 \land y \gt -2\}$` },
        { label: "E", text: String.raw`Il semipiano aperto $x \gt 1$` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Un prodotto di due fattori reali è strettamente positivo se e solo se i due fattori sono <strong>concordi</strong> (entrambi positivi oppure entrambi negativi):</p>
<ul>
  <li>Caso 1: $x - 1 \gt 0 \land y + 2 \gt 0 \iff x \gt 1 \land y \gt -2$.</li>
  <li>Caso 2: $x - 1 \lt 0 \land y + 2 \lt 0 \iff x \lt 1 \land y \lt -2$.</li>
</ul>
<p>Geometricamente sono i due quadranti opposti al vertice formati dalle rette $x = 1$ e $y = -2$ (rette escluse perché la disuguaglianza è stretta). La risposta corretta è <strong>C</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> vale per $xy \gt 0$, non tiene conto della traslazione del centro in $(1, -2)$.</li>
    <li><strong>B:</strong> descrive una striscia, confondendo due fattori moltiplicati con un sistema di limitazione.</li>
    <li><strong>D:</strong> corrisponde alla disequazione opposta $(x - 1)(y + 2) \lt 0$ (fattori discordi).</li>
    <li><strong>E:</strong> ignora completamente il segno del fattore $(y + 2)$.</li>
  </ul>
</div>
`
    }
  ]
};
