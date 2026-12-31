window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m6-01"] = {
  id: "m6-01",
  sections: {
    intro: String.raw`
<p>Nel 1820 Hans Christian Oersted osservò l'ago di una bussola ruotare avvicinandolo a un filo percorso da corrente: per la prima volta fu chiaro che <strong>elettricità e magnetismo sono facce dello stesso fenomeno fisico</strong>. Mentre le cariche ferme generano solo un campo elettrico, le <em>cariche in moto</em> (correnti elettriche) generano e subiscono anche il <strong>campo magnetico $\vec{B}$</strong>.</p>
<p>Questa lezione affronta integralmente il <strong>campo magnetostatico</strong>: poli magnetici e linee di campo chiuse, espressioni di $\vec{B}$ per <strong>filo rettilineo</strong>, <strong>spira circolare</strong> e <strong>solenoide</strong>, forza su un filo percorso da corrente ($F = BIL\sin\theta$), <strong>forza di Lorentz</strong> ($\vec{F} = q\vec{v}\times\vec{B}$) e traiettoria circolare delle cariche, e infine la forza tra due fili paralleli (su cui si basa la definizione storica dell'ampere).</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Descrivere le proprietà dei <strong>poli magnetici</strong> (inseparabilità, assenza di monopoli) e delle <strong>linee di campo $\vec{B}$</strong> (sempre chiuse).</li>
  <li>Calcolare $\vec{B}$ generato da un <strong>filo rettilineo infinito</strong>, al centro di una <strong>spira circolare</strong> e all'interno di un <strong>solenoide</strong> (regola della mano destra).</li>
  <li>Calcolare la forza su un filo percorso da corrente ($F = BIL\sin\theta$) e tra <strong>due fili paralleli</strong>.</li>
  <li>Applicare la <strong>forza di Lorentz</strong> ($\vec{F} = q\vec{v}\times\vec{B}$), riconoscendo che <strong>non compie mai lavoro</strong>, e ricavare il raggio di curvatura $r = mv/(|q|B)$.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiamati da 1.2, 1.5, 5.2, 5.5 e 5.6: prodotto vettoriale e regola della mano destra, moto circolare uniforme e accelerazione centripeta, campo elettrico, intensità di corrente elettrica.</p>
`,
    theory: String.raw`
<h3>1. Magneti, dipolo magnetico e linee del campo $\vec{B}$</h3>
<p>Ogni magnete possiede un <strong>polo Nord (N)</strong> e un <strong>polo Sud (S)</strong>: poli uguali si respingono, poli opposti si attirano. A differenza delle cariche elettriche, però, <strong>non esistono monopoli magnetici isolati</strong>: spezzando a metà una calamita si ottengono sempre due magneti completi, ciascuno con il proprio polo N e S.</p>
<p>Le <strong>linee del campo magnetico $\vec{B}$</strong> (unità SI: <strong>tesla</strong>, $1\,\text{T} = 1\,\text{N/(A}\cdot\text{m)}$; sottomultiplo storico: $1\,\text{gauss} = 10^{-4}\,\text{T}$) sono tangenti a $\vec{B}$, escono dal polo Nord ed entrano nel polo Sud all'esterno, ma si richiudono <em>all'interno</em> dal Sud al Nord: le linee del campo magnetico sono dunque <strong>sempre linee chiuse</strong> (prive di sorgenti o pozzi isolati).</p>

<h3>2. Sorgenti del campo magnetostatico (Oersted, Biot-Savart, Ampère)</h3>
<p>Qualunque corrente elettrica genera un campo magnetico attorno a sé (con $\mu_0 = 4\pi \times 10^{-7}\,\text{T}\cdot\text{m/A}$ permeabilità magnetica del vuoto):</p>
<ul>
  <li><strong>Filo rettilineo infinito</strong> percorso da corrente $I$: le linee di $\vec{B}$ sono circonferenze concentriche giacenti nel piano perpendicolare al filo (verso dato dalla <em>regola della mano destra</em>: pollice nel verso di $I$, dita chiuse nel verso di $\vec{B}$). Modulo (<strong>legge di Biot-Savart</strong>): $B = \dfrac{\mu_0}{2\pi}\dfrac{I}{d}$.</li>
  <li><strong>Centro di una spira circolare</strong> di raggio $R$: $B = \dfrac{\mu_0}{2}\dfrac{I}{R}$ (moltiplicato per $N$ se ci sono $N$ spire avvolte insieme).</li>
  <li><strong>Interno di un solenoide ideale</strong> lungo $L$ con $N$ spire ($n = N/L$ spire per metro): il campo è <em>uniforme</em>, parallelo all'asse, e vale $B = \mu_0\,n\,I = \mu_0\dfrac{N}{L}I$ (all'esterno è trascurabile).</li>
</ul>

<h3>3. Forza su un filo e interazione tra due fili paralleli</h3>
<p>Un tratto rettilineo di filo lungo $L$, percorso da corrente $I$ e immerso in un campo magnetico uniforme $\vec{B}$ formante un angolo $\theta$ con il filo, subisce la forza $\vec{F} = I\vec{L}\times\vec{B}$ di modulo <strong>$F = B\,I\,L\sin\theta$</strong> (massima se filo $\perp \vec{B}$, nulla se filo $\parallel \vec{B}$). Due fili paralleli percorsi da correnti <strong>concordi si attirano</strong>; se percorsi da correnti <strong>discordi si respingono</strong>!</p>

<h3>4. Forza di Lorentz e moto di una carica in un campo magnetico</h3>
<p>Una particella di carica $q$ che si muove con velocità $\vec{v}$ in un campo magnetico $\vec{B}$ subisce la <strong>forza di Lorentz</strong>: <strong>$\vec{F}_L = q\,\vec{v}\times\vec{B}$</strong> (modulo $F_L = |q|\,v\,B\sin\theta$). È nulla se la carica è <em>ferma</em> ($v = 0$) o se si muove <em>parallelamente</em> al campo ($\theta = 0^\circ, 180^\circ$).</p>
<p>Proprietà fondamentale per il TOLC-I: poiché $\vec{F}_L$ è sempre <strong>perpendicolare alla velocità $\vec{v}$</strong>, essa compie <strong>lavoro rigorosamente nullo</strong>! Quindi un campo magnetostatico <em>non può mai cambiare l'energia cinetica né il modulo della velocità</em> di una carica: ne curva solo la traiettoria. Se $\vec{v} \perp \vec{B}$, la particella descrive un <strong>moto circolare uniforme</strong> di raggio $r = \dfrac{mv}{|q|B}$ (principio di ciclotrone e spettrometro di massa!). Se $\vec{v}$ forma un angolo obliquo con $\vec{B}$, la traiettoria è un'<strong>elica cilindrica</strong>.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Forza di Lorentz ($\vec{F}_L$) e unità tesla ($\text{T}$)</div>
  <p>La <strong>forza di Lorentz</strong> su una carica $q$ di velocità $\vec{v}$ immersa in un campo magnetico $\vec{B}$ è $\vec{F}_L = q\,\vec{v}\times\vec{B}$ (modulo $F_L = |q|vB\sin\theta$). Il <strong>tesla</strong> ($1\,\text{T} = 1\,\frac{\text{N}}{\text{A}\cdot\text{m}} = 1\,\frac{\text{kg}}{\text{A}\cdot\text{s}^2}$) è il campo in cui una carica di $1\,\text{C}$ a $1\,\text{m/s}$ perpendicolarmente a $\vec{B}$ subisce la forza di $1\,\text{N}$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Inseparabilità dei poli magnetici</div>
  <p>A differenza delle cariche elettriche, i poli magnetici Nord e Sud non possono essere separati: ogni magnete è un <strong>dipolo</strong> e le linee di forza di $\vec{B}$ sono sempre chiuse su sé stesse (il flusso magnetico attraverso qualunque superficie chiusa è sempre zero: $\Phi_{\text{chiusa}}(\vec{B}) = 0$).</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Formule fondamentali del campo magnetostatico ($\mu_0 = 4\pi \times 10^{-7}\,\text{T}\cdot\text{m/A}$)</div>
  <ul>
    <li><strong>Filo rettilineo infinito a distanza $d$:</strong> $B = \dfrac{\mu_0}{2\pi}\,\dfrac{I}{d} = 2 \times 10^{-7}\,\dfrac{I}{d}$.</li>
    <li><strong>Centro di una spira circolare ($N$ spire, raggio $R$):</strong> $B = \dfrac{\mu_0 N I}{2R}$.</li>
    <li><strong>Interno di un solenoide ($N$ spire, lunghezza $L$, $n = N/L$):</strong> $B = \mu_0\,n\,I = \mu_0\dfrac{N}{L}\,I$.</li>
    <li><strong>Forza su un conduttore rettilineo:</strong> $F = B\,I\,L\sin\theta$.</li>
    <li><strong>Forza per unità di lunghezza tra due fili paralleli (distanza $d$):</strong>
    $$\frac{F}{L} = \frac{\mu_0}{2\pi}\,\frac{I_1 I_2}{d}$$
    (<em>attrattiva</em> se correnti concordi; <em>repulsiva</em> se correnti discordi).</li>
    <li><strong>Forza di Lorentz:</strong> $\vec{F}_L = q\,\vec{v}\times\vec{B} \implies F_L = |q|\,v\,B\sin\theta$ (lavoro $= 0$!).</li>
    <li><strong>Moto circolare uniforme ($\vec{v} \perp \vec{B}$):</strong>
    $$r = \frac{m\,v}{|q|\,B}, \qquad T = \frac{2\pi m}{|q|\,B} \quad (\text{indipendente da } v\text{ e } r!).$$</li>
  </ul>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Derivazione 1 — Raggio e periodo del moto circolare di una carica in $\vec{B}$ uniforme</div>
  <p>Se $\vec{v} \perp \vec{B}$ ($\sin 90^\circ = 1$), la forza di Lorentz $F_L = |q|vB$ è sempre perpendicolare a $\vec{v}$ e svolge interamente il ruolo di <strong>forza centripeta</strong>:</p>
  $$|q|\,v\,B = \frac{m\,v^2}{r}.$$
  <p>Semplificando un fattore $v$ (per $v > 0$) si ottiene il raggio dell'orbita:</p>
  $$r = \frac{m\,v}{|q|\,B}.$$
  <p>Calcoliamo ora il periodo di rivoluzione $T = 2\pi r / v$:</p>
  $$T = \frac{2\pi}{v}\cdot\frac{mv}{|q|B} = \frac{2\pi m}{|q|B}.$$
  <p>Risultato straordinario (alla base del ciclotrone): la velocità $v$ si semplifica! Particelle identiche più veloci descrivono orbite più larghe, ma impiegano esattamente lo <em>stesso tempo</em> per completare un giro. $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Derivazione 2 — Perché la forza di Lorentz non modifica la velocità scalare</div>
  <p>La potenza istantanea erogata da una forza è $P = \vec{F}\cdot\vec{v}$. Poiché $\vec{F}_L = q(\vec{v}\times\vec{B})$ è per definizione di prodotto vettoriale sempre ortogonale a $\vec{v}$, si ha $\vec{F}_L \cdot \vec{v} = 0$ in ogni istante. Quindi il lavoro $W = 0$, e per il teorema dell'energia cinetica $\Delta K = 0 \implies |\vec{v}| = \text{cost}$. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Campo magnetico di un filo rettilineo e di un solenoide</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> (a) Calcola il campo magnetico $B$ a distanza $d = 5{,}0\,\text{cm}$ da un filo rettilineo percorso da $I = 10\,\text{A}$. (b) Un solenoide lungo $L = 0{,}50\,\text{m}$ ha $N = 1000$ spire percorse da $I = 2{,}0\,\text{A}$: calcola $B$ al suo interno ($\mu_0 = 4\pi \times 10^{-7}\,\text{T}\cdot\text{m/A}$).</p>
    <ol class="step-list">
      <li><strong>(a) Filo rettilineo:</strong> $d = 0{,}050\,\text{m}$ e $\frac{\mu_0}{2\pi} = 2 \times 10^{-7}$:
      $$B = (2 \times 10^{-7})\,\frac{10}{0{,}050} = 2 \times 10^{-7} \cdot 200 = 4{,}0 \times 10^{-5}\,\text{T} = 40\,\mu\text{T}.$$</li>
      <li><strong>(b) Solenoide:</strong> densità di spire $n = N/L = 1000/0{,}50 = 2000\,\text{m}^{-1}$:
      $$B = \mu_0 n I = (4\pi \times 10^{-7})(2000)(2{,}0) = 16\pi \times 10^{-4}\,\text{T} \approx 5{,}0 \times 10^{-3}\,\text{T} = 5{,}0\,\text{mT}.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Protone in moto circolare in un campo magnetico</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un protone ($m = 1{,}67 \times 10^{-27}\,\text{kg}$, $q = 1{,}60 \times 10^{-19}\,\text{C}$) entra perpendicolarmente in un campo magnetico uniforme $B = 0{,}10\,\text{T}$ con velocità $v = 1{,}6 \times 10^6\,\text{m/s}$. Calcola il modulo della forza di Lorentz e il raggio della circonferenza descritta.</p>
    <ol class="step-list">
      <li>Forza di Lorentz ($\theta = 90^\circ$):
      $$F_L = qvB = (1{,}60 \times 10^{-19})(1{,}6 \times 10^6)(0{,}10) = 2{,}56 \times 10^{-14}\,\text{N}.$$</li>
      <li>Raggio della traiettoria circolare:
      $$r = \frac{mv}{qB} = \frac{(1{,}67 \times 10^{-27})(1{,}6 \times 10^6)}{(1{,}60 \times 10^{-19})(0{,}10)} = \frac{1{,}67 \times 10^{-27}}{10^{-26}} = 0{,}167\,\text{m} \approx 16{,}7\,\text{cm}.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Forza tra due fili paralleli con correnti concordi e discordi</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Due lunghi fili paralleli distano $d = 20\,\text{cm}$ e sono percorsi dalle correnti $I_1 = 5{,}0\,\text{A}$ e $I_2 = 10\,\text{A}$ nello <strong>stesso verso</strong>. Calcola la forza esercitata su un tratto lungo $L = 2{,}0\,\text{m}$ e indica se i fili si attirano o si respingono.</p>
    <ol class="step-list">
      <li>Correnti nello <strong>stesso verso</strong> $\implies$ i due fili si <strong>attirano</strong>!</li>
      <li>Modulo della forza sul tratto $L = 2{,}0\,\text{m}$ ($d = 0{,}20\,\text{m}$):
      $$F = \frac{\mu_0}{2\pi}\,\frac{I_1 I_2}{d}\,L = (2 \times 10^{-7})\,\frac{5 \cdot 10}{0{,}20}\cdot 2{,}0 = (2 \times 10^{-7})\cdot 500 = 1{,}0 \times 10^{-4}\,\text{N}.$$</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 740 215" width="740" height="215" role="img" aria-label="Traiettoria circolare di una carica positiva in un campo magnetico uniforme entrante e confronto con i fili paralleli">
    <defs>
      <marker id="m601-v" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#58a6ff"></path>
      </marker>
      <marker id="m601-f" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#f78166"></path>
      </marker>
    </defs>

    <!-- Left: Charge in B into page (×) -->
    <rect x="20" y="16" width="338" height="184" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.2"></rect>
    <text x="189" y="38" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Carica (+q) in B entrante (×)</text>
    <!-- Grid of crosses for B into page -->
    <text x="65" y="75" font-family="ui-monospace, monospace" font-size="13" fill="#444c56">×</text>
    <text x="130" y="75" font-family="ui-monospace, monospace" font-size="13" fill="#444c56">×</text>
    <text x="248" y="75" font-family="ui-monospace, monospace" font-size="13" fill="#444c56">×</text>
    <text x="310" y="75" font-family="ui-monospace, monospace" font-size="13" fill="#444c56">×</text>
    <text x="65" y="165" font-family="ui-monospace, monospace" font-size="13" fill="#444c56">×</text>
    <text x="310" y="165" font-family="ui-monospace, monospace" font-size="13" fill="#444c56">×</text>
    <!-- Circular orbit (counter-clockwise for +q moving right at bottom) -->
    <circle cx="189" cy="116" r="56" fill="rgba(88, 166, 255, 0.06)" stroke="#39c5cf" stroke-width="2" stroke-dasharray="6,4"></circle>
    <circle cx="189" cy="116" r="3" fill="#9aa4b2"></circle>
    <!-- Particle at bottom (189,172) moving right -> F_L points UP (towards center) -->
    <circle cx="189" cy="172" r="6" fill="#f78166"></circle>
    <line x1="189" y1="172" x2="245" y2="172" stroke="#58a6ff" stroke-width="2.6" marker-end="url(#m601-v)"></line>
    <line x1="189" y1="172" x2="189" y2="128" stroke="#f78166" stroke-width="2.6" marker-end="url(#m601-f)"></line>
    <text x="252" y="176" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#58a6ff">v</text>
    <text x="200" y="146" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#f78166">F_L</text>
    <text x="189" y="192" font-family="ui-monospace, monospace" font-size="10.5" fill="#e3b341" text-anchor="middle">r = mv / (|q|B)  ·  W = 0</text>

    <!-- Right: Parallel wires -->
    <rect x="382" y="16" width="338" height="184" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.2"></rect>
    <text x="551" y="38" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Due fili paralleli percorsi da corrente</text>

    <!-- Same direction: attract -->
    <text x="466" y="62" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#3fb950" text-anchor="middle">Concordi → ATTRAZIONE</text>
    <line x1="436" y1="74" x2="436" y2="162" stroke="#58a6ff" stroke-width="3"></line>
    <polygon points="431,86 436,74 441,86" fill="#58a6ff"></polygon>
    <line x1="496" y1="74" x2="496" y2="162" stroke="#58a6ff" stroke-width="3"></line>
    <polygon points="491,86 496,74 501,86" fill="#58a6ff"></polygon>
    <line x1="436" y1="120" x2="460" y2="120" stroke="#3fb950" stroke-width="2.2" marker-end="url(#m601-f)"></line>
    <line x1="496" y1="120" x2="472" y2="120" stroke="#3fb950" stroke-width="2.2" marker-end="url(#m601-f)"></line>

    <!-- Opposite direction: repel -->
    <text x="636" y="62" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#f78166" text-anchor="middle">Discordi → REPULSIONE</text>
    <line x1="606" y1="74" x2="606" y2="162" stroke="#e3b341" stroke-width="3"></line>
    <polygon points="601,86 606,74 611,86" fill="#e3b341"></polygon>
    <line x1="666" y1="74" x2="666" y2="162" stroke="#e3b341" stroke-width="3"></line>
    <polygon points="661,150 666,162 671,150" fill="#e3b341"></polygon>
    <line x1="606" y1="120" x2="582" y2="120" stroke="#f78166" stroke-width="2.2" marker-end="url(#m601-f)"></line>
    <line x1="666" y1="120" x2="690" y2="120" stroke="#f78166" stroke-width="2.2" marker-end="url(#m601-f)"></line>

    <text x="551" y="188" font-family="ui-monospace, monospace" font-size="10.5" fill="#9aa4b2" text-anchor="middle">F/L = (μ₀ / 2π) · (I₁I₂ / d)</text>
  </svg>
  <div class="visual-caption">Figura 1 — A sinistra: moto circolare uniforme di una carica positiva per effetto della forza di Lorentz ($\vec{F}_L \perp \vec{v}$). A destra: interazione attrattiva/repulsiva tra correnti parallele.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 140" width="720" height="140" role="img" aria-label="Confronto rapido tra campo elettrico E e campo magnetico B">
    <rect x="24" y="16" width="320" height="108" rx="8" fill="#1c2128" stroke="#58a6ff" stroke-width="1.5"></rect>
    <text x="184" y="40" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#58a6ff" text-anchor="middle">CAMPO ELETTRICO E</text>
    <text x="42" y="66" font-family="system-ui, sans-serif" font-size="11" fill="#e6edf3">• Linee aperte (da + verso −)</text>
    <text x="42" y="88" font-family="system-ui, sans-serif" font-size="11" fill="#e6edf3">• Agisce anche su cariche ferme</text>
    <text x="42" y="110" font-family="system-ui, sans-serif" font-size="11" fill="#3fb950">• Compie lavoro (cambia K)</text>

    <rect x="376" y="16" width="320" height="108" rx="8" fill="#1c2128" stroke="#d2a8ff" stroke-width="1.5"></rect>
    <text x="536" y="40" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#d2a8ff" text-anchor="middle">CAMPO MAGNETICO B</text>
    <text x="394" y="66" font-family="system-ui, sans-serif" font-size="11" fill="#e6edf3">• Linee sempre CHIUSE (no monopoli)</text>
    <text x="394" y="88" font-family="system-ui, sans-serif" font-size="11" fill="#e6edf3">• Solo su cariche in moto (v ≠ 0, v ∦ B)</text>
    <text x="394" y="110" font-family="system-ui, sans-serif" font-size="11" fill="#f78166">• Lavoro SEMPRE nullo (|v| = cost)</text>
  </svg>
  <div class="visual-caption">Figura 2 — Differenze strutturali tra campo elettrico elettrostatico e campo magnetostatico.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Pensare che il campo magnetico acceleri (aumenti la velocità di) una carica</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Un elettrone che entra in un forte campo magnetico guadagna energia cinetica».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la forza di Lorentz è sempre perpendicolare a $\vec{v}$, quindi compie <strong>lavoro nullo</strong>! Il campo magnetico può solo <em>deviare</em> la traiettoria mantenendo $|v|$ costante.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> solo il campo <em>elettrico</em> (e non quello magnetostatico) può aumentare $K = \frac{1}{2}mv^2$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Applicare la regola «opposti si attraggono» ai fili percorsi da corrente</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Due fili con correnti nello stesso verso si respingono (come due cariche dello stesso segno)».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> l'interazione tra fili è <em>magnetica</em> (i fili sono complessivamente neutri!). La legge della forza $I\vec{L}\times\vec{B}$ produce attrazione per versi uguali.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> cariche uguali si respingono, ma correnti parallele <strong>concordi si attirano</strong> (e discordi si respingono)!</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Dimenticare che una carica ferma o parallela a $\vec{B}$ non subisce forza</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> calcolare $F = qB$ per un protone fermo in un campo magnetico.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $F_L = |q|\,v\,B\sin\theta$ contiene sia $v$ sia $\sin\theta$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> se $v = 0$ oppure $\vec{v} \parallel \vec{B}$ ($\theta = 0^\circ, 180^\circ$), risulta sempre $\vec{F}_L = \vec{0}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere il periodo $T = \frac{2\pi m}{|q|B}$ con una funzione di $v$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Raddoppiando la velocità di un elettrone in $\vec{B}$ uniforme, il periodo dell'orbita dimezza».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> raddoppiando $v$ raddoppia anche il <em>raggio</em> $r = mv/(|q|B)$, quindi la circonferenza raddoppia e il tempo per percorrerla resta <strong>identico</strong>!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> il raggio è proporzionale a $v$; il periodo $T$ è <strong>indipendente</strong> da $v$ e da $r$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Linee di $\vec{B}$:</strong> sempre <em>chiuse</em> (assenza di monopoli). Unità SI: tesla ($\text{T} = \text{N/(A}\cdot\text{m)}$).</li>
    <li><strong>Sorgenti:</strong> filo $B = \frac{\mu_0 I}{2\pi d}$; centro spira $B = \frac{\mu_0 N I}{2R}$; solenoide $B = \mu_0 n I$.</li>
    <li><strong>Forza su fili:</strong> $F = BIL\sin\theta$; due fili paralleli concordi si <strong>attirano</strong>, discordi si <strong>respingono</strong>.</li>
    <li><strong>Lorentz:</strong> $\vec{F}_L = q\vec{v}\times\vec{B}$ (lavoro $= 0$, nulla se $v = 0$ o $\vec{v}\parallel\vec{B}$). Se $\vec{v}\perp\vec{B}$: MCU con $r = \frac{mv}{|q|B}$ e $T = \frac{2\pi m}{|q|B}$ (indip. da $v$).</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Un filo rettilineo lungo $L = 0{,}50\,\text{m}$ percorso da una corrente $I = 4{,}0\,\text{A}$ è disposto perpendicolarmente a un campo magnetico uniforme $B = 0{,}25\,\text{T}$. Calcola il modulo della forza magnetica agente sul filo.</p>`,
      answer: String.raw`$F = 0{,}50\,\text{N}$.`,
      solution: String.raw`
<p>Poiché $\theta = 90^\circ$ ($\sin 90^\circ = 1$):</p>
$$F = B\,I\,L = 0{,}25 \cdot 4{,}0 \cdot 0{,}50 = 0{,}50\,\text{N}.$$
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Un solenoide lungo $40\,\text{cm}$ è costituito da $800$ spire percorse da una corrente di $5{,}0\,\text{A}$. Calcola il modulo del campo magnetico $B$ al suo interno ($\mu_0 = 4\pi \times 10^{-7}\,\text{T}\cdot\text{m/A}$).</p>`,
      answer: String.raw`$B = 4\pi \times 10^{-3}\,\text{T} \approx 12{,}6\,\text{mT}$.`,
      solution: String.raw`
<p>Convertiamo $L = 0{,}40\,\text{m}$. Densità di spire: $n = 800 / 0{,}40 = 2000\,\text{m}^{-1}$.</p>
$$B = \mu_0 n I = (4\pi \times 10^{-7})(2000)(5{,}0) = 4\pi \times 10^{-3}\,\text{T} \approx 12{,}6\,\text{mT}.$$
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un elettrone si muove perpendicolarmente a un campo magnetico uniforme $B$ lungo una circonferenza di raggio $r_e$. Un protone ($m_p \approx 1836\,m_e$, stessa carica in modulo) entra con la <strong>stessa quantità di moto</strong> ($p_p = p_e$) oppure con la <strong>stessa velocità</strong> ($v_p = v_e$) nello stesso campo $B$. Confronta il raggio $r_p$ con $r_e$ in entrambi i casi.</p>`,
      answer: String.raw`Stessa $p$: $r_p = r_e$; stessa $v$: $r_p \approx 1836\,r_e$.`,
      solution: String.raw`
<p>Dalla formula $r = \dfrac{mv}{|q|B} = \dfrac{p}{|q|B}$:</p>
<ol>
  <li>A parità di quantità di moto $p$, $|q|$ e $B$, risulta immediatamente <strong>$r_p = r_e$</strong>!</li>
  <li>A parità di velocità $v$, $|q|$ e $B$, il raggio è proporzionale alla massa: <strong>$r_p / r_e = m_p / m_e \approx 1836$</strong>.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Due lunghi fili paralleli distano $d = 10\,\text{cm}$ e trasportano correnti $I_1 = 4\,\text{A}$ verso l'alto e $I_2 = 4\,\text{A}$ verso il basso. Determina il modulo e il verso del campo magnetico risultante nel punto medio tra i due fili ($\mu_0/(2\pi) = 2 \times 10^{-7}\,\text{T}\cdot\text{m/A}$).</p>`,
      answer: String.raw`$B_{\text{tot}} = 3{,}2 \times 10^{-5}\,\text{T}$ ($32\,\mu\text{T}$), entrante nel foglio.`,
      solution: String.raw`
<p>Nel punto medio la distanza da ciascun filo è $d/2 = 0{,}050\,\text{m}$. Applicando la regola della mano destra:</p>
<ul>
  <li>Il filo 1 (sinistra, corrente in alto) genera alla propria destra un campo <strong>entrante</strong> nel foglio.</li>
  <li>Il filo 2 (destra, corrente in basso) genera alla propria sinistra un campo anch'esso <strong>entrante</strong> nel foglio!</li>
</ul>
<p>I due campi si sommano:</p>
$$B_1 = B_2 = (2 \times 10^{-7})\,\frac{4}{0{,}050} = 1{,}6 \times 10^{-5}\,\text{T} \implies B_{\text{tot}} = 3{,}2 \times 10^{-5}\,\text{T}\;\text{(entrante)}.$$
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Una particella carica entra con velocità $v$ in una regione in cui è presente esclusivamente un campo magnetico uniforme $\vec{B}$, formando un angolo di $90^\circ$ con $\vec{B}$. Quale delle seguenti grandezze della particella <strong>cambia</strong> durante il moto?</p>`,
      options: [
        { label: "A", text: String.raw`Il modulo della velocità` },
        { label: "B", text: String.raw`L'energia cinetica` },
        { label: "C", text: String.raw`La direzione della quantità di moto` },
        { label: "D", text: String.raw`Il periodo del moto circolare se aumenta $v$` },
        { label: "E", text: String.raw`Il modulo della quantità di moto` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>La forza di Lorentz è sempre ortogonale alla velocità: compie lavoro nullo e mantiene costanti l'energia cinetica, il modulo della velocità e il modulo della quantità di moto. Ciò che cambia continuamente è la <strong>direzione</strong> della velocità e della quantità di moto (opzione <strong>C</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A, B ed E:</strong> rimangono rigorosamente costanti perché $W_L = 0$.</li>
    <li><strong>D:</strong> $T = 2\pi m/(|q|B)$ non dipende dalla velocità $v$.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Due fili conduttori rettilinei e paralleli sono percorsi da due correnti continue di uguale intensità ma di <strong>verso opposto</strong>. Che tipo di forza magnetica esercitano l'uno sull'altro?</p>`,
      options: [
        { label: "A", text: String.raw`Attrattiva` },
        { label: "B", text: String.raw`Repulsiva` },
        { label: "C", text: String.raw`Nulla perché le correnti sono opposte` },
        { label: "D", text: String.raw`Diretta parallelamente ai fili` },
        { label: "E", text: String.raw`Dipende dal segno della carica elettrica dei nuclei` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Due fili paralleli percorsi da correnti <strong>discordi si respingono</strong> (mentre due correnti concordi si attirano) (opzione <strong>B</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> corrisponde a correnti nello <em>stesso verso</em> (confusione tipica con le cariche elettrostatiche!).</li>
    <li><strong>C:</strong> il campo generato dal primo filo sul secondo non è nullo, quindi la forza $F = BIL$ non è nulla.</li>
    <li><strong>D:</strong> la forza magnetica $I\vec{L}\times\vec{B}$ è sempre <em>perpendicolare</em> ai fili.</li>
    <li><strong>E:</strong> i fili sono elettricamente neutri; la forza dipende solo da $I_1, I_2$ e $d$.</li>
  </ul>
</div>
`
    }
  ]
};
