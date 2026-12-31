window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m2-02"] = {
  id: "m2-02",
  sections: {
    intro: String.raw`
<p>Questa lezione completa lo studio dei legami forti affrontando il <strong>legame covalente</strong>, la <strong>struttura delle molecole</strong> e i <strong>composti molecolari</strong>: è una delle lezioni più importanti dell'intero programma TOLC-I, poiché costituisce il ponte diretto verso le proprietà fisiche della materia (2.3), l'acqua (2.4) e la chimica organica (Modulo 5).</p>
<p>Imparerai a capire quando due atomi condividono elettroni in modo simmetrico o asimmetrico, come costruire una <strong>struttura di Lewis</strong> corretta, come prevedere la forma tridimensionale di una molecola con la <strong>teoria VSEPR</strong> e perché una molecola può avere legami molto polari pur risultando complessivamente <em>apolare</em> (come $\text{CO}_2$ o $\text{CCl}_4$).</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Classificare i legami covalenti come <strong>puro (omopolare)</strong>, <strong>polare</strong> o <strong>dativo (di coordinazione)</strong> e distinguere tra legami <strong>singoli, doppi e tripli</strong> in termini di lunghezza e forza.</li>
  <li>Disegnare le <strong>strutture di Lewis</strong> delle molecole più comuni applicando la regola dell'ottetto (e riconoscendo le principali eccezioni).</li>
  <li>Prevedere geometria molecolare e angoli di legame tramite la <strong>teoria VSEPR</strong> ($\text{CH}_4$, $\text{NH}_3$, $\text{H}_2\text{O}$, $\text{BF}_3$, $\text{CO}_2$, $\text{BeCl}_2$).</li>
  <li>Distinguere con rigore tra <strong>polarità di legame</strong> e <strong>polarità dell'intera molecola</strong> (somma vettoriale dei momenti dipolari).</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Dalla lezione <a href="#lesson/m1-03">1.3 — Configurazione elettronica</a> si richiamano gli elettroni di valenza e la regola dell'ottetto; da <a href="#lesson/m1-04">1.4 — Tavola periodica</a> la scala di elettronegatività $\chi$; da <a href="#lesson/m2-01">2.1 — Legami ionici</a> la distinzione tra composto ionico e molecolare.</p>
`,
    theory: String.raw`
<h3>1. Il legame covalente: condivisione di elettroni</h3>
<p>Quando due atomi di <strong>non metalli</strong> (entrambi ad alta elettronegatività) si avvicinano, nessuno dei due è abbastanza forte da strappare definitivamente elettroni all'altro. Per raggiungere l'ottetto stabile, i due atomi <strong>condividono una o più coppie di elettroni</strong> di valenza, dando origine al <strong>legame covalente</strong> e formando unità discrete elettricamente neutre chiamate <strong>molecole</strong>.</p>
<p>Diversamente dal legame ionico (adirezionale), il legame covalente è fortemente <strong>direzionale</strong>: la densità elettronica è concentrata lungo l'asse che unisce i due nuclei. A seconda della differenza di elettronegatività $\Delta\chi = |\chi_A - \chi_B|$, distinguiamo:</p>
<ul>
  <li><strong>Covalente puro (apolare o omopolare):</strong> $\Delta\chi = 0$ (atomi uguali, es. $\text{H}_2, \text{O}_2, \text{N}_2, \text{Cl}_2$) o $\Delta\chi < 0{,}4$ (es. legame $\text{C–H}$, dove $\Delta\chi = 2{,}5 - 2{,}2 = 0{,}3$). La coppia condivisa è equidistante dai nuclei.</li>
  <li><strong>Covalente polare:</strong> $0{,}4 \le \Delta\chi \le 1{,}9$ (es. $\text{H–Cl}$, $\text{O–H}$, $\text{C=O}$, $\text{N–H}$). L'atomo più elettronegativo attira maggiormente gli elettroni condivisi, assumendo una <strong>carica parziale negativa ($\delta^-$)</strong>, mentre l'altro atomo assume una <strong>carica parziale positiva ($\delta^+$)</strong>. Si forma un <strong>dipolo elettrico</strong>.</li>
  <li><strong>Legame covalente dativo (di coordinazione):</strong> è un normale legame covalente in cui la coppia di elettroni condivisa proviene <em>interamente da uno solo</em> dei due atomi (<strong>donatore</strong>, provvisto di un doppietto solitario), mentre l'altro (<strong>accettore</strong>) fornisce un orbitale vuoto. Una volta formato, è del tutto indistinguibile dagli altri legami covalenti (es. formazione di $\text{NH}_4^+$ da $\text{NH}_3 + \text{H}^+$, o $\text{H}_3\text{O}^+$ da $\text{H}_2\text{O} + \text{H}^+$).</li>
</ul>

<h3>2. Legami multipli: ordine, lunghezza ed energia di legame</h3>
<p>Due atomi possono condividere una sola coppia di elettroni (<strong>legame singolo</strong>, es. $\text{C–C}$), due coppie (<strong>legame doppio</strong>, es. $\text{O=O}$, $\text{C=C}$, $\text{C=O}$) oppure tre coppie (<strong>legame triplo</strong>, es. $\text{N}\equiv\text{N}$, $\text{C}\equiv\text{C}$). Al crescere dell'<strong>ordine di legame</strong> ($1 \to 2 \to 3$), la densità elettronica tra i nuclei aumenta: i nuclei vengono attirati più vicino e più saldamente. Pertanto:</p>
<ul>
  <li>La <strong>lunghezza di legame diminuisce</strong>: $\text{C–C} \ (154\text{ pm}) > \text{C=C} \ (134\text{ pm}) > \text{C}\equiv\text{C} \ (120\text{ pm})$.</li>
  <li>L'<strong>energia di legame aumenta</strong>: $\text{C–C} \ (348\text{ kJ/mol}) < \text{C=C} \ (614\text{ kJ/mol}) < \text{C}\equiv\text{C} \ (839\text{ kJ/mol})$.</li>
</ul>

<h3>3. Costruzione delle strutture di Lewis e principali eccezioni</h3>
<p>Per scrivere la struttura di Lewis di una molecola o di uno ione poliatomico segui questo algoritmo a 5 passi:</p>
<ol>
  <li>Somma gli <strong>elettroni di valenza totali</strong> di tutti gli atomi (aggiungi $1$ per ogni carica negativa; sottrai $1$ per ogni carica positiva).</li>
  <li>Identifica l'<strong>atomo centrale</strong> (solitamente il meno elettronegativo, mai l'idrogeno che può formare un solo legame).</li>
  <li>Collega ciascun atomo periferico all'atomo centrale con un <strong>legame singolo</strong> (ogni trattino vale $2\ e^-$).</li>
  <li>Distribuisci gli elettroni rimasti come <strong>coppie solitarie</strong> sugli atomi periferici (per completare l'ottetto; $\text{H}$ si ferma a $2$) e poi eventualmente sull'atomo centrale.</li>
  <li>Se l'atomo centrale non ha ancora raggiunto l'ottetto, trasforma una o più coppie solitarie periferiche in <strong>legami doppi o tripli</strong>.</li>
</ol>
<p><strong>Principali eccezioni alla regola dell'ottetto nel TOLC-I:</strong> (a) <em>ottetto incompleto</em> per $\text{H}$ ($2$), $\text{Be}$ ($4$, es. $\text{BeCl}_2$) e $\text{B}$ ($6$, es. $\text{BF}_3$); (b) <em>ottetto espanso</em> per elementi del $3^\circ$ periodo o successivi che dispongono di orbitali $d$ vuoti (es. $\text{PCl}_5$ con $10\ e^-$, $\text{SF}_6$ con $12\ e^-$, zolfo in $\text{H}_2\text{SO}_4$); (c) <em>molecole con numero dispari di elettroni</em> (radicali, es. $\text{NO}$).</p>

<h3>4. Geometria molecolare: teoria VSEPR</h3>
<p>La <strong>teoria VSEPR</strong> (<em>Valence Shell Electron Pair Repulsion</em>) afferma che le coppie di elettroni attorno all'atomo centrale — sia quelle di legame sia le <strong>coppie solitarie</strong> (non condivise) — si respingono elettrostaticamente e si dispongono nello spazio in modo da massimizzare la distanza reciproca e minimizzare l'energia.</p>
<p>Un dettaglio cruciale per il TOLC-I: i legami doppi o tripli contano come <strong>un unico dominio elettronico</strong> (una sola direzione nello spazio), mentre le <strong>coppie solitarie occupano più spazio angolare</strong> delle coppie di legame perché attratte da un solo nucleo. Questo «schiaccia» leggermente gli angoli di legame: nella serie isoelettronica $\text{CH}_4 \to \text{NH}_3 \to \text{H}_2\text{O}$ (tutte con $4$ domini elettronici e disposizione elettronica tetraedrica), l'angolo $\text{H–X–H}$ diminuisce progressivamente da <strong>$109{,}5^\circ$</strong> ($0$ coppie solitarie) a <strong>$107^\circ$</strong> ($1$ coppia solitaria) fino a <strong>$104{,}5^\circ$</strong> ($2$ coppie solitarie).</p>

<h3>5. Polarità di legame vs polarità della molecola</h3>
<p>Una molecola che contiene legami polari <strong>non è necessariamente una molecola polare</strong>! Ogni legame polare possiede un <em>vettore momento dipolare</em> $\vec{\mu}_i$ diretto (convenzionalmente in chimica) da $\delta^+$ a $\delta^-$. Il momento dipolare netto della molecola è la <strong>somma vettoriale</strong> $\vec{\mu}_{\text{tot}} = \sum \vec{\mu}_i$:</p>
<ul>
  <li>Se la molecola ha una <strong>geometria simmetrica</strong> e tutti i legami esterni sono uguali, i vettori dipolari si <strong>annullano a vicenda</strong> ($\vec{\mu}_{\text{tot}} = \vec{0}$) e la molecola è <strong>apolare</strong>. Esempi celebri: $\text{CO}_2$ (lineare), $\text{BF}_3$ (trigonale planare), $\text{CH}_4$ e $\text{CCl}_4$ (tetraedriche).</li>
  <li>Se la molecola è <strong>asimmetrica</strong> (per presenza di coppie solitarie come in $\text{H}_2\text{O}$ e $\text{NH}_3$, oppure perché gli atomi periferici sono diversi come in $\text{CH}_3\text{Cl}$), i dipoli non si cancellano ($\vec{\mu}_{\text{tot}} \neq \vec{0}$) e la molecola è <strong>polare</strong>.</li>
</ul>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Legame covalente puro, polare e dativo</div>
  <ul>
    <li><strong>Covalente puro:</strong> coppia di elettroni equamente condivisa ($\Delta\chi < 0{,}4$).</li>
    <li><strong>Covalente polare:</strong> coppia di elettroni condivisa in modo asimmetrico ($0{,}4 \le \Delta\chi \le 1{,}9$), generando cariche parziali $\delta^+$ e $\delta^-$.</li>
    <li><strong>Covalente dativo:</strong> entrambi gli elettroni della coppia condivisa sono forniti da un solo atomo (donatore) a un atomo con orbitale vuoto (accettore).</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Momento dipolare ($\mu$)</div>
  <p>Grandezza vettoriale che misura la separazione di carica in un legame o in una molecola. Per un dipolo di cariche $\pm q$ a distanza $d$, il modulo è $\mu = q \cdot d$. Una molecola è <strong>polare</strong> se e solo se il suo momento dipolare risultante $\vec{\mu}_{\text{tot}}$ è diverso da zero.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Numero sterico (domini elettronici)</div>
  <p>Il numero di regioni ad alta densità elettronica attorno all'atomo centrale: somma del numero di atomi direttamente legati (un legame doppio o triplo vale $1$ sola regione!) e del numero di coppie elettroniche solitarie sull'atomo centrale.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Composto molecolare</div>
  <p>Sostanza pura costituita da <strong>molecole discrete</strong> tenute insieme internamente da forti legami covalenti (e tra loro, negli stati condensati, da deboli forze intermolecolari). Tipicamente formata da soli non metalli.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Scala operativa del carattere del legame ($\Delta\chi = |\chi_A - \chi_B|$)</div>
  <ul>
    <li>$0 \le \Delta\chi < 0{,}4 \implies$ <strong>covalente puro / apolare</strong> (es. $\text{Cl}_2$, $\text{C–H}$).</li>
    <li>$0{,}4 \le \Delta\chi \le 1{,}9 \implies$ <strong>covalente polare</strong> (es. $\text{HCl}$, $\text{H}_2\text{O}$, $\text{NH}_3$).</li>
    <li>$\Delta\chi > 1{,}9 \implies$ <strong>prevalentemente ionico</strong> (es. $\text{NaCl}$, $\text{KF}$, $\text{MgO}$).</li>
  </ul>
  <p><em>Nota:</em> la soglia non è un muro rigido ma un continuum continuo (alcuni testi usano $1{,}7$ invece di $1{,}9$); verifica sempre anche se si tratta di metallo + non metallo (es. $\text{HF}$ ha $\Delta\chi = 1{,}8$ ma è un composto <em>molecolare</em> covalente molto polare, gassoso a $T$ ambiente!).</p>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Domini tot.</th>
        <th>Legami / Coppie sol.</th>
        <th>Geometria molecolare</th>
        <th>Angolo tipico</th>
        <th>Esempio classico</th>
        <th>Polarità (legandi uguali)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>$2$</td>
        <td>$2$ leg. + $0$ sol.</td>
        <td><strong>Lineare</strong></td>
        <td>$180^\circ$</td>
        <td>$\text{CO}_2$, $\text{BeCl}_2$</td>
        <td>Apolare</td>
      </tr>
      <tr>
        <td>$3$</td>
        <td>$3$ leg. + $0$ sol.</td>
        <td><strong>Trigonale planare</strong></td>
        <td>$120^\circ$</td>
        <td>$\text{BF}_3$, $\text{SO}_3$</td>
        <td>Apolare</td>
      </tr>
      <tr>
        <td>$3$</td>
        <td>$2$ leg. + $1$ sol.</td>
        <td><strong>Piegata (angolare)</strong></td>
        <td>$&lt;120^\circ$ ($\sim 117^\circ$)</td>
        <td>$\text{SO}_2$, $\text{O}_3$</td>
        <td>Polare</td>
      </tr>
      <tr>
        <td>$4$</td>
        <td>$4$ leg. + $0$ sol.</td>
        <td><strong>Tetraedrica</strong></td>
        <td>$109{,}5^\circ$</td>
        <td>$\text{CH}_4$, $\text{CCl}_4$, $\text{NH}_4^+$</td>
        <td>Apolare</td>
      </tr>
      <tr>
        <td>$4$</td>
        <td>$3$ leg. + $1$ sol.</td>
        <td><strong>Piramidale trigonale</strong></td>
        <td>$\sim 107^\circ$</td>
        <td>$\text{NH}_3$, $\text{PCl}_3$</td>
        <td>Polare</td>
      </tr>
      <tr>
        <td>$4$</td>
        <td>$2$ leg. + $2$ sol.</td>
        <td><strong>Piegata (a V)</strong></td>
        <td>$\sim 104{,}5^\circ$</td>
        <td>$\text{H}_2\text{O}$, $\text{H}_2\text{S}$</td>
        <td>Polare</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Giustificazione 1 — Perché la molecola di $\text{CO}_2$ è apolare pur avendo legami $\text{C=O}$ fortemente polari?</div>
  <p>La differenza di elettronegatività tra ossigeno ($\chi = 3{,}4$) e carbonio ($\chi = 2{,}5$) è $\Delta\chi = 0{,}9$: ciascun legame $\text{C=O}$ è quindi nettamente <strong>polare</strong>. Tuttavia, costruendo la struttura di Lewis di $\text{CO}_2$ ($\text{O=C=O}$) si osserva che l'atomo di carbonio centrale ha $2$ soli domini elettronici e <strong>nessuna coppia solitaria</strong>. Per la teoria VSEPR la geometria è rigorosamente <strong>lineare ($180^\circ$)</strong>. I due vettori dipolari $\vec{\mu}_1$ e $\vec{\mu}_2$ hanno lo stesso modulo, la stessa direzione ma verso esattamente opposto:</p>
  $$\vec{\mu}_{\text{tot}} = \vec{\mu}_1 + \vec{\mu}_2 = \vec{0}.$$
  <p>Al contrario, nella molecola di $\text{H}_2\text{O}$, la presenza di $2$ coppie solitarie sull'ossigeno piega i due legami $\text{O–H}$ a $104{,}5^\circ$: i due vettori dipolari si sommano dando un risultante $\vec{\mu}_{\text{tot}} \neq \vec{0}$ lungo l'asse di simmetria, rendendo l'acqua fortemente polare.</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Giustificazione 2 — Perché nella serie $\text{CH}_4 \to \text{NH}_3 \to \text{H}_2\text{O}$ l'angolo diminuisce da $109{,}5^\circ$ a $104{,}5^\circ$?</div>
  <p>Una coppia di elettroni <em>di legame</em> è attirata contemporaneamente da due nuclei positivi, quindi la sua nube elettronica è allungata e relativamente «sottile». Una <strong>coppia solitaria</strong> è invece attirata da un <em>solo</em> nucleo: di conseguenza si espande lateralmente occupando un volume angolare maggiore. La gerarchia delle repulsioni VSEPR è quindi:</p>
  $$\text{solitaria–solitaria} \ > \ \text{solitaria–legame} \ > \ \text{legame–legame}.$$
  <p>Per questo $1$ coppia solitaria in $\text{NH}_3$ comprime gli angoli $\text{H–N–H}$ da $109{,}5^\circ$ a $\approx 107^\circ$, e $2$ coppie solitarie in $\text{H}_2\text{O}$ comprimono ulteriormente l'angolo $\text{H–O–H}$ fino a $\approx 104{,}5^\circ$.</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Struttura di Lewis completa dell'anidride carbonica ($\text{CO}_2$)</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Costruisci la struttura di Lewis di $\text{CO}_2$, determina la geometria VSEPR e stabilisci se la molecola è polare.</p>
    <ol class="step-list">
      <li><strong>Conteggio elettroni di valenza:</strong> $1\text{ C}\ (4) + 2\text{ O}\ (2 \cdot 6) = 4 + 12 = \mathbf{16\ e^-}$.</li>
      <li><strong>Atomo centrale:</strong> il carbonio ($\chi = 2{,}5 < 3{,}4$). Colleghiamo $\text{O–C–O}$ usando $4\ e^-$ ($2$ legami singoli); ne restano $12$.</li>
      <li><strong>Completamento ottetti periferici:</strong> poniamo $3$ coppie solitarie ($6\ e^-$) su ciascun ossigeno. Esauriamo tutti i $16\ e^-$, ma il carbonio ha solo $4\ e^-$ (ottetto incompleto).</li>
      <li><strong>Legami multipli:</strong> trasformiamo una coppia solitaria di ciascun ossigeno in un doppio legame verso il carbonio: <strong>$\text{O=C=O}$</strong> (con $2$ coppie solitarie su ciascun $\text{O}$). Ora tutti e tre gli atomi hanno l'ottetto completo!</li>
      <li><strong>Geometria e polarità:</strong> il carbonio ha $2$ domini elettronici e $0$ coppie solitarie $\implies$ geometria <strong>lineare ($180^\circ$)</strong>. I due dipoli opposti si annullano $\implies$ molecola <strong>apolare</strong>.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Geometria e polarità di $\text{NH}_3$ e formazione di $\text{NH}_4^+$ (legame dativo)</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Confronta forma geometrica, angoli di legame e polarità di ammoniaca ($\text{NH}_3$) e ione ammonio ($\text{NH}_4^+$), spiegando quale nuovo legame si forma nella reazione $\text{NH}_3 + \text{H}^+ \to \text{NH}_4^+$.</p>
    <ol class="step-list">
      <li><strong>$\text{NH}_3$:</strong> elettroni di valenza $= 5 + 3(1) = 8$. L'azoto forma $3$ legami singoli con gli idrogeni e conserva <strong>$1$ coppia solitaria</strong>. Ha $4$ domini elettronici ($3$ leg. + $1$ sol.) $\implies$ geometria <strong>piramidale trigonale</strong>, angolo $\approx \mathbf{107^\circ}$, molecola <strong>polare</strong>.</li>
      <li><strong>Reazione con $\text{H}^+$:</strong> lo ione idrogeno ($\text{H}^+$) ha zero elettroni (orbitale $1s$ vuoto). L'azoto dell'ammoniaca usa la sua coppia solitaria per formare un <strong>legame covalente dativo</strong> ($\text{N} \to \text{H}$).</li>
      <li><strong>$\text{NH}_4^+$:</strong> ora tutti e quattro i legami $\text{N–H}$ diventano identici e indistinguibili; sparisce la coppia solitaria ($4$ leg. + $0$ sol.) $\implies$ geometria <strong>tetraedrica regolare</strong>, angolo <strong>$109{,}5^\circ$</strong>, distribuzione di carica perfettamente simmetrica.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Confronto rapido tra molecole simili: $\text{CH}_4$, $\text{CH}_3\text{Cl}$ e $\text{CCl}_4$</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Tutte e tre le molecole $\text{CH}_4$, $\text{CH}_3\text{Cl}$ e $\text{CCl}_4$ hanno geometria tetraedrica. Quali sono polari e quali apolari? Giustifica.</p>
    <ol class="step-list">
      <li><strong>$\text{CH}_4$ (metano):</strong> $4$ legami $\text{C–H}$ quasi apolari ($\Delta\chi = 0{,}3$) e perfettamente simmetrici nel tetraedro $\implies$ <strong>apolare</strong>.</li>
      <li><strong>$\text{CCl}_4$ (tetracloruro di carbonio):</strong> ogni legame $\text{C–Cl}$ è polare ($\Delta\chi = 3{,}0 - 2{,}5 = 0{,}5$), ma i $4$ atomi periferici sono <em>tutti uguali</em> ai vertici di un tetraedro regolare: la somma vettoriale dei $4$ momenti dipolari è esattamente zero $\implies$ <strong>apolare</strong>.</li>
      <li><strong>$\text{CH}_3\text{Cl}$ (clorometano):</strong> la simmetria è rotta dalla presenza di $1$ cloro e $3$ idrogeni. Il forte dipolo $\text{C}^{\delta^+}\text{–Cl}^{\delta^-}$ non viene bilanciato dai deboli legami $\text{C–H}$ $\implies$ <strong>polare</strong>.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 720 220" width="720" height="220" role="img" aria-label="Geometrie VSEPR fondamentali: CO2 lineare, BF3 trigonale planare, CH4 tetraedrica, NH3 piramidale trigonale e H2O piegata">
    <!-- Panel 1: CO2 -->
    <g transform="translate(14, 18)">
      <rect x="0" y="0" width="132" height="184" rx="7" fill="#1c2128" stroke="#30363d" stroke-width="1.4"></rect>
      <text x="66" y="24" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#58a6ff" text-anchor="middle">CO₂</text>
      <line x1="30" y1="81" x2="102" y2="81" stroke="#c9d1d9" stroke-width="2"></line>
      <line x1="30" y1="87" x2="102" y2="87" stroke="#c9d1d9" stroke-width="2"></line>
      <circle cx="26" cy="84" r="11" fill="#f78166"></circle><text x="26" y="88" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#0d1117" text-anchor="middle">O</text>
      <circle cx="66" cy="84" r="12" fill="#9aa4b2"></circle><text x="66" y="88" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#0d1117" text-anchor="middle">C</text>
      <circle cx="106" cy="84" r="11" fill="#f78166"></circle><text x="106" y="88" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#0d1117" text-anchor="middle">O</text>
      <text x="66" y="128" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#e6edf3" text-anchor="middle">180°</text>
      <text x="66" y="148" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Lineare</text>
      <text x="66" y="167" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#3fb950" text-anchor="middle">Apolare</text>
    </g>

    <!-- Panel 2: BF3 -->
    <g transform="translate(154, 18)">
      <rect x="0" y="0" width="132" height="184" rx="7" fill="#1c2128" stroke="#30363d" stroke-width="1.4"></rect>
      <text x="66" y="24" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#58a6ff" text-anchor="middle">BF₃</text>
      <line x1="66" y1="88" x2="66" y2="50" stroke="#c9d1d9" stroke-width="2"></line>
      <line x1="66" y1="88" x2="34" y2="108" stroke="#c9d1d9" stroke-width="2"></line>
      <line x1="66" y1="88" x2="98" y2="108" stroke="#c9d1d9" stroke-width="2"></line>
      <circle cx="66" cy="48" r="10" fill="#3fb950"></circle><text x="66" y="52" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" fill="#0d1117" text-anchor="middle">F</text>
      <circle cx="32" cy="108" r="10" fill="#3fb950"></circle><text x="32" y="112" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" fill="#0d1117" text-anchor="middle">F</text>
      <circle cx="100" cy="108" r="10" fill="#3fb950"></circle><text x="100" y="112" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" fill="#0d1117" text-anchor="middle">F</text>
      <circle cx="66" cy="88" r="11" fill="#e3b341"></circle><text x="66" y="92" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#0d1117" text-anchor="middle">B</text>
      <text x="66" y="132" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#e6edf3" text-anchor="middle">120°</text>
      <text x="66" y="149" font-family="system-ui, sans-serif" font-size="10" fill="#9aa4b2" text-anchor="middle">Trigonale planare</text>
      <text x="66" y="167" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#3fb950" text-anchor="middle">Apolare</text>
    </g>

    <!-- Panel 3: CH4 -->
    <g transform="translate(294, 18)">
      <rect x="0" y="0" width="132" height="184" rx="7" fill="#1c2128" stroke="#30363d" stroke-width="1.4"></rect>
      <text x="66" y="24" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#58a6ff" text-anchor="middle">CH₄</text>
      <line x1="66" y1="84" x2="66" y2="48" stroke="#c9d1d9" stroke-width="2"></line>
      <line x1="66" y1="84" x2="32" y2="104" stroke="#c9d1d9" stroke-width="2"></line>
      <line x1="66" y1="84" x2="100" y2="104" stroke="#c9d1d9" stroke-width="3"></line>
      <line x1="66" y1="84" x2="86" y2="62" stroke="#9aa4b2" stroke-width="1.8" stroke-dasharray="3,2"></line>
      <circle cx="66" cy="48" r="8" fill="#e6edf3"></circle><text x="66" y="51" font-family="system-ui, sans-serif" font-size="9" font-weight="700" fill="#0d1117" text-anchor="middle">H</text>
      <circle cx="32" cy="104" r="8" fill="#e6edf3"></circle><text x="32" y="107" font-family="system-ui, sans-serif" font-size="9" font-weight="700" fill="#0d1117" text-anchor="middle">H</text>
      <circle cx="100" cy="104" r="8" fill="#e6edf3"></circle><text x="100" y="107" font-family="system-ui, sans-serif" font-size="9" font-weight="700" fill="#0d1117" text-anchor="middle">H</text>
      <circle cx="88" cy="60" r="8" fill="#e6edf3"></circle><text x="88" y="63" font-family="system-ui, sans-serif" font-size="9" font-weight="700" fill="#0d1117" text-anchor="middle">H</text>
      <circle cx="66" cy="84" r="11" fill="#9aa4b2"></circle><text x="66" y="88" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#0d1117" text-anchor="middle">C</text>
      <text x="66" y="132" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#e6edf3" text-anchor="middle">109,5°</text>
      <text x="66" y="149" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Tetraedrica</text>
      <text x="66" y="167" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#3fb950" text-anchor="middle">Apolare</text>
    </g>

    <!-- Panel 4: NH3 -->
    <g transform="translate(434, 18)">
      <rect x="0" y="0" width="132" height="184" rx="7" fill="#1c2128" stroke="#30363d" stroke-width="1.4"></rect>
      <text x="66" y="24" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e3b341" text-anchor="middle">NH₃</text>
      <!-- Lone pair lobe -->
      <ellipse cx="66" cy="54" rx="14" ry="10" fill="rgba(210,168,255,0.18)" stroke="#d2a8ff" stroke-width="1.2" stroke-dasharray="3,2"></ellipse>
      <circle cx="61" cy="54" r="2.2" fill="#d2a8ff"></circle><circle cx="71" cy="54" r="2.2" fill="#d2a8ff"></circle>
      <line x1="66" y1="80" x2="34" y2="106" stroke="#c9d1d9" stroke-width="2"></line>
      <line x1="66" y1="80" x2="66" y2="112" stroke="#c9d1d9" stroke-width="2"></line>
      <line x1="66" y1="80" x2="98" y2="106" stroke="#c9d1d9" stroke-width="2"></line>
      <circle cx="34" cy="106" r="8" fill="#e6edf3"></circle><text x="34" y="109" font-family="system-ui, sans-serif" font-size="9" font-weight="700" fill="#0d1117" text-anchor="middle">H</text>
      <circle cx="66" cy="112" r="8" fill="#e6edf3"></circle><text x="66" y="115" font-family="system-ui, sans-serif" font-size="9" font-weight="700" fill="#0d1117" text-anchor="middle">H</text>
      <circle cx="98" cy="106" r="8" fill="#e6edf3"></circle><text x="98" y="109" font-family="system-ui, sans-serif" font-size="9" font-weight="700" fill="#0d1117" text-anchor="middle">H</text>
      <circle cx="66" cy="80" r="11" fill="#58a6ff"></circle><text x="66" y="84" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#0d1117" text-anchor="middle">N</text>
      <text x="66" y="135" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#e6edf3" text-anchor="middle">~107°</text>
      <text x="66" y="150" font-family="system-ui, sans-serif" font-size="10" fill="#9aa4b2" text-anchor="middle">Piramidale (1 cop.)</text>
      <text x="66" y="167" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#e3b341" text-anchor="middle">Polare</text>
    </g>

    <!-- Panel 5: H2O -->
    <g transform="translate(574, 18)">
      <rect x="0" y="0" width="132" height="184" rx="7" fill="#1c2128" stroke="#30363d" stroke-width="1.4"></rect>
      <text x="66" y="24" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#f78166" text-anchor="middle">H₂O</text>
      <!-- Two lone pairs -->
      <ellipse cx="48" cy="56" rx="11" ry="8" fill="rgba(210,168,255,0.18)" stroke="#d2a8ff" stroke-width="1.2" stroke-dasharray="3,2" transform="rotate(-30 48 56)"></ellipse>
      <circle cx="44" cy="57" r="2" fill="#d2a8ff"></circle><circle cx="51" cy="54" r="2" fill="#d2a8ff"></circle>
      <ellipse cx="84" cy="56" rx="11" ry="8" fill="rgba(210,168,255,0.18)" stroke="#d2a8ff" stroke-width="1.2" stroke-dasharray="3,2" transform="rotate(30 84 56)"></ellipse>
      <circle cx="81" cy="54" r="2" fill="#d2a8ff"></circle><circle cx="88" cy="57" r="2" fill="#d2a8ff"></circle>
      <line x1="66" y1="80" x2="36" y2="108" stroke="#c9d1d9" stroke-width="2.2"></line>
      <line x1="66" y1="80" x2="96" y2="108" stroke="#c9d1d9" stroke-width="2.2"></line>
      <circle cx="36" cy="108" r="8" fill="#e6edf3"></circle><text x="36" y="111" font-family="system-ui, sans-serif" font-size="9" font-weight="700" fill="#0d1117" text-anchor="middle">H</text>
      <circle cx="96" cy="108" r="8" fill="#e6edf3"></circle><text x="96" y="111" font-family="system-ui, sans-serif" font-size="9" font-weight="700" fill="#0d1117" text-anchor="middle">H</text>
      <circle cx="66" cy="80" r="11" fill="#f78166"></circle><text x="66" y="84" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#0d1117" text-anchor="middle">O</text>
      <text x="66" y="135" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#e6edf3" text-anchor="middle">~104,5°</text>
      <text x="66" y="150" font-family="system-ui, sans-serif" font-size="10" fill="#9aa4b2" text-anchor="middle">Piegata (2 cop.)</text>
      <text x="66" y="167" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#f78166" text-anchor="middle">Molto polare</text>
    </g>
  </svg>
  <div class="visual-caption">Figura 1 — Le cinque geometrie VSEPR più frequenti nel TOLC-I. I lobi tratteggiati viola rappresentano le coppie solitarie, che comprimono progressivamente gli angoli di legame ($\text{CH}_4 \to \text{NH}_3 \to \text{H}_2\text{O}$).</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 175" width="720" height="175" role="img" aria-label="Confronto vettoriale dei momenti dipolari in CO2 (somma nulla, molecola apolare) e H2O (somma non nulla, molecola polare)">
    <defs>
      <marker id="arr-dip" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
        <path d="M0,1 L8,4 L0,7 Z" fill="#e3b341"></path>
      </marker>
      <marker id="arr-net" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
        <path d="M0,1 L8,4.5 L0,8 Z" fill="#39c5cf"></path>
      </marker>
    </defs>

    <!-- Left: CO2 cancellation -->
    <rect x="20" y="16" width="328" height="142" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="184" y="39" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#3fb950" text-anchor="middle">CO₂ — Dipoli uguali e opposti</text>
    <text x="95" y="70" font-family="ui-monospace, monospace" font-size="12" fill="#f78166" text-anchor="middle">δ⁻</text>
    <text x="184" y="70" font-family="ui-monospace, monospace" font-size="12" fill="#58a6ff" text-anchor="middle">δ⁺</text>
    <text x="273" y="70" font-family="ui-monospace, monospace" font-size="12" fill="#f78166" text-anchor="middle">δ⁻</text>
    <!-- Molecule -->
    <line x1="108" y1="88" x2="260" y2="88" stroke="#9aa4b2" stroke-width="2"></line>
    <circle cx="95" cy="88" r="12" fill="#f78166"></circle><text x="95" y="92" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#0d1117" text-anchor="middle">O</text>
    <circle cx="184" cy="88" r="13" fill="#9aa4b2"></circle><text x="184" y="92" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#0d1117" text-anchor="middle">C</text>
    <circle cx="273" cy="88" r="12" fill="#f78166"></circle><text x="273" y="92" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#0d1117" text-anchor="middle">O</text>
    <!-- Dipole vectors -->
    <line x1="168" y1="114" x2="112" y2="114" stroke="#e3b341" stroke-width="2.2" marker-end="url(#arr-dip)"></line>
    <line x1="200" y1="114" x2="256" y2="114" stroke="#e3b341" stroke-width="2.2" marker-end="url(#arr-dip)"></line>
    <text x="184" y="143" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#3fb950" text-anchor="middle">μ_tot = μ₁ + μ₂ = 0 → APOLARE</text>

    <!-- Right: H2O reinforcement -->
    <rect x="372" y="16" width="328" height="142" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="536" y="39" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#39c5cf" text-anchor="middle">H₂O — Dipoli inclinati (104,5°)</text>
    <line x1="536" y1="68" x2="480" y2="114" stroke="#9aa4b2" stroke-width="2"></line>
    <line x1="536" y1="68" x2="592" y2="114" stroke="#9aa4b2" stroke-width="2"></line>
    <circle cx="536" cy="68" r="12" fill="#f78166"></circle><text x="536" y="72" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#0d1117" text-anchor="middle">O</text>
    <circle cx="480" cy="114" r="9" fill="#e6edf3"></circle><text x="480" y="117" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" fill="#0d1117" text-anchor="middle">H</text>
    <circle cx="592" cy="114" r="9" fill="#e6edf3"></circle><text x="592" y="117" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" fill="#0d1117" text-anchor="middle">H</text>
    <!-- Dipole vectors (towards O) -->
    <line x1="487" y1="100" x2="517" y2="75" stroke="#e3b341" stroke-width="2" marker-end="url(#arr-dip)"></line>
    <line x1="585" y1="100" x2="555" y2="75" stroke="#e3b341" stroke-width="2" marker-end="url(#arr-dip)"></line>
    <!-- Net vector -->
    <line x1="536" y1="120" x2="536" y2="85" stroke="#39c5cf" stroke-width="2.8" marker-end="url(#arr-net)"></line>
    <text x="536" y="143" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#39c5cf" text-anchor="middle">μ_tot ≠ 0 (verso O) → POLARE</text>
  </svg>
  <div class="visual-caption">Figura 2 — Somma vettoriale dei momenti dipolari (frecce gialle dirette da $\delta^+$ verso $\delta^-$): in $\text{CO}_2$ i vettori si annullano; in $\text{H}_2\text{O}$ si sommano verso l'ossigeno generando un dipolo netto $\vec{\mu}_{\text{tot}} \neq \vec{0}$.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Concludere «legami polari $\Rightarrow$ molecola polare»</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «$\text{CCl}_4$ e $\text{CO}_2$ sono molecole polari perché i legami $\text{C–Cl}$ e $\text{C=O}$ sono polari».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la polarità molecolare dipende sia dalla polarità dei singoli legami sia dalla <strong>geometria tridimensionale</strong>. Se la distribuzione è perfettamente simmetrica, i vettori dipolari si elidono.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> controlla sempre la simmetria VSEPR dopo aver valutato $\Delta\chi$: se l'atomo centrale non ha coppie solitarie e i gruppi legati sono tutti identici, la molecola è <strong>apolare</strong>.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Disegnare l'acqua come lineare ($180^\circ$)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> scrivere $\text{H–O–H}$ su una linea retta e affermare che l'acqua è simmetrica e quindi apolare.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> ignora le <strong>$2$ coppie elettroniche solitarie</strong> sull'ossigeno! Esse partecipano alla repulsione VSEPR piegando la molecola a $104{,}5^\circ$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> conta sempre sia gli atomi legati sia le coppie solitarie sull'atomo centrale prima di assegnare la geometria.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Confondere lunghezza e forza nei legami multipli</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Un legame triplo $\text{N}\equiv\text{N}$ è più lungo di un legame singolo $\text{N–N}$ perché contiene più elettroni».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> è il contrario: più coppie condivise ci sono tra due nuclei, più intensa è l'attrazione elettrostatica che li tiene vicini, quindi il legame è <strong>più corto e più forte</strong>.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> ricorda la regola inversa: ordine $\uparrow \implies$ energia di legame $\uparrow$ e lunghezza $\downarrow$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Contare un doppio legame come due domini elettronici in VSEPR</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «In $\text{CO}_2$ il carbonio ha $4$ legami, quindi è tetraedrico».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> i due doppi legami sono orientati lungo due sole direzioni opposte attorno al carbonio: formano $2$ domini elettronici, non $4$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> in VSEPR ogni legame singolo, doppio o triplo verso lo stesso atomo conta come <strong>un unico dominio</strong> ($\text{CO}_2$: $2$ domini $\to$ lineare).</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Legami covalenti:</strong> puro ($\Delta\chi < 0{,}4$), polare ($0{,}4 \le \Delta\chi \le 1{,}9$), dativo (coppia donata da un solo atomo).</li>
    <li><strong>Legami multipli:</strong> singolo $<$ doppio $<$ triplo per <em>energia</em>; singolo $>$ doppio $>$ triplo per <em>lunghezza</em>.</li>
    <li><strong>Lewis e ottetto:</strong> conta gli $e^-$ di valenza totali, collega all'atomo centrale, completa ottetti periferici, usa legami multipli se necessario. Eccezioni: $\text{H}$ ($2$), $\text{Be}$ ($4$), $\text{B}$ ($6$), ottetto espanso dal $3^\circ$ periodo ($\text{PCl}_5, \text{SF}_6$).</li>
    <li><strong>VSEPR:</strong> $2$ domini $\to$ lineare ($180^\circ$); $3$ domini $\to$ trigonale planare ($120^\circ$); $4$ domini $\to$ tetraedrica ($109{,}5^\circ$), piramidale ($\text{NH}_3, 107^\circ$), piegata ($\text{H}_2\text{O}, 104{,}5^\circ$).</li>
    <li><strong>Polarità molecolare:</strong> richiede legami polari <em>e</em> geometria asimmetrica ($\vec{\mu}_{\text{tot}} \neq \vec{0}$). Molecole simmetriche come $\text{CO}_2$, $\text{BF}_3$, $\text{CCl}_4$ sono <strong>apolari</strong>.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Classifica ciascuno dei seguenti legami come <strong>covalente puro</strong>, <strong>covalente polare</strong> o <strong>ionico</strong>, usando i valori di elettronegatività ($\text{H}=2{,}2;\ \text{C}=2{,}5;\ \text{N}=3{,}0;\ \text{O}=3{,}4;\ \text{F}=4{,}0;\ \text{Cl}=3{,}0;\ \text{K}=0{,}8$): (a) $\text{O–O}$; (b) $\text{C–H}$; (c) $\text{N–H}$; (d) $\text{K–F}$; (e) $\text{C–O}$.</p>`,
      answer: String.raw`(a) puro; (b) puro (quasi apolare); (c) polare; (d) ionico; (e) polare.`,
      solution: String.raw`
<ul>
  <li><strong>(a) $\text{O–O}$:</strong> $\Delta\chi = 3{,}4 - 3{,}4 = 0 \implies$ <strong>covalente puro</strong>.</li>
  <li><strong>(b) $\text{C–H}$:</strong> $\Delta\chi = 2{,}5 - 2{,}2 = 0{,}3 < 0{,}4 \implies$ <strong>covalente puro (apolare)</strong>.</li>
  <li><strong>(c) $\text{N–H}$:</strong> $\Delta\chi = 3{,}0 - 2{,}2 = 0{,}8 \implies$ <strong>covalente polare</strong> ($\text{N}^{\delta^-}\text{–H}^{\delta^+}$).</li>
  <li><strong>(d) $\text{K–F}$:</strong> $\Delta\chi = 4{,}0 - 0{,}8 = 3{,}2 > 1{,}9 \implies$ <strong>ionico</strong> ($\text{K}^+\text{F}^-$).</li>
  <li><strong>(e) $\text{C–O}$:</strong> $\Delta\chi = 3{,}4 - 2{,}5 = 0{,}9 \implies$ <strong>covalente polare</strong> ($\text{C}^{\delta^+}\text{–O}^{\delta^-}$).</li>
</ul>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Indica quanti legami covalenti (singoli, doppi o tripli) e quante coppie solitarie compaiono nelle strutture di Lewis di: (a) $\text{N}_2$; (b) $\text{HCl}$; (c) $\text{HCN}$.</p>`,
      answer: String.raw`(a) $1$ triplo, $2$ coppie solitarie; (b) $1$ singolo, $3$ coppie solitarie; (c) $1$ singolo + $1$ triplo, $1$ coppia solitaria.`,
      solution: String.raw`
<ol>
  <li><strong>(a) $\text{N}_2$ ($10\ e^-$):</strong> $\text{N}\equiv\text{N}$ con $1$ coppia solitaria su ciascun azoto ($1$ legame triplo, $2$ coppie solitarie totali).</li>
  <li><strong>(b) $\text{HCl}$ ($8\ e^-$):</strong> $\text{H–Cl}$ con $3$ coppie solitarie sul cloro ($1$ legame singolo, $3$ coppie solitarie).</li>
  <li><strong>(c) $\text{HCN}$ ($10\ e^-$):</strong> $\text{H–C}\equiv\text{N}$ con $1$ coppia solitaria sull'azoto ($1$ legame singolo $\text{H–C}$, $1$ triplo $\text{C}\equiv\text{N}$, $1$ coppia solitaria su $\text{N}$).</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Determina geometria VSEPR, angolo di legame approssimativo e polarità complessiva delle seguenti molecole: (a) $\text{SO}_2$; (b) $\text{CS}_2$; (c) $\text{PH}_3$; (d) $\text{CH}_2\text{Cl}_2$.</p>`,
      answer: String.raw`(a) piegata ($\sim 117^\circ$), polare; (b) lineare ($180^\circ$), apolare; (c) piramidale ($\sim 93^\circ$–$107^\circ$), debolmente polare; (d) tetraedrica ($\sim 109{,}5^\circ$), polare.`,
      solution: String.raw`
<ol>
  <li><strong>(a) $\text{SO}_2$ ($18\ e^-$):</strong> lo zolfo centrale forma legami con $2$ ossigeni e conserva $1$ coppia solitaria ($3$ domini: $2$ leg. + $1$ sol.) $\implies$ geometria <strong>piegata</strong> ($<120^\circ$), molecola <strong>polare</strong>.</li>
  <li><strong>(b) $\text{CS}_2$ ($16\ e^-$):</strong> analoga a $\text{CO}_2$ ($\text{S=C=S}$), $2$ domini e $0$ coppie solitarie $\implies$ <strong>lineare ($180^\circ$)</strong>, <strong>apolare</strong>.</li>
  <li><strong>(c) $\text{PH}_3$ ($8\ e^-$):</strong> analoga a $\text{NH}_3$, $4$ domini ($3$ leg. + $1$ sol.) $\implies$ <strong>piramidale trigonale</strong> (angolo reale $\approx 93{,}5^\circ$, comunque $<109{,}5^\circ$), molecola <strong>polare</strong> (per la presenza della coppia solitaria asimmetrica).</li>
  <li><strong>(d) $\text{CH}_2\text{Cl}_2$:</strong> $4$ legami singoli, nessuna coppia solitaria $\implies$ <strong>tetraedrica</strong>. Poiché i sostituenti sono diversi ($2\ \text{H}$ e $2\ \text{Cl}$), i dipoli $\text{C–Cl}$ non si annullano nello spazio 3D (non è quadrata planare!) $\implies$ <strong>polare</strong>.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Spiega perché lo ione idronio $\text{H}_3\text{O}^+$ contiene un <strong>legame dativo</strong> e confronta la sua geometria con quella di $\text{H}_2\text{O}$ e $\text{NH}_3$.</p>`,
      answer: String.raw`Si forma per donazione di una coppia solitaria di $\text{O}$ allo ione $\text{H}^+$; ha geometria piramidale trigonale come $\text{NH}_3$ ($3$ leg. + $1$ sol.).`,
      solution: String.raw`
<ol>
  <li>Nella reazione $\text{H}_2\text{O} + \text{H}^+ \to \text{H}_3\text{O}^+$, lo ione $\text{H}^+$ possiede un orbitale $1s$ vuoto. L'ossigeno dell'acqua utilizza una delle sue $2$ coppie solitarie come <em>donatore</em> per formare un <strong>legame covalente dativo</strong> $\text{O} \to \text{H}$.</li>
  <li>Nello ione $\text{H}_3\text{O}^+$ risultante, l'ossigeno è circondato da $3$ legami $\text{O–H}$ (diventati tutti equivalenti) e da <strong>$1$ coppia solitaria residua</strong>.</li>
  <li>La geometria è quindi <strong>piramidale trigonale</strong> (isoelettronica e isostrutturale con $\text{NH}_3$), mentre $\text{H}_2\text{O}$ ($2$ leg. + $2$ sol.) è <em>piegata</em>.</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale tra le seguenti molecole contiene legami covalenti <strong>polari</strong> ma risulta complessivamente una molecola <strong>apolare</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`$\text{NH}_3$` },
        { label: "B", text: String.raw`$\text{H}_2\text{O}$` },
        { label: "C", text: String.raw`$\text{HCl}$` },
        { label: "D", text: String.raw`$\text{BF}_3$` },
        { label: "E", text: String.raw`$\text{CH}_3\text{Cl}$` }
      ],
      correctOption: "D",
      solution: String.raw`
<p>Nel trifluoruro di boro ($\text{BF}_3$), ciascun legame $\text{B–F}$ è molto polare ($\chi_{\text{F}} = 4{,}0$, $\chi_{\text{B}} = 2{,}0$). Tuttavia il boro ha solo $3$ domini elettronici e <strong>nessuna coppia solitaria</strong>: la geometria è <strong>trigonale planare ($120^\circ$)</strong> perfettamente simmetrica. I tre vettori dipolari si sommano a zero ($\vec{\mu}_{\text{tot}} = \vec{0}$), rendendo la molecola <strong>apolare</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($\text{NH}_3$):</strong> piramidale trigonale (1 coppia solitaria) $\to$ polare.</li>
    <li><strong>B ($\text{H}_2\text{O}$):</strong> piegata (2 coppie solitarie) $\to$ molto polare.</li>
    <li><strong>C ($\text{HCl}$):</strong> biatomica eteronucleare lineare $\to$ un solo dipolo non compensato $\to$ polare.</li>
    <li><strong>E ($\text{CH}_3\text{Cl}$):</strong> tetraedrica asimmetrica (1 $\text{Cl}$ e 3 $\text{H}$) $\to$ polare.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Disponi correttamente le seguenti specie in ordine <strong>crescente di angolo di legame</strong> attorno all'atomo centrale: $\text{H}_2\text{O}$, $\text{CH}_4$, $\text{NH}_3$, $\text{CO}_2$.</p>`,
      options: [
        { label: "A", text: String.raw`$\text{CO}_2 < \text{CH}_4 < \text{NH}_3 < \text{H}_2\text{O}$` },
        { label: "B", text: String.raw`$\text{H}_2\text{O} < \text{NH}_3 < \text{CH}_4 < \text{CO}_2$` },
        { label: "C", text: String.raw`$\text{NH}_3 < \text{H}_2\text{O} < \text{CH}_4 < \text{CO}_2$` },
        { label: "D", text: String.raw`$\text{H}_2\text{O} < \text{CH}_4 < \text{NH}_3 < \text{CO}_2$` },
        { label: "E", text: String.raw`$\text{CH}_4 < \text{NH}_3 < \text{H}_2\text{O} < \text{CO}_2$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Confrontiamo i valori caratteristici previsti dalla teoria VSEPR:</p>
<ul>
  <li>$\text{H}_2\text{O}$ (piegata, $2$ coppie solitarie): <strong>$104{,}5^\circ$</strong></li>
  <li>$\text{NH}_3$ (piramidale trigonale, $1$ coppia solitaria): <strong>$107^\circ$</strong></li>
  <li>$\text{CH}_4$ (tetraedrica, $0$ coppie solitarie): <strong>$109{,}5^\circ$</strong></li>
  <li>$\text{CO}_2$ (lineare, $2$ domini elettronici): <strong>$180^\circ$</strong></li>
</ul>
<p>Quindi l'ordine crescente è <strong>$\text{H}_2\text{O} < \text{NH}_3 < \text{CH}_4 < \text{CO}_2$</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> inverte completamente l'ordine e pone $\text{CO}_2$ come angolo minimo.</li>
    <li><strong>C:</strong> sottovaluta la repulsione delle <em>due</em> coppie solitarie dell'acqua rispetto alla singola coppia dell'ammoniaca.</li>
    <li><strong>D ed E:</strong> ignorano che le coppie solitarie comprimono gli angoli al di sotto di $109{,}5^\circ$.</li>
  </ul>
</div>
`
    }
  ]
};
