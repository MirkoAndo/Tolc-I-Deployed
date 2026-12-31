window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m5-04"] = {
  id: "m5-04",
  sections: {
    intro: String.raw`
<p>Un <strong>condensatore</strong> è un componente elettrico capace di immagazzinare carica elettrica ed energia elettrostatica nello spazio tra due conduttori (dette <em>armature</em>) separati da un isolante (o dal vuoto). Dal flash di una fotocamera ai circuiti di filtraggio, dai touchscreen capacitivi ai defibrillatori cardiaci, i condensatori sono onnipresenti nella tecnologia.</p>
<p>Nel TOLC-I gli esercizi sui condensatori ruotano attorno a quattro punti chiave: la <strong>capacità $C = Q/\Delta V$</strong>, il <strong>condensatore piano con dielettrico</strong> ($C = \varepsilon_0\varepsilon_r A/d$), le regole di <strong>serie e parallelo</strong> (attenzione: sono <em>opposte</em> rispetto ai resistori!) e l'<strong>energia immagazzinata</strong> $U = \frac{1}{2}C(\Delta V)^2$.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Definire la <strong>capacità elettrica</strong> ($C = Q/\Delta V$) e conoscere l'unità SI (<strong>farad</strong>, $\text{F}$) e i suoi sottomultipli ($\mu\text{F}, \text{nF}, \text{pF}$).</li>
  <li>Calcolare la capacità di un <strong>condensatore piano</strong> e prevedere l'effetto dell'inserimento di un <strong>dielettrico</strong> (a batteria collegata $V = \text{cost}$ vs scollegata $Q = \text{cost}$).</li>
  <li>Calcolare la capacità equivalente di condensatori collegati in <strong>parallelo</strong> ($C_{\text{eq}} = C_1 + C_2$) e in <strong>serie</strong> ($1/C_{\text{eq}} = 1/C_1 + 1/C_2$).</li>
  <li>Utilizzare correttamente le tre forme dell'<strong>energia immagazzinata</strong>: $U = \frac{1}{2}Q\Delta V = \frac{1}{2}C(\Delta V)^2 = \frac{Q^2}{2C}$.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiamati da 5.2 e 5.3: campo elettrico uniforme tra lastre piane ($E = \sigma/\varepsilon_0\varepsilon_r$), differenza di potenziale ($\Delta V = Ed$), lavoro elettrico.</p>
`,
    theory: String.raw`
<h3>1. Capacità elettrica e condensatore piano</h3>
<p>Collegando due armature conduttrici a una batteria di tensione $\Delta V$, su di esse si accumulano cariche uguali e opposte $+Q$ e $-Q$. Il rapporto tra la carica accumulata $Q$ e la differenza di potenziale $\Delta V$ è costante (dipende solo dalla <em>geometria</em> e dal <em>materiale isolante</em> interposto, non da $Q$ né da $\Delta V$!) e si chiama <strong>capacità elettrica</strong>: $C = \dfrac{Q}{\Delta V}$. L'unità SI è il <strong>farad</strong> ($1\,\text{F} = 1\,\text{C/V}$); poiché $1\,\text{F}$ è enorme, in elettronica si usano $\mu\text{F}$ ($10^{-6}$), $\text{nF}$ ($10^{-9}$) e $\text{pF}$ ($10^{-12}$).</p>
<p>Per un <strong>condensatore piano a facce parallele</strong> di area $A$ poste a distanza $d$, con un isolante di costante dielettrica relativa $\varepsilon_r$ tra le armature, vale <strong>$C = \varepsilon_0 \varepsilon_r \dfrac{A}{d}$</strong>. Più le armature sono <em>grandi</em> e <em>vicine</em>, maggiore è la capacità.</p>

<h3>2. Effetto del dielettrico: batteria collegata vs scollegata</h3>
<p>Inserendo un materiale dielettrico ($\varepsilon_r > 1$) tra le armature, la capacità aumenta sempre di un fattore $\varepsilon_r$ ($C' = \varepsilon_r C_0$). Tuttavia il destino di $Q$, $\Delta V$, $E$ e $U$ dipende criticamente dal fatto che il condensatore sia collegato o meno alla batteria — una delle trappole preferite nel TOLC-I!</p>
<ul>
  <li><strong>Condensatore scollegato (isolato):</strong> la carica $Q$ <em>non può muoversi</em>, resta <strong>costante</strong> ($Q' = Q_0$). Di conseguenza $\Delta V' = Q_0 / (\varepsilon_r C_0) = \Delta V_0 / \varepsilon_r$ diminuisce, $E' = E_0/\varepsilon_r$ diminuisce e l'energia $U' = \frac{Q_0^2}{2C'} = U_0 / \varepsilon_r$ <strong>diminuisce</strong>!</li>
  <li><strong>Condensatore collegato alla batteria:</strong> la tensione $\Delta V$ resta <strong>costante</strong> ($\Delta V' = \Delta V_0$). Pertanto la carica $Q' = C'\Delta V_0 = \varepsilon_r Q_0$ <strong>aumenta</strong>, il campo $E' = \Delta V_0/d = E_0$ resta <strong>costante</strong> e l'energia $U' = \frac{1}{2}C'(\Delta V_0)^2 = \varepsilon_r U_0$ <strong>aumenta</strong>!</li>
</ul>

<h3>3. Condensatori in parallelo e in serie</h3>
<ul>
  <li><strong>In parallelo:</strong> tutti i condensatori sono collegati tra gli stessi due nodi, quindi hanno la <strong>stessa tensione $\Delta V$</strong> e le cariche si sommano ($Q_{\text{tot}} = Q_1 + Q_2$). Risulta <strong>$C_{\text{eq}} = C_1 + C_2 + \dots$</strong> (sempre <em>maggiore</em> della più grande capacità).</li>
  <li><strong>In serie:</strong> i condensatori sono disposti lungo lo stesso ramo, quindi per induzione elettrostatica accumulano tutti la <strong>stessa carica $Q$</strong> e si sommano le tensioni ($\Delta V_{\text{tot}} = \Delta V_1 + \Delta V_2$). Risulta <strong>$\dfrac{1}{C_{\text{eq}}} = \dfrac{1}{C_1} + \dfrac{1}{C_2} + \dots$</strong> (sempre <em>minore</em> della più piccola capacità).</li>
</ul>

<h3>4. Energia immagazzinata</h3>
<p>Durante la carica la tensione cresce linearmente da $0$ a $\Delta V$ (valore medio $\frac{1}{2}\Delta V$), quindi il lavoro necessario per accumulare la carica $Q$ è $U = \frac{1}{2}Q\Delta V = \frac{1}{2}C(\Delta V)^2 = \frac{Q^2}{2C}$. Questa energia risiede fisicamente nel <em>campo elettrico</em> tra le armature.</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Capacità elettrica ($C$)</div>
  <p>La <strong>capacità</strong> di un condensatore è il rapporto costante tra il modulo della carica accumulata su un'armatura e la differenza di potenziale tra le due armature: $C = \dfrac{Q}{\Delta V}$. Unità SI: <strong>farad</strong> ($1\,\text{F} = 1\,\text{C/V}$).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Condensatore piano</div>
  <p>Un <strong>condensatore piano</strong> è formato da due lastre conduttrici parallele di superficie $A$ poste a distanza $d$ (piccola rispetto alle dimensioni laterali), separate da vuoto o da un dielettrico di costante relativa $\varepsilon_r$. La sua capacità è $C = \varepsilon_0 \varepsilon_r \dfrac{A}{d}$.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Formule fondamentali sui condensatori</div>
  <ul>
    <li><strong>Capacità:</strong> $C = \dfrac{Q}{\Delta V} \iff Q = C\,\Delta V$.</li>
    <li><strong>Condensatore piano:</strong> $C = \varepsilon_0 \varepsilon_r \dfrac{A}{d}$, con $\varepsilon_0 \approx 8{,}85 \times 10^{-12}\,\text{F/m}$.</li>
    <li><strong>Parallelo (stessa $\Delta V$):</strong> $C_{\text{eq}} = C_1 + C_2 + \dots$; $\quad Q_{\text{tot}} = Q_1 + Q_2$.</li>
    <li><strong>Serie (stessa $Q$):</strong> $\dfrac{1}{C_{\text{eq}}} = \dfrac{1}{C_1} + \dfrac{1}{C_2} + \dots$ (per 2 condensatori: $C_{\text{eq}} = \dfrac{C_1 C_2}{C_1 + C_2}$); $\quad \Delta V_{\text{tot}} = \Delta V_1 + \Delta V_2$.</li>
    <li><strong>Energia immagazzinata:</strong>
    $$U = \frac{1}{2}Q\,\Delta V = \frac{1}{2}C\,(\Delta V)^2 = \frac{Q^2}{2C}.$$</li>
  </ul>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Intervento (inserimento dielettrico $\varepsilon_r > 1$)</th>
        <th class="center">$C$</th>
        <th class="center">$Q$</th>
        <th class="center">$\Delta V$</th>
        <th class="center">$E$</th>
        <th class="center">$U$</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>Batteria scollegata</strong> ($Q = \text{cost}$)</td><td class="center">$\times\,\varepsilon_r$</td><td class="center">cost.</td><td class="center">$/\,\varepsilon_r$</td><td class="center">$/\,\varepsilon_r$</td><td class="center">$/\,\varepsilon_r$</td></tr>
      <tr><td><strong>Batteria collegata</strong> ($\Delta V = \text{cost}$)</td><td class="center">$\times\,\varepsilon_r$</td><td class="center">$\times\,\varepsilon_r$</td><td class="center">cost.</td><td class="center">cost.</td><td class="center">$\times\,\varepsilon_r$</td></tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Derivazione 1 — Capacità del condensatore piano ($C = \varepsilon_0 \varepsilon_r A/d$)</div>
  <p>Tra due armature piane parallele di area $A$ e carica $\pm Q$ (densità $\sigma = Q/A$), separate da un dielettrico $\varepsilon_r$ a distanza $d$, il campo elettrico uniforme vale (lezione 5.2): $E = \dfrac{\sigma}{\varepsilon_0 \varepsilon_r} = \dfrac{Q}{\varepsilon_0 \varepsilon_r A}$.</p>
  <p>La differenza di potenziale (lezione 5.3) è $\Delta V = E\,d = \dfrac{Q\,d}{\varepsilon_0 \varepsilon_r A}$. Sostituendo nella definizione $C = Q/\Delta V$:</p>
  $$C = \frac{Q}{Qd / (\varepsilon_0 \varepsilon_r A)} = \varepsilon_0 \varepsilon_r \frac{A}{d}.$$
  <p>La carica $Q$ si semplifica, confermando che $C$ dipende solo dalla geometria e dal dielettrico! $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Derivazione 2 — Energia $U = \frac{1}{2}Q\Delta V$ dal grafico $V(q)$</div>
  <p>Per portare una carica infinitesima $dq$ da un'armatura all'altra quando il condensatore è già carico a tensione $v(q) = q/C$, occorre spendere un lavoro elementare $dW = v(q)\,dq = \frac{q}{C}\,dq$. Nel piano $(q, v)$, la curva $v = q/C$ è una retta passante per l'origine: l'area del triangolo di base $Q$ e altezza $\Delta V = Q/C$ è:</p>
  $$U = \frac{1}{2} \cdot Q \cdot \Delta V = \frac{1}{2}C(\Delta V)^2 = \frac{Q^2}{2C}. \quad \square$$
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Carica ed energia di un condensatore</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un condensatore di capacità $C = 20\,\mu\text{F}$ viene collegato a una batteria da $\Delta V = 100\,\text{V}$. Calcola la carica accumulata sulle armature e l'energia immagazzinata.</p>
    <ol class="step-list">
      <li>$Q = C\,\Delta V = (20 \times 10^{-6}\,\text{F})(100\,\text{V}) = 2{,}0 \times 10^{-3}\,\text{C} = 2{,}0\,\text{mC}$.</li>
      <li>$U = \dfrac{1}{2}C(\Delta V)^2 = \dfrac{1}{2}(20 \times 10^{-6})(100^2) = 10^{-5} \cdot 10^4 = 0{,}10\,\text{J}$.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Rete mista di condensatori in serie e parallelo</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Due condensatori $C_1 = 6\,\mu\text{F}$ e $C_2 = 3\,\mu\text{F}$ sono collegati in <strong>serie</strong>, e l'insieme è collegato in <strong>parallelo</strong> a un terzo condensatore $C_3 = 4\,\mu\text{F}$, il tutto alimentato a $\Delta V = 12\,\text{V}$. Calcola la capacità equivalente $C_{\text{eq}}$ e la carica totale fornita dalla batteria.</p>
    <ol class="step-list">
      <li>Capacità equivalente del ramo in serie ($C_1, C_2$):
      $$C_{12} = \frac{C_1 C_2}{C_1 + C_2} = \frac{6 \cdot 3}{6 + 3} = \frac{18}{9} = 2\,\mu\text{F}.$$</li>
      <li>Parallelo con $C_3$:
      $$C_{\text{eq}} = C_{12} + C_3 = 2 + 4 = 6\,\mu\text{F}.$$</li>
      <li>Carica totale:
      $$Q_{\text{tot}} = C_{\text{eq}}\,\Delta V = (6\,\mu\text{F})(12\,\text{V}) = 72\,\mu\text{C}$$
      (di cui $24\,\mu\text{C}$ su ciascuno di $C_1$ e $C_2$, e $48\,\mu\text{C}$ su $C_3$).</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Allontanare le armature di un condensatore isolato</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un condensatore piano viene caricato e poi <strong>scollegato</strong> dalla batteria. Successivamente si <strong>raddoppia</strong> la distanza $d$ tra le armature. Come variano capacità $C$, carica $Q$, tensione $\Delta V$ ed energia immagazzinata $U$?</p>
    <ol class="step-list">
      <li><strong>Carica $Q$:</strong> essendo il condensatore isolato, la carica resta <strong>invariata</strong> ($Q' = Q$).</li>
      <li><strong>Capacità $C$:</strong> da $C = \varepsilon_0 A/d$, raddoppiando $d$ la capacità si <strong>dimezza</strong> ($C' = C/2$).</li>
      <li><strong>Tensione $\Delta V$:</strong> da $\Delta V = Q/C$, con $Q$ fissa e $C$ dimezzata, la tensione <strong>raddoppia</strong> ($\Delta V' = 2\Delta V$).</li>
      <li><strong>Energia $U$:</strong> conviene usare la forma con $Q$ costante: $U' = \frac{Q^2}{2C'} = \frac{Q^2}{2(C/2)} = 2U$: l'energia <strong>raddoppia</strong>! (Il lavoro extra proviene dalla nostra mano che vince l'attrazione tra le piastre opposte!)</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 740 205" width="740" height="205" role="img" aria-label="Schema elettrico e formule di condensatori in parallelo e in serie">
    <!-- Left: Parallel -->
    <rect x="20" y="16" width="338" height="174" rx="8" fill="#1c2128" stroke="#3fb950" stroke-width="1.5"></rect>
    <text x="189" y="38" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#3fb950" text-anchor="middle">PARALLELO (stessa ΔV)</text>
    <!-- wires -->
    <line x1="74" y1="98" x2="124" y2="98" stroke="#c9d1d9" stroke-width="2"></line>
    <line x1="254" y1="98" x2="304" y2="98" stroke="#c9d1d9" stroke-width="2"></line>
    <line x1="124" y1="68" x2="124" y2="128" stroke="#c9d1d9" stroke-width="2"></line>
    <line x1="254" y1="68" x2="254" y2="128" stroke="#c9d1d9" stroke-width="2"></line>
    <!-- C1 top -->
    <line x1="124" y1="68" x2="183" y2="68" stroke="#c9d1d9" stroke-width="2"></line>
    <line x1="183" y1="56" x2="183" y2="80" stroke="#3fb950" stroke-width="3"></line>
    <line x1="195" y1="56" x2="195" y2="80" stroke="#3fb950" stroke-width="3"></line>
    <line x1="195" y1="68" x2="254" y2="68" stroke="#c9d1d9" stroke-width="2"></line>
    <text x="189" y="51" font-family="ui-monospace, monospace" font-size="10.5" fill="#e6edf3" text-anchor="middle">C₁</text>
    <!-- C2 bottom -->
    <line x1="124" y1="128" x2="183" y2="128" stroke="#c9d1d9" stroke-width="2"></line>
    <line x1="183" y1="116" x2="183" y2="140" stroke="#3fb950" stroke-width="3"></line>
    <line x1="195" y1="116" x2="195" y2="140" stroke="#3fb950" stroke-width="3"></line>
    <line x1="195" y1="128" x2="254" y2="128" stroke="#c9d1d9" stroke-width="2"></line>
    <text x="189" y="152" font-family="ui-monospace, monospace" font-size="10.5" fill="#e6edf3" text-anchor="middle">C₂</text>
    <text x="189" y="176" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#3fb950" text-anchor="middle">C_eq = C₁ + C₂  (Q = Q₁ + Q₂)</text>

    <!-- Right: Series -->
    <rect x="382" y="16" width="338" height="174" rx="8" fill="#1c2128" stroke="#58a6ff" stroke-width="1.5"></rect>
    <text x="551" y="38" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#58a6ff" text-anchor="middle">SERIE (stessa carica Q)</text>
    <line x1="432" y1="98" x2="504" y2="98" stroke="#c9d1d9" stroke-width="2"></line>
    <!-- C1 -->
    <line x1="504" y1="80" x2="504" y2="116" stroke="#58a6ff" stroke-width="3"></line>
    <line x1="516" y1="80" x2="516" y2="116" stroke="#58a6ff" stroke-width="3"></line>
    <text x="510" y="72" font-family="ui-monospace, monospace" font-size="10.5" fill="#e6edf3" text-anchor="middle">C₁</text>
    <line x1="516" y1="98" x2="586" y2="98" stroke="#c9d1d9" stroke-width="2"></line>
    <!-- C2 -->
    <line x1="586" y1="80" x2="586" y2="116" stroke="#58a6ff" stroke-width="3"></line>
    <line x1="598" y1="80" x2="598" y2="116" stroke="#58a6ff" stroke-width="3"></line>
    <text x="592" y="72" font-family="ui-monospace, monospace" font-size="10.5" fill="#e6edf3" text-anchor="middle">C₂</text>
    <line x1="598" y1="98" x2="670" y2="98" stroke="#c9d1d9" stroke-width="2"></line>
    <text x="551" y="150" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="#58a6ff" text-anchor="middle">1/C_eq = 1/C₁ + 1/C₂</text>
    <text x="551" y="174" font-family="ui-monospace, monospace" font-size="10.5" fill="#9aa4b2" text-anchor="middle">(ΔV = ΔV₁ + ΔV₂)</text>
  </svg>
  <div class="visual-caption">Figura 1 — Collegamenti in parallelo e in serie: si comportano in modo <em>opposto</em> rispetto alle resistenze elettriche!</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 155" width="720" height="155" role="img" aria-label="Condensatore piano con dielettrico interposto tra le armature">
    <rect x="65" y="34" width="16" height="90" fill="rgba(247, 129, 102, 0.45)" stroke="#f78166" stroke-width="1.8"></rect>
    <rect x="225" y="34" width="16" height="90" fill="rgba(88, 166, 255, 0.45)" stroke="#58a6ff" stroke-width="1.8"></rect>
    <rect x="85" y="38" width="136" height="82" fill="rgba(210, 168, 255, 0.16)" stroke="#d2a8ff" stroke-width="1.5" stroke-dasharray="4,3"></rect>
    <text x="153" y="84" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#d2a8ff" text-anchor="middle">Dielettrico ε_r</text>
    <text x="73" y="25" font-family="ui-monospace, monospace" font-size="11" fill="#f78166" text-anchor="middle">+Q</text>
    <text x="233" y="25" font-family="ui-monospace, monospace" font-size="11" fill="#58a6ff" text-anchor="middle">−Q</text>
    <text x="153" y="138" font-family="ui-monospace, monospace" font-size="11" fill="#9aa4b2" text-anchor="middle">distanza d</text>

    <rect x="310" y="26" width="380" height="106" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.4"></rect>
    <text x="500" y="54" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="#e3b341" text-anchor="middle">C = ε₀ · ε_r · A / d</text>
    <text x="330" y="84" font-family="system-ui, sans-serif" font-size="11.5" fill="#e6edf3">• Aumentare A o ε_r → C aumenta</text>
    <text x="330" y="106" font-family="system-ui, sans-serif" font-size="11.5" fill="#e6edf3">• Avvicinare le piastre (d ↓) → C aumenta</text>
  </svg>
  <div class="visual-caption">Figura 2 — Parametri geometrici e materiali che determinano la capacità di un condensatore piano.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Usare le regole dei resistori per i condensatori in serie e parallelo</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> calcolare due condensatori in serie come $C_1 + C_2$ e in parallelo come $\frac{C_1 C_2}{C_1 + C_2}$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> mettere due condensatori in parallelo equivale a <em>sommare le aree</em> delle armature ($C \propto A$), quindi $C$ aumenta! In serie aumenta la <em>distanza</em> efficace, quindi $C$ diminuisce.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> condensatori in <strong>parallelo</strong> si sommano ($C_1 + C_2$); in <strong>serie</strong> si sommano i reciproci ($1/C_1 + 1/C_2$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Dimenticare il fattore $\frac{1}{2}$ nell'energia del condensatore</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> scrivere $U = Q\Delta V$ anziché $\frac{1}{2}Q\Delta V$.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la d.d.p. parte da $0$ e raggiunge $\Delta V$ solo a carica ultimata; metà dell'energia erogata dalla batteria viene dissipata in calore nei fili durante la carica!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $U = \frac{1}{2}Q\Delta V = \frac{1}{2}C(\Delta V)^2 = \frac{Q^2}{2C}$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Confondere i casi «batteria collegata» e «batteria scollegata»</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> affermare che inserendo un dielettrico l'energia immagazzinata aumenta sempre.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> se il condensatore è <em>isolato</em> ($Q$ fissa), l'energia <strong>diminuisce</strong> ($U = Q^2/(2C')$)! Aumenta solo se resta collegato alla batteria ($\Delta V$ fissa).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> identifica subito la grandezza costante: scollegato $\to Q$ costante; collegato $\to \Delta V$ costante.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Pensare che la carica totale di un condensatore sia $2Q$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> se un'armatura ha $+5\,\mu\text{C}$ e l'altra $-5\,\mu\text{C}$, dire che la carica del condensatore è $10\,\mu\text{C}$ (o $0$).</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> per convenzione la «carica $Q$ del condensatore» è sempre il modulo della carica su <em>una sola</em> delle due armature ($5\,\mu\text{C}$).</div>
  <div class="error-right"><strong>Procedura corretta:</strong> usa $Q = 5\,\mu\text{C}$ in $C = Q/\Delta V$ e in $U = \frac{1}{2}Q\Delta V$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Capacità:</strong> $C = Q/\Delta V$ (farad, $1\,\text{F} = 1\,\text{C/V}$). Condensatore piano: $C = \varepsilon_0\varepsilon_r A/d$.</li>
    <li><strong>Parallelo (stessa $\Delta V$):</strong> $C_{\text{eq}} = C_1 + C_2$. <strong>Serie (stessa $Q$):</strong> $1/C_{\text{eq}} = 1/C_1 + 1/C_2$.</li>
    <li><strong>Dielettrico ($\varepsilon_r > 1$):</strong> $C$ aumenta sempre di $\varepsilon_r$. Isolato ($Q$ cost): $\Delta V, U$ divisi per $\varepsilon_r$. Collegato ($\Delta V$ cost): $Q, U$ moltiplicati per $\varepsilon_r$.</li>
    <li><strong>Energia:</strong> $U = \frac{1}{2}Q\Delta V = \frac{1}{2}C(\Delta V)^2 = \frac{Q^2}{2C}$.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Un condensatore accumula una carica $Q = 60\,\mu\text{C}$ quando è sottoposto a una differenza di potenziale $\Delta V = 12\,\text{V}$. Determina la sua capacità in $\mu\text{F}$ e l'energia immagazzinata in $\mu\text{J}$.</p>`,
      answer: String.raw`$C = 5{,}0\,\mu\text{F}$; $U = 360\,\mu\text{J}$.`,
      solution: String.raw`
<ol>
  <li>$C = \dfrac{Q}{\Delta V} = \dfrac{60\,\mu\text{C}}{12\,\text{V}} = 5{,}0\,\mu\text{F}$.</li>
  <li>$U = \dfrac{1}{2}Q\,\Delta V = \dfrac{1}{2}(60\,\mu\text{C})(12\,\text{V}) = 360\,\mu\text{J}$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Due condensatori di capacità $C_1 = 4\,\mu\text{F}$ e $C_2 = 12\,\mu\text{F}$ sono collegati prima in parallelo e poi in serie. Calcola la capacità equivalente in entrambi i casi.</p>`,
      answer: String.raw`Parallelo: $16\,\mu\text{F}$; Serie: $3\,\mu\text{F}$.`,
      solution: String.raw`
<ol>
  <li><strong>Parallelo:</strong> $C_p = C_1 + C_2 = 4 + 12 = 16\,\mu\text{F}$.</li>
  <li><strong>Serie:</strong> $C_s = \dfrac{C_1 C_2}{C_1 + C_2} = \dfrac{4 \cdot 12}{4 + 12} = \dfrac{48}{16} = 3\,\mu\text{F}$.</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Due condensatori $C_1 = 3\,\mu\text{F}$ e $C_2 = 6\,\mu\text{F}$ sono collegati in <strong>serie</strong> a una batteria da $\Delta V = 30\,\text{V}$. Calcola la carica su ciascun condensatore e la differenza di potenziale ai capi di ciascuno.</p>`,
      answer: String.raw`$Q_1 = Q_2 = 60\,\mu\text{C}$; $\Delta V_1 = 20\,\text{V}$; $\Delta V_2 = 10\,\text{V}$.`,
      solution: String.raw`
<ol>
  <li>$C_{\text{eq}} = \dfrac{3 \cdot 6}{3 + 6} = 2\,\mu\text{F}$.</li>
  <li>In serie la carica è la stessa su entrambi: $Q_1 = Q_2 = Q_{\text{tot}} = C_{\text{eq}}\,\Delta V = 2 \cdot 30 = 60\,\mu\text{C}$.</li>
  <li>Tensioni individuali: $\Delta V_1 = \dfrac{60}{3} = 20\,\text{V}$ e $\Delta V_2 = \dfrac{60}{6} = 10\,\text{V}$. (Verifica: $20 + 10 = 30\,\text{V}$; la tensione maggiore cade sul condensatore <em>più piccolo</em>!)</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un condensatore piano in aria ha capacità $C_0 = 10\,\text{pF}$. Si raddoppia l'area delle armature, si dimezza la distanza tra di esse e si riempie lo spazio con un dielettrico di costante relativa $\varepsilon_r = 4$. Qual è la nuova capacità $C$?</p>`,
      answer: String.raw`$C = 160\,\text{pF}$.`,
      solution: String.raw`
<p>Da $C = \varepsilon_0 \varepsilon_r \dfrac{A}{d}$:</p>
$$C = 4 \cdot \frac{2A}{d/2}\,\varepsilon_0 = 4 \cdot 2 \cdot 2 \cdot \left(\varepsilon_0\frac{A}{d}\right) = 16\,C_0 = 16 \cdot 10\,\text{pF} = 160\,\text{pF}.$$
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Un condensatore piano viene caricato tramite una batteria e poi <strong>lasciato collegato</strong> ad essa. Inserendo tra le armature una lastra di materiale dielettrico ($\varepsilon_r = 3$), che cosa accade alla tensione $\Delta V$ e alla carica $Q$ sulle armature?</p>`,
      options: [
        { label: "A", text: String.raw`$\Delta V$ resta costante e $Q$ triplica` },
        { label: "B", text: String.raw`$\Delta V$ si riduce a un terzo e $Q$ resta costante` },
        { label: "C", text: String.raw`$\Delta V$ triplica e $Q$ triplica` },
        { label: "D", text: String.raw`$\Delta V$ resta costante e $Q$ si riduce a un terzo` },
        { label: "E", text: String.raw`Sia $\Delta V$ sia $Q$ restano costanti` }
      ],
      correctOption: "A",
      solution: String.raw`
<p>Poiché il condensatore rimane <strong>collegato alla batteria</strong>, la differenza di potenziale è mantenuta fissa ($\Delta V = \text{cost}$). Il dielettrico moltiplica la capacità per $\varepsilon_r = 3$ ($C' = 3C$), quindi da $Q = C\Delta V$ la carica <strong>triplica</strong> ($Q' = 3Q$) (opzione <strong>A</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>B:</strong> corrisponde al caso in cui il condensatore fosse stato <em>scollegato</em> dalla batteria.</li>
    <li><strong>C:</strong> la batteria impone la propria tensione, non la triplica.</li>
    <li><strong>D:</strong> sbaglia l'effetto del dielettrico ($C$ aumenta, non diminuisce).</li>
    <li><strong>E:</strong> ignora il ruolo del dielettrico.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Si hanno $3$ condensatori identici, ciascuno di capacità $C = 6\,\mu\text{F}$. Qual è la capacità equivalente <strong>minima</strong> che si può ottenere collegandoli tutti e tre insieme?</p>`,
      options: [
        { label: "A", text: String.raw`$1\,\mu\text{F}$` },
        { label: "B", text: String.raw`$2\,\mu\text{F}$` },
        { label: "C", text: String.raw`$4\,\mu\text{F}$` },
        { label: "D", text: String.raw`$9\,\mu\text{F}$` },
        { label: "E", text: String.raw`$18\,\mu\text{F}$` }
      ],
      correctOption: "B",
      solution: String.raw`
<p>La capacità equivalente minima si ottiene collegando tutti e tre i condensatori in <strong>serie</strong>:</p>
$$\frac{1}{C_{\text{eq}}} = \frac{1}{6} + \frac{1}{6} + \frac{1}{6} = \frac{3}{6} = \frac{1}{2} \implies C_{\text{eq}} = 2\,\mu\text{F}.$$
<p>(In generale, $n$ condensatori uguali in serie danno $C/n$.) Risposta corretta: <strong>B</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>E ($18\,\mu\text{F}$):</strong> è la capacità <em>massima</em> (tutti e tre in parallelo, $3C$).</li>
    <li><strong>D ($9\,\mu\text{F}$):</strong> due in serie ($3$) in parallelo al terzo ($6$).</li>
    <li><strong>C ($4\,\mu\text{F}$):</strong> due in parallelo ($12$) in serie al terzo ($6$).</li>
    <li><strong>A ($1\,\mu\text{F}$):</strong> errore di divisione per $6$ anziché $3$.</li>
  </ul>
</div>
`
    }
  ]
};
