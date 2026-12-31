window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m2-04"] = {
  id: "m2-04",
  sections: {
    intro: String.raw`
<p>Uno degli strumenti più rapidi ed eleganti della fisica è l'approccio energetico. Quando si vuole trovare la velocità di un corpo alla fine di uno scivolo curvo, la compressione massima di una molla o la distanza percorsa prima di fermarsi per attrito, applicare le leggi di Newton passo-passo può diventare complicato — mentre il <strong>bilancio dell'energia</strong> fornisce il risultato in poche righe di algebra scalare.</p>
<p>In questa lezione definiamo con rigore il <strong>lavoro meccanico</strong> ($W = \vec{F}\cdot\vec{s}$), l'<strong>energia cinetica</strong>, il <strong>teorema dell'energia cinetica</strong>, la distinzione tra <strong>forze conservative</strong> e <strong>non conservative</strong>, le energie potenziali gravitazionale ed elastica e la <strong>conservazione dell'energia meccanica</strong>.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Calcolare il <strong>lavoro</strong> di una forza costante e riconoscere lavoro <em>motore</em> ($>0$), <em>resistente</em> ($<0$) e <em>nullo</em> ($=0$).</li>
  <li>Applicare il <strong>teorema dell'energia cinetica</strong> ($W_{\text{tot}} = \Delta K$) per legare lavoro risultante e variazione di velocità.</li>
  <li>Distinguere <strong>forze conservative</strong> (peso, elastica) da forze dissipative (attrito) e calcolare $U_g = mgh$ e $U_e = \frac{1}{2}kx^2$.</li>
  <li>Impostare correttamente la <strong>conservazione dell'energia meccanica</strong> ($E_{m,i} = E_{m,f}$) e il bilancio esteso in presenza di attrito ($W_{\text{nc}} = \Delta E_m$).</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiamati da 1.2, 1.4, 2.1, 2.2 e 2.3: prodotto scalare tra vettori, equazione senza tempo, forza peso, legge di Hooke, attrito dinamico.</p>
`,
    theory: String.raw`
<h3>1. Lavoro di una forza costante e variabile</h3>
<p>Nel linguaggio comune «fare lavoro» significa fare fatica; in fisica invece una persona che regge immobile una valigia pesante compie <strong>lavoro nullo</strong>! Il <strong>lavoro meccanico</strong> compiuto da una forza costante $\vec{F}$ durante uno spostamento $\vec{s}$ è definito dal prodotto scalare $W = \vec{F}\cdot\vec{s} = F\,s\cos\theta$, dove $\theta$ è l'angolo compreso tra $\vec{F}$ e $\vec{s}$. L'unità SI è il <strong>joule</strong>: $1\,\text{J} = 1\,\text{N}\cdot\text{m}$.</p>
<ul>
  <li><strong>Lavoro motore ($W > 0$):</strong> $0^\circ \le \theta < 90^\circ$ (la forza favorisce lo spostamento, es. peso in caduta).</li>
  <li><strong>Lavoro nullo ($W = 0$):</strong> $F = 0$, oppure $s = 0$, oppure $\theta = 90^\circ$ (forza perpendicolare allo spostamento: per esempio la <strong>reazione normale</strong> su un piano o la <strong>forza centripeta</strong> nel MCU non compiono mai lavoro!).</li>
  <li><strong>Lavoro resistente ($W < 0$):</strong> $90^\circ < \theta \le 180^\circ$ (la forza si oppone allo spostamento, es. attrito dinamico con $\theta = 180^\circ \implies W_a = -f_d s$).</li>
</ul>
<p>Se la forza varia lungo la traiettoria (come la forza elastica $F = kx$), il lavoro è dato dall'<strong>area con segno</strong> sotto il grafico $F(x)$. Per una molla allungata/compressa da $0$ a $x$, il triangolo ha base $x$ e altezza $kx$, per cui il lavoro della forza elastica è $W_e = -\frac{1}{2}kx^2$.</p>

<h3>2. Energia cinetica e teorema dell'energia cinetica</h3>
<p>Un corpo di massa $m$ in movimento a velocità $v$ possiede un'<strong>energia cinetica</strong> (energia di moto) $K = \frac{1}{2}mv^2$, grandezza scalare sempre $\ge 0$ misurata in joule. Poiché $v$ compare al quadrato, <em>raddoppiare la velocità quadruplica l'energia cinetica</em>.</p>
<p>Il <strong>teorema dell'energia cinetica</strong> (o delle forze vive) stabilisce che il lavoro totale compiuto da <em>tutte</em> le forze (conservative e non) agenti su un corpo è uguale alla variazione della sua energia cinetica: $W_{\text{tot}} = K_f - K_i = \Delta K$. Vale in ogni caso, anche con forze variabili o in presenza di attrito.</p>

<h3>3. Forze conservative ed energia potenziale</h3>
<p>Una forza si dice <strong>conservativa</strong> se il lavoro che compie tra due punti $A$ e $B$ <em>non dipende dal percorso seguito</em>, ma soltanto dalla posizione iniziale $A$ e finale $B$ (equivalentemente, il lavoro su qualsiasi percorso chiuso è zero). Sono conservative la <strong>forza peso</strong> (e la gravitazione universale), la <strong>forza elastica</strong> e la <strong>forza elettrostatica</strong>.</p>
<p>L'<strong>attrito</strong> è invece una forza <em>non conservativa (dissipativa)</em>: il lavoro dipende dalla lunghezza del cammino ed è sempre negativo su un percorso chiuso, trasformando energia meccanica in energia termica (calore).</p>
<p>Solo alle forze conservative si può associare un'<strong>energia potenziale $U$</strong>, definita tramite la relazione $W_{A\to B} = U_A - U_B = -\Delta U$:</p>
<ul>
  <li><strong>Energia potenziale gravitazionale</strong> (vicino al suolo): $U_g = mgh$, rispetto a un livello di riferimento arbitrario $h = 0$ (solo le differenze $\Delta U_g = mg\Delta h$ hanno significato fisico).</li>
  <li><strong>Energia potenziale elastica:</strong> $U_e = \frac{1}{2}kx^2$, con $x$ deformazione rispetto alla lunghezza a riposo.</li>
</ul>

<h3>4. Conservazione dell'energia meccanica</h3>
<p>L'<strong>energia meccanica totale</strong> è $E_m = K + U$. Se agiscono solo forze conservative (o se le forze non conservative, come la normale $\vec{N}$, compiono lavoro nullo), si conserva: $K_i + U_i = K_f + U_f$. Se invece agisce anche una forza non conservativa come l'attrito che compie lavoro $W_{\text{nc}} = -f_d s$, vale il bilancio generale $E_{m,f} - E_{m,i} = W_{\text{nc}}$.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Lavoro meccanico ($W$)</div>
  <p>Il <strong>lavoro</strong> compiuto da una forza costante $\vec{F}$ su un punto che subisce lo spostamento $\vec{s}$ è lo scalare $W = \vec{F}\cdot\vec{s} = Fs\cos\theta$. L'unità SI è il <strong>joule</strong>: $1\,\text{J} = 1\,\text{N}\cdot\text{m} = 1\,\text{kg}\cdot\text{m}^2/\text{s}^2$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Energia cinetica ($K$)</div>
  <p>L'<strong>energia cinetica</strong> di traslazione di un corpo di massa $m$ e velocità di modulo $v$ è la grandezza scalare non negativa $K = \dfrac{1}{2}mv^2$ (unità SI: $\text{J}$).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Forza conservativa ed energia potenziale ($U$)</div>
  <p>Una forza è <strong>conservativa</strong> se il suo lavoro tra due punti dipende esclusivamente dalle posizioni iniziale e finale (lavoro nullo su ogni ciclo chiuso). Ad essa si associa la funzione <strong>energia potenziale $U$</strong> tale che $W_{\text{cons}, A\to B} = U_A - U_B = -\Delta U$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Energia meccanica ($E_m$)</div>
  <p>L'<strong>energia meccanica totale</strong> di un sistema è la somma della sua energia cinetica e della sua energia potenziale totale: $E_m = K + U = K + U_g + U_e$.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Formule essenziali di lavoro ed energia</div>
  <ul>
    <li><strong>Lavoro (forza costante):</strong> $W = F\,s\cos\theta$.</li>
    <li><strong>Lavoro della forza peso:</strong> $W_P = -mg(h_f - h_i) = mg(h_i - h_f)$ ($>0$ in discesa, $<0$ in salita).</li>
    <li><strong>Lavoro dell'attrito dinamico:</strong> $W_a = -f_d\,s = -\mu_d N\,s$ (sempre $<0$).</li>
    <li><strong>Lavoro della forza elastica (da $x_i$ a $x_f$):</strong> $W_e = \dfrac{1}{2}kx_i^2 - \dfrac{1}{2}kx_f^2$.</li>
    <li><strong>Energia cinetica:</strong> $K = \dfrac{1}{2}mv^2 = \dfrac{p^2}{2m}$.</li>
    <li><strong>Teorema dell'energia cinetica (vale sempre):</strong> $W_{\text{tot}} = \Delta K = \dfrac{1}{2}mv_f^2 - \dfrac{1}{2}mv_i^2$.</li>
    <li><strong>Energia potenziale gravitazionale ed elastica:</strong> $U_g = mgh$, $\; U_e = \dfrac{1}{2}kx^2$.</li>
    <li><strong>Conservazione (solo forze conservative attive):</strong> $K_i + U_i = K_f + U_f$.</li>
    <li><strong>Bilancio generale con attrito:</strong> $E_{m,f} = E_{m,i} + W_{\text{nc}}$, ovvero $E_{m,i} - E_{m,f} = |W_a|$.</li>
  </ul>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Teorema dell'energia cinetica (caso forza costante 1D)</div>
  <p>Consideriamo un corpo di massa $m$ soggetto a una forza risultante costante $F$ lungo uno spostamento $\Delta x$. Per il 2° principio $F = ma$, e per l'equazione senza tempo del MRUA $v_f^2 - v_i^2 = 2a\Delta x$, da cui $a\Delta x = \frac{1}{2}(v_f^2 - v_i^2)$. Moltiplicando per $m$:</p>
  $$W_{\text{tot}} = F\,\Delta x = m(a\,\Delta x) = \frac{1}{2}mv_f^2 - \frac{1}{2}mv_i^2 = K_f - K_i = \Delta K. \quad \square$$
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Indipendenza dalla massa della velocità alla base di uno scivolo liscio</div>
  <p>Un corpo di massa $m$ parte da fermo ($K_i = 0$) dalla cima di uno scivolo curvo liscio alto $h$ ($U_i = mgh$). Lungo tutto il percorso la reazione normale $\vec{N}$ è perpendicolare alla traiettoria, quindi compie lavoro nullo ($W_N = 0$). Resta solo la forza peso, conservativa. Per conservazione dell'energia meccanica:</p>
  $$0 + mgh = \frac{1}{2}mv_f^2 + 0 \implies v_f^2 = 2gh \implies v_f = \sqrt{2gh}.$$
  <p>Il risultato coincide con la caduta libera verticale, non dipende dalla forma dello scivolo né dalla massa $m$! $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 3 — Bilancio energetico con lavoro non conservativo</div>
  <p>Scomponiamo il lavoro totale in lavoro delle forze conservative e lavoro delle forze non conservative: $W_{\text{tot}} = W_{\text{cons}} + W_{\text{nc}}$. Per il teorema dell'energia cinetica $W_{\text{tot}} = \Delta K$, mentre per definizione $W_{\text{cons}} = -\Delta U$. Sostituendo:</p>
  $$-\Delta U + W_{\text{nc}} = \Delta K \implies W_{\text{nc}} = \Delta K + \Delta U = \Delta(K + U) = \Delta E_m.$$
  <p>Se $W_{\text{nc}} = 0$, allora $\Delta E_m = 0$ (conservazione). Se agisce attrito, $W_{\text{nc}} < 0$ e dunque $E_{m,f} < E_{m,i}$. $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Lavoro di una forza inclinata</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Una valigia viene trascinata per $10\,\text{m}$ su un pavimento orizzontale con una forza di $50\,\text{N}$ inclinata di $60^\circ$ sopra l'orizzontale. Calcola il lavoro compiuto dalla forza e il lavoro compiuto dal peso della valigia.</p>
    <ol class="step-list">
      <li>Ricordando $\cos 60^\circ = \frac{1}{2}$:
      $$W_F = F\,s\cos 60^\circ = 50 \cdot 10 \cdot \frac{1}{2} = 250\,\text{J}.$$</li>
      <li>La forza peso è verticale, mentre lo spostamento è orizzontale ($\theta = 90^\circ$, $\cos 90^\circ = 0$):
      $$W_P = P\,s\cos 90^\circ = 0\,\text{J}.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Conservazione dell'energia con molla e piano orizzontale</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un blocco di massa $m = 2{,}0\,\text{kg}$ viaggia a $v = 4{,}0\,\text{m/s}$ su un piano orizzontale liscio e urta una molla ideale di costante elastica $k = 800\,\text{N/m}$. Determina la compressione massima $x_{\max}$ della molla.</p>
    <ol class="step-list">
      <li>In assenza di attrito, l'energia meccanica si conserva. Al livello costante del piano poniamo $U_g = 0$.</li>
      <li>Stato iniziale (prima del contatto): $K_i = \frac{1}{2}mv^2 = \frac{1}{2}(2)(4)^2 = 16\,\text{J}$, $U_{e,i} = 0$.</li>
      <li>Stato finale (massima compressione, velocità istantanea nulla $v_f = 0$): $K_f = 0$, $U_{e,f} = \frac{1}{2}kx_{\max}^2$.</li>
      <li>Uguagliando:
      $$16 = \frac{1}{2}(800)x_{\max}^2 \implies 400\,x_{\max}^2 = 16 \implies x_{\max}^2 = \frac{16}{400} = 0{,}04 \implies x_{\max} = 0{,}20\,\text{m} = 20\,\text{cm}.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Discesa su piano inclinato con attrito (bilancio energetico)</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Uno sciatore di massa $m = 50\,\text{kg}$ parte da fermo dalla cima di una pista alta $h = 20\,\text{m}$ ($g = 10\,\text{m/s}^2$) e arriva in fondo con velocità $v_f = 16\,\text{m/s}$. Calcola quanta energia meccanica è stata dissipata dagli attriti.</p>
    <ol class="step-list">
      <li>Energia meccanica iniziale (in cima, fermo):
      $$E_{m,i} = U_i + K_i = mgh + 0 = 50 \cdot 10 \cdot 20 = 10\,000\,\text{J}.$$</li>
      <li>Energia meccanica finale (in fondo, $h = 0$):
      $$E_{m,f} = 0 + \frac{1}{2}mv_f^2 = \frac{1}{2}(50)(16^2) = 25 \cdot 256 = 6400\,\text{J}.$$</li>
      <li>L'energia dissipata dagli attriti è la differenza:
      $$|W_a| = E_{m,i} - E_{m,f} = 10\,000 - 6400 = 3600\,\text{J} = 3{,}6\,\text{kJ}.$$
      (Non occorre conoscere né la lunghezza né la forma della pista!)</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 740 235" width="740" height="235" role="img" aria-label="Scambio tra energia potenziale e cinetica lungo uno scivolo privo di attrito con barre energetiche">
    <!-- Slide curve -->
    <path d="M 60 65 C 140 65, 190 185, 340 185 L 430 185" fill="none" stroke="#9aa4b2" stroke-width="3"></path>
    <line x1="40" y1="185" x2="430" y2="185" stroke="#444c56" stroke-width="1.2" stroke-dasharray="4,4"></line>
    <!-- Balls at A, B, C -->
    <circle cx="70" cy="57" r="9" fill="#58a6ff"></circle>
    <text x="70" y="40" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#58a6ff" text-anchor="middle">A (h = H, v = 0)</text>

    <circle cx="195" cy="126" r="9" fill="#e3b341"></circle>
    <text x="235" y="114" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#e3b341">B (h = H/2)</text>

    <circle cx="385" cy="176" r="9" fill="#3fb950"></circle>
    <text x="385" y="160" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#3fb950" text-anchor="middle">C (h = 0, v_max)</text>

    <!-- Energy bars on the right -->
    <rect x="462" y="24" width="256" height="186" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.3"></rect>
    <text x="590" y="46" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Bilancio E_m = U + K = cost</text>
    <!-- Top line E_tot -->
    <line x1="486" y1="68" x2="694" y2="68" stroke="#d2a8ff" stroke-width="1.4" stroke-dasharray="4,3"></line>
    <text x="698" y="72" font-family="ui-monospace, monospace" font-size="10" fill="#d2a8ff">E_m</text>

    <!-- Bar A: 100% U -->
    <rect x="502" y="68" width="38" height="110" fill="rgba(88, 166, 255, 0.55)" stroke="#58a6ff" stroke-width="1.2"></rect>
    <text x="521" y="128" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="#e6edf3" text-anchor="middle">U</text>
    <text x="521" y="196" font-family="ui-monospace, monospace" font-size="11" fill="#58a6ff" text-anchor="middle">A</text>

    <!-- Bar B: 50% U + 50% K -->
    <rect x="570" y="68" width="38" height="55" fill="rgba(88, 166, 255, 0.55)" stroke="#58a6ff" stroke-width="1.2"></rect>
    <rect x="570" y="123" width="38" height="55" fill="rgba(63, 185, 80, 0.55)" stroke="#3fb950" stroke-width="1.2"></rect>
    <text x="589" y="100" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="#e6edf3" text-anchor="middle">U</text>
    <text x="589" y="155" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="#e6edf3" text-anchor="middle">K</text>
    <text x="589" y="196" font-family="ui-monospace, monospace" font-size="11" fill="#e3b341" text-anchor="middle">B</text>

    <!-- Bar C: 100% K -->
    <rect x="638" y="68" width="38" height="110" fill="rgba(63, 185, 80, 0.55)" stroke="#3fb950" stroke-width="1.2"></rect>
    <text x="657" y="128" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="#e6edf3" text-anchor="middle">K</text>
    <text x="657" y="196" font-family="ui-monospace, monospace" font-size="11" fill="#3fb950" text-anchor="middle">C</text>
  </svg>
  <div class="visual-caption">Figura 1 — In assenza di attrito l'energia potenziale $U$ si converte integralmente in energia cinetica $K$, mantenendo costante l'altezza totale della barra $E_m = U + K$.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 190" width="720" height="190" role="img" aria-label="Grafico forza elastica F = kx e lavoro come area del triangolo">
    <defs>
      <marker id="m204-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#9aa4b2"></path>
      </marker>
    </defs>
    <!-- Axes -->
    <line x1="80" y1="150" x2="360" y2="150" stroke="#9aa4b2" stroke-width="1.8" marker-end="url(#m204-ax)"></line>
    <line x1="80" y1="162" x2="80" y2="28" stroke="#9aa4b2" stroke-width="1.8" marker-end="url(#m204-ax)"></line>
    <text x="366" y="154" font-family="ui-monospace, monospace" font-size="11.5" fill="#e6edf3">x</text>
    <text x="58" y="34" font-family="ui-monospace, monospace" font-size="11.5" fill="#e6edf3">F</text>
    <!-- Shaded triangle -->
    <polygon points="80,150 290,150 290,52" fill="rgba(57, 197, 207, 0.24)" stroke="none"></polygon>
    <line x1="80" y1="150" x2="290" y2="52" stroke="#39c5cf" stroke-width="3"></line>
    <line x1="290" y1="52" x2="290" y2="150" stroke="#39c5cf" stroke-width="1.4" stroke-dasharray="4,3"></line>
    <text x="290" y="168" font-family="ui-monospace, monospace" font-size="11" fill="#e6edf3" text-anchor="middle">x</text>
    <text x="72" y="56" font-family="ui-monospace, monospace" font-size="11" fill="#39c5cf" text-anchor="end">kx</text>
    <text x="225" y="128" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#39c5cf" text-anchor="middle">Area = ½kx²</text>
    <!-- Explanation box -->
    <rect x="415" y="36" width="275" height="122" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.4"></rect>
    <text x="552" y="62" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e6edf3" text-anchor="middle">Perché c'è il fattore ½?</text>
    <line x1="432" y1="74" x2="672" y2="74" stroke="#30363d" stroke-width="1"></line>
    <text x="432" y="98" font-family="system-ui, sans-serif" font-size="11.5" fill="#e6edf3">La forza elastica cresce da 0 a kx:</text>
    <text x="432" y="120" font-family="ui-monospace, monospace" font-size="11.5" fill="#39c5cf">F_media = (0 + kx) / 2 = ½kx</text>
    <text x="432" y="142" font-family="ui-monospace, monospace" font-size="11.5" fill="#e3b341">U_e = F_media · x = ½kx²</text>
  </svg>
  <div class="visual-caption">Figura 2 — Energia potenziale elastica come area del triangolo nel grafico forza-allungamento $F = kx$. Usare erroneamente $W = (kx)\cdot x = kx^2$ ignora che la forza parte da $0$!</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Calcolare il lavoro della molla come $W = kx^2$ (dimenticando $\frac{1}{2}$)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «La forza è $F = kx$ e lo spostamento è $x$, quindi $W = F\cdot x = kx^2$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la formula $W = Fs$ vale solo se la forza è <em>costante</em>. Una molla parte da forza $0$ e arriva a forza $kx$ linearmente: la forza media è $\frac{1}{2}kx$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa sempre $U_e = \frac{1}{2}kx^2$ (area del triangolo).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Attribuire un lavoro alla forza centripeta o alla reazione normale</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> calcolare il lavoro compiuto dalla Terra sulla Luna in un'orbita circolare come $W = F_c \cdot 2\pi r$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> nel MCU la forza centripeta è sempre <em>perpendicolare</em> alla velocità e allo spostamento istantaneo ($\theta = 90^\circ \implies \cos 90^\circ = 0$).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> ogni forza perpendicolare alla traiettoria compie lavoro rigorosamente <strong>nullo</strong>.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Credere che raddoppiando la velocità l'energia cinetica raddoppi</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> un'auto che passa da $50$ a $100\,\text{km/h}$ raddoppia l'energia cinetica e lo spazio di frenata.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $K = \frac{1}{2}mv^2$ dipende dal <em>quadrato</em> della velocità! E siccome il lavoro di frenata è $f_d \cdot d = \Delta K$, anche lo spazio di frenata cresce come $v^2$.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> raddoppiare $v$ moltiplica $K$ e spazio di frenata per $2^2 = 4$; triplicare $v$ li moltiplica per $9$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Applicare la conservazione dell'energia meccanica ignorando l'attrito</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> uguagliare $mgh = \frac{1}{2}mv^2$ anche quando il problema specifica un coefficiente di attrito dinamico $\mu_d > 0$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> l'attrito dissipa parte dell'energia meccanica in calore ($W_a = -\mu_d N s < 0$).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa sempre $K_i + U_i - |W_a| = K_f + U_f$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Lavoro:</strong> $W = Fs\cos\theta$ ($\text{J} = \text{N}\cdot\text{m}$). Motore ($>0$), resistente ($<0$), nullo ($=0$ per $\vec{F}\perp\vec{s}$, es. normale e centripeta).</li>
    <li><strong>Teorema dell'energia cinetica:</strong> $W_{\text{tot}} = \Delta K = \frac{1}{2}mv_f^2 - \frac{1}{2}mv_i^2$ (vale sempre, anche con attrito).</li>
    <li><strong>Energie potenziali:</strong> gravitazionale $U_g = mgh$; elastica $U_e = \frac{1}{2}kx^2$.</li>
    <li><strong>Conservazione:</strong> solo forze conservative $\implies K_i + U_i = K_f + U_f$. Con attrito: $E_{m,f} = E_{m,i} - f_d s$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Calcola l'energia cinetica di una massa $m = 4{,}0\,\text{kg}$ che viaggia a $v = 10\,\text{m/s}$ e l'energia potenziale gravitazionale di un corpo di $2{,}0\,\text{kg}$ posto a $15\,\text{m}$ di altezza ($g = 10\,\text{m/s}^2$).</p>`,
      answer: String.raw`$K = 200\,\text{J}$; $U_g = 300\,\text{J}$.`,
      solution: String.raw`
<ol>
  <li>$K = \dfrac{1}{2}mv^2 = \dfrac{1}{2}(4{,}0)(10^2) = 200\,\text{J}$.</li>
  <li>$U_g = mgh = 2{,}0 \cdot 10 \cdot 15 = 300\,\text{J}$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Una molla di costante elastica $k = 500\,\text{N/m}$ viene compressa di $20\,\text{cm}$. Calcola l'energia potenziale elastica immagazzinata. Se rilascia tutta questa energia a una pallina di massa $m = 0{,}20\,\text{kg}$ su un piano liscio, con quale velocità parte la pallina?</p>`,
      answer: String.raw`$U_e = 10\,\text{J}$; $v = 10\,\text{m/s}$.`,
      solution: String.raw`
<ol>
  <li>Convertiamo $x = 20\,\text{cm} = 0{,}20\,\text{m}$:
  $$U_e = \frac{1}{2}kx^2 = \frac{1}{2}(500)(0{,}20)^2 = 250 \cdot 0{,}04 = 10\,\text{J}.$$</li>
  <li>Conservazione dell'energia ($U_e = K$):
  $$10 = \frac{1}{2}(0{,}20)v^2 \implies 0{,}10\,v^2 = 10 \implies v^2 = 100 \implies v = 10\,\text{m/s}.$$</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un'auto di massa $m = 1000\,\text{kg}$ viaggia a $72\,\text{km/h}$ su una strada orizzontale e frena bloccando le ruote su un asfalto con $\mu_d = 0{,}50$ ($g = 10\,\text{m/s}^2$). Determina lo spazio di frenata usando il teorema dell'energia cinetica.</p>`,
      answer: String.raw`$d = 40\,\text{m}$.`,
      solution: String.raw`
<ol>
  <li>Convertiamo la velocità: $v_i = 72 / 3{,}6 = 20\,\text{m/s}$; $v_f = 0$.</li>
  <li>Forza di attrito dinamico: $f_d = \mu_d mg = 0{,}50 \cdot 1000 \cdot 10 = 5000\,\text{N}$.</li>
  <li>Applichiamo $W_{\text{tot}} = \Delta K$:
  $$-f_d\,d = 0 - \frac{1}{2}mv_i^2 \implies -5000\,d = -\frac{1}{2}(1000)(400) = -200\,000\,\text{J}.$$</li>
  <li>Risolvendo: $d = \dfrac{200\,000}{5000} = 40\,\text{m}$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un pendolo semplice ha lunghezza $L = 2{,}0\,\text{m}$ e massa $m = 0{,}50\,\text{kg}$. Viene lasciato andare da fermo da una posizione orizzontale (filo inclinato di $90^\circ$ rispetto alla verticale). Trascurando l'attrito ($g = 10\,\text{m/s}^2$), qual è la velocità nel punto più basso?</p>`,
      answer: String.raw`$v = 2\sqrt{10}\,\text{m/s} \approx 6{,}32\,\text{m/s}$.`,
      solution: String.raw`
<p>Nel punto più basso scegliamo $h = 0$. Partendo in orizzontale, la dislivello iniziale è esattamente $h = L = 2{,}0\,\text{m}$. La tensione del filo è sempre perpendicolare alla traiettoria circolare, quindi non compie lavoro.</p>
<p>Per conservazione dell'energia meccanica:</p>
$$mgh = \frac{1}{2}mv^2 \implies v = \sqrt{2gL} = \sqrt{2 \cdot 10 \cdot 2{,}0} = \sqrt{40} = 2\sqrt{10}\,\text{m/s} \approx 6{,}32\,\text{m/s}.$$
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Una pietra viene lanciata verso l'alto con velocità iniziale $v_0$ e raggiunge un'altezza massima $h$. Quale velocità iniziale occorre imprimere affinché raggiunga un'altezza massima pari a $4h$ (attrito trascurabile)?</p>`,
      options: [
        { label: "A", text: String.raw`$\sqrt{2}\,v_0$` },
        { label: "B", text: String.raw`$2\,v_0$` },
        { label: "C", text: String.raw`$4\,v_0$` },
        { label: "D", text: String.raw`$8\,v_0$` },
        { label: "E", text: String.raw`$16\,v_0$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Per conservazione dell'energia meccanica:</p>
$$\frac{1}{2}mv_0^2 = mgh \implies v_0 = \sqrt{2gh}.$$
<p>La velocità iniziale è proporzionale alla <strong>radice quadrata</strong> dell'altezza. Per ottenere un'altezza $h' = 4h$:</p>
$$v_0' = \sqrt{2g(4h)} = \sqrt{4}\sqrt{2gh} = 2\,v_0.$$
<p>Risposta corretta: <strong>B</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> corrisponde a raddoppiare l'altezza ($2h$), non quadruplicarla.</li>
    <li><strong>C ($4v_0$):</strong> errore classico di supporre proporzionalità lineare tra $v_0$ e $h$.</li>
    <li><strong>D e E:</strong> confondono la relazione diretta con quella inversa ($4^2 = 16$).</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Un satellite percorre un'orbita circolare attorno alla Terra con velocità scalare costante. Quale affermazione sul lavoro compiuto dalla forza di gravità terrestre durante <strong>mezza orbita</strong> è corretta?</p>`,
      options: [
        { label: "A", text: String.raw`È positivo perché il satellite accelera continuamente` },
        { label: "B", text: String.raw`È negativo perché la gravità trattiene il satellite` },
        { label: "C", text: String.raw`È uguale a $F_g \cdot \pi r$` },
        { label: "D", text: String.raw`È uguale a $0\,\text{J}$` },
        { label: "E", text: String.raw`È uguale a $2\,F_g \cdot r$` }
      ],
      correctOption: "D",
      solution: String.raw`
<p>In ogni punto dell'orbita circolare, la forza di gravità è diretta radialmente verso il centro della Terra, quindi è rigorosamente <strong>perpendicolare</strong> al vettore spostamento istantaneo ($\theta = 90^\circ$).</p>
<p>Pertanto il lavoro elementare è $dW = F_g\,ds\cos 90^\circ = 0$ ovunque, e il lavoro totale su mezza orbita (così come su un'orbita intera) è $0\,\text{J}$ (opzione <strong>D</strong>). Inoltre, anche dal teorema dell'energia cinetica: $v = \text{cost} \implies \Delta K = 0 \implies W = 0$.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A e B:</strong> confondono l'accelerazione centripeta (cambio di direzione) con una variazione di energia cinetica.</li>
    <li><strong>C ($F_g\pi r$):</strong> moltiplica la forza per la semicirconferenza ignorando $\cos 90^\circ = 0$.</li>
    <li><strong>E ($2F_g r$):</strong> moltiplica la forza per il diametro ignorando l'ortogonalità tra forza e traiettoria.</li>
  </ul>
</div>
`
    }
  ]
};
