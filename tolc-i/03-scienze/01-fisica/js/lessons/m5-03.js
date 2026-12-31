window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m5-03"] = {
  id: "m5-03",
  sections: {
    intro: String.raw`
<p>Questa lezione costituisce un'<strong>integrazione fondamentale TOLC-I</strong> che funge da ponte tra l'elettrostatica (legge di Coulomb e campo elettrico) e i circuiti elettrici (condensatori, legge di Ohm, Kirchhoff). Come la forza gravitazionale, anche la <strong>forza elettrostatica è conservativa</strong>: possiamo dunque descriverla con una grandezza <em>scalare</em> molto più comoda dei vettori — il <strong>potenziale elettrico $V$</strong>.</p>
<p>Comprendere bene la <strong>differenza di potenziale $\Delta V$</strong> (tensione, misurata in <strong>volt</strong>), la relazione $\Delta V = E\,d$ nel campo uniforme e l'unità pratica <strong>elettronvolt ($\text{eV}$)</strong> rende immediati sia i problemi sulle particelle accelerate sia quelli su condensatori e circuiti.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Definire l'<strong>energia potenziale elettrostatica</strong> ($U = k_0 q_1 q_2 / r$) e il <strong>potenziale elettrico scalare</strong> ($V = U/q$).</li>
  <li>Calcolare il <strong>lavoro del campo elettrico</strong> ($W_{A\to B} = q(V_A - V_B) = -q\Delta V$) e la velocità di una particella accelerata da una $\Delta V$.</li>
  <li>Applicare la relazione <strong>$\Delta V = E\,d$</strong> nei campi uniformi e interpretare le <strong>superfici equipotenziali</strong> ($\perp$ a $\vec{E}$).</li>
  <li>Convertire correttamente tra <strong>elettronvolt ($\text{eV}$)</strong> e <strong>joule ($\text{J}$)</strong> ($1\,\text{eV} = 1{,}60 \times 10^{-19}\,\text{J}$).</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiamati da 2.4, 5.1 e 5.2: forze conservative ed energia potenziale, conservazione dell'energia meccanica, legge di Coulomb e campo elettrico uniforme.</p>
`,
    theory: String.raw`
<h3>1. Energia potenziale elettrostatica e potenziale elettrico</h3>
<p>Essendo la forza elettrostatica conservativa, il lavoro compiuto dal campo per spostare una carica $q$ da un punto $A$ a un punto $B$ non dipende dal percorso seguito, ma solo dalla variazione di una funzione scalare detta <strong>energia potenziale elettrostatica $U$</strong>: $W_{A\to B} = U_A - U_B = -\Delta U$. Per due cariche puntiformi $Q$ e $q$ a distanza $r$ (scegliendo lo zero all'infinito), vale $U = k_0 \dfrac{Q\,q}{r}$: è <strong>positiva</strong> se le cariche hanno stesso segno (repulsione, energia immagazzinata avvicinandole) e <strong>negativa</strong> se hanno segno opposto (attrazione).</p>
<p>Dividendo per la carica di prova $q$ si ottiene il <strong>potenziale elettrico</strong> $V = \dfrac{U}{q}$, uno <em>scalare</em> indipendente da $q$ che si misura nel SI in <strong>volt ($\text{V} = \text{J/C}$)</strong>. Per una carica puntiforme $Q$ vale $V = k_0 \dfrac{Q}{r}$ (con il <strong>segno</strong> di $Q$!). Per più cariche sorgenti il potenziale totale è la semplice <strong>somma algebrica</strong>: $V_{\text{tot}} = \sum V_i$.</p>

<h3>2. Differenza di potenziale, moto spontaneo delle cariche ed elettronvolt</h3>
<p>La <strong>differenza di potenziale (d.d.p. o tensione)</strong> tra $A$ e $B$ guida il moto spontaneo delle cariche:</p>
<ul>
  <li>Una carica <strong>positiva ($q > 0$)</strong> lasciata libera si sposta spontaneamente da punti a potenziale <strong>maggiore</strong> verso punti a potenziale <strong>minore</strong> (come un sasso che rotola in discesa).</li>
  <li>Una carica <strong>negativa ($q < 0$, es. elettrone)</strong> si sposta spontaneamente da potenziale <strong>minore</strong> verso potenziale <strong>maggiore</strong> («risale» il potenziale elettrico perché la sua energia potenziale $U = qV$ diminuisce!).</li>
</ul>
<p>In fisica atomica si usa l'<strong>elettronvolt ($\text{eV}$)</strong>: è l'energia cinetica acquistata da una particella di carica elementare $e$ quando viene accelerata da una differenza di potenziale di $1\,\text{V}$: $1\,\text{eV} = e \cdot 1\,\text{V} = 1{,}60 \times 10^{-19}\,\text{J}$.</p>

<h3>3. Campo uniforme e superfici equipotenziali</h3>
<p>In un campo elettrico uniforme $\vec{E}$ (es. tra due piastre parallele distanti $d$), il potenziale varia linearmente lungo la direzione del campo secondo <strong>$\Delta V = E \cdot d$</strong> (il campo punta sempre dai potenziali <em>alti</em> verso quelli <em>bassi</em>!). Ne discende immediatamente l'unità equivalente del campo elettrico: $1\,\text{N/C} = 1\,\text{V/m}$.</p>
<p>I luoghi geometrici dei punti aventi lo stesso potenziale si chiamano <strong>superfici equipotenziali</strong>. Esse godono di due proprietà essenziali: (1) sono sempre <strong>perpendicolari alle linee di forza</strong> del campo elettrico; (2) spostare una carica su una superficie equipotenziale richiede <strong>lavoro nullo</strong> ($W = q\Delta V = 0$). In particolare, l'intero volume e la superficie di un conduttore in equilibrio elettrostatico sono <strong>equipotenziali</strong> ($V = \text{cost}$ ovunque al suo interno!).</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Potenziale elettrico ($V$) e differenza di potenziale ($\Delta V$)</div>
  <p>Il <strong>potenziale elettrico</strong> in un punto è l'energia potenziale per unità di carica positiva: $V = \dfrac{U}{q}$. La <strong>differenza di potenziale (tensione)</strong> tra $A$ e $B$ è $V_A - V_B = \dfrac{W_{A\to B}}{q}$, misurata in <strong>volt</strong> ($1\,\text{V} = 1\,\text{J/C}$).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Superficie equipotenziale</div>
  <p>Una <strong>superficie equipotenziale</strong> è il luogo dei punti dello spazio in cui il potenziale elettrico $V$ assume lo stesso valore costante. È sempre ortogonale alle linee del campo $\vec{E}$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Elettronvolt ($\text{eV}$)</div>
  <p>L'<strong>elettronvolt</strong> è un'unità di misura di <strong>energia</strong> (non di tensione!) definita come il lavoro compiuto su una carica $e$ da una d.d.p. di $1\,\text{V}$: $1\,\text{eV} = 1{,}60 \times 10^{-19}\,\text{J}$.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Formule essenziali di potenziale ed energia elettrostatica</div>
  <ul>
    <li><strong>Energia potenziale di 2 cariche puntiformi ($U(\infty) = 0$):</strong> $U = k_0\,\dfrac{q_1 q_2}{r}$ (<em>con i segni!</em>).</li>
    <li><strong>Potenziale di una carica puntiforme ($V(\infty) = 0$):</strong> $V = k_0\,\dfrac{Q}{r}$ (<em>scalare, con il segno di $Q$!</em>).</li>
    <li><strong>Lavoro della forza elettrica da $A$ a $B$:</strong> $W_{A\to B} = U_A - U_B = q\,(V_A - V_B) = -q\,\Delta V$.</li>
    <li><strong>Conservazione dell'energia (particella che parte da fermo):</strong> $\dfrac{1}{2}mv^2 = |q|\,|\Delta V| \implies v = \sqrt{\dfrac{2|q|\,|\Delta V|}{m}}$.</li>
    <li><strong>Campo uniforme e d.d.p.:</strong> $|\Delta V| = E\,d \iff E = \dfrac{|\Delta V|}{d}$ (unità: $\text{V/m} = \text{N/C}$).</li>
    <li><strong>Sfera conduttrice carica ($R, Q$):</strong> per $r \le R$ il potenziale è <em>costante</em> $V = k_0 Q/R$; per $r > R$ decresce come $V = k_0 Q/r$.</li>
    <li><strong>Conversione:</strong> $1\,\text{eV} = 1{,}60 \times 10^{-19}\,\text{J}$; $\; 1\,\text{keV} = 10^3\,\text{eV}$; $\; 1\,\text{MeV} = 10^6\,\text{eV}$.</li>
  </ul>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Derivazione 1 — Relazione $|\Delta V| = E\,d$ e identità $\text{V/m} = \text{N/C}$</div>
  <p>In un campo elettrico uniforme $\vec{E}$, spostiamo una carica positiva $q$ per una distanza $d$ lungo la stessa direzione e verso delle linee di campo (da $A$ a $B$). La forza $F = qE$ è costante e parallela allo spostamento, quindi il lavoro del campo è $W_{A\to B} = F\,d = qEd$.</p>
  <p>Per definizione di differenza di potenziale, $W_{A\to B} = q(V_A - V_B)$. Uguagliando e dividendo per $q > 0$:</p>
  $$V_A - V_B = E\,d \implies E = \frac{V_A - V_B}{d}.$$
  <p>Poiché $E$ si misura in $\text{N/C}$ e $\frac{\Delta V}{d}$ in $\text{V/m}$, le due unità sono identiche: $1\,\text{V/m} = 1\,\text{J}/(\text{C}\cdot\text{m}) = 1\,(\text{N}\cdot\text{m})/(\text{C}\cdot\text{m}) = 1\,\text{N/C}$. Inoltre, poiché $E > 0$ e $d > 0$, risulta $V_A > V_B$: il campo punta sempre verso potenziali decrescenti! $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Derivazione 2 — Ortogonalità tra linee di campo e superfici equipotenziali</div>
  <p>Spostiamo una carica $q \neq 0$ per un piccolo tratto $\Delta\vec{s}$ giacente su una superficie equipotenziale. Poiché il potenziale non cambia ($\Delta V = 0$), il lavoro elettrico è nullo:</p>
  $$W = \vec{F}\cdot\Delta\vec{s} = q\,\vec{E}\cdot\Delta\vec{s} = -q\,\Delta V = 0 \implies \vec{E}\cdot\Delta\vec{s} = 0.$$
  <p>Se $\vec{E} \neq \vec{0}$, il prodotto scalare nullo implica che $\vec{E}$ è <strong>rigorosamente perpendicolare</strong> a ogni spostamento tangente alla superficie equipotenziale. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Potenziale al punto medio di un dipolo</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Due cariche $q_1 = +6\,\text{nC}$ e $q_2 = -6\,\text{nC}$ si trovano a distanza $d = 2{,}0\,\text{m}$. Calcola il potenziale elettrico $V$ nel punto medio $M$ tra le due cariche e confrontalo con il caso di due cariche entrambe positive ($+6\,\text{nC}$ e $+6\,\text{nC}$).</p>
    <ol class="step-list">
      <li>La distanza da ciascuna carica è $r = 1{,}0\,\text{m}$. Il potenziale è uno scalare, si somma <strong>algebricamente</strong> con i segni!</li>
      <li><strong>Dipolo ($+q, -q$):</strong>
      $$V_M = k_0\frac{+6\,\text{nC}}{1{,}0} + k_0\frac{-6\,\text{nC}}{1{,}0} = +54\,\text{V} - 54\,\text{V} = 0\,\text{V}.$$
      (Attenzione: lì $V = 0$, ma $E \neq 0$!)</li>
      <li><strong>Due cariche positive ($+q, +q$):</strong>
      $$V_M = +54\,\text{V} + 54\,\text{V} = +108\,\text{V}.$$
      (Al contrario, lì $V \neq 0$, ma $E = 0$!)</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Elettrone accelerato da una differenza di potenziale</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un elettrone parte da fermo e viene accelerato da una differenza di potenziale $\Delta V = 100\,\text{V}$. Determina la sua energia cinetica finale in $\text{eV}$ e in joule, e stima la sua velocità ($m_e \approx 9{,}1 \times 10^{-31}\,\text{kg}$).</p>
    <ol class="step-list">
      <li>In elettronvolt il calcolo è immediato: $1e \times 100\,\text{V} = \mathbf{100\,\text{eV}}$.</li>
      <li>In joule:
      $$K = 100 \times 1{,}60 \times 10^{-19}\,\text{J} = 1{,}60 \times 10^{-17}\,\text{J}.$$</li>
      <li>Velocità finale da $K = \frac{1}{2}m_e v^2$:
      $$v = \sqrt{\frac{2K}{m_e}} = \sqrt{\frac{3{,}20 \times 10^{-17}}{9{,}1 \times 10^{-31}}} \approx \sqrt{3{,}52 \times 10^{13}} \approx 5{,}9 \times 10^6\,\text{m/s}.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Campo elettrico e lavoro tra due armature piane</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Due piastre metalliche parallele distano $d = 2{,}0\,\text{cm}$ e sono mantenute a una d.d.p. di $400\,\text{V}$ (la piastra $A$ a $+400\,\text{V}$, la piastra $B$ a $0\,\text{V}$). Calcola il modulo e il verso del campo elettrico tra le piastre e il lavoro compiuto dal campo per spostare un protone ($+e$) da $A$ a $B$.</p>
    <ol class="step-list">
      <li>Convertiamo la distanza: $d = 2{,}0\,\text{cm} = 0{,}020\,\text{m}$. Campo elettrico uniforme:
      $$E = \frac{\Delta V}{d} = \frac{400\,\text{V}}{0{,}020\,\text{m}} = 20\,000\,\text{V/m} = 2{,}0 \times 10^4\,\text{N/C},$$
      diretto da $A$ (potenziale maggiore) verso $B$ (potenziale minore).</li>
      <li>Lavoro compiuto dal campo sul protone:
      $$W_{A\to B} = e(V_A - V_B) = e(400 - 0) = +400\,\text{eV} = +6{,}4 \times 10^{-17}\,\text{J}.$$</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 740 215" width="740" height="215" role="img" aria-label="Superfici equipotenziali e linee del campo elettrico per una carica puntiforme e per un campo uniforme">
    <defs>
      <marker id="m503-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#f78166"></path>
      </marker>
    </defs>

    <!-- Left: Point charge -->
    <rect x="20" y="16" width="338" height="184" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.2"></rect>
    <text x="189" y="38" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Carica puntiforme (+Q)</text>
    <!-- Concentric equipotentials (dashed blue) -->
    <circle cx="189" cy="112" r="28" fill="none" stroke="#58a6ff" stroke-width="1.6" stroke-dasharray="4,3"></circle>
    <circle cx="189" cy="112" r="50" fill="none" stroke="#58a6ff" stroke-width="1.6" stroke-dasharray="4,3"></circle>
    <circle cx="189" cy="112" r="72" fill="none" stroke="#58a6ff" stroke-width="1.6" stroke-dasharray="4,3"></circle>
    <!-- Field lines (radial red) -->
    <line x1="189" y1="112" x2="189" y2="48" stroke="#f78166" stroke-width="1.8" marker-end="url(#m503-e)"></line>
    <line x1="189" y1="112" x2="189" y2="176" stroke="#f78166" stroke-width="1.8" marker-end="url(#m503-e)"></line>
    <line x1="189" y1="112" x2="112" y2="112" stroke="#f78166" stroke-width="1.8" marker-end="url(#m503-e)"></line>
    <line x1="189" y1="112" x2="266" y2="112" stroke="#f78166" stroke-width="1.8" marker-end="url(#m503-e)"></line>
    <circle cx="189" cy="112" r="12" fill="#0d1117" stroke="#f78166" stroke-width="2"></circle>
    <text x="189" y="117" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="#f78166" text-anchor="middle">+</text>
    <text x="275" y="92" font-family="ui-monospace, monospace" font-size="9.5" fill="#58a6ff">V₁ &gt; V₂ &gt; V₃</text>
    <text x="189" y="192" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Sfere concentriche ⊥ ai raggi di E</text>

    <!-- Right: Uniform field -->
    <rect x="382" y="16" width="338" height="184" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.2"></rect>
    <text x="551" y="38" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Campo uniforme (ΔV = E·d)</text>
    <!-- Plates -->
    <rect x="424" y="54" width="12" height="114" fill="rgba(247, 129, 102, 0.4)" stroke="#f78166" stroke-width="1.6"></rect>
    <text x="430" y="182" font-family="ui-monospace, monospace" font-size="10" fill="#f78166" text-anchor="middle">100 V</text>
    <rect x="668" y="54" width="12" height="114" fill="rgba(88, 166, 255, 0.4)" stroke="#58a6ff" stroke-width="1.6"></rect>
    <text x="674" y="182" font-family="ui-monospace, monospace" font-size="10" fill="#58a6ff" text-anchor="middle">0 V</text>
    <!-- Equipotential vertical planes -->
    <line x1="490" y1="54" x2="490" y2="168" stroke="#58a6ff" stroke-width="1.6" stroke-dasharray="4,3"></line>
    <text x="490" y="182" font-family="ui-monospace, monospace" font-size="9.5" fill="#58a6ff" text-anchor="middle">75 V</text>
    <line x1="552" y1="54" x2="552" y2="168" stroke="#58a6ff" stroke-width="1.6" stroke-dasharray="4,3"></line>
    <text x="552" y="182" font-family="ui-monospace, monospace" font-size="9.5" fill="#58a6ff" text-anchor="middle">50 V</text>
    <line x1="614" y1="54" x2="614" y2="168" stroke="#58a6ff" stroke-width="1.6" stroke-dasharray="4,3"></line>
    <text x="614" y="182" font-family="ui-monospace, monospace" font-size="9.5" fill="#58a6ff" text-anchor="middle">25 V</text>
    <!-- Horizontal field arrows -->
    <line x1="440" y1="78" x2="660" y2="78" stroke="#f78166" stroke-width="2" marker-end="url(#m503-e)"></line>
    <line x1="440" y1="112" x2="660" y2="112" stroke="#f78166" stroke-width="2" marker-end="url(#m503-e)"></line>
    <line x1="440" y1="146" x2="660" y2="146" stroke="#f78166" stroke-width="2" marker-end="url(#m503-e)"></line>
    <text x="551" y="196" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Piani equidistanti ⊥ a E (punta verso V minore)</text>
  </svg>
  <div class="visual-caption">Figura 1 — Superfici equipotenziali (tratteggiate blu) e linee di campo elettrico (rosse): sempre reciprocamente perpendicolari.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 155" width="720" height="155" role="img" aria-label="Verso del moto spontaneo delle cariche positive e negative rispetto al potenziale elettrico">
    <defs>
      <marker id="m503-ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#3fb950"></path>
      </marker>
    </defs>
    <rect x="26" y="20" width="318" height="114" rx="8" fill="rgba(247, 129, 102, 0.10)" stroke="#f78166" stroke-width="1.6"></rect>
    <text x="185" y="46" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#f78166" text-anchor="middle">Carica POSITIVA (+q)</text>
    <text x="90" y="86" font-family="ui-monospace, monospace" font-size="12" fill="#e6edf3" text-anchor="middle">V alto</text>
    <line x1="126" y1="82" x2="238" y2="82" stroke="#3fb950" stroke-width="3" marker-end="url(#m503-ar)"></line>
    <text x="278" y="86" font-family="ui-monospace, monospace" font-size="12" fill="#e6edf3" text-anchor="middle">V basso</text>
    <text x="185" y="114" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">spontaneamente lungo E (ΔV &lt; 0, ΔU &lt; 0)</text>

    <rect x="376" y="20" width="318" height="114" rx="8" fill="rgba(88, 166, 255, 0.10)" stroke="#58a6ff" stroke-width="1.6"></rect>
    <text x="535" y="46" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#58a6ff" text-anchor="middle">Carica NEGATIVA (−q, es. e⁻)</text>
    <text x="440" y="86" font-family="ui-monospace, monospace" font-size="12" fill="#e6edf3" text-anchor="middle">V basso</text>
    <line x1="478" y1="82" x2="588" y2="82" stroke="#3fb950" stroke-width="3" marker-end="url(#m503-ar)"></line>
    <text x="630" y="86" font-family="ui-monospace, monospace" font-size="12" fill="#e6edf3" text-anchor="middle">V alto</text>
    <text x="535" y="114" font-family="system-ui, sans-serif" font-size="11" fill="#9aa4b2" text-anchor="middle">spontaneamente contro E (ΔV &gt; 0, ΔU &lt; 0)</text>
  </svg>
  <div class="visual-caption">Figura 2 — Entrambe le cariche si muovono spontaneamente verso la propria energia potenziale $U = qV$ <em>minore</em>: le cariche $+$ scendono lungo $V$, gli elettroni salgono verso $V$ maggiore!</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Pensare che il campo sia nullo dove $V = 0$ (o viceversa)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Dentro una sfera conduttrice carica $E = 0$, quindi anche il potenziale $V$ è nullo».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $E = 0$ significa che il potenziale non <em>varia</em> ($\Delta V = 0$), quindi è <strong>costante</strong> (pari a $k_0 Q/R$ sulla superficie!), non necessariamente zero! E nel punto medio di un dipolo vale $V = 0$ ma $E \neq 0$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $E$ è legato alla <em>variazione</em> spaziale di $V$, non al suo valore puntuale.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Classificare l'elettronvolt ($\text{eV}$) come unità di potenziale</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Un elettrone ha una tensione di $100\,\text{eV}$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> l'elettronvolt è il prodotto di carica ($e$) per tensione ($\text{V}$), quindi è un'unità di <strong>energia</strong> ($1\,\text{eV} = 1{,}60 \times 10^{-19}\,\text{J}$)!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> potenziale/tensione in $\text{V}$; energia in $\text{J}$ o $\text{eV}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Confondere la legge $1/r$ del potenziale con $1/r^2$ del campo</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Raddoppiando la distanza da una carica puntiforme, il potenziale elettrico si riduce a $1/4$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> è il modulo del <em>campo</em> $E$ a variare come $1/r^2$; il <em>potenziale</em> $V = k_0 Q/r$ varia come $1/r$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> raddoppiando $r$: $E \to E/4$, $V \to V/2$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Ignorare il segno negativo della carica in $V = k_0 Q/r$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> mettere il valore assoluto $|Q|$ nella formula del potenziale e dell'energia potenziale.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $V$ e $U$ sono scalari <strong>con segno</strong>! Solo i moduli di $F$ ed $E$ usano il valore assoluto.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> conserva sempre i segni delle cariche in $V = k_0 Q/r$ e $U = k_0 q_1 q_2 / r$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Potenziale ed energia:</strong> $V = U/q = k_0 Q/r$ ($\text{V} = \text{J/C}$, scalare con segno!); $U = k_0 q_1 q_2/r$.</li>
    <li><strong>Lavoro:</strong> $W_{A\to B} = q(V_A - V_B) = -\Delta U$. Lungo una superficie equipotenziale $W = 0$.</li>
    <li><strong>Campo uniforme:</strong> $|\Delta V| = E\,d$ ($1\,\text{V/m} = 1\,\text{N/C}$). $\vec{E} \perp$ superfici equipotenziali, punta da $V$ alto a $V$ basso.</li>
    <li><strong>Moto spontaneo:</strong> $q > 0$ va verso $V$ basso; $q < 0$ (elettrone) va verso $V$ alto.</li>
    <li><strong>Elettronvolt:</strong> unità di <em>energia</em>, $1\,\text{eV} = 1{,}60 \times 10^{-19}\,\text{J}$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Calcola il potenziale elettrico generato nel vuoto da una carica puntiforme $Q = -4{,}0\,\text{nC}$ alla distanza $r = 1{,}8\,\text{m}$ ($k_0 = 9{,}0 \times 10^9\,\text{N}\cdot\text{m}^2/\text{C}^2$).</p>`,
      answer: String.raw`$V = -20\,\text{V}$.`,
      solution: String.raw`
$$V = k_0\,\frac{Q}{r} = (9{,}0 \times 10^9)\,\frac{-4{,}0 \times 10^{-9}}{1{,}8} = \frac{-36}{1{,}8} = -20\,\text{V}.$$
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Una particella di carica $q = +2{,}0\,\mu\text{C}$ si sposta da un punto $A$ a potenziale $V_A = 120\,\text{V}$ a un punto $B$ a potenziale $V_B = 20\,\text{V}$. Calcola il lavoro compiuto dal campo elettrico.</p>`,
      answer: String.raw`$W_{A\to B} = +2{,}0 \times 10^{-4}\,\text{J}$ ($+0{,}20\,\text{mJ}$).`,
      solution: String.raw`
$$W_{A\to B} = q(V_A - V_B) = (2{,}0 \times 10^{-6})(120 - 20) = 2{,}0 \times 10^{-4}\,\text{J}.$$
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un protone (carica $+e$) e una particella alfa (nucleo di elio, carica $+2e$, massa $\approx 4m_p$) partono da fermi e vengono accelerati dalla stessa differenza di potenziale $\Delta V = 500\,\text{V}$. Determina le energie cinetiche finali (in $\text{eV}$) e il rapporto tra le velocità finali $v_p / v_\alpha$.</p>`,
      answer: String.raw`$K_p = 500\,\text{eV}$, $K_\alpha = 1000\,\text{eV}$; $v_p / v_\alpha = \sqrt{2} \approx 1{,}41$.`,
      solution: String.raw`
<ol>
  <li>$K_p = e \cdot 500\,\text{V} = 500\,\text{eV}$; $K_\alpha = 2e \cdot 500\,\text{V} = 1000\,\text{eV}$.</li>
  <li>Da $v = \sqrt{\frac{2q\Delta V}{m}}$:
  $$\frac{v_p}{v_\alpha} = \sqrt{\frac{q_p / m_p}{q_\alpha / m_\alpha}} = \sqrt{\frac{1/1}{2/4}} = \sqrt{\frac{1}{1/2}} = \sqrt{2} \approx 1{,}41.$$</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Due lastre piane parallele generano un campo elettrico uniforme $E = 5000\,\text{V/m}$ e distano $d = 4{,}0\,\text{cm}$. Calcola la differenza di potenziale tra le lastre e quanta energia in joule occorre spendere per spostare una carica di $+3{,}0\,\text{nC}$ dalla lastra negativa a quella positiva.</p>`,
      answer: String.raw`$\Delta V = 200\,\text{V}$; $W_{\text{est}} = 6{,}0 \times 10^{-7}\,\text{J}$.`,
      solution: String.raw`
<ol>
  <li>$d = 0{,}040\,\text{m} \implies \Delta V = E\,d = 5000 \cdot 0{,}040 = 200\,\text{V}$.</li>
  <li>Spostare una carica positiva da $V$ basso a $V$ alto richiede un lavoro esterno:
  $$W_{\text{est}} = q\,\Delta V = (3{,}0 \times 10^{-9})(200) = 6{,}0 \times 10^{-7}\,\text{J}.$$</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Una sfera conduttrice isolata di raggio $R = 10\,\text{cm}$ è carica positivamente in equilibrio elettrostatico e il suo potenziale superficiale vale $V = 900\,\text{V}$. Quanto valgono il campo elettrico $E$ e il potenziale elettrico $V$ nel <strong>centro della sfera</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`$E = 0\,\text{N/C}$ e $V = 0\,\text{V}$` },
        { label: "B", text: String.raw`$E = 0\,\text{N/C}$ e $V = 900\,\text{V}$` },
        { label: "C", text: String.raw`$E = 9000\,\text{N/C}$ e $V = 900\,\text{V}$` },
        { label: "D", text: String.raw`$E = 0\,\text{N/C}$ e $V = \infty$` },
        { label: "E", text: String.raw`$E = \infty$ e $V = 0\,\text{V}$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>In ogni conduttore in equilibrio elettrostatico, il campo interno è rigorosamente <strong>nullo</strong> ($E = 0\,\text{N/C}$) e, di conseguenza, l'intero conduttore è <strong>equipotenziale</strong>: il potenziale al centro è identico a quello sulla superficie, cioè $V = 900\,\text{V}$ (opzione <strong>B</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> errore classicissimo di dedurre $V = 0$ da $E = 0$.</li>
    <li><strong>C:</strong> $9000\,\text{N/C}$ è il campo sulla <em>superficie</em> ($V/R$), non al centro.</li>
    <li><strong>D e E:</strong> confondono la sfera conduttrice (carica in superficie) con una carica puntiforme singolare in $r = 0$.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Un elettrone libero viene posto in una regione di spazio dove è presente un campo elettrico uniforme diretto verso destra. Trascurando la gravità, in quale direzione si muove spontaneamente l'elettrone e verso quale potenziale?</p>`,
      options: [
        { label: "A", text: String.raw`Verso destra, verso potenziali crescenti` },
        { label: "B", text: String.raw`Verso destra, verso potenziali decrescenti` },
        { label: "C", text: String.raw`Verso sinistra, verso potenziali crescenti` },
        { label: "D", text: String.raw`Verso sinistra, verso potenziali decrescenti` },
        { label: "E", text: String.raw`Resta fermo sulla superficie equipotenziale` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Il campo elettrico $\vec{E}$ punta verso destra, quindi i potenziali <strong>decrescono verso destra</strong> e <strong>crescono verso sinistra</strong>. L'elettrone ha carica negativa ($q = -e$), quindi subisce una forza $\vec{F} = -e\vec{E}$ diretta in verso opposto a $\vec{E}$, cioè <strong>verso sinistra</strong> — verso potenziali <strong>crescenti</strong> (opzione <strong>C</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> contraddice il fatto che $\vec{E}$ punta da $V$ alto a $V$ basso.</li>
    <li><strong>B:</strong> descrive il moto di una carica <em>positiva</em> (es. protone).</li>
    <li><strong>D:</strong> sbaglia l'orientamento del potenziale rispetto a $\vec{E}$.</li>
    <li><strong>E:</strong> una carica in un campo $\vec{E} \neq \vec{0}$ subisce sempre forza non nulla.</li>
  </ul>
</div>
`
    }
  ]
};
