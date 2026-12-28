window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m1-05"] = {
  id: "m1-05",
  sections: {
    intro: String.raw`
<p>Il passaggio dal piano ($\mathbb{R}^2$) allo spazio tridimensionale ($\mathbb{R}^3$) è uno dei salti concettuali più insidiosi del <strong>TOLC-I</strong>. Molte intuizioni che funzionano alla perfezione nel piano diventano <strong>false</strong> nello spazio: due rette senza punti in comune non sono più necessariamente parallele (possono essere <em>sghembe</em>), e due rette perpendicolari a una stessa retta non sono più necessariamente parallele!</p>
<p>Questa lezione fissa le basi della geometria solida: come si individua univocamente un piano, quali sono tutte le possibili posizioni reciproche tra due rette, tra una retta e un piano e tra due piani, cosa sono l'angolo diedro e il teorema delle tre perpendicolari. È il prerequisito diretto per lo studio di prismi, piramidi, cilindri, coni e sfere.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Riconoscere le quattro configurazioni che individuano univocamente un piano nello spazio.</li>
  <li>Distinguere rette complanari (incidenti, parallele) da rette <strong>sghembe</strong> e saperle individuare negli spigoli dei solidi.</li>
  <li>Classificare le posizioni reciproche retta–piano e piano–piano e conoscere i criteri di perpendicolarità retta–piano.</li>
  <li>Applicare il <strong>teorema delle tre perpendicolari</strong> e la definizione di <strong>angolo diedro</strong> e sezione normale.</li>
  <li>Evitare le tipiche generalizzazioni errate dal 2D al 3D nelle domande vero/falso del TOLC-I.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Dalla lezione <a href="#lesson/m1-03">1.3 — Rette nel piano e posizioni reciproche</a> si richiamano parallelismo, perpendicolarità e distanza punto-retta; dalla lezione <a href="#lesson/m1-04">1.4 — Luoghi geometrici notevoli</a> si richiamano le estensioni dei luoghi geometrici dallo spazio bidimensionale a quello tridimensionale.</p>
`,
    theory: String.raw`
<h3>1. Determinazione univoca di un piano nello spazio</h3>
<p>Mentre per due punti distinti passa un'unica retta, per due punti distinti nello spazio passano <strong>infiniti piani</strong> (che formano un <em>fascio proprio di piani</em> avente per asse la retta passante per i due punti, come le pagine di un libro attorno alla rilegatura). Per «bloccare» un <strong>unico piano</strong> occorre uno dei seguenti quattro requisiti equivalenti:</p>
<ol>
  <li><strong>Tre punti non allineati</strong> (ecco perché un treppiede non traballa mai!).</li>
  <li>Una <strong>retta e un punto esterno</strong> a essa.</li>
  <li>Due <strong>rette incidenti</strong> distinte.</li>
  <li>Due <strong>rette parallele</strong> distinte.</li>
</ol>
<p>Inoltre, per un postulato di appartenenza, se due punti distinti di una retta appartengono a un piano $\alpha$, allora l'<strong>intera retta giace su $\alpha$</strong>.</p>

<h3>2. Posizioni reciproche di due rette nello spazio</h3>
<p>Nello spazio compaiono due grandi famiglie: le rette <strong>complanari</strong> (esiste un piano che le contiene entrambe) e le rette <strong>non complanari</strong>:</p>
<ul>
  <li><strong>Rette complanari:</strong> possono essere <em>incidenti</em> ($1$ punto in comune), <em>parallele distinte</em> ($0$ punti in comune, ma esiste un piano comune) oppure <em>coincidenti</em>.</li>
  <li><strong>Rette sghembe:</strong> non hanno alcun punto in comune <strong>e non giacciono nello stesso piano</strong>. Non è possibile tracciare un piano che le contenga entrambe! Un esempio immediato è dato da due spigoli di un cubo che non sono paralleli e non si incontrano in un vertice (es. uno spigolo della base inferiore e uno spigolo verticale opposto).</li>
</ul>

<h3>3. Posizioni reciproche tra una retta $r$ e un piano $\alpha$</h3>
<p>Una retta $r$ e un piano $\alpha$ possono assumere esattamente tre posizioni:</p>
<ul>
  <li><strong>Appartenente (o giacente):</strong> $r \subset \alpha$ (tutti i punti di $r$ appartengono ad $\alpha$).</li>
  <li><strong>Parallela esterna:</strong> $r \cap \alpha = \varnothing$ (nessun punto in comune). Per stabilire che $r \parallel \alpha$ è sufficiente trovare una retta $s \subset \alpha$ tale che $r \parallel s$.</li>
  <li><strong>Incidente (o secante):</strong> $r \cap \alpha = \{P\}$ (un solo punto in comune, detto <em>piede</em> o <em>traccia</em>).</li>
</ul>
<p>Un caso speciale di incidenza è la <strong>perpendicolarità retta–piano</strong> ($r \perp \alpha$): una retta incidente ad $\alpha$ in $P$ si dice perpendicolare ad $\alpha$ se è perpendicolare a <em>tutte</em> le rette di $\alpha$ passanti per $P$. Fortunatamente non serve verificarne infinite: per un fondamentale criterio, <strong>basta che $r$ sia perpendicolare a due rette distinte di $\alpha$ passanti per $P$</strong>!</p>

<h3>4. Posizioni reciproche di due piani nello spazio</h3>
<p>Due piani $\alpha$ e $\beta$ nello spazio non possono mai intersecarsi in un solo punto! Le possibilità sono soltanto tre:</p>
<ul>
  <li><strong>Coincidenti:</strong> $\alpha = \beta$.</li>
  <li><strong>Paralleli distinti:</strong> $\alpha \cap \beta = \varnothing$. La distanza tra i due piani è costante.</li>
  <li><strong>Incidenti (secanti):</strong> la loro intersezione è esattamente una <strong>retta</strong> $r = \alpha \cap \beta$.</li>
</ul>
<p>Due piani incidenti dividono lo spazio in quattro regioni dette <strong>angoli diedri</strong> (l'analogo tridimensionale dell'angolo tra due rette). L'ampiezza del diedro si misura mediante la sua <strong>sezione normale</strong>: si taglia il diedro con un piano perpendicolare allo spigolo $r$, ottenendo due semirette il cui angolo piano misura il diedro. Quando tale angolo è $90^\circ$, i due piani sono <strong>perpendicolari</strong> ($\alpha \perp \beta$).</p>

<h3>5. Teorema delle tre perpendicolari e distanze 3D</h3>
<p>Se da un punto $P$ esterno al piano $\alpha$ si conduce la perpendicolare $PH \perp \alpha$ ($H \in \alpha$), e dal piede $H$ si conduce la perpendicolare $HK \perp r$ a una retta $r \subset \alpha$, allora anche la congiungente obliqua $PK$ risulta <strong>perpendicolare alla retta $r$</strong> ($PK \perp r$). È esattamente la relazione che permette di costruire l'<em>apotema laterale</em> di una piramide retta e di calcolare la distanza di un punto da uno spigolo nello spazio!</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Rette complanari e rette sghembe</div>
  <ul>
    <li>Due rette dello spazio sono <strong>complanari</strong> se esiste un piano che le contiene entrambe.</li>
    <li>Due rette dello spazio sono <strong>sghembe</strong> se non esiste alcun piano che le contenga entrambe (di conseguenza non hanno punti in comune e non sono parallele).</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Perpendicolarità retta–piano</div>
  <p>Una retta $r$ incidente a un piano $\alpha$ nel punto $P$ si dice <strong>perpendicolare</strong> ad $\alpha$ ($r \perp \alpha$) se è perpendicolare a tutte le rette di $\alpha$ passanti per $P$. In tal caso il segmento $QP$ (per ogni $Q \in r$) è il segmento più breve da $Q$ al piano $\alpha$, e la sua lunghezza definisce la <strong>distanza punto–piano</strong> $d(Q, \alpha)$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Angolo diedro, sezione normale e piani perpendicolari</div>
  <ul>
    <li>Un <strong>diedro</strong> è ciascuna delle due parti di spazio individuate da due semipiani (le <em>facce</em>) aventi la stessa retta di origine (lo <em>spigolo</em> o costola).</li>
    <li>La <strong>sezione normale</strong> di un diedro è l'angolo piano ottenuto intersecando il diedro con un piano perpendicolare allo spigolo.</li>
    <li>Due piani incidenti sono <strong>perpendicolari</strong> ($\alpha \perp \beta$) se formano quattro diedri retti (sezione normale di $90^\circ$).</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Angolo retta–piano e rette ortogonali</div>
  <ul>
    <li>L'<strong>angolo tra una retta obliquo-incidente $r$ e un piano $\alpha$</strong> è l'angolo acuto formato da $r$ con la sua proiezione ortogonale $r'$ su $\alpha$ (varia in $[0^\circ, 90^\circ]$).</li>
    <li>Nello spazio si distinguono spesso rette <em>perpendicolari</em> (incidenti a $90^\circ$, complanari) da rette <em>ortogonali</em> (anche sghembe, tali che una parallela alla prima incontri la seconda a $90^\circ$).</li>
  </ul>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Criteri fondamentali di parallelismo e perpendicolarità in $\mathbb{R}^3$</div>
  <ul>
    <li><strong>Criterio retta $\perp$ piano:</strong> se $r \perp a$ e $r \perp b$, con $a, b \subset \alpha$ rette <em>incidenti</em> (non parallele!) nel punto $P = r \cap \alpha$, allora $r \perp \alpha$.</li>
    <li><strong>Criterio piano $\perp$ piano:</strong> se un piano $\beta$ contiene una retta $r$ tale che $r \perp \alpha$, allora $\beta \perp \alpha$.</li>
    <li><strong>Criterio retta $\parallel$ piano:</strong> se $r \not\subset \alpha$ ed esiste $s \subset \alpha$ con $r \parallel s$, allora $r \parallel \alpha$.</li>
    <li><strong>Criterio piani $\parallel$:</strong> se due rette <em>incidenti</em> $a, b \subset \alpha$ sono entrambe parallele a $\beta$, allora $\alpha \parallel \beta$.</li>
    <li><strong>Proprietà che RESTA vera in 3D:</strong> due rette perpendicolari allo <em>stesso piano</em> sono parallele ($r \perp \alpha \land s \perp \alpha \implies r \parallel s$); due piani perpendicolari alla <em>stessa retta</em> sono paralleli ($\alpha \perp r \land \beta \perp r \implies \alpha \parallel \beta$).</li>
  </ul>
</div>

<div class="formula-box">
  <div class="formula-box-title">Teorema delle tre perpendicolari (relazione metrica)</div>
  <p>Se $PH \perp \alpha$ ($H \in \alpha$) e $HK \perp r$ ($r \subset \alpha$, $K \in r$), allora $PK \perp r$ e nel triangolo rettangolo $PHK$ (retto in $H$) vale:</p>
  $$\overline{PK}^2 = \overline{PH}^2 + \overline{HK}^2$$
  <p>La distanza $d(P, r)$ di $P$ dalla retta $r$ è quindi $\overline{PK} = \sqrt{d(P, \alpha)^2 + d(H, r)^2}$.</p>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Proprietà geometrica</th>
        <th>Nel PIANO ($\mathbb{R}^2$)</th>
        <th>Nello SPAZIO ($\mathbb{R}^3$)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Due rette prive di punti in comune</td>
        <td>Sempre <strong>parallele</strong></td>
        <td>Parallele <strong>oppure sghembe</strong></td>
      </tr>
      <tr>
        <td>$r \perp t$ e $s \perp t$ (due rette $\perp$ a una terza retta)</td>
        <td>Sempre $r \parallel s$</td>
        <td><strong>FALSO in generale</strong> (possono essere incidenti o sghembe!)</td>
      </tr>
      <tr>
        <td>$r \parallel t$ e $s \parallel t$ (transitività del parallelismo)</td>
        <td>Vera ($r \parallel s$)</td>
        <td><strong>Vera</strong> ($r \parallel s$)</td>
      </tr>
      <tr>
        <td>$\alpha \perp \gamma$ e $\beta \perp \gamma$ (due piani $\perp$ a un terzo piano)</td>
        <td>—</td>
        <td><strong>FALSO in generale</strong> (possono essere paralleli o incidenti)</td>
      </tr>
      <tr>
        <td>Unica perpendicolare a $r$ da un punto esterno $P$</td>
        <td>Vera ($1$ sola retta)</td>
        <td>Vera ($1$ sola retta complanare con $P$ e $r$)</td>
      </tr>
      <tr>
        <td>Intersezione tra due oggetti lineari distinti</td>
        <td>2 rette: $0$ o $1$ punto</td>
        <td>2 piani: $\varnothing$ o $1$ <strong>retta</strong> (mai un solo punto!)</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Due rette perpendicolari a una terza retta nello spazio possono essere incidenti o sghembe (controesempio nel cubo)</div>
  <p>Consideriamo un cubo $ABCDEFGH$ con base inferiore $ABCD$ e base superiore $EFGH$ (dove $AE, BF, CG, DH$ sono spigoli verticali).</p>
  <ol>
    <li><strong>Caso incidenti:</strong> prendiamo come retta $t$ lo spigolo verticale $AE$. Le rette $AB$ e $AD$ appartengono entrambe alla faccia inferiore $ABCD$, quindi sono perpendicolari ad $AE$ (poiché $AE \perp \text{piano}(ABCD)$). Eppure $AB$ e $AD$ sono <strong>incidenti</strong> (e addirittura perpendicolari!) in $A$, non parallele.</li>
    <li><strong>Caso sghembe:</strong> prendiamo come retta $t$ lo spigolo $AB$. La retta $AD$ (nella base inferiore) è perpendicolare ad $AB$ in $A$; la retta $BF$ (spigolo verticale in $B$) è perpendicolare ad $AB$ in $B$. Le due rette $AD$ e $BF$ non si incontrano e non giacciono sullo stesso piano: sono <strong>sghembe</strong>!</li>
    <li><strong>Conclusione:</strong> l'affermazione «$r \perp t \land s \perp t \implies r \parallel s$» è vera solo sotto l'ipotesi aggiuntiva che $r, s, t$ siano <em>complanari</em>. $\square$</li>
  </ol>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Giustificazione del teorema delle tre perpendicolari</div>
  <p>Siano $PH \perp \alpha$ ($H \in \alpha$), $r \subset \alpha$ e $HK \perp r$ ($K \in r$). Vogliamo mostrare che $PK \perp r$.</p>
  <ol>
    <li>Scegliamo su $r$ due punti $A$ e $B$ da parti opposte rispetto a $K$ tali che $\overline{KA} = \overline{KB}$ (così $r$ contiene la base $AB$ con punto medio $K$).</li>
    <li>Nel piano $\alpha$, essendo $HK \perp AB$ e $\overline{KA} = \overline{KB}$, la retta $HK$ è l'asse del segmento $AB$, dunque $\overline{HA} = \overline{HB}$.</li>
    <li>Poiché $PH \perp \alpha$, i triangoli $PHA$ e $PHB$ sono entrambi rettangoli in $H$; hanno il cateto $PH$ in comune e i cateti $\overline{HA} = \overline{HB}$ congruenti. Pertanto sono congruenti (LAL) e hanno ipotenuse uguali: $\overline{PA} = \overline{PB}$.</li>
    <li>Nel piano individuato da $P$ e $r$, il triangolo $PAB$ è quindi isoscele su base $AB$; la sua mediana $PK$ è anche altezza, ossia $PK \perp r$. $\square$</li>
  </ol>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Classificare coppie di spigoli in un parallelepipedo</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> In un parallelepipedo rettangolo $ABCDEFGH$ (base inferiore $ABCD$, base superiore $EFGH$, spigoli verticali $AE, BF, CG, DH$), stabilisci la posizione reciproca delle seguenti coppie di rette supporto degli spigoli: (a) $AB$ e $HG$; (b) $AB$ e $CG$; (c) $AC$ (diagonale base) e $EF$; (d) $AD$ e $DH$.</p>
    <ol class="step-list">
      <li><strong>(a) $AB$ e $HG$:</strong> entrambe appartengono al piano diagonale $ABGH$ e sono parallele a $DC$, dunque sono <strong>parallele distinte</strong> ($AB \parallel DC \parallel HG$).</li>
      <li><strong>(b) $AB$ e $CG$:</strong> $AB$ giace sul piano inferiore $ABCD$, mentre $CG$ è verticale e taglia quel piano nel solo punto $C \notin AB$. Non si incontrano e non sono complanari: sono <strong>sghembe</strong> (e ortogonali, perché $CG$ è $\perp$ all'intero piano $ABCD$).</li>
      <li><strong>(c) $AC$ e $EF$:</strong> $AC$ giace sul piano inferiore, $EF$ giace sul piano superiore (parallelo al primo). Non si incontrano. Le direzioni sono diverse ($AC$ è diagonale, $EF \parallel AB$ è parallela al lato), quindi non sono parallele: sono <strong>sghembe</strong>.</li>
      <li><strong>(d) $AD$ e $DH$:</strong> giacciono sulla faccia laterale $ADHE$ e si incontrano in $D$ formando un angolo retto: sono <strong>incidenti e perpendicolari</strong>.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Calcolo di una distanza spaziale con il teorema delle tre perpendicolari</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un punto $P$ dista $12\text{ cm}$ da un piano $\alpha$, e la sua proiezione ortogonale $H$ su $\alpha$ dista $5\text{ cm}$ da una retta $r \subset \alpha$. Quanto dista il punto $P$ dalla retta $r$? Quale distanza ha $P$ da un punto $Q \in r$ che si trova a $12\text{ cm}$ dal piede $K$ della perpendicolare da $H$ a $r$?</p>
    <ol class="step-list">
      <li><strong>Distanza $d(P, r)$:</strong> per il teorema delle tre perpendicolari, il segmento $PK$ è perpendicolare a $r$ e costituisce la distanza cercata. Nel triangolo rettangolo $PHK$ (retto in $H$):
      $$\overline{PK} = \sqrt{\overline{PH}^2 + \overline{HK}^2} = \sqrt{12^2 + 5^2} = \sqrt{144 + 25} = \sqrt{169} = 13\text{ cm}.$$</li>
      <li><strong>Distanza $\overline{PQ}$:</strong> poiché $PK \perp r$ e $Q \in r$, anche il triangolo $PKQ$ è rettangolo in $K$! Con $\overline{PK} = 13\text{ cm}$ e $\overline{KQ} = 12\text{ cm}$:
      $$\overline{PQ} = \sqrt{13^2 + 12^2} = \sqrt{169 + 144} = \sqrt{313}\text{ cm} \approx 17{,}69\text{ cm}.$$</li>
      <li><strong>Controllo diretto (Pitagora 3D):</strong> $\overline{HQ}^2 = 5^2 + 12^2 = 169$, quindi $\overline{PQ}^2 = \overline{PH}^2 + \overline{HQ}^2 = 144 + 169 = 313$. I due metodi coincidono perfettamente!</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Rette incidenti vs piani individuati e fascio di piani</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Dati nello spazio quattro punti $A, B, C, D$ <strong>non complanari</strong>, quanti piani distinti sono individuati da tali punti (presi a tre a tre)? E quante coppie di rette sghembe si possono formare usando le $6$ rette congiungenti coppie di quei quattro punti?</p>
    <ol class="step-list">
      <li><strong>Numero di piani:</strong> poiché i quattro punti non stanno sullo stesso piano, nessuna terna può essere allineata (altrimenti quella retta e il quarto punto starebbero in un unico piano). Quindi ogni terna individua un piano distinto: sono le facce di un <em>tetraedro</em>, esattamente $\binom{4}{3} = 4$ piani distinti.</li>
      <li><strong>Numero di rette:</strong> le coppie distinte tra $4$ punti sono $\binom{4}{2} = 6$ rette (i $6$ spigoli del tetraedro).</li>
      <li><strong>Coppie di rette sghembe:</strong> ogni retta (es. $AB$) incontra le $4$ rette che condividono con essa un vertice ($AC, AD, BC, BD$); l'unica retta rimanente è lo spigolo <em>opposto</em> ($CD$), che non può essere complanare con $AB$ (altrimenti $A,B,C,D$ sarebbero complanari). Quindi le coppie di rette sghembe sono esattamente <strong>$3$</strong>: $(AB, CD)$, $(AC, BD)$ e $(AD, BC)$.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 700 245" width="700" height="245" role="img" aria-label="Cubo in prospettiva assonometrica che mostra rette parallele, incidenti e sghembe">
    <!-- Left panel: Cube showing skew vs parallel vs intersecting -->
    <rect x="16" y="16" width="320" height="213" rx="10" fill="#161b22" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="176" y="38" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Posizioni reciproche in un cubo</text>
    <!-- Cube vertices (axonometric):
         Bottom face: A(90,185), B(210,185), C(256,147), D(136,147)
         Top face:    E(90,90),  F(210,90),  G(256,52),  H(136,52) -->
    <!-- Back hidden edges -->
    <line x1="136" y1="147" x2="136" y2="52" stroke="#6e7681" stroke-width="1.5" stroke-dasharray="4,4"></line>
    <line x1="136" y1="147" x2="256" y2="147" stroke="#6e7681" stroke-width="1.5" stroke-dasharray="4,4"></line>
    <line x1="90" y1="185" x2="136" y2="147" stroke="#3fb950" stroke-width="2.6" stroke-dasharray="5,3"></line>
    <!-- Visible edges -->
    <line x1="90" y1="185" x2="210" y2="185" stroke="#58a6ff" stroke-width="3"></line>
    <line x1="210" y1="185" x2="256" y2="147" stroke="#c9d1d9" stroke-width="2"></line>
    <line x1="90" y1="185" x2="90" y2="90" stroke="#c9d1d9" stroke-width="2"></line>
    <line x1="210" y1="185" x2="210" y2="90" stroke="#c9d1d9" stroke-width="2"></line>
    <line x1="256" y1="147" x2="256" y2="52" stroke="#f78166" stroke-width="3"></line>
    <line x1="90" y1="90" x2="210" y2="90" stroke="#c9d1d9" stroke-width="2"></line>
    <line x1="210" y1="90" x2="256" y2="52" stroke="#c9d1d9" stroke-width="2"></line>
    <line x1="256" y1="52" x2="136" y2="52" stroke="#58a6ff" stroke-width="2.6"></line>
    <line x1="136" y1="52" x2="90" y2="90" stroke="#c9d1d9" stroke-width="2"></line>
    <!-- Labels -->
    <g font-family="system-ui, sans-serif" font-size="11.5" font-weight="700">
      <text x="76" y="191" fill="#e6edf3">A</text>
      <text x="215" y="193" fill="#e6edf3">B</text>
      <text x="262" y="152" fill="#e6edf3">C</text>
      <text x="122" y="143" fill="#9aa4b2">D</text>
      <text x="76" y="92" fill="#e6edf3">E</text>
      <text x="215" y="96" fill="#e6edf3">F</text>
      <text x="262" y="54" fill="#e6edf3">G</text>
      <text x="122" y="54" fill="#e6edf3">H</text>
    </g>
    <text x="176" y="207" font-family="system-ui, sans-serif" font-size="11.2" fill="#58a6ff" text-anchor="middle">AB ∥ HG (parallele) · AB, AD (incidenti 90°)</text>
    <text x="176" y="221" font-family="system-ui, sans-serif" font-size="11.2" fill="#f78166" text-anchor="middle">AB e CG (sghembe: non complanari!)</text>

    <!-- Right panel: Three perpendiculars theorem -->
    <rect x="364" y="16" width="320" height="213" rx="10" fill="#161b22" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="524" y="38" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Teorema delle tre perpendicolari</text>
    <!-- Plane alpha as parallelogram -->
    <polygon points="392,188 574,188 656,120 474,120" fill="#39c5cf" fill-opacity="0.09" stroke="#39c5cf" stroke-width="1.6"></polygon>
    <text x="410" y="180" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#39c5cf">α</text>
    <!-- Line r on plane alpha -->
    <line x1="518" y1="184" x2="626" y2="128" stroke="#c9d1d9" stroke-width="2.4"></line>
    <text x="631" y="131" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e6edf3">r</text>
    <!-- Foot H on plane, K on r, P above H -->
    <!-- H(494, 152), P(494, 66), K(572, 156) -->
    <line x1="494" y1="66" x2="494" y2="152" stroke="#58a6ff" stroke-width="2.6"></line>
    <line x1="494" y1="152" x2="572" y2="156" stroke="#3fb950" stroke-width="2.4"></line>
    <line x1="494" y1="66" x2="572" y2="156" stroke="#e3b341" stroke-width="2.6"></line>
    <!-- Right angle markers at H and K -->
    <polyline points="494,141 505,141 505,152" fill="none" stroke="#58a6ff" stroke-width="1.6"></polyline>
    <polyline points="562,155 566,147 576,147" fill="none" stroke="#e3b341" stroke-width="1.6"></polyline>
    <circle cx="494" cy="66" r="4.8" fill="#e3b341"></circle>
    <circle cx="494" cy="152" r="4.2" fill="#58a6ff"></circle>
    <circle cx="572" cy="156" r="4.2" fill="#3fb950"></circle>
    <g font-family="system-ui, sans-serif" font-size="12.5" font-weight="700">
      <text x="480" y="64" fill="#e3b341">P</text>
      <text x="476" y="159" fill="#58a6ff">H</text>
      <text x="577" y="169" fill="#3fb950">K</text>
      <text x="466" y="108" fill="#58a6ff" font-size="11">1) ⊥ α</text>
      <text x="524" y="167" fill="#3fb950" font-size="11">2) ⊥ r</text>
      <text x="541" y="106" fill="#e3b341" font-size="11">3) PK ⊥ r</text>
    </g>
    <text x="524" y="213" font-family="system-ui, sans-serif" font-size="11.5" fill="#9aa4b2" text-anchor="middle">PH ⊥ α  e  HK ⊥ r  ⇒  PK ⊥ r  (PK² = PH² + HK²)</text>
  </svg>
  <div class="visual-caption">Figura 1 — A sinistra: esempi di spigoli paralleli, incidenti e sghembi in un cubo. A destra: il teorema delle tre perpendicolari, base metrica delle altezze oblique in 3D.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Dire che «due rette dello spazio che non si incontrano sono parallele»</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> applicare nello spazio la definizione piana di parallelismo ($r \cap s = \varnothing \implies r \parallel s$).</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> nello spazio due rette possono non incontrarsi pur avendo direzioni completamente diverse (rette <strong>sghembe</strong>).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> la definizione esatta nello spazio è: due rette sono parallele se non hanno punti in comune <strong>e sono complanari</strong> (oppure se coincidono).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Assumere la perpendicolarità retta–piano controllando una sola retta del piano</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «La retta $r$ è perpendicolare a una retta $a \subset \alpha$, quindi $r \perp \alpha$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> una retta inclinata (obliqua) rispetto ad $\alpha$ può comunque essere perpendicolare a una particolare retta di $\alpha$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> per garantire $r \perp \alpha$ occorre verificare la perpendicolarità rispetto a <strong>due rette distinte e incidenti</strong> giacenti nel piano $\alpha$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Confondere $r \perp t \land s \perp t$ in 3D con il caso piano</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Nello spazio, due rette perpendicolari alla stessa retta sono parallele».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> nello spazio due rette perpendicolari a $t$ possono essere parallele, incidenti (come due assi cartesiani $x$ e $y$ entrambi $\perp$ a $z$) o sghembe!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> sono sempre parallele due rette perpendicolari allo <strong>stesso piano</strong>, oppure due <strong>piani</strong> perpendicolari alla stessa retta.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Misurare un diedro tagliandolo con un piano non perpendicolare allo spigolo</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> calcolare l'ampiezza del diedro usando un angolo qualunque formato sulle facce.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> un piano obliquo rispetto allo spigolo altera l'ampiezza dell'angolo formato sulle facce, dando un valore diverso dalla vera apertura del diedro.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> per misurare correttamente un diedro, prendi sempre la <strong>sezione normale</strong> (due semirette sulle due facce entrambe <em>perpendicolari allo spigolo</em> nello stesso punto).</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li>Un unico piano nello spazio è determinato da: 3 punti non allineati, 1 retta e 1 punto esterno, 2 rette incidenti, oppure 2 rette parallele distinte.</li>
    <li>Due rette nello spazio sono <strong>complanari</strong> (incidenti, parallele o coincidenti) oppure <strong>sghembe</strong> (non complanari e prive di punti comuni).</li>
    <li>Criterio di perpendicolarità retta–piano: basta che $r$ sia $\perp$ a <strong>due rette incidenti</strong> di $\alpha$.</li>
    <li>Due piani distinti sono <strong>paralleli</strong> ($\varnothing$) oppure <strong>incidenti lungo una retta</strong> (mai in un solo punto).</li>
    <li>L'ampiezza di un <strong>diedro</strong> si misura tramite la sua <strong>sezione normale</strong> (piano $\perp$ allo spigolo).</li>
    <li><strong>Teorema delle tre perpendicolari:</strong> $PH \perp \alpha \land HK \perp r \implies PK \perp r$, con $\overline{PK}^2 = \overline{PH}^2 + \overline{HK}^2$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Quanti piani distinti dello spazio passano per: (a) una retta e un punto esterno ad essa; (b) due punti distinti; (c) tre punti allineati; (d) due rette sghembe?</p>`,
      answer: String.raw`(a) $1$; (b) infiniti; (c) infiniti; (d) $0$ (nessuno).`,
      solution: String.raw`
<ul>
  <li><strong>(a) $1$ piano:</strong> una retta e un punto non appartenente a essa determinano un unico piano.</li>
  <li><strong>(b) Infiniti piani:</strong> tutti i piani del fascio proprio avente per asse la retta passante per i due punti.</li>
  <li><strong>(c) Infiniti piani:</strong> tre punti allineati individuano la stessa retta, quindi ancora un intero fascio di piani.</li>
  <li><strong>(d) $0$ piani:</strong> per definizione, due rette sghembe non sono complanari, quindi non esiste alcun piano che le contenga entrambe.</li>
</ul>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Un punto $P$ si trova a distanza $9\text{ cm}$ da un piano $\alpha$ e la sua proiezione ortogonale $H$ su $\alpha$ dista $12\text{ cm}$ da una retta $r$ giacente in $\alpha$. Calcola la distanza di $P$ dalla retta $r$.</p>`,
      answer: String.raw`$15\text{ cm}$.`,
      solution: String.raw`
<p>Detto $K$ il piede della perpendicolare da $H$ a $r$, per il teorema delle tre perpendicolari si ha $PK \perp r$, quindi $d(P, r) = \overline{PK}$. Nel triangolo rettangolo $PHK$ (retto in $H$):</p>
$$\overline{PK} = \sqrt{\overline{PH}^2 + \overline{HK}^2} = \sqrt{9^2 + 12^2} = \sqrt{81 + 144} = \sqrt{225} = 15\text{ cm}.$$
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un segmento $AB$ lungo $10\text{ cm}$ è inclinato di $30^\circ$ rispetto a un piano $\alpha$, con l'estremo $A \in \alpha$. Determina la distanza dell'estremo $B$ dal piano $\alpha$ e la lunghezza della proiezione ortogonale $AB'$ di $AB$ su $\alpha$.</p>`,
      answer: String.raw`$d(B, \alpha) = 5\text{ cm}$; $\overline{AB'} = 5\sqrt{3}\text{ cm} \approx 8{,}66\text{ cm}$.`,
      solution: String.raw`
<ol>
  <li>Sia $B'$ la proiezione ortogonale di $B$ su $\alpha$. Poiché $BB' \perp \alpha$ e $AB' \subset \alpha$, il triangolo $AB'B$ è rettangolo in $B'$, con ipotenusa $\overline{AB} = 10\text{ cm}$ e angolo $\widehat{B'AB} = 30^\circ$.</li>
  <li>Si tratta di un triangolo rettangolo notevole $30^\circ$–$60^\circ$–$90^\circ$ (metà di un triangolo equilatero di lato $10\text{ cm}$).</li>
  <li>Il cateto opposto all'angolo di $30^\circ$ è la metà dell'ipotenusa:
  $$d(B, \alpha) = \overline{BB'} = \frac{10}{2} = 5\text{ cm}.$$</li>
  <li>Il cateto adiacente (proiezione ortogonale) si ottiene con Pitagora:
  $$\overline{AB'} = \sqrt{10^2 - 5^2} = \sqrt{75} = 5\sqrt{3}\text{ cm} \approx 8{,}66\text{ cm}.$$</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>In un cubo di spigolo $a$, considera una faccia inferiore $ABCD$ e la faccia superiore $EFGH$. Calcola la distanza tra le due rette sghembe $AB$ e $CG$, e la distanza tra i due piani paralleli $ABCD$ e $EFGH$.</p>`,
      answer: String.raw`$d(AB, CG) = a$; $d(ABCD, EFGH) = a$.`,
      solution: String.raw`
<ol>
  <li><strong>Distanza tra $ABCD$ e $EFGH$:</strong> le due facce sono parallele e lo spigolo $AE$ è perpendicolare a entrambe, dunque la distanza tra i piani è $\overline{AE} = a$.</li>
  <li><strong>Distanza tra le rette sghembe $AB$ e $CG$:</strong> ricordiamo che la distanza tra due rette sghembe è la lunghezza dell'<em>unico segmento di minima distanza</em> perpendicolare a entrambe (la perpendicolare comune).</li>
  <li>Lo spigolo $BC$ appartiene alla faccia $ABCD$ (quindi è perpendicolare ad $AB$ in $B$ perché $ABCD$ è un quadrato) ed è perpendicolare anche allo spigolo verticale $CG$ in $C$ (poiché $CG \perp \text{piano}(ABCD)$).</li>
  <li>Pertanto $BC$ è la perpendicolare comune alle due rette sghembe $AB$ e $CG$, e la loro distanza vale esattamente $\overline{BC} = a$.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale delle seguenti affermazioni riferite a rette e piani dello <strong>spazio tridimensionale</strong> è <strong>sempre vera</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`Due rette perpendicolari a una stessa retta sono parallele tra loro.` },
        { label: "B", text: String.raw`Due piani perpendicolari a uno stesso piano sono paralleli tra loro.` },
        { label: "C", text: String.raw`Due rette che non hanno punti in comune sono parallele.` },
        { label: "D", text: String.raw`Due piani perpendicolari a una stessa retta sono paralleli tra loro.` },
        { label: "E", text: String.raw`Una retta perpendicolare a una retta di un piano è perpendicolare al piano.` }
      ],
      correctOption: "D",
      solution: String.raw`
<p>Se due piani distinti $\alpha$ e $\beta$ fossero entrambi perpendicolari a una retta $r$ ma si intersecassero in un punto $P$, allora per $P$ passerebbero due piani distinti perpendicolari a $r$, cosa impossibile nello spazio euclideo (esiste un <em>unico</em> piano perpendicolare a $r$ passante per un punto dato). Dunque $\alpha \parallel \beta$ è <strong>sempre vera</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A falsa:</strong> in un cubo, $AB \perp AE$ e $AD \perp AE$ sono incidenti; $AD \perp AB$ e $BF \perp AB$ sono sghembe.</li>
    <li><strong>B falsa:</strong> due pareti adiacenti di una stanza sono entrambe perpendicolari al pavimento, ma si incontrano a $90^\circ$ (sono perpendicolari, non parallele!).</li>
    <li><strong>C falsa:</strong> ignora l'esistenza delle rette <em>sghembe</em>.</li>
    <li><strong>E falsa:</strong> occorre che la retta sia perpendicolare ad almeno <em>due rette incidenti</em> del piano.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Un segmento $PQ$ ha gli estremi su due piani paralleli $\alpha$ e $\beta$ distanti $8\text{ cm}$ tra loro. Sapendo che la proiezione ortogonale di $PQ$ sul piano $\alpha$ misura $6\text{ cm}$, quanto misura il segmento $PQ$?</p>`,
      options: [
        { label: "A", text: String.raw`$2\sqrt{7}\text{ cm}$` },
        { label: "B", text: String.raw`$10\text{ cm}$` },
        { label: "C", text: String.raw`$12\text{ cm}$` },
        { label: "D", text: String.raw`$14\text{ cm}$` },
        { label: "E", text: String.raw`$48\text{ cm}$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Sia $P \in \alpha$ e $Q \in \beta$, e sia $Q'$ la proiezione ortogonale di $Q$ su $\alpha$. Poiché $\alpha \parallel \beta$, la lunghezza $\overline{QQ'}$ coincide con la distanza tra i due piani, cioè $\overline{QQ'} = 8\text{ cm}$.</p>
<p>La proiezione ortogonale di $PQ$ su $\alpha$ è il segmento $PQ'$, lungo $6\text{ cm}$. Poiché $QQ' \perp \alpha$, il triangolo $PQ'Q$ è rettangolo in $Q'$:</p>
$$\overline{PQ} = \sqrt{\overline{PQ'}^2 + \overline{QQ'}^2} = \sqrt{6^2 + 8^2} = \sqrt{36 + 64} = \sqrt{100} = 10\text{ cm}.$$
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($2\sqrt{7}\text{ cm}$):</strong> errore di chi sottrae i quadrati ($\sqrt{8^2 - 6^2}$) scambiando il segmento obliquo $PQ$ (ipotenusa) con un cateto!</li>
    <li><strong>C ($12\text{ cm}$):</strong> doppio della proiezione, senza alcuna giustificazione geometrica.</li>
    <li><strong>D ($14\text{ cm}$):</strong> semplice somma lineare $8 + 6$, violando la disuguaglianza triangolare ($14$ non può essere l'ipotenusa di cateti $6$ e $8$).</li>
    <li><strong>E ($48\text{ cm}$):</strong> prodotto $6 \times 8$ (confusione dimensionale).</li>
  </ul>
</div>
`
    }
  ]
};
