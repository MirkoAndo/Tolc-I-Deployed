window.TOLC_LESSONS = window.TOLC_LESSONS || {};
window.TOLC_LESSONS["m5-05"] = {
  id: "m5-05",
  sections: {
    intro: String.raw`
<p>Finora abbiamo studiato cariche ferme (elettrostatica). Quando invece esiste una <strong>differenza di potenziale</strong> mantenuta tra i capi di un conduttore, le cariche libere si mettono in movimento ordinato dando origine alla <strong>corrente elettrica</strong>.</p>
<p>Questa lezione fonda lo studio dei circuiti elettrici: definisce l'<strong>intensità di corrente $I = \Delta Q/\Delta t$</strong>, chiarisce la distinzione tra <em>verso convenzionale</em> e moto reale degli elettroni, formula la <strong>prima</strong> ($\Delta V = RI$) e la <strong>seconda legge di Ohm</strong> ($R = \rho L/A$), la dipendenza della resistività dalla temperatura e l'<strong>effetto Joule</strong> ($P = \Delta V I = RI^2 = (\Delta V)^2/R$).</p>
<h3>Obiettivi didattici</h3>
<ul>
  <li>Definire l'<strong>intensità di corrente elettrica</strong> ($I = \Delta Q/\Delta t$, unità <strong>ampere</strong>) e calcolare la carica o il numero di elettroni transitati.</li>
  <li>Applicare la <strong>prima legge di Ohm</strong> ($\Delta V = R\,I$) riconoscendo i conduttori <em>ohmici</em> (curva $I$-$V$ lineare).</li>
  <li>Applicare la <strong>seconda legge di Ohm</strong> ($R = \rho L/A$), incluso il caso della trafilatura (allungamento di un filo a <em>volume costante</em>: $R \propto L^2$!).</li>
  <li>Calcolare potenza elettrica ed energia dissipata per <strong>effetto Joule</strong>, scegliendo la forma più comoda tra $RI^2$ e $(\Delta V)^2/R$.</li>
</ul>
<h3>Prerequisiti richiamati</h3>
<p>Richiamati da 2.5, 5.1 e 5.3: potenza ed energia ($\text{W}, \text{kWh}$), carica elementare $e$, differenza di potenziale (volt).</p>
`,
    theory: String.raw`
<h3>1. Intensità di corrente elettrica e verso convenzionale</h3>
<p>La <strong>corrente elettrica</strong> è il moto ordinato di cariche elettriche attraverso una sezione trasversale di un conduttore. La sua <strong>intensità media</strong> è $I = \dfrac{\Delta Q}{\Delta t}$, misurata nel SI in <strong>ampere</strong> ($1\,\text{A} = 1\,\text{C/s}$, una delle sette unità fondamentali del SI!). Quando $I$ è costante nel tempo si parla di <strong>corrente continua (CC o DC)</strong>.</p>
<p>Per motivi storici (Franklin), il <strong>verso convenzionale della corrente</strong> è definito come il verso in cui scorrerebbero <em>cariche positive</em>, cioè dal polo <strong>positivo ($+$)</strong> al polo <strong>negativo ($-$)</strong> nel circuito esterno (da potenziale alto a basso). Nei fili metallici i portatori mobili reali sono però gli <strong>elettroni</strong> (negativi), che si muovono esattamente in <em>verso opposto</em> al verso convenzionale, a una velocità media di deriva molto bassa ($\sim 0{,}1\,\text{mm/s}$, anche se il segnale elettrico si propaga quasi alla velocità della luce!).</p>

<h3>2. Prima legge di Ohm e resistenza elettrica</h3>
<p>In molti materiali (soprattutto i metalli a temperatura costante), l'intensità di corrente $I$ è direttamente proporzionale alla differenza di potenziale $\Delta V$ applicata ai capi del conduttore: <strong>prima legge di Ohm</strong>, $\Delta V = R\,I$. La costante $R$ è la <strong>resistenza elettrica</strong>, misurata in <strong>ohm</strong> ($1\,\Omega = 1\,\text{V/A}$). I componenti che rispettano questa relazione lineare si chiamano <em>conduttori ohmici</em> (resistori); diodi, lampadine a incandescenza ad alta temperatura e LED sono invece <em>non ohmici</em>.</p>

<h3>3. Seconda legge di Ohm e dipendenza dalla temperatura</h3>
<p>La resistenza di un filo conduttore omogeneo di lunghezza $L$ e sezione trasversale $A$ dipende dalla geometria e dal materiale: <strong>seconda legge di Ohm</strong>, $R = \rho\,\dfrac{L}{A}$, dove $\rho$ è la <strong>resistività</strong> ($\Omega\cdot\text{m}$), bassissima nei buoni conduttori (rame $\approx 1{,}7\times 10^{-8}\,\Omega\cdot\text{m}$) ed enormemente alta negli isolanti ($\sim 10^{12}$–$10^{16}\,\Omega\cdot\text{m}$).</p>
<p>Nei <strong>metalli</strong> la resistività <em>aumenta</em> al crescere della temperatura (perché gli ioni del reticolo vibrano di più ostacolando gli elettroni): $\rho(T) = \rho_0[1 + \alpha(T - T_0)]$. Nei <strong>semiconduttori</strong> (silicio, germanio) accade il contrario: $\rho$ diminuisce all'aumentare di $T$. In alcuni materiali raffreddati sotto una temperatura critica $T_c$, la resistenza si annulla esattamente (<strong>superconduttività</strong>).</p>

<h3>4. Effetto Joule e potenza elettrica</h3>
<p>Gli urti tra elettroni di conduzione e atomi del reticolo cedono energia al conduttore riscaldandolo: è l'<strong>effetto Joule</strong>. La potenza elettrica trasformata in calore (o fornita a un carico a tensione $\Delta V$) vale $P = \Delta V \cdot I$. Combinandola con la prima legge di Ohm si ottengono due forme equivalenti indispensabili: $P = R\,I^2$ (comoda quando $I$ è costante, es. resistori in <strong>serie</strong>) e $P = \dfrac{(\Delta V)^2}{R}$ (comoda quando $\Delta V$ è costante, es. elettrodomestici in <strong>parallelo</strong> alla rete di casa a $230\,\text{V}$!).</p>
`,
    definitions: String.raw`
<div class="def-box">
  <div class="def-box-title">Definizione — Intensità di corrente elettrica ($I$)</div>
  <p>L'<strong>intensità di corrente elettrica</strong> è il rapporto tra la carica netta $\Delta Q$ che attraversa una sezione di un conduttore e il tempo $\Delta t$ impiegato: $I = \dfrac{\Delta Q}{\Delta t}$. Unità fondamentale SI: <strong>ampere</strong> ($1\,\text{A} = 1\,\text{C/s}$).</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Resistenza ($R$) e resistività ($\rho$)</div>
  <p>La <strong>resistenza elettrica</strong> di un conduttore è $R = \dfrac{\Delta V}{I}$ (unità SI: <strong>ohm</strong>, $1\,\Omega = 1\,\text{V/A}$). Per un conduttore cilindrico uniforme vale $R = \rho\dfrac{L}{A}$, dove la <strong>resistività</strong> $\rho$ ($\Omega\cdot\text{m}$) è una proprietà intensiva del materiale.</p>
</div>

<div class="def-box">
  <div class="def-box-title">Definizione — Effetto Joule</div>
  <p>L'<strong>effetto Joule</strong> è il fenomeno irreversibile per cui parte o tutta l'energia elettrica trasportata da una corrente attraverso un conduttore di resistenza $R > 0$ si trasforma in energia termica (calore): $Q = P\,\Delta t = R\,I^2\,\Delta t$.</p>
</div>
`,
    formulas: String.raw`
<div class="formula-box">
  <div class="formula-box-title">Formule fondamentali della corrente elettrica</div>
  <ul>
    <li><strong>Corrente continua:</strong> $I = \dfrac{\Delta Q}{\Delta t} \implies \Delta Q = I\,\Delta t = n\,e$.</li>
    <li><strong>1ª legge di Ohm:</strong> $\Delta V = R\,I \iff I = \dfrac{\Delta V}{R} \iff R = \dfrac{\Delta V}{I}$.</li>
    <li><strong>2ª legge di Ohm:</strong> $R = \rho\,\dfrac{L}{A}$ (per filo circolare di raggio $r$ o diametro $d$: $A = \pi r^2 = \frac{\pi d^2}{4}$).</li>
    <li><strong>Dipendenza da $T$ (metalli):</strong> $R(T) = R_0\,[1 + \alpha\,(T - T_0)]$ ($\alpha > 0$).</li>
    <li><strong>Potenza elettrica ed effetto Joule:</strong>
    $$P = \Delta V \cdot I = R\,I^2 = \frac{(\Delta V)^2}{R}, \qquad E = P\,\Delta t = R\,I^2\,\Delta t.$$</li>
  </ul>
</div>
`,
    proofs: String.raw`
<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 1 — Effetto della trafilatura (allungamento di un filo a volume costante)</div>
  <p>Se si stira un filo metallico fino a moltiplicarne la lunghezza per un fattore $k$ ($L' = k\,L$), la quantità di metallo — e quindi il <strong>volume $V = A\cdot L$</strong> — rimane costante! Di conseguenza la sezione trasversale si restringe dello stesso fattore: $A' = A / k$.</p>
  <p>Sostituendo nella seconda legge di Ohm:</p>
  $$R' = \rho\,\frac{L'}{A'} = \rho\,\frac{k\,L}{A/k} = k^2\,\rho\,\frac{L}{A} = k^2\,R.$$
  <p>Dunque stirando un filo fino a <em>raddoppiarne</em> la lunghezza, la sua resistenza <strong>quadruplica</strong> (non raddoppia!) — una delle trappole più frequenti nel TOLC-I! $\square$</p>
</div>

<div class="proof-box">
  <div class="proof-box-title">Dimostrazione 2 — Perché l'energia elettrica si trasmette ad alta tensione</div>
  <p>Una centrale deve consegnare una potenza utile fissata $P = \Delta V \cdot I$ tramite cavi di resistenza totale $R_{\text{linea}}$. La corrente necessaria è $I = P/\Delta V$, e la potenza sprecata in calore per effetto Joule lungo i cavi è:</p>
  $$P_{\text{persa}} = R_{\text{linea}}\,I^2 = R_{\text{linea}}\,\frac{P^2}{(\Delta V)^2}.$$
  <p>Aumentando la tensione di trasmissione $\Delta V$ di un fattore $10$ (tramite trasformatori, lezione 6.2), la corrente $I$ si riduce di $10$ volte e le perdite Joule lungo la linea si riducono di un fattore <strong>$10^2 = 100$</strong>! $\square$</p>
</div>
`,
    examples: String.raw`
<div class="example-card">
  <div class="example-header">
    <span>Esempio 1 — Quanti elettroni passano in un filo?</span>
    <span class="badge badge-base">Livello Base</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> In un filo metallico scorre una corrente continua $I = 0{,}80\,\text{A}$ per $\Delta t = 2{,}0\,\text{s}$. Calcola la carica totale transitata e il numero di elettroni passati attraverso una sezione del filo ($e = 1{,}6 \times 10^{-19}\,\text{C}$).</p>
    <ol class="step-list">
      <li>$\Delta Q = I\,\Delta t = 0{,}80\,\text{A} \times 2{,}0\,\text{s} = 1{,}6\,\text{C}$.</li>
      <li>Numero di elettroni:
      $$n = \frac{\Delta Q}{e} = \frac{1{,}6}{1{,}6 \times 10^{-19}} = 1{,}0 \times 10^{19}\;\text{elettroni}.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 2 — Resistenza e corrente di un bollitore domestico</span>
    <span class="badge badge-intermedio">Livello Intermedio</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Un asciugacapelli ha dati nominali $P = 2000\,\text{W}$ e $\Delta V = 200\,\text{V}$ (semplificato per calcolo rapido). Calcola la corrente assorbita, la resistenza elettrica e il calore prodotto in $5{,}0\,\text{min}$.</p>
    <ol class="step-list">
      <li>Corrente: $I = \dfrac{P}{\Delta V} = \dfrac{2000}{200} = 10\,\text{A}$.</li>
      <li>Resistenza: $R = \dfrac{\Delta V}{I} = \dfrac{200}{10} = 20\,\Omega$ (verifica: $\frac{(\Delta V)^2}{P} = \frac{40\,000}{2000} = 20\,\Omega$).</li>
      <li>Calore in $\Delta t = 5 \cdot 60 = 300\,\text{s}$:
      $$Q = P\,\Delta t = 2000 \cdot 300 = 600\,000\,\text{J} = 600\,\text{kJ}.$$</li>
    </ol>
  </div>
</div>

<div class="example-card">
  <div class="example-header">
    <span>Esempio 3 — Confronto di potenza tra due lampadine in parallelo</span>
    <span class="badge badge-tolc">Stile TOLC-I</span>
  </div>
  <div class="example-body">
    <p><strong>Testo:</strong> Due resistori $R_1 = 10\,\Omega$ e $R_2 = 20\,\Omega$ vengono collegati prima alla <strong>stessa tensione $\Delta V$</strong> (parallelo) e poi attraversati dalla <strong>stessa corrente $I$</strong> (serie). Quale resistore dissipa più potenza nei due casi?</p>
    <ol class="step-list">
      <li><strong>Stessa tensione $\Delta V$ (parallelo):</strong> conviene $P = \dfrac{(\Delta V)^2}{R} \propto \dfrac{1}{R}$. Dissipa più potenza il resistore con resistenza <strong>minore</strong>: $R_1 = 10\,\Omega$ dissipa il <em>doppio</em> di $R_2$!</li>
      <li><strong>Stessa corrente $I$ (serie):</strong> conviene $P = R\,I^2 \propto R$. Dissipa più potenza il resistore con resistenza <strong>maggiore</strong>: $R_2 = 20\,\Omega$ dissipa il <em>doppio</em> di $R_1$!</li>
    </ol>
  </div>
</div>
`,
    visuals: String.raw`
<div class="visual-box">
  <svg viewBox="0 0 740 205" width="740" height="205" role="img" aria-label="Curva caratteristica corrente-tensione di un conduttore ohmico contro un conduttore non ohmico">
    <defs>
      <marker id="m505-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#9aa4b2"></path>
      </marker>
    </defs>

    <!-- Left: I-V ohmic -->
    <rect x="20" y="16" width="338" height="174" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.2"></rect>
    <text x="189" y="38" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#3fb950" text-anchor="middle">Conduttore OHMICO (R = cost)</text>
    <line x1="68" y1="158" x2="318" y2="158" stroke="#9aa4b2" stroke-width="1.6" marker-end="url(#m505-ax)"></line>
    <line x1="68" y1="168" x2="68" y2="52" stroke="#9aa4b2" stroke-width="1.6" marker-end="url(#m505-ax)"></line>
    <text x="322" y="162" font-family="ui-monospace, monospace" font-size="10.5" fill="#e6edf3">ΔV</text>
    <text x="56" y="58" font-family="ui-monospace, monospace" font-size="10.5" fill="#e6edf3">I</text>
    <line x1="68" y1="158" x2="290" y2="64" stroke="#3fb950" stroke-width="3"></line>
    <text x="195" y="130" font-family="ui-monospace, monospace" font-size="10.5" fill="#3fb950">pendenza = 1/R</text>
    <text x="189" y="180" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Retta per l'origine: I ∝ ΔV</text>

    <!-- Right: Non-ohmic (filament / diode) -->
    <rect x="382" y="16" width="338" height="174" rx="8" fill="#1c2128" stroke="#30363d" stroke-width="1.2"></rect>
    <text x="551" y="38" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#f78166" text-anchor="middle">Conduttore NON OHMICO</text>
    <line x1="430" y1="158" x2="680" y2="158" stroke="#9aa4b2" stroke-width="1.6" marker-end="url(#m505-ax)"></line>
    <line x1="430" y1="168" x2="430" y2="52" stroke="#9aa4b2" stroke-width="1.6" marker-end="url(#m505-ax)"></line>
    <text x="684" y="162" font-family="ui-monospace, monospace" font-size="10.5" fill="#e6edf3">ΔV</text>
    <text x="418" y="58" font-family="ui-monospace, monospace" font-size="10.5" fill="#e6edf3">I</text>
    <!-- bulb curve bends down (R increases with T) -->
    <path d="M 430 158 Q 520 86, 660 80" fill="none" stroke="#f78166" stroke-width="2.8"></path>
    <text x="580" y="72" font-family="system-ui, sans-serif" font-size="10" fill="#f78166">lampadina (T↑ ⇒ R↑)</text>
    <!-- diode curve bends up -->
    <path d="M 430 158 L 535 158 Q 565 156, 580 58" fill="none" stroke="#d2a8ff" stroke-width="2.4" stroke-dasharray="5,3"></path>
    <text x="590" y="114" font-family="system-ui, sans-serif" font-size="10" fill="#d2a8ff">diodo / LED</text>
    <text x="551" y="180" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Curva non lineare (R variabile)</text>
  </svg>
  <div class="visual-caption">Figura 1 — Confronto tra caratteristica $I$-$\Delta V$ lineare (resistore ohmico) e non lineare (lampadina a filamento e diodo).</div>
</div>

<div class="visual-box">
  <svg viewBox="0 0 720 155" width="720" height="155" role="img" aria-label="Confronto tra verso convenzionale della corrente e verso reale del moto degli elettroni in un conduttore">
    <defs>
      <marker id="m505-conv" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#f78166"></path>
      </marker>
      <marker id="m505-elec" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#58a6ff"></path>
      </marker>
    </defs>
    <!-- Wire cylinder -->
    <rect x="130" y="42" width="460" height="72" rx="14" fill="rgba(201, 209, 217, 0.08)" stroke="#9aa4b2" stroke-width="2"></rect>
    <text x="90" y="84" font-family="ui-monospace, monospace" font-size="15" font-weight="700" fill="#f78166" text-anchor="middle">+ (V alto)</text>
    <text x="630" y="84" font-family="ui-monospace, monospace" font-size="15" font-weight="700" fill="#58a6ff" text-anchor="middle">− (V basso)</text>
    <!-- Conventional I -->
    <line x1="200" y1="64" x2="510" y2="64" stroke="#f78166" stroke-width="3" marker-end="url(#m505-conv)"></line>
    <text x="360" y="55" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#f78166" text-anchor="middle">Verso convenzionale I e campo E  (da + verso −)</text>
    <!-- Electrons -->
    <line x1="510" y1="94" x2="200" y2="94" stroke="#58a6ff" stroke-width="3" marker-end="url(#m505-elec)"></line>
    <text x="360" y="109" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#58a6ff" text-anchor="middle">Moto reale degli elettroni e⁻  (da − verso +)</text>
    <text x="360" y="140" font-family="system-ui, sans-serif" font-size="10.5" fill="#9aa4b2" text-anchor="middle">Nei circuiti si usa sempre il verso convenzionale I (opposto al moto degli elettroni)</text>
  </svg>
  <div class="visual-caption">Figura 2 — Verso convenzionale della corrente elettrica $I$ (e del campo interno $\vec{E}$) rispetto al moto effettivo degli elettroni nei fili metallici.</div>
</div>
`,
    errors: String.raw`
<div class="error-card">
  <p class="error-title">Errore 1 — Pensare che allungando un filo (stessa massa) la resistenza raddoppi anziché quadruplicare</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Un filo viene stirato fino a diventare lungo $2L$; poiché $R \propto L$, la resistenza raddoppia».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> stirandolo a volume costante, il filo diventa anche <em>due volte più sottile</em> ($A' = A/2$)!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> trafilatura di un fattore $k \implies R' = k^2 R$ (qui $2^2 = 4R$). Se invece si <em>aggiunge</em> altro filo identico in serie, $A$ non cambia e $R$ raddoppia.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 2 — Credere che la resistenza più alta dissipi sempre più potenza</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Una lampadina da $100\,\text{W}$ ha resistenza maggiore di una da $50\,\text{W}$ sulla rete di casa ($230\,\text{V}$)».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> nella rete domestica tutte le lampadine sono in <strong>parallelo</strong> alla stessa tensione $\Delta V = 230\,\text{V}$! Da $P = (\Delta V)^2/R$, potenza maggiore significa resistenza <strong>minore</strong> ($R_{100\text{W}} = \frac{1}{2} R_{50\text{W}}$)!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> parallelo ($\Delta V$ cost) $\implies P \propto 1/R$; serie ($I$ cost) $\implies P \propto R$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 3 — Scambiare la pendenza del grafico $I(\Delta V)$ con $R$</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> in un grafico con $I$ sull'asse verticale e $\Delta V$ su quello orizzontale, attribuire la resistenza maggiore alla retta più ripida.</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la pendenza è $\Delta I / \Delta V = 1/R$ (la <em>conduttanza</em>), quindi la retta più ripida ha la resistenza <strong>minore</strong>!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> controlla quale grandezza sta su ciascun asse: in $\Delta V(I)$ pendenza $= R$; in $I(\Delta V)$ pendenza $= 1/R$.</div>
</div>

<div class="error-card">
  <p class="error-title">Errore 4 — Confondere il raggio/diametro con la sezione $A$ nella seconda legge di Ohm</p>
  <div class="error-wrong"><strong>Errore tipico:</strong> «Un filo con diametro doppio ha resistenza dimezzata».</div>
  <div class="error-why"><strong>Perché è sbagliato:</strong> la sezione è $A = \pi d^2/4$: raddoppiando il diametro l'area <em>quadruplica</em>, quindi la resistenza diventa <strong>$1/4$</strong>!</div>
  <div class="error-right"><strong>Procedura corretta:</strong> $R \propto L / d^2 = L / r^2$.</div>
</div>
`,
    summary: String.raw`
<div class="summary-box">
  <ul>
    <li><strong>Corrente:</strong> $I = \Delta Q / \Delta t$ ($1\,\text{A} = 1\,\text{C/s}$). Verso convenzionale da $+$ a $-$ (opposto agli elettroni).</li>
    <li><strong>1ª legge di Ohm:</strong> $\Delta V = R\,I$ ($1\,\Omega = 1\,\text{V/A}$).</li>
    <li><strong>2ª legge di Ohm:</strong> $R = \rho L/A \propto L/d^2$. Stirare un filo di un fattore $k$ (volume costante) $\implies R' = k^2 R$.</li>
    <li><strong>Temperatura:</strong> metalli $T\uparrow \implies R\uparrow$; semiconduttori $T\uparrow \implies R\downarrow$.</li>
    <li><strong>Potenza / Joule:</strong> $P = \Delta V I = R I^2$ (serie, $I$ cost) $= (\Delta V)^2/R$ (parallelo, $\Delta V$ cost).</li>
  </ul>
</div>
`
  },
  exercises: [
    {
      level: "base",
      prompt: String.raw`<p>Una batteria da $12\,\text{V}$ è collegata a un resistore ohmico di resistenza $R = 4{,}0\,\Omega$. Calcola l'intensità di corrente $I$, la potenza dissipata per effetto Joule e il calore sviluppato in $10\,\text{s}$.</p>`,
      answer: String.raw`$I = 3{,}0\,\text{A}$; $P = 36\,\text{W}$; $Q = 360\,\text{J}$.`,
      solution: String.raw`
<ol>
  <li>$I = \dfrac{\Delta V}{R} = \dfrac{12}{4{,}0} = 3{,}0\,\text{A}$.</li>
  <li>$P = \Delta V \cdot I = 12 \cdot 3{,}0 = 36\,\text{W}$.</li>
  <li>$Q = P\,\Delta t = 36 \cdot 10 = 360\,\text{J}$.</li>
</ol>
`
    },
    {
      level: "base",
      prompt: String.raw`<p>Un filo cilindrico di rame ($\rho = 1{,}7 \times 10^{-8}\,\Omega\cdot\text{m}$) ha lunghezza $L = 100\,\text{m}$ e sezione trasversale $A = 1{,}7\,\text{mm}^2$. Calcola la sua resistenza elettrica $R$.</p>`,
      answer: String.raw`$R = 1{,}0\,\Omega$.`,
      solution: String.raw`
<p>Convertiamo la sezione in $\text{m}^2$: $A = 1{,}7\,\text{mm}^2 = 1{,}7 \times 10^{-6}\,\text{m}^2$.</p>
$$R = \rho\,\frac{L}{A} = (1{,}7 \times 10^{-8})\,\frac{100}{1{,}7 \times 10^{-6}} = 10^{-2} \cdot 10^2 = 1{,}0\,\Omega.$$
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Un cavo di rame di resistenza $R_1 = 5{,}0\,\Omega$ viene sostituito con un altro cavo dello <strong>stesso materiale</strong> ma di lunghezza <strong>tripla</strong> ($L_2 = 3L_1$) e diametro <strong>doppio</strong> ($d_2 = 2d_1$). Quanto vale la resistenza $R_2$ del nuovo cavo?</p>`,
      answer: String.raw`$R_2 = 3{,}75\,\Omega$ ($15/4\,\Omega$).`,
      solution: String.raw`
<p>Poiché $A \propto d^2$, vale $R \propto \dfrac{L}{d^2}$. Pertanto:</p>
$$R_2 = R_1\,\frac{L_2/L_1}{(d_2/d_1)^2} = 5{,}0 \cdot \frac{3}{2^2} = 5{,}0 \cdot \frac{3}{4} = 3{,}75\,\Omega.$$
`
    },
    {
      level: "intermedio",
      prompt: String.raw`<p>Uno scaldacqua elettrico è progettato per funzionare a $230\,\text{V}$ assorbendo una potenza di $1150\,\text{W}$. (a) Calcola la sua resistenza e la corrente assorbita. (b) Se viene alimentato erroneamente a $115\,\text{V}$ (metà tensione), quanta potenza assorbe (supponendo $R$ costante)?</p>`,
      answer: String.raw`(a) $I = 5{,}0\,\text{A}$, $R = 46\,\Omega$; (b) $P' = 287{,}5\,\text{W}$ (un quarto!).`,
      solution: String.raw`
<ol>
  <li>$I = \dfrac{1150}{230} = 5{,}0\,\text{A}$; $\; R = \dfrac{230}{5{,}0} = 46\,\Omega$.</li>
  <li>Da $P = \dfrac{(\Delta V)^2}{R}$: dimezzando la tensione, la potenza si riduce di un fattore $2^2 = 4$:
  $$P' = \frac{1150}{4} = 287{,}5\,\text{W}.$$</li>
</ol>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Un filo metallico omogeneo di resistenza $R = 10\,\Omega$ viene trafilato (allungato uniformemente mantenendone invariato il <strong>volume</strong>) fino a raggiungere una lunghezza <strong>tripla</strong> della lunghezza iniziale. Qual è la sua nuova resistenza $R'$?</p>`,
      options: [
        { label: "A", text: String.raw`$10\,\Omega$` },
        { label: "B", text: String.raw`$30\,\Omega$` },
        { label: "C", text: String.raw`$60\,\Omega$` },
        { label: "D", text: String.raw`$90\,\Omega$` },
        { label: "E", text: String.raw`$3{,}3\,\Omega$` }
      ],
      correctOption: "D",
      solution: String.raw`
<p>A volume costante ($V = A\,L = \text{cost}$), triplicare la lunghezza ($L' = 3L$) comporta ridurre la sezione a un terzo ($A' = A/3$). Dalla seconda legge di Ohm:</p>
$$R' = \rho\,\frac{3L}{A/3} = 9\,\rho\,\frac{L}{A} = 9R = 9 \cdot 10\,\Omega = 90\,\Omega.$$
<p>Risposta corretta: <strong>D</strong>.</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>B ($30\,\Omega$):</strong> errore classico di dimenticare che anche la sezione $A$ si riduce a $1/3$.</li>
    <li><strong>C ($60\,\Omega$):</strong> somma/moltiplica $3 \times 2$ invece di $3^2$.</li>
    <li><strong>E ($3{,}3\,\Omega$):</strong> divide per $3$ anziché moltiplicare per $9$.</li>
    <li><strong>A:</strong> ignora l'effetto della geometria.</li>
  </ul>
</div>
`
    },
    {
      level: "tolc",
      prompt: String.raw`<p>Due lampadine a incandescenza sono etichettate rispettivamente $L_1$ ($60\,\text{W}$, $230\,\text{V}$) e $L_2$ ($120\,\text{W}$, $230\,\text{V}$). Come si confrontano le loro resistenze elettriche nominali $R_1$ e $R_2$?</p>`,
      options: [
        { label: "A", text: String.raw`$R_1 = 2\,R_2$` },
        { label: "B", text: String.raw`$R_2 = 2\,R_1$` },
        { label: "C", text: String.raw`$R_1 = 4\,R_2$` },
        { label: "D", text: String.raw`$R_2 = 4\,R_1$` },
        { label: "E", text: String.raw`$R_1 = R_2$` }
      ],
      correctOption: "A",
      solution: String.raw`
<p>Entrambe sono progettate per funzionare alla stessa tensione $\Delta V = 230\,\text{V}$. Usando $P = \dfrac{(\Delta V)^2}{R} \implies R = \dfrac{(\Delta V)^2}{P}$:</p>
$$\frac{R_1}{R_2} = \frac{P_2}{P_1} = \frac{120}{60} = 2 \implies R_1 = 2\,R_2.$$
<p>La lampadina meno potente ($60\,\text{W}$) ha il filamento più sottile e quindi resistenza <strong>doppia</strong> (opzione <strong>A</strong>).</p>
<div class="distractor-note">
  <strong>Analisi dei distrattori:</strong>
  <ul>
    <li><strong>B:</strong> suppone erroneamente $P \propto R$ (valido solo a parità di corrente, non di tensione!).</li>
    <li><strong>C e D:</strong> elevano erroneamente al quadrato il rapporto delle potenze.</li>
    <li><strong>E:</strong> ignora che le due lampadine hanno potenze diverse alla stessa tensione.</li>
  </ul>
</div>
`
    }
  ]
};
