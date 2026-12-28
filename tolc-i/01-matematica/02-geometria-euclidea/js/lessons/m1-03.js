window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m1-03"] = {
  id: "m1-03",
  sections: {
    intro: String.raw`
<p>Comprendere come si dispongono due rette nel piano — se si incontrano, se formano angoli retti oppure se non si incontrano mai — è la chiave per sbloccare quasi tutti i teoremi successivi: dalla somma degli angoli interni di un triangolo, al teorema di Talete, fino alle proprietà di parallelogrammi e trapezi.</p>
<p>Nel <strong>TOLC-I</strong> i quesiti basati su <strong>rette parallele tagliate da una trasversale</strong> (anche in configurazioni a «zig-zag» o con spezzate interne alla striscia parallela) e sul concetto di <strong>distanza punto-retta</strong> come lunghezza del segmento di perpendicolare sono frequenti e richiedono un riconoscimento visivo rapido e sicuro.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Classificare le posizioni reciproche di due rette nel piano: incidenti (in particolare perpendicolari), parallele distinte e coincidenti.</li>
  <li>Enunciare e comprendere il V postulato di Euclide e le proprietà transitive di parallelismo e perpendicolarità nel piano.</li>
  <li>Definire proiezione ortogonale, distanza punto-retta e distanza tra due rette parallele.</li>
  <li>Identificare correttamente angoli alterni (interni ed esterni), corrispondenti e coniugati (interni ed esterni) formati da due rette tagliate da una trasversale.</li>
  <li>Applicare il criterio di parallelismo e il suo inverso per risolvere problemi di calcolo angolare e dimostrare il parallelismo di rette.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Dalla lezione <a href="#lesson/m1-01">1.1 — Segmenti: proprietà e misure</a> si usano rette, segmenti e distanze; dalla lezione <a href="#lesson/m1-02">1.2 — Angoli: classificazione e proprietà</a> si richiamano angoli retti, supplementari, adiacenti e opposti al vertice.</p>
`,
    theory: String.raw`
<h3>1. Posizioni reciproche di due rette nel piano</h3>
<p>Due rette $r$ e $s$ appartenenti allo <strong>stesso piano</strong> (<em>complanari</em>) possono assumere esattamente tre posizioni reciproche, classificate in base al numero di punti che hanno in comune:</p>
<ul>
  <li><strong>Incidenti</strong> ($r \cap s = \{P\}$): hanno esattamente un punto in comune e dividono il piano in quattro angoli convessi (uguali a due a due perché opposti al vertice). Un caso fondamentale sono le rette <strong>perpendicolari</strong> ($r \perp s$), che formano quattro angoli retti ($90^\circ$).</li>
  <li><strong>Parallele distinte</strong> ($r \cap s = \varnothing$): non hanno alcun punto in comune. La loro distanza reciproca si mantiene costante in ogni punto.</li>
  <li><strong>Coincidenti</strong> ($r = s$): condividono tutti gli infiniti punti. Nella convenzione euclidea moderna le rette coincidenti sono spesso incluse nella relazione di parallelismo ($r \parallel r$), così da rendere il parallelismo una relazione di equivalenza.</li>
</ul>

<h3>2. V postulato di Euclide e relazioni tra parallelismo e perpendicolarità</h3>
<p>L'intera geometria euclidea si distingue dalle geometrie non euclidee per il celeberrimo <strong>V postulato di Euclide</strong> (formulazione di Playfair): <em>data una retta $r$ e un punto $P$ non appartenente a essa, esiste una e una sola retta passante per $P$ e parallela a $r$</em>. Analogo teorema di esistenza e unicità vale per la perpendicolare: dato un punto $P$ (interno o esterno a $r$), esiste una e una sola retta passante per $P$ e perpendicolare a $r$.</p>
<p>Nel piano valgono due regole preziose per concatenare relazioni:</p>
<ul>
  <li>Due rette parallele a una terza sono parallele tra loro (<strong>transitività del parallelismo</strong>: $r \parallel t \land s \parallel t \implies r \parallel s$).</li>
  <li>Due rette <em>perpendicolari</em> alla stessa retta sono tra loro <strong>parallele</strong> ($r \perp t \land s \perp t \implies r \parallel s$). Attenzione: questa proprietà è vera nel piano, ma <em>falsa</em> nello spazio tridimensionale (come vedremo nella lezione 1.5)!</li>
</ul>

<h3>3. Proiezione ortogonale e distanza punto-retta</h3>
<p>Dato un punto $P$ e una retta $r$, la retta per $P$ perpendicolare a $r$ interseca $r$ in un unico punto $H$, detto <strong>piede della perpendicolare</strong> o <strong>proiezione ortogonale</strong> di $P$ su $r$. Il segmento $PH$ è più corto di qualunque altro segmento $PQ$ (obliquo) che unisce $P$ a un punto $Q \in r$ diverso da $H$. Per questo la lunghezza $\overline{PH}$ viene assunta come <strong>distanza del punto $P$ dalla retta $r$</strong>.</p>
<p>In modo analogo, la <strong>proiezione ortogonale di un segmento $AB$</strong> su una retta $r$ è il segmento $A'B'$ compreso tra le proiezioni degli estremi, e la sua lunghezza verifica sempre $\overline{A'B'} \le \overline{AB}$ (con uguaglianza solo se $AB \parallel r$).</p>

<h3>4. Due rette tagliate da una trasversale</h3>
<p>Una retta $t$ che interseca due rette distinte $r$ e $s$ in due punti distinti $A$ e $B$ si chiama <strong>trasversale</strong>. Attorno ad $A$ e $B$ si formano complessivamente $8$ angoli ($4$ per vertice). Si chiama <em>zona interna</em> la fascia di piano compresa tra $r$ e $s$, e <em>zone esterne</em> le due parti esterne alla fascia.</p>
<p>Le coppie di angoli formati da un angolo in $A$ e un angolo in $B$ si classificano in tre famiglie:</p>
<ul>
  <li><strong>Alterni</strong> (da parti opposte rispetto a $t$): si dividono in <em>alterni interni</em> e <em>alterni esterni</em>.</li>
  <li><strong>Corrispondenti</strong> (dalla stessa parte rispetto a $t$, uno interno e uno esterno, nella stessa «posizione relativa» nei due incroci).</li>
  <li><strong>Coniugati</strong> (dalla stessa parte rispetto a $t$, entrambi interni o entrambi esterni).</li>
</ul>
<p><strong>Teorema fondamentale delle parallele:</strong> le due rette $r$ e $s$ sono parallele <strong>se e solo se</strong> gli angoli alterni (interni o esterni) sono congruenti, oppure equivalentemente se e solo se gli angoli corrispondenti sono congruenti, oppure se e solo se gli angoli coniugati (interni o esterni) sono <strong>supplementari</strong> ($\alpha + \beta = 180^\circ$).</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Rette incidenti, perpendicolari e parallele</div>
  <ul>
    <li>Due rette nel piano si dicono <strong>incidenti</strong> se hanno esattamente un punto in comune.</li>
    <li>Due rette incidenti sono <strong>perpendicolari</strong> ($r \perp s$) se dividono il piano in quattro angoli congruenti (retti, da $90^\circ$).</li>
    <li>Due rette complanari si dicono <strong>parallele</strong> ($r \parallel s$) se non hanno punti in comune oppure se coincidono.</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Proiezione ortogonale e distanza</div>
  <ul>
    <li>La <strong>proiezione ortogonale</strong> di un punto $P$ su una retta $r$ è il punto $H = r \cap p$, dove $p$ è l'unica retta passante per $P$ e perpendicolare a $r$.</li>
    <li>La <strong>distanza di $P$ da $r$</strong> è la lunghezza $d(P, r) = \overline{PH}$ del segmento di perpendicolare condotto da $P$ a $r$.</li>
    <li>La <strong>distanza tra due rette parallele</strong> $r$ e $s$ è la distanza $d(P, s)$ di un punto qualunque $P \in r$ dalla retta $s$ (indipendente dalla scelta di $P$).</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Angoli formati da due rette tagliate da una trasversale</div>
  <p>Date due rette $r, s$ tagliate da una trasversale $t$, con angoli in alto $\{1,2,3,4\}$ e in basso $\{5,6,7,8\}$ (numerati in senso orario partendo dall'alto a sinistra):</p>
  <ul>
    <li><strong>Alterni interni:</strong> $(4, 6)$ e $(3, 5)$ (interni alla striscia, lati opposti di $t$).</li>
    <li><strong>Alterni esterni:</strong> $(1, 7)$ e $(2, 8)$ (esterni alla striscia, lati opposti di $t$).</li>
    <li><strong>Corrispondenti:</strong> $(1, 5)$, $(2, 6)$, $(3, 7)$, $(4, 8)$ (stessa posizione relativa).</li>
    <li><strong>Coniugati interni:</strong> $(4, 5)$ e $(3, 6)$; <strong>coniugati esterni:</strong> $(1, 8)$ e $(2, 7)$.</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Striscia di piano e fascio di rette</div>
  <ul>
    <li>La parte di piano compresa tra due rette parallele distinte si chiama <strong>striscia</strong>; la distanza tra le due rette è l'<strong>altezza</strong> della striscia.</li>
    <li>Un <strong>fascio improprio</strong> è l'insieme di tutte le rette del piano parallele a una retta data; un <strong>fascio proprio</strong> è l'insieme di tutte le rette del piano passanti per un punto fisso (il <em>centro</em> del fascio).</li>
  </ul>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Teorema (e criterio inverso) del parallelismo</div>
  <p>Siano $r$ e $s$ tagliate da una trasversale $t$. Le seguenti condizioni sono tutte <strong>equivalentemente necessarie e sufficienti</strong> affinché $r \parallel s$:</p>
  $$\begin{aligned}
  r \parallel s &\iff \text{una coppia di angoli alterni (interni o esterni) è congruente } (\alpha = \beta) \\
  &\iff \text{una coppia di angoli corrispondenti è congruente } (\alpha = \beta) \\
  &\iff \text{una coppia di angoli coniugati (interni o esterni) è supplementare } (\alpha + \beta = 180^\circ)
  \end{aligned}$$
  <p><em>Conseguenza pratica:</em> se $r \parallel s$ e un angolo qualsiasi degli $8$ misura $\alpha$ (non retto), allora <strong>quattro</strong> angoli misurano $\alpha$ e gli altri <strong>quattro</strong> misurano $180^\circ - \alpha$.</p>
</div>

<div class="formula-box">
  <div class="formula-box-title">Regola della spezzata tra due rette parallele («teorema dello zig-zag»)</div>
  <p>Se tra due rette parallele $r \parallel s$ si traccia una spezzata con vertici interni che formano angoli rivolti alternativamente a sinistra ($\alpha_1, \alpha_2, \dots$) e a destra ($\beta_1, \beta_2, \dots$):</p>
  $$\sum \alpha_i = \sum \beta_j$$
  <p><em>Caso a un solo gomito (frequente nel TOLC-I):</em> se un punto $P$ interno alla striscia determina un angolo $\gamma$ formato da due semirette che tagliano $r$ e $s$ formando gli angoli acuti interni $\alpha$ (su $r$) e $\beta$ (su $s$) dalla stessa parte di $\gamma$, allora $\gamma = \alpha + \beta$.</p>
</div>

<div class="formula-box">
  <div class="formula-box-title">Proprietà logiche nel piano (attenzione alle differenze con lo spazio!)</div>
  <ul>
    <li><strong>Parallelismo:</strong> relazione di equivalenza (riflessiva, simmetrica, transitiva).</li>
    <li><strong>Perpendicolarità:</strong> simmetrica, <em>non</em> riflessiva, <em>non</em> transitiva: nel piano $r \perp t \land s \perp t \implies r \parallel s$.</li>
    <li><strong>Rette parallele con una trasversale perpendicolare:</strong> se $r \parallel s$ e $t \perp r$, allora $t \perp s$.</li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Coppia di angoli</th>
        <th>Posizione rispetto a $r, s$</th>
        <th>Posizione rispetto a $t$</th>
        <th>Relazione se $r \parallel s$</th>
        <th>Verifica rapida</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Alterni interni</td>
        <td>Entrambi interni</td>
        <td>Lati opposti</td>
        <td>Congruenti ($\alpha = \beta$)</td>
        <td>Forma a <strong>Z</strong></td>
      </tr>
      <tr>
        <td>Alterni esterni</td>
        <td>Entrambi esterni</td>
        <td>Lati opposti</td>
        <td>Congruenti ($\alpha = \beta$)</td>
        <td>Esterni incrociati</td>
      </tr>
      <tr>
        <td>Corrispondenti</td>
        <td>Uno interno, uno esterno</td>
        <td>Stesso lato</td>
        <td>Congruenti ($\alpha = \beta$)</td>
        <td>Forma a <strong>F</strong></td>
      </tr>
      <tr>
        <td>Coniugati interni</td>
        <td>Entrambi interni</td>
        <td>Stesso lato</td>
        <td>Supplementari ($\alpha + \beta = 180^\circ$)</td>
        <td>Forma a <strong>C</strong> (o U)</td>
      </tr>
      <tr>
        <td>Coniugati esterni</td>
        <td>Entrambi esterni</td>
        <td>Stesso lato</td>
        <td>Supplementari ($\alpha + \beta = 180^\circ$)</td>
        <td>Esterni sullo stesso lato</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Equivalenza tra alterni interni congruenti e coniugati interni supplementari</div>
  <p>Consideriamo due rette $r, s$ tagliate da $t$, con angoli interni $\alpha$ (su $r$, a sinistra di $t$), $\delta$ (su $r$, a destra di $t$) e $\beta$ (su $s$, a destra di $t$). La coppia $(\alpha, \beta)$ è <em>alterna interna</em>; la coppia $(\delta, \beta)$ è <em>coniugata interna</em>.</p>
  <ol>
    <li>Sulla retta $r$, gli angoli $\alpha$ e $\delta$ sono <strong>adiacenti</strong>, quindi sempre supplementari: $\alpha + \delta = 180^\circ$, cioè $\delta = 180^\circ - \alpha$.</li>
    <li>Se vale $\alpha = \beta$ (alterni interni congruenti), sostituendo $\alpha$ con $\beta$ si ottiene $\beta + \delta = 180^\circ$ (coniugati interni supplementari).</li>
    <li>Inversamente, se vale $\delta + \beta = 180^\circ$, allora $\beta = 180^\circ - \delta = \alpha$.</li>
    <li>Inoltre, se $\gamma$ è l'angolo opposto al vertice di $\alpha$, allora $\gamma = \alpha$, per cui $\alpha = \beta \iff \gamma = \beta$ (corrispondenti congruenti). $\square$</li>
  </ol>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Regola del «gomito» tra due rette parallele</div>
  <p><strong>Enunciato:</strong> Siano $r \parallel s$ e sia $P$ un punto interno alla striscia. Sia $A \in r$ e $B \in s$ con l'angolo convesso $\widehat{APB}$ rivolto a destra; se le semirette $PA$ e $PB$ formano rispettivamente con $r$ e $s$ gli angoli $\alpha$ e $\beta$ rivolti a destra, allora $\widehat{APB} = \alpha + \beta$.</p>
  <ol>
    <li>Per il V postulato di Euclide, tracciamo l'unica retta $u$ passante per $P$ e parallela a $r$.</li>
    <li>Per la proprietà transitiva del parallelismo, poiché $u \parallel r$ e $r \parallel s$, si ha anche $u \parallel s$.</li>
    <li>La retta $u$ divide l'angolo $\widehat{APB}$ in due angoli consecutivi $\gamma_1$ (superiore) e $\gamma_2$ (inferiore), tali che $\widehat{APB} = \gamma_1 + \gamma_2$.</li>
    <li>Con riferimento alle parallele $r \parallel u$ tagliate dalla trasversale $AP$, gli angoli $\alpha$ e $\gamma_1$ sono <strong>alterni interni</strong>, dunque $\gamma_1 = \alpha$.</li>
    <li>Analogamente, rispetto alle parallele $u \parallel s$ tagliate dalla trasversale $BP$, gli angoli $\gamma_2$ e $\beta$ sono <strong>alterni interni</strong>, dunque $\gamma_2 = \beta$.</li>
    <li>Sommando si conclude: $\widehat{APB} = \gamma_1 + \gamma_2 = \alpha + \beta$. $\square$</li>
  </ol>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Calcolo di tutti gli angoli tra due parallele</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Due rette parallele $r$ e $s$ sono tagliate da una trasversale $t$. Sapendo che uno degli angoli coniugati interni è il doppio dell'altro, determina le ampiezze di tutti gli otto angoli formati.</p>
    <ol class="step-list">
      <li><strong>Applicazione del teorema delle parallele:</strong> essendo $r \parallel s$, due angoli coniugati interni $\alpha$ e $\beta$ sono supplementari: $\alpha + \beta = 180^\circ$.</li>
      <li><strong>Traduzione del rapporto:</strong> poniamo $\beta = 2\alpha$. Sostituendo: $\alpha + 2\alpha = 180^\circ \implies 3\alpha = 180^\circ \implies \alpha = 60^\circ$.</li>
      <li><strong>Secondo angolo:</strong> $\beta = 2 \times 60^\circ = 120^\circ$.</li>
      <li><strong>Tutti gli otto angoli:</strong> utilizzando angoli opposti al vertice e corrispondenti, quattro angoli misurano $60^\circ$ e quattro angoli misurano $120^\circ$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Verifica di parallelismo con parametro $x$</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Due rette $r$ e $s$ sono tagliate da una trasversale $t$. Una coppia di angoli alterni esterni ha ampiezze espresse da $(3x + 15^\circ)$ e $(5x - 25^\circ)$. Per quale valore di $x$ le rette $r$ e $s$ risultano parallele? Quale ampiezza hanno i due angoli?</p>
    <ol class="step-list">
      <li><strong>Criterio di parallelismo:</strong> $r \parallel s$ se e solo se gli angoli alterni esterni sono congruenti:
      $$3x + 15^\circ = 5x - 25^\circ.$$</li>
      <li><strong>Risoluzione dell'equazione:</strong> $15^\circ + 25^\circ = 5x - 3x \implies 40^\circ = 2x \implies x = 20^\circ$.</li>
      <li><strong>Controllo geometrico (ampiezze valide):</strong> sostituiamo $x = 20^\circ$ ottenendo $3(20^\circ) + 15^\circ = 75^\circ$ e $5(20^\circ) - 25^\circ = 75^\circ$. Poiché $0^\circ \lt 75^\circ \lt 180^\circ$, la configurazione è geometricamente valida e $r \parallel s$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Spezzata a due gomiti dentro una striscia parallela</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Date due rette parallele $r \parallel s$, una spezzata $A - P - Q - B$ (con $A \in r$, $B \in s$ e $P, Q$ interni alla striscia) forma un angolo di $35^\circ$ con $r$ aperto a destra, un angolo $\widehat{APQ} = 82^\circ$ aperto a sinistra e un angolo $\widehat{PQB} = 115^\circ$ aperto a destra. Determina l'angolo acuto $\theta$ che il segmento $QB$ forma con la retta $s$ (aperto a sinistra).</p>
    <ol class="step-list">
      <li><strong>Strategia:</strong> tracciamo mentalmente due rette ausiliarie parallele a $r$ e $s$, passanti rispettivamente per $P$ e per $Q$.</li>
      <li><strong>Scomposizione in $P$:</strong> l'angolo $\widehat{APQ} = 82^\circ$ (aperto a sinistra) è diviso dalla parallela per $P$ in due parti: quella superiore è alterna interna a $35^\circ$, quindi vale $35^\circ$; quella inferiore vale $82^\circ - 35^\circ = 47^\circ$.</li>
      <li><strong>Scomposizione in $Q$:</strong> l'angolo $\widehat{PQB} = 115^\circ$ (aperto a destra) è diviso dalla parallela per $Q$ in due parti: quella superiore è alterna interna a $47^\circ$, quindi vale $47^\circ$; quella inferiore vale $115^\circ - 47^\circ = 68^\circ$.</li>
      <li><strong>Conclusione su $s$:</strong> l'angolo $\theta$ aperto a sinistra su $s$ è alterno interno alla parte inferiore in $Q$, dunque $\theta = 68^\circ$.</li>
      <li><strong>Verifica lampo con la regola dello zig-zag:</strong> somma angoli a destra $= 35^\circ + 115^\circ = 150^\circ$; somma angoli a sinistra $= 82^\circ + \theta$. Uguagliando: $82^\circ + \theta = 150^\circ \implies \theta = 68^\circ$.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 700 245" width="700" height="245" role="img" aria-label="Due rette parallele r e s tagliate da una trasversale t con gli otto angoli numerati">
    <!-- Highlight shaded strip between r and s -->
    <rect x="40" y="74" width="620" height="96" fill="#58a6ff" fill-opacity="0.06"></rect>
    <!-- Parallel lines r and s -->
    <line x1="40" y1="74" x2="660" y2="74" stroke="#c9d1d9" stroke-width="2.4"></line>
    <line x1="40" y1="170" x2="660" y2="170" stroke="#c9d1d9" stroke-width="2.4"></line>
    <text x="52" y="64" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#e6edf3">r</text>
    <text x="52" y="190" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#e6edf3">s  (r ∥ s)</text>
    <!-- Parallel arrows on right -->
    <polyline points="622,68 632,74 622,80" fill="none" stroke="#39c5cf" stroke-width="2"></polyline>
    <polyline points="622,164 632,170 622,176" fill="none" stroke="#39c5cf" stroke-width="2"></polyline>
    <!-- Transversal t passing through A(270, 74) and B(190, 170) -> slope dy/dx = 96/-80 = -1.2 -->
    <line x1="320" y1="14" x2="140" y2="230" stroke="#39c5cf" stroke-width="2.4"></line>
    <text x="328" y="28" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#39c5cf">t</text>
    <!-- Angle highlights: alternate interior (4,6) in amber; (3,5) in blue -->
    <circle cx="270" cy="74" r="3.8" fill="#e6edf3"></circle>
    <circle cx="190" cy="170" r="3.8" fill="#e6edf3"></circle>
    <!-- Text labels 1..8 around A and B -->
    <g font-family="system-ui, sans-serif" font-size="13.5" font-weight="700">
      <!-- Around A(270, 74) -->
      <text x="236" y="60" fill="#e3b341">1 (β)</text>
      <text x="292" y="60" fill="#58a6ff">2 (α)</text>
      <text x="278" y="99" fill="#e3b341">3 (β)</text>
      <text x="214" y="99" fill="#58a6ff">4 (α)</text>
      <!-- Around B(190, 170) -->
      <text x="156" y="156" fill="#e3b341">5 (β)</text>
      <text x="212" y="156" fill="#58a6ff">6 (α)</text>
      <text x="198" y="196" fill="#e3b341">7 (β)</text>
      <text x="134" y="196" fill="#58a6ff">8 (α)</text>
    </g>
    <!-- Legend box on right side -->
    <rect x="382" y="90" width="260" height="122" rx="8" fill="#161b22" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="398" y="114" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e6edf3">Relazioni quando r ∥ s:</text>
    <text x="398" y="138" font-family="system-ui, sans-serif" font-size="12" fill="#58a6ff">●  α: 2 = 4 = 6 = 8  (tutti acuti uguali)</text>
    <text x="398" y="160" font-family="system-ui, sans-serif" font-size="12" fill="#e3b341">●  β: 1 = 3 = 5 = 7  (tutti ottusi uguali)</text>
    <text x="398" y="182" font-family="system-ui, sans-serif" font-size="12" fill="#3fb950">●  α + β = 180°  (coniugati supplementari)</text>
    <text x="398" y="201" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2">Alterni int.: (4,6), (3,5) · Corrisp.: (1,5)...</text>
  </svg>
  <div class="visual-caption">Figura 1 — Schema cromatico degli 8 angoli formati da due parallele $r \parallel s$ tagliate da una trasversale $t$: gli angoli dello stesso colore sono congruenti; due angoli di colore diverso sono sempre supplementari.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 700 185" width="700" height="185" role="img" aria-label="Dimostrazione visiva della regola del gomito tra due rette parallele">
    <!-- Parallel lines r and s -->
    <line x1="60" y1="36" x2="640" y2="36" stroke="#c9d1d9" stroke-width="2.2"></line>
    <line x1="60" y1="148" x2="640" y2="148" stroke="#c9d1d9" stroke-width="2.2"></line>
    <!-- Auxiliary parallel u through P -->
    <line x1="60" y1="90" x2="640" y2="90" stroke="#39c5cf" stroke-width="1.6" stroke-dasharray="6,5"></line>
    <!-- Zigzag A(200,36) -> P(330,90) -> B(218,148) -->
    <polyline points="200,36 330,90 218,148" fill="none" stroke="#58a6ff" stroke-width="3" stroke-linejoin="round"></polyline>
    <circle cx="200" cy="36" r="4.5" fill="#e6edf3"></circle>
    <circle cx="330" cy="90" r="5" fill="#e3b341"></circle>
    <circle cx="218" cy="148" r="4.5" fill="#e6edf3"></circle>
    <g font-family="system-ui, sans-serif" font-size="13" font-weight="700">
      <text x="72" y="28" fill="#e6edf3">r</text>
      <text x="72" y="84" fill="#39c5cf">u  (u ∥ r ∥ s)</text>
      <text x="72" y="168" fill="#e6edf3">s</text>
      <text x="200" y="26" fill="#e6edf3" text-anchor="middle">A</text>
      <text x="346" y="83" fill="#e3b341">P</text>
      <text x="218" y="168" fill="#e6edf3" text-anchor="middle">B</text>
      <!-- Angles -->
      <text x="238" y="51" fill="#3fb950">α</text>
      <text x="292" y="84" fill="#3fb950">γ₁ = α</text>
      <text x="292" y="106" fill="#d2a8ff">γ₂ = β</text>
      <text x="255" y="142" fill="#d2a8ff">β</text>
    </g>
    <!-- Explanation box -->
    <rect x="412" y="50" width="232" height="84" rx="8" fill="#161b22" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="528" y="75" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e3b341" text-anchor="middle">Regola del «gomito»</text>
    <text x="528" y="99" font-family="system-ui, sans-serif" font-size="12.5" fill="#e6edf3" text-anchor="middle">∠APB = γ₁ + γ₂ = α + β</text>
    <text x="528" y="120" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">(per angoli alterni interni con u)</text>
  </svg>
  <div class="visual-caption">Figura 2 — La retta ausiliaria $u$ parallela a $r$ e $s$ passante per il vertice $P$ trasforma l'angolo al gomito $\widehat{APB}$ nella somma di due angoli alterni interni $\alpha + \beta$.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Dire che gli angoli coniugati interni sono sempre congruenti</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Due rette sono parallele, quindi gli angoli coniugati interni sono uguali tra loro».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> gli angoli coniugati interni sono <em>supplementari</em> ($\alpha + \beta = 180^\circ$); diventano uguali solo nel caso particolarissimo in cui la trasversale è perpendicolare ($\alpha = \beta = 90^\circ$).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> se sono dalla <em>stessa parte</em> della trasversale e entrambi interni (o entrambi esterni), scrivi sempre $\alpha + \beta = 180^\circ$, mai $\alpha = \beta$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Applicare la congruenza degli alterni interni senza verificare che $r \parallel s$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> vedere una «forma a Z» in una figura qualsiasi e assumere immediatamente che i due angoli siano uguali.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> i nomi «alterni interni», «corrispondenti» e «coniugati» descrivono la posizione rispetto a <em>due rette qualsiasi</em>; la congruenza (o supplementarità) vale <strong>solo se</strong> le due rette sono parallele!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> verifica sempre tra i dati del testo se è esplicitamente dichiarato $r \parallel s$ (oppure se lo si ricava da una coppia di rette perpendicolari a una terza).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Confondere la distanza punto-retta con la lunghezza di un segmento obliquo</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> misurare la distanza di un punto $P$ da una retta $r$ prendendo la distanza tra $P$ e il punto più comodo segnato su $r$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> qualsiasi segmento obliquo $PQ$ è strettamente più lungo del segmento di perpendicolare $PH$ (come garantito dal teorema di Pitagora: $\overline{PQ}^2 = \overline{PH}^2 + \overline{HQ}^2 \gt \overline{PH}^2$).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> la distanza punto-retta è sempre il <strong>minimo</strong> tra tutte le distanze da $P$ ai punti di $r$, realizzato esclusivamente dal piede della perpendicolare $H$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere rette parallele con rette perpendicolari nella proprietà transitiva</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Se $r \perp t$ e $s \perp t$, allora $r \perp s$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> due rette nel piano che formano entrambe $90^\circ$ con la trasversale $t$ hanno angoli corrispondenti congruenti ($90^\circ = 90^\circ$), quindi non si incontrano mai.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> nel piano ricorda la regola «perpendicolari alla stessa retta $\Rightarrow$ <strong>parallele</strong> tra loro» ($r \perp t \land s \perp t \implies r \parallel s$).</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>Nel piano due rette sono <strong>incidenti</strong> (1 punto; caso particolare: <strong>perpendicolari</strong>), <strong>parallele distinte</strong> (0 punti) o <strong>coincidenti</strong> ($\infty$ punti).</li>
    <li><strong>V postulato di Euclide:</strong> per un punto esterno a $r$ passa un'unica parallela a $r$ (e da un punto qualsiasi un'unica perpendicolare).</li>
    <li>Nel piano: $r \perp t \land s \perp t \implies r \parallel s$; inoltre il parallelismo è transitivo ($r \parallel t \land s \parallel t \implies r \parallel s$).</li>
    <li>La <strong>distanza punto-retta</strong> $d(P,r) = \overline{PH}$ è la lunghezza del segmento di perpendicolare (la più breve possibile).</li>
    <li>Con trasversale $t$: $r \parallel s \iff$ alterni congruenti $\iff$ corrispondenti congruenti $\iff$ coniugati <strong>supplementari</strong> ($\alpha + \beta = 180^\circ$).</li>
    <li>Nelle spezzate interne a due parallele, traccia parallele ausiliarie nei vertici oppure applica $\sum (\text{angoli a sinistra}) = \sum (\text{angoli a destra})$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Due rette parallele $r$ e $s$ sono tagliate da una trasversale $t$. Sapendo che uno degli angoli alterni esterni misura $52^\circ\,30'$, calcola l'ampiezza dell'angolo coniugato interno al suo angolo opposto al vertice.</p>`,
      answer: String.raw`$127^\circ\,30'$.`,
      solution: String.raw`
<ol>
  <li>Un angolo alterno esterno misura $\alpha = 52^\circ\,30'$.</li>
  <li>Il suo angolo opposto al vertice è un angolo interno che misura ancora $\alpha = 52^\circ\,30'$.</li>
  <li>Il coniugato interno di quest'ultimo è supplementare a $\alpha$ (poiché $r \parallel s$), dunque misura:
  $$\beta = 180^\circ - 52^\circ\,30' = 179^\circ\,60' - 52^\circ\,30' = 127^\circ\,30'.$$</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Stabilisci se le seguenti affermazioni riferite a rette del <strong>piano</strong> sono vere o false, motivando brevemente:</p><ol><li>Se $a \parallel b$ e $b \perp c$, allora $a \perp c$.</li><li>Se $a \perp b$ e $b \perp c$, allora $a \perp c$.</li><li>Se due rette tagliate da una trasversale formano due angoli corrispondenti entrambi di $89^\circ$, allora sono parallele.</li></ol>`,
      answer: String.raw`1) Vera; 2) Falsa ($a \parallel c$); 3) Vera.`,
      solution: String.raw`
<ol>
  <li><strong>Vera:</strong> una trasversale $c$ che taglia $b$ a $90^\circ$ forma angoli corrispondenti congruenti di $90^\circ$ anche con $a$ (poiché $a \parallel b$), dunque $a \perp c$.</li>
  <li><strong>Falsa:</strong> nel piano due rette perpendicolari a una stessa retta $b$ sono tra loro <em>parallele</em> ($a \parallel c$), non perpendicolari.</li>
  <li><strong>Vera:</strong> per il criterio inverso del parallelismo, basta che due angoli corrispondenti siano congruenti ($89^\circ = 89^\circ$) perché le rette siano parallele — non occorre che siano retti!</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Due rette parallele $r$ e $s$ sono tagliate da una trasversale $t$ nei punti $A \in r$ e $B \in s$. Si tracciano le bisettrici $p$ e $q$ di due angoli <strong>coniugati interni</strong> posti dalla stessa parte di $t$. Dimostra che $p \perp q$.</p>`,
      answer: String.raw`Dimostrazione completata: l'angolo tra $p$ e $q$ misura $90^\circ$, quindi $p \perp q$.`,
      solution: String.raw`
<ol>
  <li>Siano $\alpha$ e $\beta$ i due angoli coniugati interni. Essendo $r \parallel s$, vale $\alpha + \beta = 180^\circ$.</li>
  <li>Le bisettrici $p$ e $q$ si incontrano in un punto $P$ formando un triangolo $APB$ (non degenere perché $\frac{\alpha}{2} + \frac{\beta}{2} \lt 180^\circ$).</li>
  <li>Gli angoli interni al triangolo $APB$ in $A$ e in $B$ misurano rispettivamente $\frac{\alpha}{2}$ e $\frac{\beta}{2}$.</li>
  <li>Senza neppure usare il teorema del triangolo, tracciando la parallela $u$ a $r$ per $P$ (come nella regola del gomito), l'angolo $\widehat{APB}$ è somma di due angoli alterni interni uguali a $\frac{\alpha}{2}$ e $\frac{\beta}{2}$:
  $$\widehat{APB} = \frac{\alpha}{2} + \frac{\beta}{2} = \frac{\alpha + \beta}{2} = \frac{180^\circ}{2} = 90^\circ.$$</li>
  <li>Quindi le due bisettrici $p$ e $q$ sono perpendicolari. $\square$</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Due rette $r$ e $s$ sono tagliate da una trasversale $t$. Una coppia di angoli coniugati interni è espressa da $(4x - 10^\circ)$ e $(2x + 40^\circ)$. Determina il valore di $x$ affinché $r \parallel s$ e verifica le ampiezze dei due angoli.</p>`,
      answer: String.raw`$x = 25^\circ$; gli angoli misurano entrambi $90^\circ$ (la trasversale è perpendicolare).`,
      solution: String.raw`
<ol>
  <li>Affinché $r \parallel s$, gli angoli coniugati interni devono essere supplementari:
  $$(4x - 10^\circ) + (2x + 40^\circ) = 180^\circ.$$</li>
  <li>Semplifichiamo: $6x + 30^\circ = 180^\circ \implies 6x = 150^\circ \implies x = 25^\circ$.</li>
  <li>Calcoliamo i due angoli: $4(25^\circ) - 10^\circ = 90^\circ$ e $2(25^\circ) + 40^\circ = 90^\circ$. Somma $= 180^\circ$: in questo caso particolare $t \perp r$ e $t \perp s$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Tra due rette parallele $r$ e $s$ è tracciata una spezzata $A - P - Q - B$ (con $A \in r$, $B \in s$, $P$ e $Q$ interni alla striscia). L'angolo acuto tra $r$ e $AP$ (aperto verso destra) misura $28^\circ$, l'angolo $\widehat{APQ}$ (aperto verso sinistra) misura $74^\circ$ e l'angolo acuto tra $QB$ e $s$ (aperto verso sinistra) misura $51^\circ$. Quanto misura l'angolo $\widehat{PQB}$ (aperto verso destra)?</p>`,
      options: [
        { label: "A", text: String.raw`$46^\circ$` },
        { label: "B", text: String.raw`$83^\circ$` },
        { label: "C", text: String.raw`$97^\circ$` },
        { label: "D", text: String.raw`$102^\circ$` },
        { label: "E", text: String.raw`$125^\circ$` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Applichiamo la regola dello zig-zag tra due rette parallele: la somma degli angoli aperti verso destra uguaglia la somma degli angoli aperti verso sinistra.</p>
<ul>
  <li><strong>Aperti a destra:</strong> $28^\circ + \widehat{PQB}$.</li>
  <li><strong>Aperti a sinistra:</strong> $74^\circ + 51^\circ = 125^\circ$.</li>
</ul>
<p>Uguagliando le due somme:</p>
$$28^\circ + \widehat{PQB} = 125^\circ \implies \widehat{PQB} = 125^\circ - 28^\circ = 97^\circ.$$
<p>Controllo con parallele ausiliarie: per $P$, la parte inferiore vale $74^\circ - 28^\circ = 46^\circ$. Per $Q$, la parte superiore è alterna interna a $46^\circ$ e la parte inferiore è alterna interna a $51^\circ$, quindi $\widehat{PQB} = 46^\circ + 51^\circ = 97^\circ$.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($46^\circ$):</strong> è solo la parte <em>superiore</em> dell'angolo $\widehat{PQB}$ ($74^\circ - 28^\circ$), dimenticando di sommare $51^\circ$.</li>
    <li><strong>B ($83^\circ$):</strong> è il supplementare di $97^\circ$ ($180^\circ - 97^\circ$), errore tipico di chi sceglie l'angolo adiacente opposto.</li>
    <li><strong>D ($102^\circ$):</strong> deriva dal sommare $74^\circ + 28^\circ$ invece di sottrarre $28^\circ$.</li>
    <li><strong>E ($125^\circ$):</strong> è la somma $74^\circ + 51^\circ$ senza sottrarre $28^\circ$.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Nel piano sono date quattro rette distinte $a, b, c, d$ tali che $a \parallel b$, $b \perp c$ e $c \parallel d$. Quale delle seguenti affermazioni è <strong>certamente vera</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`$a \parallel d$` },
        { label: "B", text: String.raw`$a \perp d$` },
        { label: "C", text: String.raw`$b \parallel d$` },
        { label: "D", text: String.raw`$a \perp b$` },
        { label: "E", text: String.raw`Le rette $a$ e $d$ non hanno punti in comune.` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Concateniamo passo dopo passo le relazioni nel piano:</p>
<ol>
  <li>Da $a \parallel b$ e $b \perp c$ segue che anche $a \perp c$ (una retta perpendicolare a una di due parallele è perpendicolare anche all'altra).</li>
  <li>Da $a \perp c$ e $c \parallel d$ segue allo stesso modo che $a \perp d$.</li>
</ol>
<p>Quindi $a$ e $d$ si incontrano formando quattro angoli retti ($a \perp d$).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($a \parallel d$) e E (non hanno punti in comune):</strong> sono equivalenti e false perché $a$ e $d$ sono incidenti (perpendicolari), quindi si intersecano in un punto.</li>
    <li><strong>C ($b \parallel d$):</strong> falsa perché $b \perp c$ e $c \parallel d \implies b \perp d$.</li>
    <li><strong>D ($a \perp b$):</strong> contraddice direttamente l'ipotesi $a \parallel b$.</li>
  </ul>
</div>
`
    }
  ]
};
