window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m3-04"] = {
  id: "m3-04",
  sections: {
    intro: String.raw`
<p>Il calore può propagarsi spontaneamente da una regione più calda a una più fredda attraverso <strong>tre meccanismi fisici distinti</strong>: la <strong>conduzione</strong> (tipica dei solidi), la <strong>convezione</strong> (tipica di liquidi e gas) e l'<strong>irraggiamento</strong> (unico meccanismo in grado di propagarsi anche nel <em>vuoto</em>, come fa la luce solare che raggiunge la Terra).</p>
<p>Nel TOLC-I occorre saper riconoscere il meccanismo dominante in situazioni reali (termosifoni, manici di pentole, termos, brezze marine, effetto serra), calcolare flussi termici con la <strong>legge di Fourier</strong> e applicare la dipendenza dalla quarta potenza della temperatura assoluta nella <strong>legge di Stefan-Boltzmann</strong> ($P \propto T^4$).</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Distinguere chiaramente <strong>conduzione</strong>, <strong>convezione</strong> e <strong>irraggiamento</strong> (mezzo necessario, trasporto di materia).</li>
  <li>Applicare la <strong>legge di Fourier</strong> ($P = kA\Delta T / d$) e comprendere il ruolo della conducibilità termica $k$ e della resistenza termica.</li>
  <li>Applicare la <strong>legge di Stefan-Boltzmann</strong> ($P = e\sigma A T^4$) usando la temperatura assoluta in <strong>kelvin</strong>.</li>
  <li>Spiegare il funzionamento di un <strong>thermos (vaso di Dewar)</strong> e la differenza di sensazione termica tra legno e metallo.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiamati da 3.1 e 3.3: temperatura assoluta in kelvin, differenza di temperatura $\Delta T$, calore come energia in transito.</p>
`,
    theory: String.raw`
<h3>1. Conduzione termica (legge di Fourier)</h3>
<p>La <strong>conduzione</strong> avviene per contatto diretto tra atomi e molecole (e, nei metalli, grazie soprattutto al moto degli <em>elettroni liberi</em>), <strong>senza trasporto macroscopico di materia</strong>. È il meccanismo principale nei solidi.</p>
<p>Attraverso una lastra piana di area $A$, spessore $d$, conducibilità termica $k$ e differenza di temperatura $\Delta T = T_2 - T_1$ tra le due facce, il flusso di calore (potenza termica) in regime stazionario è dato dalla <strong>legge di Fourier</strong>: $P = \frac{Q}{\Delta t} = k\,A\,\frac{\Delta T}{d}$. I metalli hanno $k$ elevato (ottimi <em>conduttori</em>: rame $\approx 400$, alluminio $\approx 200\,\text{W/(m}\cdot\text{K)}$); aria ferma, lana, polistirolo e legno hanno $k$ bassissimo (ottimi <em>isolanti</em>: aria $\approx 0{,}025\,\text{W/(m}\cdot\text{K)}$).</p>

<h3>2. Convezione</h3>
<p>La <strong>convezione</strong> avviene esclusivamente nei <strong>fluidi</strong> (liquidi e gas) ed è accompagnata da un <strong>trasporto macroscopico di materia</strong>. Quando la parte inferiore di un fluido viene riscaldata (come l'acqua in una pentola o l'aria sopra un termosifone), si dilata, diventa meno densa e <em>sale</em> per spinta di Archimede, mentre il fluido superiore più freddo e denso <em>scende</em>, instaurando delle <strong>correnti convettive</strong>. Si parla di <em>convezione naturale</em> (spinta di galleggiamento) o <em>convezione forzata</em> (ventilatore, pompa, vento).</p>

<h3>3. Irraggiamento e legge di Stefan-Boltzmann</h3>
<p>Ogni corpo a temperatura $T > 0\,\text{K}$ emette spontaneamente energia sotto forma di <strong>onde elettromagnetiche</strong> (principalmente infrarossi a temperatura ambiente): questo meccanismo è l'<strong>irraggiamento</strong> e <strong>non richiede alcun mezzo materiale</strong> (si propaga perfettamente nel vuoto). Le superfici nere e opache sono ottime emettitrici e assorbitrici ($e \approx 1$, modello del <em>corpo nero</em>), mentre quelle lucide e argentate riflettono gran parte della radiazione ($e \approx 0$).</p>
<p>La potenza irradiata da una superficie di area $A$, emissività $e \in [0, 1]$ e temperatura assoluta $T$ (obbligatoriamente in <strong>kelvin</strong>!) è data dalla <strong>legge di Stefan-Boltzmann</strong>: $P = e\,\sigma\,A\,T^4$, dove $\sigma \approx 5{,}67 \times 10^{-8}\,\text{W/(m}^2\cdot\text{K}^4)$. Poiché $T$ è elevata alla quarta potenza, raddoppiare la temperatura assoluta di un corpo moltiplica la potenza irradiata per $2^4 = 16$!</p>

<h3>4. Il thermos (vaso di Dewar)</h3>
<p>Un thermos è un capolavoro didattico perché blocca simultaneamente tutti e tre i meccanismi: la <strong>doppia parete con vuoto</strong> interposto elimina conduzione e convezione; le <strong>pareti interne argentate (a specchio)</strong> riflettono l'irraggiamento infrarosso ($e \approx 0$); il tappo isolante riduce la conduzione e impedisce la fuga di vapore.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Conducibilità termica ($k$) e resistenza termica ($R_{\text{th}}$)</div>
  <p>La <strong>conducibilità termica</strong> $k$ (unità SI: $\text{W}/(\text{m}\cdot\text{K})$) misura la capacità di un materiale di trasmettere calore per conduzione. Per una lastra di spessore $d$ e area $A$, la <strong>resistenza termica</strong> è $R_{\text{th}} = \dfrac{d}{kA}$ (analoga alla resistenza elettrica $R = \rho L/A$!). Per pareti multistrato in serie le resistenze si sommano.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Corpo nero ed emissività ($e$)</div>
  <p>Un <strong>corpo nero</strong> è un emettitore e assorbitore ideale di radiazione elettromagnetica (assorbe il $100\%$ della radiazione incidente, $e = 1$). L'<strong>emissività</strong> $e \in [0, 1]$ è un numero puro che confronta l'emissione di una superficie reale con quella di un corpo nero alla stessa temperatura.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Legge di Stefan-Boltzmann</div>
  <p>La potenza termica totale irradiata da un corpo di superficie $A$, emissività $e$ e temperatura assoluta $T$ (in kelvin) è $P = e\,\sigma\,A\,T^4$, con $\sigma \approx 5{,}67 \times 10^{-8}\,\text{W/(m}^2\cdot\text{K}^4)$ (costante di Stefan-Boltzmann).</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Leggi quantitative e confronto dei tre meccanismi</div>
  <ul>
    <li><strong>Conduzione (Legge di Fourier):</strong> $P = \dfrac{Q}{\Delta t} = k\,A\,\dfrac{T_2 - T_1}{d} = \dfrac{\Delta T}{R_{\text{th}}}$.</li>
    <li><strong>Conduzione in serie (parete doppia):</strong> $R_{\text{tot}} = R_1 + R_2 = \dfrac{d_1}{k_1 A} + \dfrac{d_2}{k_2 A}$.</li>
    <li><strong>Irraggiamento (Stefan-Boltzmann):</strong> $P_{\text{em}} = e\,\sigma\,A\,T^4$; potenza netta scambiata con un ambiente a temperatura $T_0$: $P_{\text{netta}} = e\,\sigma\,A\,(T^4 - T_0^4)$.</li>
    <li><strong>Legge dello spostamento di Wien (cenno utile):</strong> $\lambda_{\max}\,T = b \approx 2{,}9 \times 10^{-3}\,\text{m}\cdot\text{K}$ (più un corpo è caldo, più la sua emissione si sposta verso lunghezze d'onda minori: dal rosso al bianco-azzurro).</li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Meccanismo</th>
        <th class="center">Mezzo materiale?</th>
        <th class="center">Trasporto di materia?</th>
        <th>Esempi tipici</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>Conduzione</strong></td><td class="center">Sì (soprattutto solidi)</td><td class="center"><span class="cell-no">No</span></td><td>Cucchiaio nel tè caldo, manico pentola, vetro finestra</td></tr>
      <tr><td><strong>Convezione</strong></td><td class="center">Sì (solo fluidi)</td><td class="center"><span class="cell-ok">Sì</span></td><td>Termosifoni, acqua che bolle, brezze marine, correnti d'aria</td></tr>
      <tr><td><strong>Irraggiamento</strong></td><td class="center"><span class="cell-ok">No (anche nel vuoto)</span></td><td class="center"><span class="cell-no">No</span></td><td>Calore del Sole, brace del camino, lampada infrarossi</td></tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Derivazione 1 — Analogia termica–elettrica per due strati isolanti in serie</div>
  <p>Consideriamo una parete composta da due strati di spessori $d_1, d_2$ e conducibilità $k_1, k_2$, con temperatura esterna $T_1$, interfaccia $T_x$ e temperatura interna $T_2$. In regime stazionario la stessa potenza termica $P$ attraversa entrambi gli strati (conservazione dell'energia senza accumulo):</p>
  $$T_2 - T_x = P\,\frac{d_2}{k_2 A}, \qquad T_x - T_1 = P\,\frac{d_1}{k_1 A}.$$
  <p>Sommando membro a membro, $T_x$ si semplifica:</p>
  $$T_2 - T_1 = P\left(\frac{d_1}{k_1 A} + \frac{d_2}{k_2 A}\right) = P\,(R_{\text{th},1} + R_{\text{th},2}) \implies P = \frac{\Delta T}{R_{\text{th},1} + R_{\text{th},2}}.$$
  <p>È esattamente l'analogo della legge di Ohm per due resistori in serie! Ecco perché nei doppi vetri l'intercapedine d'aria (con $k_{\text{aria}}$ minuscolo e quindi $R_{\text{th}}$ enorme) domina l'isolamento dell'intera finestra. $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Derivazione 2 — Effetto della temperatura sulla potenza irradiata</div>
  <p>Per la legge di Stefan-Boltzmann, a parità di area $A$ ed emissività $e$, il rapporto tra le potenze irradiate alle temperature assolute $T_2$ e $T_1$ è:</p>
  $$\frac{P_2}{P_1} = \frac{e\sigma A T_2^4}{e\sigma A T_1^4} = \left(\frac{T_2}{T_1}\right)^4.$$
  <p>Anche un modesto aumento della temperatura in kelvin produce un forte incremento dell'irraggiamento: ad esempio un aumento del $10\%$ in kelvin ($T_2 = 1{,}1\,T_1$) porta la potenza irradiata a $(1{,}1)^4 \approx 1{,}46$ volte ($+46\%$)! $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Dispersione termica attraverso una finestra di vetro</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Una lastra di vetro ($k = 0{,}80\,\text{W/(m}\cdot\text{K)}$) ha area $A = 2{,}0\,\text{m}^2$ e spessore $d = 4{,}0\,\text{mm}$. Se all'interno ci sono $20\,^\circ\text{C}$ e all'esterno $0\,^\circ\text{C}$, quanta potenza termica attraversa il vetro?</p>
    <ol class="step-list">
      <li>Convertiamo lo spessore nel SI: $d = 4{,}0\,\text{mm} = 4{,}0 \times 10^{-3}\,\text{m}$.</li>
      <li>Differenza di temperatura: $\Delta T = 20 - 0 = 20\,\text{K}$.</li>
      <li>Applichiamo la legge di Fourier:
      $$P = k\,A\,\frac{\Delta T}{d} = 0{,}80 \cdot 2{,}0 \cdot \frac{20}{4{,}0 \times 10^{-3}} = 1{,}6 \cdot 5000 = 8000\,\text{W} = 8{,}0\,\text{kW}.$$
      (In realtà il vetro reale è isolato da uno strato sottile di aria ferma adiacente alle due facce, perciò la dispersione effettiva di una finestra è molto più bassa di questo limite teorico.)</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Potenza irradiata da un corpo nero al raddoppiare della temperatura</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un filamento metallico a temperatura $T_1 = 1000\,\text{K}$ irradia una potenza $P_1 = 50\,\text{W}$. Quale potenza irradia quando la sua temperatura sale a $T_2 = 2000\,\text{K}$ (assumendo area ed emissività costanti)?</p>
    <ol class="step-list">
      <li>Le temperature sono già espresse in kelvin! Il rapporto è $T_2 / T_1 = 2000 / 1000 = 2$.</li>
      <li>Per la legge di Stefan-Boltzmann ($P \propto T^4$):
      $$P_2 = P_1 \left(\frac{T_2}{T_1}\right)^4 = 50 \cdot 2^4 = 50 \cdot 16 = 800\,\text{W}.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Confronto tra due temperature Celsius nell'irraggiamento</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Una lastra metallica viene scaldata da $t_1 = 27\,^\circ\text{C}$ a $t_2 = 327\,^\circ\text{C}$. Di quale fattore aumenta la potenza termica che essa irradia?</p>
    <ol class="step-list">
      <li>Convertiamo entrambe le temperature in <strong>kelvin</strong> (usa $273$):
      $$T_1 = 27 + 273 = 300\,\text{K}, \qquad T_2 = 327 + 273 = 600\,\text{K}.$$</li>
      <li>La temperatura assoluta è esattamente raddoppiata: $T_2 / T_1 = 600 / 300 = 2$.</li>
      <li>La potenza irradiata aumenta di un fattore:
      $$\frac{P_2}{P_1} = \left(\frac{600}{300}\right)^4 = 2^4 = 16.$$</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 740 215" width="740" height="215" role="img" aria-label="Rappresentazione schematica dei tre meccanismi di trasmissione del calore: conduzione, convezione e irraggiamento">
    <!-- Card 1: Conduzione -->
    <rect x="18" y="18" width="222" height="178" rx="8" fill="#1c2128" stroke="#58a6ff" stroke-width="1.6"></rect>
    <text x="129" y="42" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#58a6ff" text-anchor="middle">1. CONDUZIONE</text>
    <!-- bar hot to cold -->
    <rect x="44" y="84" width="56" height="24" rx="2" fill="rgba(247, 129, 102, 0.5)"></rect>
    <rect x="100" y="84" width="58" height="24" rx="2" fill="rgba(227, 179, 65, 0.35)"></rect>
    <rect x="158" y="84" width="56" height="24" rx="2" fill="rgba(88, 166, 255, 0.45)"></rect>
    <text x="58" y="100" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="#e6edf3">T₂</text>
    <text x="190" y="100" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="#e6edf3">T₁</text>
    <text x="129" y="132" font-family="ui-monospace, monospace" font-size="11" fill="#e3b341" text-anchor="middle">P = k·A·ΔT / d</text>
    <text x="129" y="156" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Solidi · contatto diretto</text>
    <text x="129" y="174" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">No trasporto di materia</text>

    <!-- Card 2: Convezione -->
    <rect x="259" y="18" width="222" height="178" rx="8" fill="#1c2128" stroke="#3fb950" stroke-width="1.6"></rect>
    <text x="370" y="42" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#3fb950" text-anchor="middle">2. CONVEZIONE</text>
    <!-- convection loop -->
    <rect x="314" y="62" width="112" height="62" rx="6" fill="rgba(63, 185, 80, 0.08)" stroke="#444c56" stroke-width="1.2"></rect>
    <path d="M 338 112 L 338 74 L 402 74" fill="none" stroke="#f78166" stroke-width="2.4"></path>
    <polygon points="402,69 412,74 402,79" fill="#f78166"></polygon>
    <path d="M 402 78 L 402 114 L 344 114" fill="none" stroke="#58a6ff" stroke-width="2.4"></path>
    <polygon points="346,109 336,114 346,119" fill="#58a6ff"></polygon>
    <text x="327" y="96" font-family="system-ui, sans-serif" font-size="9" fill="#f78166" text-anchor="end">sale</text>
    <text x="412" y="96" font-family="system-ui, sans-serif" font-size="9" fill="#58a6ff">scende</text>
    <text x="370" y="144" font-family="system-ui, sans-serif" font-size="10.5" fill="#e3b341" text-anchor="middle">Moti di fluido (ρ diversa)</text>
    <text x="370" y="162" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Solo liquidi e gas</text>
    <text x="370" y="180" font-family="system-ui, sans-serif" font-size="10.5" fill="#3fb950" text-anchor="middle">SÌ trasporto di materia</text>

    <!-- Card 3: Irraggiamento -->
    <rect x="500" y="18" width="222" height="178" rx="8" fill="#1c2128" stroke="#d2a8ff" stroke-width="1.6"></rect>
    <text x="611" y="42" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#d2a8ff" text-anchor="middle">3. IRRAGGIAMENTO</text>
    <circle cx="546" cy="92" r="18" fill="rgba(227, 179, 65, 0.3)" stroke="#e3b341" stroke-width="2"></circle>
    <text x="546" y="96" font-family="ui-monospace, monospace" font-size="10" fill="#e3b341" text-anchor="middle">T</text>
    <!-- wavy arrows -->
    <path d="M 572 80 Q 584 72, 596 80 T 620 80 T 644 80" fill="none" stroke="#d2a8ff" stroke-width="2"></path>
    <path d="M 572 92 Q 584 84, 596 92 T 620 92 T 644 92" fill="none" stroke="#d2a8ff" stroke-width="2"></path>
    <path d="M 572 104 Q 584 96, 596 104 T 620 104 T 644 104" fill="none" stroke="#d2a8ff" stroke-width="2"></path>
    <rect x="652" y="72" width="38" height="40" rx="4" fill="rgba(210, 168, 255, 0.2)" stroke="#d2a8ff" stroke-width="1.6"></rect>
    <text x="611" y="136" font-family="ui-monospace, monospace" font-size="11" fill="#e3b341" text-anchor="middle">P = e·σ·A·T⁴</text>
    <text x="611" y="156" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Onde EM (infrarossi)</text>
    <text x="611" y="174" font-family="system-ui, sans-serif" font-size="10.5" fill="#d2a8ff" text-anchor="middle">Anche nel VUOTO!</text>
  </svg>
  <div class="visual-caption">Figura 1 — Sintesi visiva dei tre meccanismi di propagazione del calore.</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 155" width="720" height="155" role="img" aria-label="Schema sezionato di un thermos o vaso di Dewar e meccanismi bloccati">
    <!-- Outer shell -->
    <rect x="65" y="28" width="160" height="106" rx="10" fill="#1c2128" stroke="#9aa4b2" stroke-width="2.5"></rect>
    <!-- Vacuum gap -->
    <rect x="78" y="40" width="134" height="82" rx="6" fill="#0d1117" stroke="#c9d1d9" stroke-width="2"></rect>
    <!-- Liquid inside -->
    <rect x="86" y="64" width="118" height="52" rx="4" fill="rgba(247, 129, 102, 0.28)"></rect>
    <!-- Cork/stopper -->
    <rect x="115" y="14" width="60" height="22" rx="4" fill="#e3b341"></rect>
    <text x="145" y="96" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#e6edf3" text-anchor="middle">Liquido caldo</text>
    <text x="145" y="54" font-family="system-ui, sans-serif" font-size="9.5" fill="#39c5cf" text-anchor="middle">VUOTO</text>

    <!-- Callout list -->
    <rect x="275" y="22" width="415" height="114" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.4"></rect>
    <text x="295" y="48" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#e6edf3">Come un thermos isola termicamente:</text>
    <text x="295" y="72" font-family="system-ui, sans-serif" font-size="11.5" fill="#39c5cf">• Intercapedine con vuoto → blocca conduzione e convezione</text>
    <text x="295" y="94" font-family="system-ui, sans-serif" font-size="11.5" fill="#d2a8ff">• Pareti interne argentate → riflettono l'irraggiamento (e ≈ 0)</text>
    <text x="295" y="116" font-family="system-ui, sans-serif" font-size="11.5" fill="#e3b341">• Tappo isolante → riduce conduzione ed evaporazione</text>
  </svg>
  <div class="visual-caption">Figura 2 — Il vaso di Dewar (thermos): esempio classico di come si ostacolano contemporaneamente conduzione, convezione e irraggiamento.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Inserire gradi Celsius nella legge di Stefan-Boltzmann</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> passare da $20\,^\circ\text{C}$ a $40\,^\circ\text{C}$ e concludere che la potenza irradiata aumenta di $2^4 = 16$ volte.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la legge $P = e\sigma A T^4$ usa esclusivamente la <em>temperatura assoluta</em> in kelvin ($293\,\text{K} \to 313\,\text{K}$): il rapporto è $(313/293)^4 \approx 1{,}30$, solo $+30\%$!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> converti sempre $T$ in kelvin prima di elevare alla quarta potenza.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Pensare che il metallo sia «più freddo» del legno nella stessa stanza</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Toccando una sedia di legno e una gamba di ferro nella stessa stanza, il ferro è a temperatura più bassa perché lo sento più freddo».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> all'equilibrio termico sono esattamente alla <em>stessa temperatura</em> ambientale! La sensazione di freddo nasce dal fatto che il ferro ha conducibilità termica $k$ enormemente superiore e sottrae calore alla mano molto più rapidamente.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> la pelle percepisce il <em>flusso termico</em> ($P$), non la temperatura assoluta dell'oggetto.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Credere che la convezione funzioni nel vuoto o nei solidi</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Il calore del Sole arriva sulla Terra per convezione attraverso lo spazio».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> lo spazio interplanetario è quasi vuoto: mancano molecole di fluido per creare correnti convettive.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> solo l'<strong>irraggiamento</strong> si propaga nel vuoto.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere il ruolo dell'emissività e del colore nero vs bianco</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> pensare che una superficie nera assorba bene il calore ma non lo emetta bene.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> per la legge di Kirchhoff dell'irraggiamento, alla stessa lunghezza d'onda un buon assorbitore è anche un <strong>buon emettitore</strong> (stesso parametro $e \approx 1$).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> nero opaco $\implies$ alto assorbimento e alta emissione; bianco/specchiato $\implies$ alta riflessione e bassa emissione.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Conduzione (Fourier):</strong> $P = kA\Delta T/d$, nei solidi, senza trasporto di materia ($k$ alto nei metalli, basso negli isolanti).</li>
    <li><strong>Convezione:</strong> solo nei fluidi, <em>con</em> trasporto di materia (variazione di densità e spinta di Archimede).</li>
    <li><strong>Irraggiamento (Stefan-Boltzmann):</strong> $P = e\sigma A T^4$ (<strong>$T$ in kelvin!</strong>), unico meccanismo efficace anche nel <em>vuoto</em>.</li>
    <li><strong>Thermos:</strong> vuoto (stop conduzione e convezione) + pareti argentate (stop irraggiamento) + tappo isolante.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Una parete piana ha area $A = 10\,\text{m}^2$, spessore $d = 0{,}20\,\text{m}$ e conducibilità termica $k = 0{,}40\,\text{W/(m}\cdot\text{K)}$. Se tra interno ed esterno c'è una differenza di temperatura di $15\,^\circ\text{C}$, quanta potenza termica attraversa la parete?</p>`,
      answer: String.raw`$P = 300\,\text{W}$.`,
      solution: String.raw`
<p>Applichiamo la legge di Fourier:</p>
$$P = k\,A\,\frac{\Delta T}{d} = 0{,}40 \cdot 10 \cdot \frac{15}{0{,}20} = 4{,}0 \cdot 75 = 300\,\text{W}.$$
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Associa ciascun fenomeno al meccanismo di trasmissione del calore prevalente: (a) il calore del Sole che riscalda la Terra; (b) il riscaldamento del manico metallico di una pentola sul fuoco; (c) la risalita dell'aria calda sopra un termosifone; (d) una brezza marina diurna.</p>`,
      answer: String.raw`(a) Irraggiamento; (b) Conduzione; (c) Convezione; (d) Convezione.`,
      solution: String.raw`
<ul>
  <li><strong>(a) Irraggiamento:</strong> unico meccanismo possibile nel vuoto spaziale.</li>
  <li><strong>(b) Conduzione:</strong> trasferimento attraverso il solido metallico senza spostamento di materia.</li>
  <li><strong>(c) e (d) Convezione:</strong> spostamento macroscopico di masse d'aria dovuto a differenze di densità e temperatura.</li>
</ul>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Due lastre di uguale spessore $d$ e uguale area $A$, fatte di due materiali con conducibilità $k_1$ e $k_2 = 2k_1$, sono affiancate prima in <strong>serie</strong> e poi in <strong>parallelo</strong> tra le stesse due temperature $T_1$ e $T_2$. Calcola il rapporto $P_{\text{parallelo}} / P_{\text{serie}}$ tra le potenze trasmesse.</p>`,
      answer: String.raw`$P_{\text{parallelo}} / P_{\text{serie}} = 4{,}5$ ($9/2$).`,
      solution: String.raw`
<p>Poniamo $R_1 = \frac{d}{k_1 A} = R$. Poiché $k_2 = 2k_1$, allora $R_2 = \frac{R}{2}$.</p>
<ol>
  <li><strong>In serie:</strong> $R_{\text{serie}} = R_1 + R_2 = R + \frac{R}{2} = \frac{3}{2}R \implies P_{\text{serie}} = \frac{\Delta T}{\frac{3}{2}R} = \frac{2}{3}\frac{\Delta T}{R}$.</li>
  <li><strong>In parallelo:</strong> le potenze si sommano (area $A$ ciascuna):
  $$P_{\text{parallelo}} = \frac{\Delta T}{R} + \frac{\Delta T}{R/2} = (1 + 2)\frac{\Delta T}{R} = 3\,\frac{\Delta T}{R}.$$</li>
  <li><strong>Rapporto:</strong> $\dfrac{P_{\text{parallelo}}}{P_{\text{serie}}} = \dfrac{3}{2/3} = \dfrac{9}{2} = 4{,}5$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Una stella $A$ ha raggio doppio di una stella $B$ ($R_A = 2R_B$) e temperatura superficiale doppia ($T_A = 2T_B$). Assumendo che entrambe si comportino come corpi neri ($e = 1$), qual è il rapporto tra le luminosità (potenze irradiate) $P_A / P_B$?</p>`,
      answer: String.raw`$P_A / P_B = 64$.`,
      solution: String.raw`
<p>La superficie di una sfera è $A = 4\pi R^2$, quindi per Stefan-Boltzmann $P = \sigma (4\pi R^2) T^4 \propto R^2 T^4$:</p>
$$\frac{P_A}{P_B} = \left(\frac{R_A}{R_B}\right)^2 \left(\frac{T_A}{T_B}\right)^4 = 2^2 \cdot 2^4 = 4 \cdot 16 = 64.$$
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>La potenza termica $P$ trasmessa per conduzione attraverso un muro piano raddoppia se:</p>`,
      options: [
        { label: "A", text: String.raw`si raddoppia lo spessore $d$ del muro` },
        { label: "B", text: String.raw`si dimezza l'area $A$ della superficie` },
        { label: "C", text: String.raw`si dimezza lo spessore $d$ lasciando invariati $k, A, \Delta T$` },
        { label: "D", text: String.raw`si raddoppia sia l'area $A$ sia lo spessore $d$` },
        { label: "E", text: String.raw`si dimezza sia $\Delta T$ sia $k$` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>Dalla legge di Fourier $P = \dfrac{k\,A\,\Delta T}{d}$, la potenza è inversamente proporzionale allo spessore $d$. Dimezzando $d$ (con gli altri parametri invariati), $P$ raddoppia (opzione <strong>C</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A e B:</strong> entrambe <em>dimezzano</em> $P$.</li>
    <li><strong>D:</strong> raddoppiare numeratore ($A$) e denominatore ($d$) lascia $P$ invariata.</li>
    <li><strong>E:</strong> riduce $P$ a un quarto.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Nel vaso di Dewar (thermos), a cosa serve principalmente l'<strong>argentatura a specchio</strong> delle pareti interne di vetro?</p>`,
      options: [
        { label: "A", text: String.raw`A impedire i moti convettivi del liquido` },
        { label: "B", text: String.raw`A ridurre al minimo la trasmissione di calore per irraggiamento` },
        { label: "C", text: String.raw`A aumentare la capacità termica del contenitore` },
        { label: "D", text: String.raw`A impedire la conduzione attraverso il vetro` },
        { label: "E", text: String.raw`A creare il vuoto tra le due pareti` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>Il vuoto nell'intercapedine blocca conduzione e convezione, ma <em>non</em> può bloccare le onde elettromagnetiche (irraggiamento infrarosso). L'argentatura riflettente abbatte l'emissività e riflette la radiazione termica verso l'interno, minimizzando le perdite per <strong>irraggiamento</strong> (opzione <strong>B</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A e D:</strong> sono le funzioni del <em>vuoto</em> tra le pareti (e del tappo).</li>
    <li><strong>C:</strong> si cerca semmai una bassa capacità termica del recipiente per non alterare $T$ del liquido.</li>
    <li><strong>E:</strong> il vuoto si ottiene aspirando l'aria in fase di fabbricazione.</li>
  </ul>
</div>
`
    }
  ]
};
