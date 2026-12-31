window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m3-05"] = {
  id: "m3-05",
  sections: {
    intro: String.raw`
<p>I gas reali, a pressioni non troppo elevate e a temperature sufficientemente lontane dalla liquefazione, obbediscono con ottima precisione a un modello straordinariamente semplice: il <strong>gas perfetto (o ideale)</strong>. In una sola equazione — <strong>$pV = nRT$</strong> — esso riunisce le tre leggi sperimentali di Boyle, Charles e Gay-Lussac.</p>
<p>Questa lezione getta inoltre il ponte tra il mondo macroscopico (pressione e temperatura) e quello microscopico (urti e velocità delle molecole) tramite la <strong>teoria cinetica dei gas</strong>, introducendo il concetto di <strong>energia interna $U$</strong> fondamentale per il primo e il secondo principio della termodinamica.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Enunciare e applicare le leggi di <strong>Boyle</strong> (isoterma), <strong>Charles</strong> (isobara) e <strong>Gay-Lussac</strong> (isocora).</li>
  <li>Utilizzare correttamente l'<strong>equazione di stato dei gas perfetti</strong> ($pV = nRT = Nk_B T$) in unità SI e in unità chimiche ($\text{L}\cdot\text{atm}$), con $T$ sempre in <strong>kelvin</strong>.</li>
  <li>Conoscere il <strong>volume molare</strong> a condizioni STP ($22{,}4\,\text{L/mol}$).</li>
  <li>Collegare la temperatura assoluta all'<strong>energia cinetica media molecolare</strong> ($\bar{K} = \frac{3}{2}k_B T$) e all'<strong>energia interna</strong> $U$ di un gas monoatomico e biatomico.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiamati da 2.3, 2.6, 3.1 e 3.2: quantità di moto e urti elastici, pressione, temperatura assoluta in kelvin, dilatazione dei corpi.</p>
`,
    theory: String.raw`
<h3>1. Le tre leggi sperimentali dei gas</h3>
<p>Lo stato di equilibrio di una quantità fissata di gas ($n = \text{cost}$) è descritto da tre variabili termodinamiche: pressione $p$, volume $V$ e temperatura assoluta $T$ (sempre in <strong>kelvin</strong>!):</p>
<ul>
  <li><strong>Legge di Boyle (isoterma, $T = \text{cost}$):</strong> $p \cdot V = \text{cost}$, ovvero $p_1 V_1 = p_2 V_2$. Pressione e volume sono <em>inversamente proporzionali</em> (iperbole equilatera nel piano $p$-$V$).</li>
  <li><strong>Prima legge di Charles / Gay-Lussac (isobara, $p = \text{cost}$):</strong> $\dfrac{V}{T} = \text{cost}$, ovvero $\dfrac{V_1}{T_1} = \dfrac{V_2}{T_2}$. Il volume è <em>direttamente proporzionale</em> alla temperatura assoluta $T$.</li>
  <li><strong>Seconda legge di Gay-Lussac (isocora, $V = \text{cost}$):</strong> $\dfrac{p}{T} = \text{cost}$, ovvero $\dfrac{p_1}{T_1} = \dfrac{p_2}{T_2}$. La pressione è <em>direttamente proporzionale</em> alla temperatura assoluta $T$.</li>
</ul>

<h3>2. L'equazione di stato dei gas perfetti</h3>
<p>Un <strong>gas perfetto</strong> è composto da molecole puntiformi prive di volume proprio, che non interagiscono a distanza tra loro e subiscono urti perfettamente elastici con le pareti del recipiente. Riunendo le tre leggi sperimentali e il principio di Avogadro (a parità di $p, T, V$, gas diversi contengono lo stesso numero di moli $n$), si ottiene l'<strong>equazione di stato</strong>: $pV = nRT$, dove $R \approx 8{,}314\,\text{J/(mol}\cdot\text{K)} \approx 0{,}0821\,\text{L}\cdot\text{atm/(mol}\cdot\text{K)}$ è la <em>costante universale dei gas</em>.</p>
<p>In forma microscopica, poiché $n = N/N_A$ (con $N$ numero di molecole e $N_A \approx 6{,}022 \times 10^{23}\,\text{mol}^{-1}$ numero di Avogadro), si definisce la costante di Boltzmann $k_B = R/N_A \approx 1{,}38 \times 10^{-23}\,\text{J/K}$ e l'equazione diventa $pV = Nk_B T$. A condizioni standard di temperatura e pressione (<strong>STP</strong>: $T = 0\,^\circ\text{C} = 273{,}15\,\text{K}$ e $p = 1\,\text{atm}$), $1\,\text{mol}$ di qualsiasi gas ideale occupa il volume molare di $V_m \approx 22{,}4\,\text{L}$.</p>

<h3>3. Teoria cinetica ed energia interna</h3>
<p>La pressione di un gas nasce dai miliardi di urti elastici al secondo delle molecole contro le pareti. La teoria cinetica dimostra un risultato straordinario: l'<strong>energia cinetica media di traslazione</strong> di una singola molecola dipende <em>esclusivamente dalla temperatura assoluta</em>: $\bar{K} = \frac{3}{2}k_B T$, <strong>indipendentemente dalla massa molecolare!</strong></p>
<p>Ne segue che, alla stessa temperatura, molecole più leggere (es. elio $\text{He}$ o idrogeno $\text{H}_2$) si muovono molto più velocemente di molecole più pesanti (es. ossigeno $\text{O}_2$ o azoto $\text{N}_2$): la velocità quadratica media è $v_{\text{qm}} = \sqrt{3RT/M}$, inversamente proporzionale a $\sqrt{M}$.</p>
<p>L'<strong>energia interna $U$</strong> di un gas perfetto (somma delle energie cinetiche di tutte le sue molecole, senza energia potenziale intermolecolare) è quindi funzione della <strong>sola temperatura $T$</strong>: $U = \frac{3}{2}nRT$ per un gas <em>monoatomico</em> (es. $\text{He, Ne, Ar}$, 3 gradi di libertà traslazionali) e $U = \frac{5}{2}nRT$ per un gas <em>biatomico</em> a temperatura ambiente (es. $\text{O}_2, \text{N}_2, \text{H}_2$, 3 traslazionali + 2 rotazionali).</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Gas perfetto (o ideale)</div>
  <p>Un <strong>gas perfetto</strong> è un modello fisico costituito da un gran numero di particelle puntiformi (volume proprio nullo), in moto caotico e continuo, prive di forze intermolecolari a distanza, che interagiscono solo tramite urti perfettamente elastici.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Equazione di stato dei gas perfetti</div>
  <p>Le variabili macroscopiche pressione ($p$), volume ($V$), numero di moli ($n$) e temperatura assoluta ($T$ in kelvin) sono legate dall'equazione $pV = nRT = Nk_B T$, dove $R \approx 8{,}314\,\text{J/(mol}\cdot\text{K)}$ e $k_B = R/N_A \approx 1{,}38 \times 10^{-23}\,\text{J/K}$.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Energia interna ($U$) del gas perfetto</div>
  <p>L'<strong>energia interna</strong> di un gas ideale coincide con la somma delle energie cinetiche di tutte le sue molecole e dipende unicamente dalla temperatura assoluta: $U = n\,C_V\,T$, con $C_V = \frac{3}{2}R$ (monoatomico) o $C_V = \frac{5}{2}R$ (biatomico).</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Leggi dei gas perfetti e teoria cinetica</div>
  <ul>
    <li><strong>Equazione di stato:</strong> $pV = nRT = Nk_B T$ (con $n = m / M_{\text{mol}}$).</li>
    <li><strong>Legge combinata (a $n = \text{cost}$):</strong> $\dfrac{p_1 V_1}{T_1} = \dfrac{p_2 V_2}{T_2}$ (<em>$T$ obbligatoriamente in kelvin!</em>).</li>
    <li><strong>Casi particolari ($n = \text{cost}$):</strong>
      <ul>
        <li>Boyle (isoterma, $T = \text{cost}$): $p_1 V_1 = p_2 V_2$.</li>
        <li>Charles (isobara, $p = \text{cost}$): $V_1/T_1 = V_2/T_2$.</li>
        <li>Gay-Lussac (isocora, $V = \text{cost}$): $p_1/T_1 = p_2/T_2$.</li>
      </ul>
    </li>
    <li><strong>Energia cinetica media traslazionale (1 molecola):</strong> $\bar{K} = \dfrac{3}{2}k_B T$.</li>
    <li><strong>Velocità quadratica media:</strong> $v_{\text{qm}} = \sqrt{\dfrac{3k_B T}{m}} = \sqrt{\dfrac{3RT}{M}}$ ($M$ massa molare in $\text{kg/mol}$!).</li>
    <li><strong>Energia interna totale:</strong> monoatomico $U = \dfrac{3}{2}nRT = \dfrac{3}{2}pV$; $\;$ biatomico $U = \dfrac{5}{2}nRT = \dfrac{5}{2}pV$.</li>
    <li><strong>Valori di $R$:</strong> $8{,}314\,\text{J/(mol}\cdot\text{K)}$ (nel SI: $\text{Pa}, \text{m}^3, \text{mol}, \text{K}$) oppure $0{,}0821\,\text{L}\cdot\text{atm/(mol}\cdot\text{K)}$.</li>
  </ul>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Derivazione 1 — Volume molare a STP ($22{,}4\,\text{L/mol}$)</div>
  <p>Inseriamo $n = 1\,\text{mol}$, $p = 1\,\text{atm} = 1{,}013 \times 10^5\,\text{Pa}$, $T = 0\,^\circ\text{C} = 273{,}15\,\text{K}$ e $R = 8{,}314\,\text{J/(mol}\cdot\text{K)}$ in $pV = nRT$:</p>
  $$V_m = \frac{nRT}{p} = \frac{1 \cdot 8{,}314 \cdot 273{,}15}{1{,}013 \times 10^5} = \frac{2271}{1{,}013 \times 10^5} \approx 0{,}0224\,\text{m}^3 = 22{,}4\,\text{L}.$$
  <p>(Più rapido con unità chimiche: $V_m = 0{,}0821 \times 273{,}15 \approx 22{,}4\,\text{L}$.) $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Derivazione 2 — Rapporto delle velocità termiche tra due gas alla stessa temperatura</div>
  <p>Alla stessa temperatura $T$, due gas perfetti $A$ e $B$ hanno la stessa energia cinetica media molecolare $\bar{K}_A = \bar{K}_B$:</p>
  $$\frac{1}{2}m_A v_A^2 = \frac{1}{2}m_B v_B^2 \implies \frac{v_A^2}{v_B^2} = \frac{m_B}{m_A} = \frac{M_B}{M_A} \implies \frac{v_A}{v_B} = \sqrt{\frac{M_B}{M_A}}.$$
  <p>È la <strong>legge di Graham</strong>: ad esempio l'idrogeno ($\text{H}_2$, $M = 2\,\text{g/mol}$) diffonde $\sqrt{32/2} = \sqrt{16} = 4$ volte più velocemente dell'ossigeno ($\text{O}_2$, $M = 32\,\text{g/mol}$)! $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Compressione isoterma (legge di Boyle)</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un cilindro con pistone contiene $V_1 = 6{,}0\,\text{L}$ di aria alla pressione $p_1 = 1{,}0\,\text{atm}$. Mantenendo la temperatura costante, si spinge il pistone fino a ridurre il volume a $V_2 = 1{,}5\,\text{L}$. Calcola la pressione finale.</p>
    <ol class="step-list">
      <li>Poiché $T$ e $n$ sono costanti, vale la legge di Boyle $p_1 V_1 = p_2 V_2$ (non serve convertire in SI finché le unità sono omogenee!).</li>
      <li>Ricaviamo $p_2$:
      $$p_2 = p_1 \frac{V_1}{V_2} = 1{,}0\,\text{atm} \cdot \frac{6{,}0}{1{,}5} = 4{,}0\,\text{atm}.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Legge combinata dei gas (pneumatico d'auto)</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un contenitore rigido di volume costante contiene gas a $p_1 = 2{,}0\,\text{atm}$ e $t_1 = 27\,^\circ\text{C}$. Viene riscaldato fino a $t_2 = 177\,^\circ\text{C}$. Qual è la pressione finale?</p>
    <ol class="step-list">
      <li>Convertiamo obbligatoriamente le temperature in <strong>kelvin</strong>:
      $$T_1 = 27 + 273 = 300\,\text{K}, \qquad T_2 = 177 + 273 = 450\,\text{K}.$$</li>
      <li>Volume costante (isocora, legge di Gay-Lussac):
      $$p_2 = p_1 \frac{T_2}{T_1} = 2{,}0 \cdot \frac{450}{300} = 2{,}0 \cdot 1{,}5 = 3{,}0\,\text{atm}.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Confronto tra elio e metano alla stessa temperatura</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un recipiente chiuso contiene una miscela di gas elio ($\text{He}$, $M_{\text{He}} = 4\,\text{g/mol}$) e gas metano ($\text{CH}_4$, $M_{\text{CH}_4} = 16\,\text{g/mol}$) in equilibrio termico. Confronta le energie cinetiche medie molecolari ($\bar{K}$) e le velocità quadratiche medie ($v_{\text{qm}}$) dei due gas.</p>
    <ol class="step-list">
      <li>Essendo in equilibrio termico, entrambi i gas hanno la <strong>stessa temperatura $T$</strong>.</li>
      <li>Poiché $\bar{K} = \frac{3}{2}k_B T$ dipende solo da $T$: <strong>$\bar{K}_{\text{He}} = \bar{K}_{\text{CH}_4}$</strong>.</li>
      <li>Per la velocità quadratica media ($v_{\text{qm}} \propto 1/\sqrt{M}$):
      $$\frac{v_{\text{He}}}{v_{\text{CH}_4}} = \sqrt{\frac{M_{\text{CH}_4}}{M_{\text{He}}}} = \sqrt{\frac{16}{4}} = \sqrt{4} = 2.$$
      Quindi gli atomi di elio si muovono in media a velocità <strong>doppia</strong> rispetto alle molecole di metano!</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 740 230" width="740" height="230" role="img" aria-label="Grafici delle tre leggi dei gas perfetti: isoterma p-V, isobara V-T e isocora p-T">
    <defs>
      <marker id="m305-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#9aa4b2"></path>
      </marker>
    </defs>

    <!-- Panel 1: Boyle p-V -->
    <rect x="14" y="16" width="224" height="198" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.2"></rect>
    <text x="126" y="38" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#58a6ff" text-anchor="middle">Boyle (T = cost)</text>
    <line x1="46" y1="176" x2="212" y2="176" stroke="#9aa4b2" stroke-width="1.5" marker-end="url(#m305-ax)"></line>
    <line x1="46" y1="186" x2="46" y2="54" stroke="#9aa4b2" stroke-width="1.5" marker-end="url(#m305-ax)"></line>
    <text x="215" y="180" font-family="ui-monospace, monospace" font-size="10.5" fill="#e6edf3">V</text>
    <text x="34" y="59" font-family="ui-monospace, monospace" font-size="10.5" fill="#e6edf3">p</text>
    <!-- two isotherms -->
    <path d="M 62 72 Q 90 144, 200 162" fill="none" stroke="#58a6ff" stroke-width="2.6"></path>
    <path d="M 80 62 Q 116 118, 204 134" fill="none" stroke="#f78166" stroke-width="2.6"></path>
    <text x="172" y="122" font-family="ui-monospace, monospace" font-size="10" fill="#f78166">T₂ &gt; T₁</text>
    <text x="172" y="156" font-family="ui-monospace, monospace" font-size="10" fill="#58a6ff">T₁</text>
    <text x="126" y="198" font-family="ui-monospace, monospace" font-size="10.5" fill="#9aa4b2" text-anchor="middle">p·V = cost (iperbole)</text>

    <!-- Panel 2: Charles V-T -->
    <rect x="258" y="16" width="224" height="198" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.2"></rect>
    <text x="370" y="38" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#3fb950" text-anchor="middle">Charles (p = cost)</text>
    <line x1="290" y1="176" x2="456" y2="176" stroke="#9aa4b2" stroke-width="1.5" marker-end="url(#m305-ax)"></line>
    <line x1="290" y1="186" x2="290" y2="54" stroke="#9aa4b2" stroke-width="1.5" marker-end="url(#m305-ax)"></line>
    <text x="459" y="180" font-family="ui-monospace, monospace" font-size="10" fill="#e6edf3">T(K)</text>
    <text x="278" y="59" font-family="ui-monospace, monospace" font-size="10.5" fill="#e6edf3">V</text>
    <line x1="290" y1="176" x2="438" y2="70" stroke="#3fb950" stroke-width="2.6"></line>
    <line x1="290" y1="176" x2="442" y2="112" stroke="#e3b341" stroke-width="2.2" stroke-dasharray="5,3"></line>
    <text x="386" y="84" font-family="ui-monospace, monospace" font-size="10" fill="#3fb950">p₁</text>
    <text x="396" y="138" font-family="ui-monospace, monospace" font-size="10" fill="#e3b341">p₂ &gt; p₁</text>
    <text x="370" y="198" font-family="ui-monospace, monospace" font-size="10.5" fill="#9aa4b2" text-anchor="middle">V / T = cost (retta da 0 K)</text>

    <!-- Panel 3: Gay-Lussac p-T -->
    <rect x="502" y="16" width="224" height="198" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.2"></rect>
    <text x="614" y="38" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#d2a8ff" text-anchor="middle">Gay-Lussac (V = cost)</text>
    <line x1="534" y1="176" x2="700" y2="176" stroke="#9aa4b2" stroke-width="1.5" marker-end="url(#m305-ax)"></line>
    <line x1="534" y1="186" x2="534" y2="54" stroke="#9aa4b2" stroke-width="1.5" marker-end="url(#m305-ax)"></line>
    <text x="703" y="180" font-family="ui-monospace, monospace" font-size="10" fill="#e6edf3">T(K)</text>
    <text x="522" y="59" font-family="ui-monospace, monospace" font-size="10.5" fill="#e6edf3">p</text>
    <line x1="534" y1="176" x2="682" y2="70" stroke="#d2a8ff" stroke-width="2.6"></line>
    <line x1="534" y1="176" x2="686" y2="112" stroke="#39c5cf" stroke-width="2.2" stroke-dasharray="5,3"></line>
    <text x="630" y="84" font-family="ui-monospace, monospace" font-size="10" fill="#d2a8ff">V₁</text>
    <text x="640" y="138" font-family="ui-monospace, monospace" font-size="10" fill="#39c5cf">V₂ &gt; V₁</text>
    <text x="614" y="198" font-family="ui-monospace, monospace" font-size="10.5" fill="#9aa4b2" text-anchor="middle">p / T = cost (retta da 0 K)</text>
  </svg>
  <div class="visual-caption">Figura 1 — Le tre leggi classiche dei gas perfetti. Nel piano $p$-$V$ l'isoterma più alta ha temperatura maggiore; nei piani $V$-$T$ e $p$-$T$ le rette passano per l'origine ($T = 0\,\text{K}$).</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 140" width="720" height="140" role="img" aria-label="Schema riassuntivo della relazione tra temperatura macroscopica e moto molecolare">
    <rect x="30" y="24" width="205" height="92" rx="8" fill="rgba(88, 166, 255, 0.12)" stroke="#58a6ff" stroke-width="1.8"></rect>
    <text x="132" y="54" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#58a6ff" text-anchor="middle">Macroscopico</text>
    <text x="132" y="78" font-family="ui-monospace, monospace" font-size="13" fill="#e6edf3" text-anchor="middle">p·V = n·R·T</text>
    <text x="132" y="100" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">T in kelvin · p in Pa · V in m³</text>

    <text x="262" y="76" font-family="ui-monospace, monospace" font-size="22" fill="#e3b341" text-anchor="middle">⇔</text>

    <rect x="290" y="24" width="200" height="92" rx="8" fill="rgba(63, 185, 80, 0.12)" stroke="#3fb950" stroke-width="1.8"></rect>
    <text x="390" y="54" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#3fb950" text-anchor="middle">Microscopico</text>
    <text x="390" y="78" font-family="ui-monospace, monospace" font-size="12.5" fill="#e6edf3" text-anchor="middle">K̄ = (3/2)·k_B·T</text>
    <text x="390" y="100" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">stessa T ⇒ stessa K̄</text>

    <rect x="515" y="24" width="175" height="92" rx="8" fill="rgba(210, 168, 255, 0.12)" stroke="#d2a8ff" stroke-width="1.8"></rect>
    <text x="602" y="54" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#d2a8ff" text-anchor="middle">Velocità media</text>
    <text x="602" y="78" font-family="ui-monospace, monospace" font-size="12.5" fill="#e6edf3" text-anchor="middle">v_qm = √(3RT / M)</text>
    <text x="602" y="100" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">più leggero ⇒ più veloce</text>
  </svg>
  <div class="visual-caption">Figura 2 — Collegamento tra equazione di stato macroscopica e teoria cinetica microscopica dei gas perfetti.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Usare i gradi Celsius in $pV = nRT$ o in $V_1/T_1 = V_2/T_2$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «A volume costante, scaldando un gas da $20\,^\circ\text{C}$ a $40\,^\circ\text{C}$, la pressione raddoppia».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> in kelvin $T$ passa da $293\,\text{K}$ a $313\,\text{K}$, quindi la pressione aumenta solo di circa il $7\%$! (E a $0\,^\circ\text{C}$ si dividerebbe addirittura per zero!)</div>
  <div class="error-right"><strong>Procedura corretta:</strong> converti <strong>sempre</strong> tutte le temperature in kelvin ($T = t_C + 273{,}15$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Mescolare $R = 8{,}314$ con litri e atmosfere</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> inserire $V = 22{,}4\,\text{L}$ e $p = 1\,\text{atm}$ con $R = 8{,}314\,\text{J/(mol}\cdot\text{K)}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> le unità non sono compatibili ($1\,\text{L}\cdot\text{atm} \approx 101{,}3\,\text{J}$).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> abbina sempre $R = 8{,}314$ a $(\text{Pa}, \text{m}^3)$, oppure $R = 0{,}0821$ a $(\text{atm}, \text{L})$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Confondere massa molecolare ed energia cinetica media</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «A parità di temperatura, le molecole di $\text{O}_2$ hanno energia cinetica media $8$ volte maggiore di quelle di $\text{He}$ perché sono $8$ volte più pesanti».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> l'energia cinetica media $\bar{K} = \frac{3}{2}k_B T$ dipende <em>esclusivamente</em> dalla temperatura $T$. Le molecole di ossigeno sono più pesanti ma proporzionalmente più lente!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> stessa temperatura $\implies$ stessa $\bar{K}$, ma velocità $v_{\text{qm}} \propto 1/\sqrt{M}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere l'equazione del gas monoatomico con quella del biatomico</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> usare $U = \frac{3}{2}nRT$ anche per l'ossigeno $\text{O}_2$ o l'azoto $\text{N}_2$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> le molecole biatomiche hanno anche $2$ gradi di libertà rotazionali oltre ai $3$ traslazionali ($f = 5$).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> monoatomico ($\text{He, Ne, Ar}$): $U = \frac{3}{2}nRT$; biatomico ($\text{O}_2, \text{N}_2, \text{H}_2$, aria): $U = \frac{5}{2}nRT$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Equazione di stato:</strong> $pV = nRT = Nk_B T$ ($T$ <strong>sempre in K</strong>; $R = 8{,}314\,\text{J/(mol}\cdot\text{K)} = 0{,}0821\,\text{L}\cdot\text{atm/(mol}\cdot\text{K)}$).</li>
    <li><strong>Leggi parziali ($n = \text{cost}$):</strong> Boyle ($pV = \text{cost}$); Charles ($V/T = \text{cost}$); Gay-Lussac ($p/T = \text{cost}$).</li>
    <li><strong>Volume molare a STP ($0\,^\circ\text{C}, 1\,\text{atm}$):</strong> $22{,}4\,\text{L/mol}$.</li>
    <li><strong>Teoria cinetica:</strong> $\bar{K} = \frac{3}{2}k_B T$ (solo $T$); $v_{\text{qm}} = \sqrt{3RT/M}$; energia interna $U = \frac{3}{2}nRT$ (monoatomico), $\frac{5}{2}nRT$ (biatomico).</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Che volume occupano $n = 2{,}0\,\text{mol}$ di gas perfetto alla pressione $p = 2{,}0\,\text{atm}$ e alla temperatura $t = 27\,^\circ\text{C}$? (Usa $R \approx 0{,}082\,\text{L}\cdot\text{atm/(mol}\cdot\text{K)}$.)</p>`,
      answer: String.raw`$V = 24{,}6\,\text{L}$.`,
      solution: String.raw`
<p>Convertiamo $T = 27 + 273 = 300\,\text{K}$. Da $pV = nRT$:</p>
$$V = \frac{nRT}{p} = \frac{2{,}0 \cdot 0{,}082 \cdot 300}{2{,}0} = 0{,}082 \cdot 300 = 24{,}6\,\text{L}.$$
`
    },
    {
      level: "base",
      prompt: String.raw`<p>A pressione costante, un palloncino contiene $V_1 = 4{,}0\,\text{L}$ di gas a $t_1 = 27\,^\circ\text{C}$. Qual è il nuovo volume se il gas viene portato a $t_2 = 127\,^\circ\text{C}$?</p>`,
      answer: String.raw`$V_2 \approx 5{,}33\,\text{L}$ ($16/3\,\text{L}$).`,
      solution: String.raw`
<p>Convertiamo in kelvin: $T_1 = 300\,\text{K}$, $T_2 = 400\,\text{K}$. Per la legge di Charles:</p>
$$V_2 = V_1\,\frac{T_2}{T_1} = 4{,}0 \cdot \frac{400}{300} = \frac{16}{3}\,\text{L} \approx 5{,}33\,\text{L}.$$
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>In un cilindro di volume $V = 0{,}020\,\text{m}^3$ ($20\,\text{L}$) sono contenute $n = 2{,}0\,\text{mol}$ di elio (gas monoatomico) alla pressione $p = 3{,}0 \times 10^5\,\text{Pa}$. Calcola la temperatura assoluta $T$ del gas e la sua energia interna totale $U$.</p>`,
      answer: String.raw`$T \approx 361\,\text{K}$; $U = 9000\,\text{J} = 9{,}0\,\text{kJ}$.`,
      solution: String.raw`
<ol>
  <li>Temperatura assoluta ($R \approx 8{,}31\,\text{J/(mol}\cdot\text{K)}$):
  $$T = \frac{pV}{nR} = \frac{(3{,}0 \times 10^5)(0{,}020)}{2{,}0 \cdot 8{,}31} = \frac{6000}{16{,}62} \approx 361\,\text{K}.$$</li>
  <li>Energia interna (scorciatoia immediata usando $pV = nRT$!):
  $$U = \frac{3}{2}nRT = \frac{3}{2}pV = \frac{3}{2}(6000\,\text{J}) = 9000\,\text{J} = 9{,}0\,\text{kJ}.$$</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Due recipienti di volumi $V_1 = 2{,}0\,\text{L}$ (a pressione $p_1 = 3{,}0\,\text{atm}$) e $V_2 = 4{,}0\,\text{L}$ (a pressione $p_2 = 6{,}0\,\text{atm}$) contengono lo stesso gas ideale alla stessa temperatura $T$. Aprendo la valvola che li collega e mantenendo $T$ costante, quale pressione finale $p_f$ si raggiunge?</p>`,
      answer: String.raw`$p_f = 5{,}0\,\text{atm}$.`,
      solution: String.raw`
<p>Il numero totale di moli si conserva: $n_f = n_1 + n_2$. Poiché $T$ è costante, $n_i = \frac{p_i V_i}{RT}$, quindi:</p>
$$p_f (V_1 + V_2) = p_1 V_1 + p_2 V_2 \implies p_f = \frac{p_1 V_1 + p_2 V_2}{V_1 + V_2}.$$
<p>Sostituendo i valori:</p>
$$p_f = \frac{3{,}0 \cdot 2{,}0 + 6{,}0 \cdot 4{,}0}{2{,}0 + 4{,}0} = \frac{6 + 24}{6} = \frac{30}{6} = 5{,}0\,\text{atm}.$$
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Un gas perfetto si trova in uno stato iniziale di pressione $p_1$, volume $V_1$ e temperatura assoluta $T_1$. Se il volume viene <strong>dimezzato</strong> ($V_2 = V_1/2$) e la temperatura assoluta viene <strong>triplicata</strong> ($T_2 = 3T_1$), come varia la pressione $p_2$?</p>`,
      options: [
        { label: "A", text: String.raw`$p_2 = \frac{3}{2}\,p_1$` },
        { label: "B", text: String.raw`$p_2 = \frac{2}{3}\,p_1$` },
        { label: "C", text: String.raw`$p_2 = 6\,p_1$` },
        { label: "D", text: String.raw`$p_2 = 5\,p_1$` },
        { label: "E", text: String.raw`$p_2 = 12\,p_1$` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Dall'equazione di stato (con $n$ costante), $p = \dfrac{nRT}{V}$. Pertanto:</p>
$$p_2 = \frac{nR(3T_1)}{V_1/2} = 3 \cdot 2 \cdot \frac{nRT_1}{V_1} = 6\,p_1.$$
<p>Risposta corretta: <strong>C</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($3/2$):</strong> raddoppia il volume invece di dimezzarlo.</li>
    <li><strong>B ($2/3$):</strong> inverte sia $T$ sia $V$.</li>
    <li><strong>D ($5$):</strong> somma $3 + 2$ invece di moltiplicare $3 \times 2$.</li>
    <li><strong>E ($12$):</strong> moltiplica per un fattore $2$ extra.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Se si vuole <strong>raddoppiare</strong> la velocità quadratica media $v_{\text{qm}}$ delle molecole di un gas perfetto chiuso in un recipiente rigido, di quale fattore occorre moltiplicare la sua temperatura assoluta $T$?</p>`,
      options: [
        { label: "A", text: String.raw`$\sqrt{2}$` },
        { label: "B", text: String.raw`$2$` },
        { label: "C", text: String.raw`$4$` },
        { label: "D", text: String.raw`$8$` },
        { label: "E", text: String.raw`$\frac{1}{2}$` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Poiché $v_{\text{qm}} = \sqrt{\dfrac{3RT}{M}} \propto \sqrt{T}$, si ha $T \propto v_{\text{qm}}^2$. Per raddoppiare $v_{\text{qm}}$ ($v' = 2v$), la temperatura assoluta deve diventare $2^2 = 4$ volte più grande: $T' = 4T$ (opzione <strong>C</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A ($\sqrt{2}$):</strong> confonde $v \propto \sqrt{T}$ con $T \propto \sqrt{v}$.</li>
    <li><strong>B ($2$):</strong> suppone proporzionalità lineare tra $v_{\text{qm}}$ e $T$ (dimenticando la radice quadrata!).</li>
    <li><strong>D ($8$):</strong> usa esponente $3$ al posto di $2$.</li>
    <li><strong>E:</strong> dimezzare $T$ riduce la velocità.</li>
  </ul>
</div>
`
    }
  ]
};
