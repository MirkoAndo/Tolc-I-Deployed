window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m4-04"] = {
  id: "m4-04",
  sections: {
    intro: String.raw`
<p>Le <strong>reazioni di ossidoriduzione (redox)</strong> costituiscono una famiglia immensa e vitale di trasformazioni chimiche: comprendono la ruggine dei metalli, il funzionamento delle pile e delle batterie, la respirazione cellulare, la fotosintesi e tutte le combustioni (lezione 4.5).</p>
<p>Nel TOLC-I è fondamentale saper calcolare rapidamente il numero di ossidazione, riconoscere con precisione <strong>chi si ossida</strong> e <strong>chi si riduce</strong>, non cadere nella celebre inversione terminologica tra <strong>ossidante e riducente</strong>, distinguere una reazione redox da un doppio scambio e bilanciare reazioni redox semplici tramite il <strong>metodo delle semireazioni</strong>.</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Definire correttamente <strong>ossidazione</strong> (perdita di elettroni, aumento del n.o.) e <strong>riduzione</strong> (acquisto di elettroni, diminuzione del n.o.).</li>
  <li>Identificare senza esitazione l'<strong>agente ossidante</strong> (si riduce) e l'<strong>agente riducente</strong> (si ossida) in qualsiasi equazione redox.</li>
  <li>Distinguere tra <strong>reazioni redox</strong>, <strong>non-redox</strong> (acido-base, precipitazione) e <strong>dismutazioni</strong> (sproporzioni).</li>
  <li>Bilanciare reazioni di ossidoriduzione con il <strong>bilancio elettronico</strong> e con il <strong>metodo delle semireazioni</strong> (anche in ambiente acido o basico).</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Da <a href="#lesson/m1-04">1.4 — Tavola periodica</a> occorre il concetto di elettronegatività; da <a href="#lesson/m3-01">3.1 — Formule chimiche</a> le regole per calcolare il numero di ossidazione (n.o.); da <a href="#lesson/m3-02">3.2 — Bilanciamento</a> la conservazione degli atomi e della carica elettrica.</p>
`,
    theory: String.raw`
<h3>1. Che cos'è una reazione redox: scambio di elettroni</h3>
<p>Storicamente il termine «ossidazione» indicava la combinazione con l'ossigeno (es. formazione di ruggine), mentre «riduzione» indicava la perdita di ossigeno (es. estrazione dei metalli dai minerali). Oggi la definizione moderna si basa interamente sul <strong>trasferimento (reale o formale) di elettroni</strong> e sulla variazione del <strong>numero di ossidazione (n.o.)</strong>:</p>
<ul>
  <li><strong>Ossidazione:</strong> <em>perdita di elettroni</em> $\Longleftrightarrow$ il numero di ossidazione <strong>AUMENTA</strong> (diventa più positivo / meno negativo). Esempio: $\text{Fe} \longrightarrow \text{Fe}^{2+} + 2\,e^-$ (il n.o. passa da $0$ a $+2$).</li>
  <li><strong>Riduzione:</strong> <em>acquisto di elettroni</em> $\Longleftrightarrow$ il numero di ossidazione <strong>DIMINUISCE</strong> (diventa meno positivo / più negativo). Esempio: $\text{Cl}_2 + 2\,e^- \longrightarrow 2\,\text{Cl}^-$ (il n.o. passa da $0$ a $-1$).</li>
</ul>
<p>Poiché gli elettroni non possono rimanere liberi in soluzione né crearsi dal nulla, <strong>ossidazione e riduzione avvengono sempre simultaneamente</strong>: il numero totale di elettroni ceduti nella semireazione di ossidazione deve uguagliare esattamente il numero totale di elettroni acquistati nella semireazione di riduzione.</p>

<h3>2. Agente ossidante vs agente riducente (il nodo concettuale!)</h3>
<p>La coppia terminologica che genera più errori nei test è la distinzione tra chi <em>subisce</em> un processo e chi lo <em>provoca</em>:</p>
<ul>
  <li><strong>Agente ossidante (ossidante):</strong> è la sostanza che <em>ossida l'altra specie</em> strappandole elettroni; di conseguenza, <strong>l'ossidante SI RIDUCE</strong> (il suo n.o. diminuisce). Tipici ossidanti potenti: $\text{O}_2$, $\text{Cl}_2$, $\text{H}_2\text{O}_2$, $\text{KMnO}_4$ ($\text{Mn}^{7+}$), $\text{K}_2\text{Cr}_2\text{O}_7$ ($\text{Cr}^{6+}$), $\text{HNO}_3$.</li>
  <li><strong>Agente riducente (riducente):</strong> è la sostanza che <em>riduce l'altra specie</em> cedendole elettroni; di conseguenza, <strong>il riducente SI OSSIDA</strong> (il suo n.o. aumenta). Tipici riducenti potenti: metalli alcalini ($\text{Na, K}$), metalli attivi ($\text{Zn, Fe, Al}$), $\text{H}_2$, $\text{C}$, $\text{CO}$, ioni $\text{I}^-$, $\text{Fe}^{2+}$.</li>
</ul>
<p>Nota tecnica: quando il quesito chiede «quale specie è l'ossidante», ci si riferisce sempre a un <strong>reagente</strong> (a sinistra della freccia!), mai a un prodotto.</p>

<h3>3. Riconoscere subito una reazione redox (e le dismutazioni)</h3>
<p>Una reazione è una <strong>redox</strong> se e solo se <strong>almeno un elemento cambia numero di ossidazione</strong> passando dai reagenti ai prodotti. Due trucchi rapidissimi per il TOLC-I:</p>
<ul>
  <li>Se compare un <strong>elemento allo stato libero</strong> ($\text{O}_2, \text{H}_2, \text{Fe, Zn, Cl}_2\dots$) solo a sinistra o solo a destra della freccia, la reazione è <strong>certamente redox</strong> (perché quell'elemento passa da $\text{n.o.} = 0$ a $\neq 0$, o viceversa!).</li>
  <li>Le reazioni di <strong>doppio scambio</strong> (neutralizzazioni acido-base come $\text{HCl} + \text{NaOH} \to \text{NaCl} + \text{H}_2\text{O}$, oppure precipitazioni come $\text{AgNO}_3 + \text{NaCl} \to \text{AgCl} + \text{NaNO}_3$) non sono <strong>mai redox</strong> (tutti i numeri di ossidazione restano identici!).</li>
</ul>
<p>Un caso speciale molto amato dai test è la <strong>reazione di dismutazione (o sproporzione)</strong>: lo <em>stesso elemento</em> nello stesso composto di partenza contemporaneamente <strong>si ossida e si riduce</strong>! Un esempio celebre è la decomposizione dell'acqua ossigenata: $2\,\text{H}_2\text{O}_2 \longrightarrow 2\,\text{H}_2\text{O} + \text{O}_2$, in cui l'ossigeno parte da $\text{n.o.} = \mathbf{-1}$ e finisce sia a $\mathbf{-2}$ (in $\text{H}_2\text{O}$, ridotto) sia a $\mathbf{0}$ (in $\text{O}_2$, ossidato).</p>

<h3>4. Bilanciamento redox: metodo delle semireazioni (ione-elettrone)</h3>
<p>Quando il semplice bilanciamento per ispezione non basta, si applica il metodo delle <strong>semireazioni</strong>:</p>
<ol>
  <li>Determina i n.o. e individua la specie che si ossida e quella che si riduce.</li>
  <li>Scrivi separatamente la <strong>semireazione di ossidazione</strong> (elettroni a destra) e la <strong>semireazione di riduzione</strong> (elettroni a sinistra).</li>
  <li>Bilancia in ciascuna semireazione: prima l'atomo che cambia n.o.; poi l'<strong>ossigeno</strong> aggiungendo $\text{H}_2\text{O}$; poi l'<strong>idrogeno</strong> aggiungendo $\text{H}^+$ (in ambiente acido); infine la <strong>carica</strong> aggiungendo elettroni ($e^-$). <em>(In ambiente basico si aggiungono poi tanti $\text{OH}^-$ quanti $\text{H}^+$ su entrambi i lati, trasformando $\text{H}^+ + \text{OH}^- \to \text{H}_2\text{O}$.)</em></li>
  <li>Moltiplica ciascuna semireazione per il minimo intero opportuno affinché gli <strong>elettroni ceduti uguaglino quelli acquistati</strong>.</li>
  <li>Somma le due semireazioni, semplifica gli elettroni e le specie duplicate ($\text{H}_2\text{O}, \text{H}^+, \text{OH}^-$) e verifica atomi e carica finale.</li>
</ol>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Ossidazione e riduzione</div>
  <ul>
    <li><strong>Ossidazione:</strong> processo in cui una specie chimica <em>cede</em> elettroni e il suo numero di ossidazione <strong>aumenta</strong>.</li>
    <li><strong>Riduzione:</strong> processo in cui una specie chimica <em>acquista</em> elettroni e il suo numero di ossidazione <strong>diminuisce</strong>.</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Agente ossidante e agente riducente</div>
  <ul>
    <li><strong>Ossidante:</strong> il reagente che <em>acquista</em> elettroni provocando l'ossidazione di un'altra specie; esso stesso <strong>si riduce</strong>.</li>
    <li><strong>Riducente:</strong> il reagente che <em>cede</em> elettroni provocando la riduzione di un'altra specie; esso stesso <strong>si ossida</strong>.</li>
  </ul>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Dismutazione (sproporzione)</div>
  <p>Reazione redox particolare in cui un medesimo elemento presente in un unico stato di ossidazione intermedio funge sia da ossidante sia da riducente, trasformandosi contemporaneamente in una specie a n.o. maggiore e in una a n.o. minore (es. $\text{Cl}_2 + 2\,\text{OH}^- \to \text{Cl}^- + \text{ClO}^- + \text{H}_2\text{O}$).</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Regola del bilancio elettronico</div>
  <p>Per qualsiasi reazione redox bilanciata:</p>
  $$n_{e^-,\ \text{ceduti}} = n_{e^-,\ \text{acquistati}} \qquad \Longleftrightarrow \qquad \sum_{\text{oss.}} \Delta(\text{n.o.}) + \sum_{\text{rid.}} \Delta(\text{n.o.}) = 0.$$
  <p><em>Trucco rapido:</em> una specie si ossida quando gli elettroni compaiono a <strong>destra</strong> della freccia ($\text{A} \to \text{A}^{n+} + n e^-$); si riduce quando gli elettroni compaiono a <strong>sinistra</strong> ($\text{B} + m e^- \to \text{B}^{m-}$).</p>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Termine</th>
        <th>Cosa fa agli elettroni?</th>
        <th>Come varia il suo n.o.?</th>
        <th>Dove sono gli $e^-$ nella semireazione?</th>
        <th>Ruolo sulla controparte</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Ossidazione</strong> (Riducente)</td>
        <td><strong>Perde</strong> $e^-$</td>
        <td><strong>Aumenta</strong> ($\uparrow$)</td>
        <td>A destra (prodotti)</td>
        <td>Fa <em>ridurre</em> l'altra specie</td>
      </tr>
      <tr>
        <td><strong>Riduzione</strong> (Ossidante)</td>
        <td><strong>Acquista</strong> $e^-$</td>
        <td><strong>Diminuisce</strong> ($\downarrow$)</td>
        <td>A sinistra (reagenti)</td>
        <td>Fa <em>ossidare</em> l'altra specie</td>
      </tr>
    </tbody>
  </table>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Giustificazione 1 — Perché la somma algebrica delle variazioni di n.o. deve fare sempre zero?</div>
  <p>La conservazione della carica elettrica vale anche a livello elettronico: se una specie $\text{Zn}$ perde $2$ elettroni ($\Delta\text{n.o.} = +2$), quegli stessi $2$ elettroni devono essere interamente assorbiti da una specie accettrice (es. $\text{Cu}^{2+}$, $\Delta\text{n.o.} = -2$, oppure due ioni $\text{Ag}^+$, ciascuno con $\Delta\text{n.o.} = -1$). Nel caso $\text{Zn} + 2\,\text{Ag}^+ \to \text{Zn}^{2+} + 2\,\text{Ag}$:</p>
  $$(+2) + 2 \cdot (-1) = +2 - 2 = 0.$$
  <p>Ecco perché il minimo comune multiplo tra gli elettroni scambiati nelle due semireazioni determina istantaneamente il rapporto stechiometrico tra ossidante e riducente!</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Giustificazione 2 — Perché un elemento nel suo n.o. massimo può agire SOLO da ossidante?</div>
  <p>Considera il manganese nello ione permanganato ($\text{MnO}_4^-$, $\text{n.o.}(\text{Mn}) = +7$, massimo possibile poiché è nel gruppo 7) o lo zolfo in $\text{H}_2\text{SO}_4$ ($\text{n.o.} = +6$). Non avendo più elettroni di valenza cedibili, il loro numero di ossidazione <em>non può salire ulteriormente</em>: possono solo <strong>diminuire</strong> (ridursi), quindi agiscono esclusivamente come <strong>ossidanti</strong>. Simmetricamente, uno ione nel suo n.o. minimo (come $\text{Cl}^- = -1$, $\text{S}^{2-} = -2$) può solo aumentare il proprio n.o. (ossidarsi), agendo esclusivamente come <strong>riducente</strong>.</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Identificare ossidazione, riduzione, ossidante e riducente</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Analizza la reazione $\text{Cu}_{(s)} + 2\,\text{AgNO}_3{}_{(aq)} \longrightarrow \text{Cu(NO}_3)_2{}_{(aq)} + 2\,\text{Ag}_{(s)}$. Indica quale specie si ossida, quale si riduce, qual è l'ossidante e qual è il riducente.</p>
    <ol class="step-list">
      <li><strong>Assegniamo i n.o.:</strong> $\text{Cu}$: $0 \to +2$; $\text{Ag}$: $+1 \to 0$; lo ione nitrato $\text{NO}_3^-$ rimane invariato ($\text{N}:+5,\ \text{O}:-2$, ione spettatore).</li>
      <li><strong>Ossidazione:</strong> $\text{Cu}$ passa da $0$ a $+2$ (perde $2\ e^-$) $\implies$ $\text{Cu}$ <strong>si ossida</strong> ed è l'<strong>agente riducente</strong>.</li>
      <li><strong>Riduzione:</strong> $\text{Ag}^+$ passa da $+1$ a $0$ (acquista $1\ e^-$) $\implies$ $\text{Ag}^+$ (o $\text{AgNO}_3$) <strong>si riduce</strong> ed è l'<strong>agente ossidante</strong>.</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Bilanciamento completo con metodo delle semireazioni in ambiente acido</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Bilancia la seguente reazione ionica in ambiente acido: $\text{MnO}_4^- + \text{Fe}^{2+} \longrightarrow \text{Mn}^{2+} + \text{Fe}^{3+}$.</p>
    <ol class="step-list">
      <li><strong>Semireazione di ossidazione ($\text{Fe}: +2 \to +3$):</strong>
      $$\text{Fe}^{2+} \longrightarrow \text{Fe}^{3+} + e^-.$$</li>
      <li><strong>Semireazione di riduzione ($\text{Mn}: +7 \to +2$):</strong>
        <ul>
          <li>Bilanciamo i $4\ \text{O}$ aggiungendo $4\,\text{H}_2\text{O}$ a destra.</li>
          <li>Bilanciamo gli $8\ \text{H}$ aggiungendo $8\,\text{H}^+$ a sinistra.</li>
          <li>Bilanciamo la carica ($-1+8=+7$ a sinistra, $+2$ a destra) aggiungendo <strong>$5\,e^-$</strong> a sinistra:</li>
        </ul>
      $$\text{MnO}_4^- + 8\,\text{H}^+ + 5\,e^- \longrightarrow \text{Mn}^{2+} + 4\,\text{H}_2\text{O}.$$</li>
      <li><strong>Pareggiamo gli elettroni:</strong> moltiplichiamo la prima semireazione per $5$ e sommiamo:
      $$\mathbf{\text{MnO}_4^- + 5\,\text{Fe}^{2+} + 8\,\text{H}^+ \longrightarrow \text{Mn}^{2+} + 5\,\text{Fe}^{3+} + 4\,\text{H}_2\text{O}}.$$</li>
      <li><em>Verifica finale:</em> $\text{Mn}: 1=1$; $\text{Fe}: 5=5$; $\text{O}: 4=4$; $\text{H}: 8=8$; carica sinistra $= -1 + 10 + 8 = \mathbf{+17}$; carica destra $= +2 + 15 = \mathbf{+17}$. Perfetto!</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Riconoscimento di una dismutazione e calcolo del rapporto molare</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Analizza la reazione $\text{Cl}_2 + 2\,\text{NaOH} \longrightarrow \text{NaCl} + \text{NaClO} + \text{H}_2\text{O}$. Spiega perché è una dismutazione e quanti elettroni si trasferiscono per ogni mole di $\text{Cl}_2$ reagita.</p>
    <ol class="step-list">
      <li><strong>Numeri di ossidazione del cloro ($\text{Cl}$):</strong>
        <ul>
          <li>A sinistra in $\text{Cl}_2$: <strong>$0$</strong>.</li>
          <li>A destra in $\text{NaCl}$: <strong>$-1$</strong> (riduzione: $+1\ e^-$ acquistato).</li>
          <li>A destra in $\text{NaClO}$ (ipoclorito di sodio): $+1 + x - 2 = 0 \implies \mathbf{+1}$ (ossidazione: $-1\ e^-$ ceduto).</li>
        </ul>
      </li>
      <li>Gli altri elementi ($\text{Na}:+1$, $\text{O}:-2$, $\text{H}:+1$) non variano. Poiché lo stesso elemento ($\text{Cl}_2$) contemporaneamente si ossida e si riduce, è una <strong>reazione di dismutazione</strong> (il cloro è sia ossidante sia riducente!).</li>
      <li>Per ogni mole di $\text{Cl}_2$ ($2$ atomi di cloro), $1$ atomo cede $1\ e^-$ e l'altro acquista $1\ e^-$: si trasferisce esattamente <strong>$1\text{ mol}$ di elettroni</strong>.</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 720 175" width="720" height="175" role="img" aria-label="Retta numerica dei numeri di ossidazione da -4 a +7: muoversi verso destra è ossidazione (perdita elettroni), verso sinistra è riduzione (acquisto elettroni)">
    <defs>
      <marker id="arr-ox" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
        <path d="M0,1 L8,4.5 L0,8 Z" fill="#f78166"></path>
      </marker>
      <marker id="arr-red" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
        <path d="M0,1 L8,4.5 L0,8 Z" fill="#58a6ff"></path>
      </marker>
    </defs>

    <rect x="20" y="16" width="680" height="143" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>

    <!-- Oxidation arrow (top, right) -->
    <line x1="250" y1="48" x2="620" y2="48" stroke="#f78166" stroke-width="3" marker-end="url(#arr-ox)"></line>
    <text x="435" y="38" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#f78166" text-anchor="middle">OSSIDAZIONE: n.o. ↑  ·  perde elettroni (e⁻)  →  è il RIDUCENTE</text>

    <!-- Number line -->
    <line x1="55" y1="88" x2="665" y2="88" stroke="#c9d1d9" stroke-width="2.2"></line>

    <!-- Ticks -4 to +7 (12 positions, step 52px from x=74) -->
    <g font-family="ui-monospace, monospace" font-size="12.5" font-weight="700" text-anchor="middle">
      <line x1="74" y1="80" x2="74" y2="96" stroke="#c9d1d9" stroke-width="1.8"></line><text x="74" y="113" fill="#58a6ff">-4</text>
      <line x1="126" y1="80" x2="126" y2="96" stroke="#c9d1d9" stroke-width="1.8"></line><text x="126" y="113" fill="#58a6ff">-3</text>
      <line x1="178" y1="80" x2="178" y2="96" stroke="#c9d1d9" stroke-width="1.8"></line><text x="178" y="113" fill="#58a6ff">-2</text>
      <line x1="230" y1="80" x2="230" y2="96" stroke="#c9d1d9" stroke-width="1.8"></line><text x="230" y="113" fill="#58a6ff">-1</text>
      <circle cx="282" cy="88" r="7" fill="#3fb950"></circle><text x="282" y="113" fill="#3fb950" font-size="14">0</text>
      <line x1="334" y1="80" x2="334" y2="96" stroke="#c9d1d9" stroke-width="1.8"></line><text x="334" y="113" fill="#f78166">+1</text>
      <line x1="386" y1="80" x2="386" y2="96" stroke="#c9d1d9" stroke-width="1.8"></line><text x="386" y="113" fill="#f78166">+2</text>
      <line x1="438" y1="80" x2="438" y2="96" stroke="#c9d1d9" stroke-width="1.8"></line><text x="438" y="113" fill="#f78166">+3</text>
      <line x1="490" y1="80" x2="490" y2="96" stroke="#c9d1d9" stroke-width="1.8"></line><text x="490" y="113" fill="#f78166">+4</text>
      <line x1="542" y1="80" x2="542" y2="96" stroke="#c9d1d9" stroke-width="1.8"></line><text x="542" y="113" fill="#f78166">+5</text>
      <line x1="594" y1="80" x2="594" y2="96" stroke="#c9d1d9" stroke-width="1.8"></line><text x="594" y="113" fill="#f78166">+6</text>
      <line x1="646" y1="80" x2="646" y2="96" stroke="#c9d1d9" stroke-width="1.8"></line><text x="646" y="113" fill="#f78166">+7</text>
    </g>

    <!-- Reduction arrow (bottom, left) -->
    <line x1="620" y1="132" x2="110" y2="132" stroke="#58a6ff" stroke-width="3" marker-end="url(#arr-red)"></line>
    <text x="365" y="150" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#58a6ff" text-anchor="middle">RIDUZIONE: n.o. ↓  ·  acquista elettroni (e⁻)  ←  è l'OSSIDANTE</text>
  </svg>
  <div class="visual-caption">Figura 1 — Bussola del numero di ossidazione: ogni salto verso destra è un'ossidazione (perdita di cariche negative); ogni salto verso sinistra è una riduzione (acquisto di cariche negative).</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 175" width="720" height="175" role="img" aria-label="Flusso incrociato di elettroni nella reazione Zn + Cu2+ -> Zn2+ + Cu">
    <defs>
      <marker id="arr-el" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
        <path d="M0,1 L8,4.5 L0,8 Z" fill="#e3b341"></path>
      </marker>
    </defs>

    <rect x="20" y="16" width="680" height="143" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.5"></rect>
    <text x="360" y="38" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#e6edf3" text-anchor="middle">Schema dello scambio elettronico: Zn + Cu²⁺ → Zn²⁺ + Cu</text>

    <!-- Zn box -->
    <rect x="75" y="70" width="165" height="66" rx="8" fill="rgba(247,129,102,0.16)" stroke="#f78166" stroke-width="2"></rect>
    <text x="157" y="94" font-family="ui-monospace, monospace" font-size="18" font-weight="700" fill="#f78166" text-anchor="middle">Zn → Zn²⁺</text>
    <text x="157" y="113" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#e6edf3" text-anchor="middle">SI OSSIDA (0 → +2)</text>
    <text x="157" y="128" font-family="system-ui, sans-serif" font-size="10.5" fill="#f78166" text-anchor="middle">Agente riducente</text>

    <!-- Electron arc -->
    <path d="M 244 82 Q 360 40 474 82" fill="none" stroke="#e3b341" stroke-width="2.6" marker-end="url(#arr-el)"></path>
    <rect x="305" y="54" width="110" height="24" rx="12" fill="#0d1117" stroke="#e3b341" stroke-width="1.4"></rect>
    <text x="360" y="70" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#e3b341" text-anchor="middle">ceduti 2 e⁻</text>

    <!-- Cu box -->
    <rect x="480" y="70" width="165" height="66" rx="8" fill="rgba(88,166,255,0.16)" stroke="#58a6ff" stroke-width="2"></rect>
    <text x="562" y="94" font-family="ui-monospace, monospace" font-size="18" font-weight="700" fill="#58a6ff" text-anchor="middle">Cu²⁺ → Cu</text>
    <text x="562" y="113" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#e6edf3" text-anchor="middle">SI RIDUCE (+2 → 0)</text>
    <text x="562" y="128" font-family="system-ui, sans-serif" font-size="10.5" fill="#58a6ff" text-anchor="middle">Agente ossidante</text>

    <text x="360" y="149" font-family="system-ui, sans-serif" font-size="11" fill="#3fb950" text-anchor="middle">È lo stesso principio della pila Daniell: gli elettroni passano dal riducente all'ossidante!</text>
  </svg>
  <div class="visual-caption">Figura 2 — Ruolo incrociato di ossidante e riducente nella classica reazione rame–zinco.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Confondere l'ossidante con la specie che si ossida</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «In $\text{Zn} + \text{Cu}^{2+} \to \text{Zn}^{2+} + \text{Cu}$, lo zinco si ossida quindi è l'ossidante».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> è il contrario! Lo zinco cede elettroni facendo <em>ridurre</em> il rame, quindi lo zinco è il <strong>riducente</strong>.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> memorizza sempre l'inversione: «<strong>l'ossidante si riduce; il riducente si ossida</strong>».</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Pensare che «riduzione» significhi aumento del numero di ossidazione (o perdita di elettroni)</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Se una specie acquista elettroni, il suo numero di ossidazione dovrebbe salire!».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> gli elettroni hanno carica <em>negativa</em>! Acquistare qualcosa di negativo fa <strong>scendere</strong> (ridurre!) il valore algebrico del numero di ossidazione.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> collega letteralmente il verbo «ridurre»: nella <strong>riduzione</strong> il numero di ossidazione si <em>riduce</em> ($\downarrow$).</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Classificare una neutralizzazione acido-base come reazione redox</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «$\text{HCl} + \text{NaOH} \to \text{NaCl} + \text{H}_2\text{O}$ è una redox perché si forma acqua».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> controllando tutti i numeri di ossidazione ($\text{H}:+1, \text{Cl}:-1, \text{Na}:+1, \text{O}:-2$), nessuno cambia! C'è scambio di protoni ($\text{H}^+$), <em>non</em> di elettroni.</div>
  <div class="error-right"><strong>Procedura corretta:</strong> non fidarti dell'apparenza: verifica sempre se almeno un elemento cambia $\text{n.o.}$ prima di dichiarare una reazione redox.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Indicare un prodotto della reazione come «agente ossidante»</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «In $\text{Fe} + \text{Cl}_2 \to \text{FeCl}_2$, l'ossidante è $\text{Cl}^-$».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> $\text{Cl}^-$ è il prodotto della riduzione (cioè ciò che resta dopo aver già acquisito gli elettroni), non il reagente che compie l'ossidazione!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> ossidante e riducente si scelgono <strong>sempre tra i reagenti</strong> (a sinistra della freccia): qui l'ossidante è <strong>$\text{Cl}_2$</strong>.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Ossidazione:</strong> perdita di $e^-$, n.o. $\uparrow$ (e⁻ a destra). La specie che si ossida è il <strong>riducente</strong>.</li>
    <li><strong>Riduzione:</strong> acquisto di $e^-$, n.o. $\downarrow$ (e⁻ a sinistra). La specie che si riduce è l'<strong>ossidante</strong>.</li>
    <li><strong>Riconoscimento rapido:</strong> reazioni di doppio scambio (acido-base, precipitazione) non sono mai redox; la presenza di un elemento libero ($\text{n.o.}=0$) da un solo lato garantisce che sia redox.</li>
    <li><strong>Dismutazione:</strong> lo stesso elemento si ossida e si riduce contemporaneamente (es. $\text{H}_2\text{O}_2$, $\text{Cl}_2$ in ambiente basico).</li>
    <li><strong>Bilanciamento:</strong> pareggia gli elettroni scambiati tra le due semireazioni, poi controlla atomi e carica elettrica totale.</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Indica per ciascuna delle seguenti semireazioni se rappresenta una <strong>ossidazione</strong> o una <strong>riduzione</strong>, e completa il numero mancante di elettroni ($e^-$):</p><ol><li>$\text{Na} \longrightarrow \text{Na}^+ + \dots\,e^-$</li><li>$\text{O}_2 + \dots\,e^- \longrightarrow 2\,\text{O}^{2-}$</li><li>$\text{Fe}^{3+} + \dots\,e^- \longrightarrow \text{Fe}^{2+}$</li><li>$2\,\text{I}^- \longrightarrow \text{I}_2 + \dots\,e^-$</li></ol>`,
      answer: String.raw`1) ossidazione, $1\ e^-$; 2) riduzione, $4\ e^-$; 3) riduzione, $1\ e^-$; 4) ossidazione, $2\ e^-$.`,
      solution: String.raw`
<ol>
  <li>$\text{Na} \to \text{Na}^+ + \mathbf{1\,e^-}$ (n.o. $0 \to +1$: <strong>ossidazione</strong>).</li>
  <li>$\text{O}_2 + \mathbf{4\,e^-} \to 2\,\text{O}^{2-}$ (ogni $\text{O}$ va da $0$ a $-2$; per $2$ atomi servono $4\ e^-$: <strong>riduzione</strong>).</li>
  <li>$\text{Fe}^{3+} + \mathbf{1\,e^-} \to \text{Fe}^{2+}$ (n.o. $+3 \to +2$: <strong>riduzione</strong>).</li>
  <li>$2\,\text{I}^- \to \text{I}_2 + \mathbf{2\,e^-}$ (ogni $\text{I}^-$ va da $-1$ a $0$; per $2$ ioni cedono $2\ e^-$: <strong>ossidazione</strong>).</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Nella reazione $2\,\text{Mg}_{(s)} + \text{O}_2{}_{(g)} \longrightarrow 2\,\text{MgO}_{(s)}$, identifica: (a) quale elemento si ossida; (b) quale si riduce; (c) l'agente ossidante; (d) l'agente riducente.</p>`,
      answer: String.raw`(a) $\text{Mg}$; (b) $\text{O}$; (c) $\text{O}_2$; (d) $\text{Mg}$.`,
      solution: String.raw`
<ul>
  <li>Il magnesio passa da $\text{n.o.} = 0$ a $\text{n.o.} = +2$: <strong>si ossida</strong> $\implies$ è l'<strong>agente riducente</strong>.</li>
  <li>L'ossigeno passa da $\text{n.o.} = 0$ a $\text{n.o.} = -2$: <strong>si riduce</strong> $\implies$ $\text{O}_2$ è l'<strong>agente ossidante</strong>.</li>
</ul>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Bilancia la seguente reazione redox in ambiente acido usando il metodo delle semireazioni:<br>$$\text{Cr}_2\text{O}_7^{2-} + \text{I}^- \longrightarrow \text{Cr}^{3+} + \text{I}_2$$</p>`,
      answer: String.raw`$\text{Cr}_2\text{O}_7^{2-} + 6\,\text{I}^- + 14\,\text{H}^+ \longrightarrow 2\,\text{Cr}^{3+} + 3\,\text{I}_2 + 7\,\text{H}_2\text{O}$.`,
      solution: String.raw`
<ol>
  <li><strong>Riduzione ($\text{Cr}: +6 \to +3$):</strong> bilanciamo i $2\ \text{Cr}$, poi $7\,\text{H}_2\text{O}$, poi $14\,\text{H}^+$, infine la carica ($-2+14=+12$ vs $+6 \implies +6\,e^-$ a sinistra):
  $$\text{Cr}_2\text{O}_7^{2-} + 14\,\text{H}^+ + 6\,e^- \longrightarrow 2\,\text{Cr}^{3+} + 7\,\text{H}_2\text{O}.$$</li>
  <li><strong>Ossidazione ($\text{I}: -1 \to 0$):</strong>
  $$2\,\text{I}^- \longrightarrow \text{I}_2 + 2\,e^-.$$</li>
  <li><strong>Pareggio elettroni:</strong> moltiplichiamo l'ossidazione per $3$ ($6\ e^-$) e sommiamo:
  $$\mathbf{\text{Cr}_2\text{O}_7^{2-} + 6\,\text{I}^- + 14\,\text{H}^+ \longrightarrow 2\,\text{Cr}^{3+} + 3\,\text{I}_2 + 7\,\text{H}_2\text{O}}.$$</li>
  <li>Verifica carica: sinistra $-2 - 6 + 14 = +6$; destra $2(+3) = +6$. Esatto!</li>
</ol>
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Spiega perché lo ione <strong>nitrato ($\text{NO}_3^-$)</strong> in soluzione acida può agire da ossidante ma <em>mai</em> da riducente, mentre lo ione <strong>nitrito ($\text{NO}_2^-$)</strong> può agire sia da ossidante sia da riducente.</p>`,
      answer: String.raw`In $\text{NO}_3^-$ l'azoto è al n.o. massimo ($+5$), quindi può solo scendere (ridursi); in $\text{NO}_2^-$ è a $+3$ (intermedio), quindi può sia salire sia scendere.`,
      solution: String.raw`
<ul>
  <li>L'azoto appartiene al gruppo 15 ($5$ elettroni di valenza), quindi i suoi stati di ossidazione possibili variano da <strong>$-3$</strong> a <strong>$+5$</strong>.</li>
  <li>In $\text{NO}_3^-$ vale $\text{n.o.}(\text{N}) = +5$ (massimo possibile): può solo acquistare elettroni e ridursi $\implies$ solo <strong>ossidante</strong>.</li>
  <li>In $\text{NO}_2^-$ vale $\text{n.o.}(\text{N}) = +3$ (stato intermedio): può scendere (es. a $\text{NO}, +2$, come ossidante) oppure salire a $\text{NO}_3^-$ ($+5$, come riducente).</li>
</ul>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Quale tra le seguenti equazioni chimiche <strong>NON</strong> rappresenta una reazione di ossidoriduzione?</p>`,
      options: [
        { label: "A", text: String.raw`$\text{Zn} + 2\,\text{HCl} \longrightarrow \text{ZnCl}_2 + \text{H}_2$` },
        { label: "B", text: String.raw`$2\,\text{H}_2\text{O}_2 \longrightarrow 2\,\text{H}_2\text{O} + \text{O}_2$` },
        { label: "C", text: String.raw`$\text{AgNO}_3 + \text{NaCl} \longrightarrow \text{AgCl} + \text{NaNO}_3$` },
        { label: "D", text: String.raw`$\text{CH}_4 + 2\,\text{O}_2 \longrightarrow \text{CO}_2 + 2\,\text{H}_2\text{O}$` },
        { label: "E", text: String.raw`$\text{Fe}_2\text{O}_3 + 3\,\text{CO} \longrightarrow 2\,\text{Fe} + 3\,\text{CO}_2$` }
      ],
      correctOption: "C",
      solution: String.raw`
<p>La reazione $\text{AgNO}_3 + \text{NaCl} \longrightarrow \text{AgCl}\downarrow + \text{NaNO}_3$ è un tipico <strong>doppio scambio (precipitazione)</strong>: tutti i numeri di ossidazione ($\text{Ag}:+1,\ \text{N}:+5,\ \text{O}:-2,\ \text{Na}:+1,\ \text{Cl}:-1$) rimangono rigorosamente invariati. Non è una redox!</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> redox ($\text{Zn}: 0\to+2$; $\text{H}: +1\to 0$).</li>
    <li><strong>B:</strong> redox di dismutazione ($\text{O}: -1 \to -2$ e $0$).</li>
    <li><strong>D:</strong> combustione, sempre redox ($\text{C}: -4\to+4$; $\text{O}: 0\to-2$).</li>
    <li><strong>E:</strong> redox ($\text{Fe}: +3\to 0$; $\text{C}: +2\to+4$).</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Nella reazione redox $\text{Cl}_2 + 2\,\text{KBr} \longrightarrow 2\,\text{KCl} + \text{Br}_2$, quale delle seguenti affermazioni è <strong>VERA</strong>?</p>`,
      options: [
        { label: "A", text: String.raw`Il cloro ($\text{Cl}_2$) è l'agente riducente perché acquista elettroni` },
        { label: "B", text: String.raw`Lo ione bromuro ($\text{Br}^-$) si riduce a bromo molecolare ($\text{Br}_2$)` },
        { label: "C", text: String.raw`Il potassio ($\text{K}^+$) si ossida` },
        { label: "D", text: String.raw`Il cloro ($\text{Cl}_2$) è l'agente ossidante e si riduce a ione cloruro ($\text{Cl}^-$)` },
        { label: "E", text: String.raw`Per ogni mole di $\text{Cl}_2$ reagita viene trasferita una sola mole di elettroni` }
      ],
      correctOption: "D",
      solution: String.raw`
<p>Il cloro molecolare $\text{Cl}_2$ ($\text{n.o.} = 0$) acquista $2$ elettroni diventando $2\,\text{Cl}^-$ ($\text{n.o.} = -1$): quindi <strong>si riduce</strong> ed è l'<strong>agente ossidante</strong>. Contemporaneamente $2\,\text{Br}^-$ ($\text{n.o.} = -1$) perdono $2$ elettroni ossidandosi a $\text{Br}_2$ ($0$).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>A:</strong> chi acquista elettroni è l'<em>ossidante</em>, non il riducente.</li>
    <li><strong>B:</strong> $\text{Br}^-$ passa da $-1$ a $0$: il n.o. aumenta, quindi si <em>ossida</em>.</li>
    <li><strong>C:</strong> $\text{K}^+$ resta $+1$ su entrambi i lati (ione spettatore).</li>
    <li><strong>E:</strong> per ogni mole di $\text{Cl}_2$ vengono trasferite <strong>$2$ moli</strong> di elettroni ($\text{Cl}_2 + 2e^- \to 2\text{Cl}^-$).</li>
  </ul>
</div>
`
    }
  ]
};
