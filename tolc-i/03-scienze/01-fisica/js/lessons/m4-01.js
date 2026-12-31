window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m4-01"] = {
  id: "m4-01",
  sections: {
    intro: String.raw`
<p>L'<strong>ottica geometrica</strong> studia il comportamento della luce quando incontra oggetti, specchi e lenti le cui dimensioni sono <em>molto più grandi della lunghezza d'onda</em> della luce visibile ($\lambda \approx 400$–$700\,\text{nm}$). In questo regime si possono trascurare fenomeni ondulatori come la diffrazione e l'interferenza e rappresentare la luce come fasci di <strong>raggi luminosi rettilinei</strong>.</p>
<p>In questa lezione fissiamo i principi fondamentali dell'ottica geometrica (propagazione rettilinea, ombre e penombre, reversibilità), enunciamo le <strong>leggi della riflessione</strong>, distinguiamo riflessione speculare e diffusa e analizziamo le proprietà delle immagini formate dagli <strong>specchi piani</strong>.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Enunciare i principi dell'<strong>ottica geometrica</strong> e spiegare la formazione di <strong>ombra</strong>, <strong>penombra</strong> ed eclissi.</li>
  <li>Applicare le due <strong>leggi della riflessione</strong> ($\theta_i = \theta_r$), ricordando che gli angoli si misurano rispetto alla <strong>normale</strong> alla superficie.</li>
  <li>Distinguere tra <strong>riflessione speculare</strong> e <strong>diffusione</strong> (riflessione diffusa).</li>
  <li>Descrivere e calcolare le proprietà di un'immagine formata da uno <strong>specchio piano</strong> (virtuale, diritta, stessa dimensione, simmetrica, altezza minima dello specchio).</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Nessun prerequisito interno al corso di Fisica. È utile una buona dimestichezza con la geometria piana (angoli, triangoli simili, simmetria assiale).</p>
`,
    theory: String.raw`
<h3>1. I principi dell'ottica geometrica</h3>
<p>L'ottica geometrica poggia su quattro postulati semplici ma potentissimi:</p>
<ul>
  <li><strong>Propagazione rettilinea:</strong> in un mezzo trasparente e <em>omogeneo</em> (stessa densità e proprietà in ogni punto), la luce si propaga in linea retta lungo direzioni dette <em>raggi luminosi</em>.</li>
  <li><strong>Indipendenza dei raggi:</strong> due fasci luminosi che si incrociano si attraversano senza disturbarsi reciprocamente.</li>
  <li><strong>Reversibilità del cammino ottico:</strong> se un raggio percorre una certa traiettoria da $A$ a $B$ (attraverso riflessioni e rifrazioni), un raggio inverso partito da $B$ ripercorre esattamente la stessa traiettoria fino ad $A$.</li>
  <li><strong>Leggi di riflessione e rifrazione:</strong> descrivono come cambia direzione un raggio quando incontra la superficie di separazione tra due mezzi (la rifrazione è oggetto della lezione 4.2).</li>
</ul>
<p>La propagazione rettilinea spiega le <strong>ombre</strong> (zone completamente prive di luce da una sorgente puntiforme o estesa) e le <strong>penombre</strong> (zone parzialmente illuminate da una sorgente estesa, come avviene nelle eclissi solari e lunari).</p>

<h3>2. Leggi della riflessione: speculare vs diffusa</h3>
<p>Quando un raggio colpisce una superficie in un punto $P$, si traccia la retta <strong>normale</strong> (perpendicolare) alla superficie in $P$. L'<em>angolo di incidenza</em> $\theta_i$ è l'angolo tra il raggio incidente e la normale; l'<em>angolo di riflessione</em> $\theta_r$ è l'angolo tra il raggio riflesso e la normale.</p>
<p>Le due leggi della riflessione stabiliscono che: (1) raggio incidente, raggio riflesso e normale giacciono sullo <strong>stesso piano</strong>; (2) <strong>$\theta_i = \theta_r$</strong>.</p>
<p>Se la superficie è liscia rispetto a $\lambda$ (es. specchio, acqua calma), raggi paralleli restano paralleli dopo la riflessione (<strong>riflessione speculare</strong>, che produce immagini nitide). Se è scabra (es. un foglio di carta, un muro opaco), le normali locali puntano in direzioni casuali e la luce si disperde in tutte le direzioni (<strong>riflessione diffusa o diffusione</strong>): è proprio grazie alla diffusione che riusciamo a vedere gli oggetti che non emettono luce propria da ogni angolazione!</p>

<h3>3. Specchi piani e immagini virtuali</h3>
<p>Prolungando dietro uno specchio piano i raggi riflessi provenienti da un punto oggetto $O$, essi convergono geometricamente in un unico punto $I$ situato sulla perpendicolare allo specchio alla <strong>stessa distanza</strong> ($|q| = p$). L'immagine formata da uno specchio piano ha sempre cinque proprietà:</p>
<ul>
  <li>è <strong>virtuale</strong> (i raggi non vi passano realmente, quindi non può essere proiettata su uno schermo);</li>
  <li>è <strong>diritta</strong> (non capovolta alto/basso);</li>
  <li>ha la <strong>stessa dimensione</strong> dell'oggetto (ingrandimento $G = +1$);</li>
  <li>è <strong>simmetrica</strong> rispetto al piano dello specchio (inversione fronte-retro, che genera la tipica «inversione sinistra-destra» percepita osservandosi);</li>
  <li>si trova a distanza $|q| = p$ dietro lo specchio (dunque la distanza <em>oggetto–immagine</em> è $2p$!).</li>
</ul>
<p>Un classico quesito TOLC-I riguarda l'<strong>altezza minima di uno specchio piano verticale</strong> per vedersi interamente dalla testa ai piedi: per similitudine di triangoli basta esattamente <strong>metà della propria altezza ($H/2$)</strong>, <em>indipendentemente dalla distanza dallo specchio</em>!</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Raggio luminoso e angoli di incidenza/riflessione</div>
  <p>Il <strong>raggio luminoso</strong> è la linea geometrica orientata lungo la quale si propaga l'energia luminosa (perpendicolare ai fronti d'onda). Gli angoli di incidenza ($\theta_i$) e di riflessione ($\theta_r$) si misurano <strong>sempre rispetto alla normale</strong> (perpendicolare) alla superficie nel punto di incidenza.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Immagine reale vs immagine virtuale</div>
  <p>Un'immagine è <strong>reale</strong> quando è formata dall'intersezione effettiva dei raggi luminosi riflessi o rifratti (è proiettabile su uno schermo). È <strong>virtuale</strong> quando è formata dall'intersezione dei <em>prolungamenti geometrici</em> dei raggi (visibile a occhio guardando dentro lo specchio/lente, ma non raccoglibile su uno schermo).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Ombra e penombra</div>
  <p>Dietro un corpo opaco illuminato, l'<strong>ombra</strong> è la regione raggiunta da nessun raggio della sorgente; la <strong>penombra</strong> è la regione raggiunta solo da una parte della sorgente estesa.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Relazioni fondamentali di riflessione e specchi piani</div>
  <ul>
    <li><strong>Legge della riflessione:</strong> $\theta_i = \theta_r$ (rispetto alla normale).</li>
    <li><strong>Angolo tra raggio incidente e riflesso:</strong> $\alpha = \theta_i + \theta_r = 2\theta_i$.</li>
    <li><strong>Rotazione dello specchio:</strong> ruotando uno specchio di un angolo $\varphi$, il raggio riflesso ruota di <strong>$2\varphi$</strong>!</li>
    <li><strong>Specchio piano:</strong> $q = -p$ (virtuale), $G = +1$ (diritta, stessa grandezza), distanza oggetto–immagine $= 2p$.</li>
    <li><strong>Altezza minima dello specchio verticale per vedersi interi:</strong> $h_{\min} = \dfrac{H}{2}$ (indipendente dalla distanza).</li>
    <li><strong>Numero di immagini di due specchi piani formanti un angolo $\alpha$:</strong> $N = \dfrac{360^\circ}{\alpha} - 1$ (quando $360^\circ/\alpha$ è intero, es. a $90^\circ \to 3$ immagini; a $60^\circ \to 5$ immagini; paralleli $\alpha \to 0^\circ \to \infty$ immagini).</li>
  </ul>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Altezza minima di uno specchio piano verticale ($H/2$)</div>
  <p>Sia una persona alta $H$ posta a distanza $d$ dallo specchio verticale, con gli occhi al punto $E$ (altezza $h_E$). Il raggio partito dai piedi $F$ che raggiunge gli occhi deve riflettersi in un punto $A$ dello specchio tale che $\theta_i = \theta_r$. Per simmetria rispetto alla normale in $A$, l'altezza del bordo inferiore dello specchio da terra deve essere $y_A = \frac{h_E}{2}$.</p>
  <p>Analogamente, il raggio partito dalla sommità della testa $T$ che raggiunge gli occhi $E$ si riflette in un punto $B$ situato a metà tra $T$ ed $E$: $y_B = h_E + \frac{H - h_E}{2} = \frac{H + h_E}{2}$.</p>
  <p>L'altezza utile minima dello specchio è dunque la differenza:</p>
  $$h_{\min} = y_B - y_A = \frac{H + h_E}{2} - \frac{h_E}{2} = \frac{H}{2}.$$
  <p>La distanza $d$ non compare mai nel risultato: allontanarsi o avvicinarsi allo specchio non cambia l'altezza minima necessaria! $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Rotazione del raggio riflesso di $2\varphi$</div>
  <p>Sia un raggio incidente fisso che colpisce lo specchio con angolo di incidenza $\theta_i$ rispetto alla normale $n_1$: l'angolo totale tra raggio incidente e riflesso è $2\theta_i$. Se ruotiamo lo specchio di un angolo $\varphi$, la normale ruota anch'essa di $\varphi$ ($n_2$), quindi il nuovo angolo di incidenza diventa $\theta_i' = \theta_i + \varphi$.</p>
  <p>Il nuovo angolo tra raggio incidente (fisso!) e nuovo raggio riflesso è $2\theta_i' = 2(\theta_i + \varphi) = 2\theta_i + 2\varphi$. La variazione di direzione del raggio riflesso è quindi $2\varphi$. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Angolo con la superficie vs angolo con la normale</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un raggio luminoso incide su uno specchio piano formando un angolo di $25^\circ$ con la <em>superficie dello specchio</em>. Determina l'angolo di incidenza, l'angolo di riflessione e l'angolo compreso tra raggio incidente e raggio riflesso.</p>
    <ol class="step-list">
      <li>La normale è perpendicolare alla superficie ($90^\circ$), quindi l'angolo di incidenza è il complementare:
      $$\theta_i = 90^\circ - 25^\circ = 65^\circ.$$</li>
      <li>Per la legge della riflessione: $\theta_r = \theta_i = 65^\circ$.</li>
      <li>L'angolo totale tra raggio incidente e raggio riflesso è:
      $$\alpha = \theta_i + \theta_r = 65^\circ + 65^\circ = 130^\circ.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Ombra di un palo illuminato da un lampione</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un palo verticale alto $h = 2{,}0\,\text{m}$ si trova a distanza $d = 6{,}0\,\text{m}$ dalla base di un lampione alto $H = 5{,}0\,\text{m}$. Per propagazione rettilinea della luce, calcola la lunghezza $L$ dell'ombra proiettata dal palo sul terreno orizzontale.</p>
    <ol class="step-list">
      <li>Il raggio proveniente dalla cima del lampione che sfiora la cima del palo forma due triangoli rettangoli simili: uno grande di altezza $H = 5{,}0\,\text{m}$ e base $d + L$, e uno piccolo di altezza $h = 2{,}0\,\text{m}$ e base $L$.</li>
      <li>Impostiamo la proporzione di similitudine:
      $$\frac{H}{d + L} = \frac{h}{L} \implies \frac{5{,}0}{6{,}0 + L} = \frac{2{,}0}{L}.$$</li>
      <li>Risolviamo:
      $$5L = 2(6 + L) \implies 5L = 12 + 2L \implies 3L = 12 \implies L = 4{,}0\,\text{m}.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Velocità relativa tra persona e immagine allo specchio</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Una persona si avvicina camminando a uno specchio piano fisso con velocità di $1{,}5\,\text{m/s}$. Con quale velocità si avvicina l'immagine alla persona? E che succede se la persona sta ferma e si avvicina lo specchio a $1{,}5\,\text{m/s}$?</p>
    <ol class="step-list">
      <li>Nel primo caso (specchio fermo): se la persona si trova a distanza $p$, la sua immagine si trova a distanza $p$ dietro lo specchio, quindi la distanza reciproca è $D = 2p$. Quando la persona riduce $p$ a ritmo $1{,}5\,\text{m/s}$, $D$ si riduce a ritmo $2 \cdot 1{,}5 = 3{,}0\,\text{m/s}$. Quindi l'immagine si avvicina alla persona a <strong>$3{,}0\,\text{m/s}$</strong> (e allo specchio a $1{,}5\,\text{m/s}$).</li>
      <li>Nel secondo caso (persona ferma, specchio che avanza a $1{,}5\,\text{m/s}$): anche qui $p$ diminuisce di $1{,}5\,\text{m}$ ogni secondo, quindi $D = 2p$ diminuisce di $3{,}0\,\text{m}$ ogni secondo! L'immagine si avvicina ancora alla persona a <strong>$3{,}0\,\text{m/s}$</strong>.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 740 225" width="740" height="225" role="img" aria-label="Legge della riflessione e confronto tra riflessione speculare e riflessione diffusa">
    <defs>
      <marker id="m401-in" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#e3b341"></path>
      </marker>
      <marker id="m401-rf" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#39c5cf"></path>
      </marker>
    </defs>

    <!-- Left: Law of reflection -->
    <rect x="18" y="16" width="350" height="194" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.2"></rect>
    <text x="193" y="38" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Legge della riflessione (θ_i = θ_r)</text>
    <!-- Mirror -->
    <line x1="60" y1="168" x2="326" y2="168" stroke="#c9d1d9" stroke-width="3.5"></line>
    <!-- Normal -->
    <line x1="193" y1="54" x2="193" y2="168" stroke="#9aa4b2" stroke-width="1.6" stroke-dasharray="5,4"></line>
    <text x="193" y="49" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Normale (90°)</text>
    <!-- Incident ray -->
    <line x1="90" y1="74" x2="191" y2="166" stroke="#e3b341" stroke-width="2.8" marker-end="url(#m401-in)"></line>
    <text x="108" y="116" font-family="system-ui, sans-serif" font-size="10.5" fill="#e3b341" text-anchor="end">incidente</text>
    <!-- Reflected ray -->
    <line x1="193" y1="168" x2="294" y2="76" stroke="#39c5cf" stroke-width="2.8" marker-end="url(#m401-rf)"></line>
    <text x="278" y="116" font-family="system-ui, sans-serif" font-size="10.5" fill="#39c5cf">riflesso</text>
    <!-- Angle arcs -->
    <path d="M 164 141 A 40 40 0 0 1 193 128" fill="none" stroke="#e3b341" stroke-width="1.8"></path>
    <path d="M 193 128 A 40 40 0 0 1 222 141" fill="none" stroke="#39c5cf" stroke-width="1.8"></path>
    <text x="176" y="122" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#e3b341" text-anchor="end">θ_i</text>
    <text x="210" y="122" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#39c5cf">θ_r</text>
    <text x="193" y="192" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Superficie liscia (riflessione speculare)</text>

    <!-- Right: Diffuse reflection -->
    <rect x="386" y="16" width="336" height="194" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.2"></rect>
    <text x="554" y="38" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Riflessione diffusa (superficie scabra)</text>
    <!-- Rough surface -->
    <polyline points="424,168 454,158 486,172 522,155 554,170 590,154 624,172 658,158 684,168" fill="none" stroke="#c9d1d9" stroke-width="2.5"></polyline>
    <!-- Parallel incident rays -->
    <line x1="454" y1="68" x2="484" y2="168" stroke="#e3b341" stroke-width="2" marker-end="url(#m401-in)"></line>
    <line x1="524" y1="68" x2="554" y2="168" stroke="#e3b341" stroke-width="2" marker-end="url(#m401-in)"></line>
    <line x1="594" y1="68" x2="624" y2="168" stroke="#e3b341" stroke-width="2" marker-end="url(#m401-in)"></line>
    <!-- Scattered reflected rays -->
    <line x1="486" y1="172" x2="438" y2="108" stroke="#39c5cf" stroke-width="2" marker-end="url(#m401-rf)"></line>
    <line x1="554" y1="170" x2="592" y2="94" stroke="#39c5cf" stroke-width="2" marker-end="url(#m401-rf)"></line>
    <line x1="624" y1="172" x2="678" y2="112" stroke="#39c5cf" stroke-width="2" marker-end="url(#m401-rf)"></line>
    <text x="554" y="192" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Ogni punto segue θ_i = θ_r sulla normale locale</text>
  </svg>
  <div class="visual-caption">Figura 1 — Legge della riflessione e confronto tra riflessione speculare (raggi paralleli restano paralleli) e diffusa (raggi dispersi in tutte le direzioni).</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 205" width="720" height="205" role="img" aria-label="Formazione dell'immagine virtuale simmetrica dietro uno specchio piano">
    <!-- Mirror vertical line -->
    <line x1="360" y1="24" x2="360" y2="182" stroke="#39c5cf" stroke-width="4"></line>
    <text x="360" y="197" font-family="system-ui, sans-serif" font-size="11" fill="#39c5cf" text-anchor="middle">Specchio piano</text>

    <!-- Object arrow -->
    <line x1="210" y1="158" x2="210" y2="74" stroke="#3fb950" stroke-width="3.5"></line>
    <polygon points="203,76 210,62 217,76" fill="#3fb950"></polygon>
    <text x="210" y="176" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#3fb950" text-anchor="middle">Oggetto O</text>

    <!-- Virtual image arrow -->
    <line x1="510" y1="158" x2="510" y2="74" stroke="#d2a8ff" stroke-width="3" stroke-dasharray="6,4"></line>
    <polygon points="503,76 510,62 517,76" fill="#d2a8ff"></polygon>
    <text x="510" y="176" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#d2a8ff" text-anchor="middle">Immagine virtuale I</text>

    <!-- Rays from tip of O -->
    <line x1="210" y1="66" x2="360" y2="66" stroke="#e3b341" stroke-width="1.8"></line>
    <line x1="360" y1="66" x2="510" y2="66" stroke="#d2a8ff" stroke-width="1.6" stroke-dasharray="5,4"></line>

    <line x1="210" y1="66" x2="360" y2="112" stroke="#e3b341" stroke-width="1.8"></line>
    <line x1="360" y1="112" x2="178" y2="168" stroke="#39c5cf" stroke-width="1.8"></line>
    <line x1="360" y1="112" x2="510" y2="66" stroke="#d2a8ff" stroke-width="1.6" stroke-dasharray="5,4"></line>

    <!-- Distance indicators -->
    <line x1="210" y1="42" x2="360" y2="42" stroke="#9aa4b2" stroke-width="1.4"></line>
    <text x="285" y="36" font-family="ui-monospace, monospace" font-size="11" fill="#e6edf3" text-anchor="middle">p</text>
    <line x1="360" y1="42" x2="510" y2="42" stroke="#9aa4b2" stroke-width="1.4"></line>
    <text x="435" y="36" font-family="ui-monospace, monospace" font-size="11" fill="#e6edf3" text-anchor="middle">|q| = p</text>
    <text x="360" y="18" font-family="system-ui, sans-serif" font-size="11" fill="#e3b341" text-anchor="middle">Distanza oggetto–immagine = 2p</text>
  </svg>
  <div class="visual-caption">Figura 2 — Costruzione geometrica dell'immagine virtuale in uno specchio piano: i prolungamenti dei raggi riflessi convergono nel punto simmetrico $I$ ($|q| = p$, $G = +1$).</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Misurare l'angolo di incidenza rispetto allo specchio anziché alla normale</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> se il raggio forma $30^\circ$ con lo specchio, scrivere $\theta_i = 30^\circ$ e angolo tra i raggi $= 60^\circ$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> in ottica tutti gli angoli ($\theta_i, \theta_r$, Snell) sono definiti rispetto alla <em>normale</em> alla superficie.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> calcola prima il complementare $\theta_i = 90^\circ - 30^\circ = 60^\circ$; angolo tra i raggi $= 120^\circ$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Pensare che allontanandosi dallo specchio ci si veda «più interi»</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Ho uno specchio troppo piccolo per vedermi dai piedi alla testa, quindi basta fare due passi indietro».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> per similitudine geometrica la porzione del proprio corpo visibile dipende solo dall'altezza dello specchio rispetto a $H/2$, <em>non</em> dalla distanza!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> per vederti per intero serve uno specchio verticale alto almeno $H/2$ (posizionato ad altezza opportuna).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Credere che la riflessione diffusa violi la legge $\theta_i = \theta_r$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Su un muro opaco la legge della riflessione non vale perché i raggi rimbalzano in tutte le direzioni».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> su scala microscopica ogni singolo raggio rispetta fedelmente $\theta_i = \theta_r$; cambia continuamente l'orientamento della <em>normale locale</em> perché la superficie è scabra.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $\theta_i = \theta_r$ vale puntualmente sia nella riflessione speculare sia nella diffusione.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere la distanza dall'immagine con la distanza dallo specchio</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Sono a $2\,\text{m}$ dallo specchio, quindi la mia immagine è a $2\,\text{m}$ da me».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> l'immagine dista $2\,\text{m}$ <em>dallo specchio</em>, quindi $2 + 2 = 4\,\text{m}$ dalla persona!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> distanza oggetto–immagine $= 2p$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Principi:</strong> propagazione rettilinea in mezzo omogeneo (ombre/penombre), indipendenza dei raggi, reversibilità.</li>
    <li><strong>Riflessione:</strong> raggio incidente, riflesso e normale complanari; $\theta_i = \theta_r$ (misurati dalla <em>normale</em>).</li>
    <li><strong>Speculare vs diffusa:</strong> liscia (immagine nitida) vs scabra (raggi dispersi, rende visibili gli oggetti).</li>
    <li><strong>Specchio piano:</strong> immagine <em>virtuale, diritta, stessa dimensione</em> ($G=+1$), simmetrica ($|q|=p$, dist. $O$-$I = 2p$), altezza minima $= H/2$. Ruotare specchio di $\varphi \implies$ raggio ruota di $2\varphi$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Un raggio laser incide su uno specchio piano formando un angolo di $35^\circ$ con la superficie dello specchio. Calcola l'angolo di incidenza $\theta_i$, l'angolo di riflessione $\theta_r$ e l'angolo tra raggio incidente e riflesso.</p>`,
      answer: String.raw`$\theta_i = 55^\circ$; $\theta_r = 55^\circ$; angolo totale $= 110^\circ$.`,
      solution: String.raw`
<p>$\theta_i = 90^\circ - 35^\circ = 55^\circ$; per la legge della riflessione $\theta_r = 55^\circ$; angolo compreso $= 55^\circ + 55^\circ = 110^\circ$.</p>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Una ragazza alta $1{,}68\,\text{m}$ si trova a $3{,}0\,\text{m}$ di distanza da uno specchio piano verticale. Quanto dista da lei la sua immagine? Qual è l'altezza minima dello specchio necessaria per vedersi interamente?</p>`,
      answer: String.raw`Distanza $= 6{,}0\,\text{m}$; altezza minima $= 0{,}84\,\text{m}$ ($84\,\text{cm}$).`,
      solution: String.raw`
<ol>
  <li>Distanza oggetto–immagine: $D = 2p = 2 \cdot 3{,}0 = 6{,}0\,\text{m}$.</li>
  <li>Altezza minima dello specchio: $h_{\min} = \dfrac{H}{2} = \dfrac{1{,}68}{2} = 0{,}84\,\text{m} = 84\,\text{cm}$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Due specchi piani sono disposti tra loro a un angolo $\alpha = 90^\circ$. Un raggio luminoso incide sul primo specchio con angolo di incidenza $\theta_1 = 30^\circ$. Calcola l'angolo di riflessione sul secondo specchio e dimostra che il raggio uscente è parallelo ma opposto al raggio entrante.</p>`,
      answer: String.raw`$\theta_2 = 60^\circ$; deviazione totale $= 180^\circ$ (antiparallelo al raggio incidente).`,
      solution: String.raw`
<ol>
  <li>Sul primo specchio il raggio si riflette a $\theta_{r,1} = 30^\circ$ dalla normale, formando $60^\circ$ con il primo specchio.</li>
  <li>Nel triangolo formato dai due specchi (angolo $90^\circ$) e dal raggio intermedio, il raggio forma con il secondo specchio l'angolo $180^\circ - 90^\circ - 60^\circ = 30^\circ$.</li>
  <li>L'angolo di incidenza (e riflessione) sul secondo specchio è quindi $\theta_2 = 90^\circ - 30^\circ = 60^\circ$.</li>
  <li>Le deviazioni subite sommano $2\theta_1 + 2\theta_2 = 60^\circ + 120^\circ = 180^\circ$: il raggio torna esattamente indietro parallelo al raggio incidente (principio dei catarifrangenti!).</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Quante immagini si formano di una candela posta tra due specchi piani formanti tra loro un angolo di: (a) $90^\circ$; (b) $60^\circ$; (c) $0^\circ$ (paralleli affacciati)?</p>`,
      answer: String.raw`(a) $3$ immagini; (b) $5$ immagini; (c) infinite immagini.`,
      solution: String.raw`
<p>Usiamo la formula $N = \dfrac{360^\circ}{\alpha} - 1$:</p>
<ol>
  <li>$\alpha = 90^\circ \implies N = 4 - 1 = 3$.</li>
  <li>$\alpha = 60^\circ \implies N = 6 - 1 = 5$.</li>
  <li>$\alpha = 0^\circ \implies$ infinite riflessioni successive e dunque infinite immagini teoriche (sempre più deboli).</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Un raggio luminoso colpisce perpendicolarmente uno specchio piano ($\theta_i = 0^\circ$). Se lo specchio viene ruotato di $15^\circ$ attorno a un asse perpendicolare al piano di incidenza, di quale angolo ruota il <strong>raggio riflesso</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`$7{,}5^\circ$` },
        { label: "B", text: String.raw`$15^\circ$` },
        { label: "C", text: String.raw`$30^\circ$` },
        { label: "D", text: String.raw`$45^\circ$` },
        { label: "E", text: String.raw`$0^\circ$ (non ruota)` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Ruotando lo specchio di $\varphi = 15^\circ$, anche la normale ruota di $15^\circ$: il nuovo angolo di incidenza diventa $\theta_i' = 15^\circ$ e il nuovo angolo di riflessione è $\theta_r' = 15^\circ$. Quindi rispetto al raggio incidente fisso, il raggio riflesso devia di $\theta_i' + \theta_r' = 2\varphi = 30^\circ$ (opzione <strong>C</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($7{,}5^\circ$):</strong> divide per $2$ invece di moltiplicare per $2$.</li>
    <li><strong>B ($15^\circ$):</strong> trappola più frequente — dimentica che ruotano sia l'angolo di incidenza sia quello di riflessione.</li>
    <li><strong>D ($45^\circ$) e E ($0^\circ$):</strong> incoerenti con la legge della riflessione.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale delle seguenti descrizioni caratterizza correttamente l'immagine di un oggetto reale formata da uno <strong>specchio piano</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`Reale, capovolta e della stessa dimensione` },
        { label: "B", text: String.raw`Virtuale, capovolta e ingrandita` },
        { label: "C", text: String.raw`Reale, diritta e rimpicciolita` },
        { label: "D", text: String.raw`Virtuale, diritta e della stessa dimensione` },
        { label: "E", text: String.raw`Virtuale, diritta e di dimensione dimezzata` }
      ],
      correctOption: "D",
      solution: String.raw`
<p>Uno specchio piano produce sempre un'immagine <strong>virtuale</strong> (dietro lo specchio, non proiettabile), <strong>diritta</strong> e della <strong>stessa identica dimensione</strong> dell'oggetto ($G = +1$) (opzione <strong>D</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A e C:</strong> attribuiscono un'immagine <em>reale</em>, impossibile per uno specchio piano.</li>
    <li><strong>B:</strong> descrive un caso di specchio concavo vicino al fuoco (se diritta) o oltre $C$ (se capovolta).</li>
    <li><strong>E:</strong> confonde la dimensione dell'immagine ($1:1$) con l'altezza minima dello specchio ($H/2$).</li>
  </ul>
</div>
`
    }
  ]
};
